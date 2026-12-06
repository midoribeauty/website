// Soundtrack player - Midori Beauty
// Floating music button (all pages, rendered by the shared layout).
// Seven tracks, played in random order: the list is shuffled, played
// through once, then shuffled again, so no track repeats until all
// seven have played. Tap the note to play/pause; tap the track title
// to skip to the next track. The player survives client-side
// navigations (Astro View Transitions + transition:persist), so music
// keeps playing until the visitor pauses it or plays the intro video.
// On browsers without View Transitions support, the track + position
// are restored from sessionStorage after a full reload. If no track
// can be loaded, the control stays hidden instead of showing a dead
// button.

(() => {
  if (window.__midoriSoundtrackInit) return;
  window.__midoriSoundtrackInit = true;

  const data = window.MidoriSoundtrack || {};
  const tracks = Array.isArray(data.tracks) ? data.tracks : [];
  const ui = data.ui || {};
  const box = document.getElementById('soundtrack');
  const btn = document.getElementById('soundtrackBtn');
  const label = document.getElementById('soundtrackLabel');
  const audio = document.getElementById('soundtrackAudio');
  if (!box || !btn || !label || !audio || !tracks.length) return;

  const STORE_KEY = 'midori-soundtrack-v1';

  function shuffleOrder() {
    const order = tracks.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    return order;
  }

  let order = shuffleOrder();
  let pos = 0;
  let ready = false;
  let failed = 0;
  let wantPlaying = false;
  let restore = null;
  try {
    restore = JSON.parse(sessionStorage.getItem(STORE_KEY) || 'null');
  } catch (e) {
    restore = null;
  }
  if (restore && Array.isArray(restore.order) && restore.order.length === tracks.length) {
    order = restore.order;
    pos = Math.min(Math.max(restore.pos || 0, 0), tracks.length - 1);
  }

  function currentTrack() {
    return tracks[order[pos]];
  }

  function saveState(playing) {
    try {
      sessionStorage.setItem(
        STORE_KEY,
        JSON.stringify({ order, pos, time: audio.currentTime || 0, playing: !!playing }),
      );
    } catch (e) {
      /* storage unavailable - playback still works */
    }
  }

  function updateLabel() {
    const track = currentTrack();
    const title = (track && track.title) || '';
    label.textContent = '♪ ' + title;
    label.setAttribute('aria-label', (ui.next || 'Next track') + ': ' + title);
    label.title = ui.next || 'Next track';
  }

  function setPlayingUI(playing) {
    btn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    btn.setAttribute('aria-label', playing ? ui.pause || 'Pause music' : ui.play || 'Play music');
    label.classList.toggle('is-visible', playing);
  }

  function pauseVideos() {
    document.querySelectorAll('video').forEach((video) => {
      if (!video.paused) video.pause();
    });
  }

  function playAudio() {
    wantPlaying = true;
    const promise = audio.play();
    if (promise && promise.catch) promise.catch(() => { /* autoplay blocked - stays paused */ });
  }

  function loadCurrent() {
    const track = currentTrack();
    if (!track) return;
    audio.src = track.src;
    audio.load();
    updateLabel();
  }

  function advance(autoplay) {
    pos += 1;
    if (pos >= order.length) {
      order = shuffleOrder();
      pos = 0;
    }
    loadCurrent();
    if (autoplay) playAudio();
  }

  audio.addEventListener('loadedmetadata', () => {
    failed = 0;
    if (!ready) {
      ready = true;
      box.hidden = false;
      if (restore && typeof restore.time === 'number') {
        if (restore.time > 0 && restore.time < (audio.duration || Infinity)) {
          try {
            audio.currentTime = restore.time;
          } catch (e) {}
        }
        if (restore.playing) playAudio();
        restore = null;
      }
    }
  });

  audio.addEventListener('error', () => {
    failed += 1;
    if (failed >= tracks.length) {
      box.remove();
      return;
    }
    advance(wantPlaying);
  });

  audio.addEventListener('play', () => {
    wantPlaying = true;
    setPlayingUI(true);
    pauseVideos();
    saveState(true);
  });

  audio.addEventListener('pause', () => {
    wantPlaying = false;
    setPlayingUI(false);
    saveState(false);
  });

  audio.addEventListener('ended', () => {
    saveState(false);
    advance(true);
  });

  let saveTimer = null;
  audio.addEventListener('timeupdate', () => {
    if (saveTimer) return;
    saveTimer = setTimeout(() => {
      saveTimer = null;
      if (!audio.paused) saveState(true);
    }, 5000);
  });

  window.addEventListener('pagehide', () => saveState(!audio.paused));

  btn.addEventListener('click', () => {
    if (audio.paused) playAudio();
    else audio.pause();
  });

  function skip() {
    advance(wantPlaying);
  }
  label.addEventListener('click', skip);
  label.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      skip();
    }
  });

  // A playing video silences the soundtrack (and starting the
  // soundtrack pauses any playing video - see the 'play' handler).
  document.addEventListener(
    'play',
    (event) => {
      if (event.target && event.target.tagName === 'VIDEO' && !audio.paused) audio.pause();
    },
    true,
  );

  loadCurrent();
})();
