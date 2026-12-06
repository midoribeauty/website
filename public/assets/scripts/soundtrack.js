// Soundtrack player - Midori Beauty
// Floating music button (all pages, rendered by the shared layout).
// Seven tracks, played in random order: the list is shuffled, played
// through once, then shuffled again, so no track repeats until all
// seven have played. Tap the note to play/pause; tap the track title
// to skip to the next track. A title too long for the pill scrolls in
// one direction as a seamless loop, so the whole title can be read,
// and the pill collapses on its own a while after the music starts
// (the small chevron beside it expands it again; expanding restarts
// the timer). The player survives client-side navigations (Astro View
// Transitions + transition:persist), so music keeps playing until the
// visitor pauses it or plays the intro video. On browsers without View
// Transitions support, the track + position are restored from
// sessionStorage after a full reload. If no track can be loaded, the
// control stays hidden instead of showing a dead button.

(() => {
  if (window.__midoriSoundtrackInit) return;
  window.__midoriSoundtrackInit = true;

  const data = window.MidoriSoundtrack || {};
  const tracks = Array.isArray(data.tracks) ? data.tracks : [];
  const ui = data.ui || {};
  const box = document.getElementById('soundtrack');
  const btn = document.getElementById('soundtrackBtn');
  const label = document.getElementById('soundtrackLabel');
  const labelText = document.getElementById('soundtrackLabelText');
  const toggle = document.getElementById('soundtrackToggle');
  const audio = document.getElementById('soundtrackAudio');
  if (!box || !btn || !label || !labelText || !toggle || !audio || !tracks.length) return;

  const STORE_KEY = 'midori-soundtrack-v1';
  // How long the title pill stays open after the music starts (or a
  // new track starts) before it folds away on its own.
  const AUTO_COLLAPSE_MS = 10000;
  // How fast the title loop scrolls, in pixels per second.
  const MARQUEE_SPEED_PX_PER_SEC = 40;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
  let collapsed = false;
  let collapseTimer = null;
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
        JSON.stringify({
          order,
          pos,
          time: audio.currentTime || 0,
          playing: !!playing,
          collapsed,
        }),
      );
    } catch (e) {
      /* storage unavailable - playback still works */
    }
  }

  function armAutoCollapse() {
    disarmAutoCollapse();
    if (!ready || audio.paused || collapsed) return;
    collapseTimer = setTimeout(() => setCollapsed(true), AUTO_COLLAPSE_MS);
  }

  function disarmAutoCollapse() {
    if (collapseTimer !== null) {
      clearTimeout(collapseTimer);
      collapseTimer = null;
    }
  }

  function updateMarquee() {
    label.classList.remove('is-marquee');
    if (!ready || box.hidden || collapsed || audio.paused || reduceMotion) return;
    // The label holds two identical copies of the title; the loop
    // scrolls exactly one copy width, so the seam never shows. Only
    // scroll when a single copy is wider than the pill.
    const copy = labelText.children[0];
    if (!copy) return;
    const available = label.clientWidth - 26; // the label's side padding
    const overflow = copy.offsetWidth - available;
    if (overflow > 4) {
      // One loop pass covers one copy plus its trailing gap (2rem).
      const loopWidth = copy.offsetWidth + 32;
      labelText.style.animationDuration = (loopWidth / MARQUEE_SPEED_PX_PER_SEC).toFixed(2) + 's';
      label.classList.add('is-marquee');
    }
  }

  function updateLabel() {
    const track = currentTrack();
    const title = (track && track.title) || '';
    const text = '♪ ' + title;
    Array.from(labelText.children).forEach((copy) => {
      copy.textContent = text;
    });
    label.setAttribute('aria-label', (ui.next || 'Next track') + ': ' + title);
    label.title = ui.next || 'Next track';
    updateMarquee();
    armAutoCollapse();
  }

  function setPlayingUI(playing) {
    btn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    btn.setAttribute('aria-label', playing ? ui.pause || 'Pause music' : ui.play || 'Play music');
    label.classList.toggle('is-visible', playing);
    toggle.classList.toggle('is-visible', playing);
    updateMarquee();
    if (playing) armAutoCollapse();
    else disarmAutoCollapse();
  }

  function setCollapsed(value) {
    collapsed = !!value;
    box.classList.toggle('is-collapsed', collapsed);
    toggle.textContent = collapsed ? '‹' : '›';
    toggle.setAttribute(
      'aria-label',
      collapsed ? ui.expand || 'Expand player' : ui.collapse || 'Collapse player',
    );
    if (collapsed) {
      disarmAutoCollapse();
      label.classList.remove('is-marquee');
    } else {
      updateMarquee();
      armAutoCollapse();
    }
    saveState(!audio.paused);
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
      updateMarquee();
      armAutoCollapse();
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

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = setTimeout(updateMarquee, 200);
  });

  btn.addEventListener('click', () => {
    if (audio.paused) playAudio();
    else audio.pause();
  });

  toggle.addEventListener('click', () => setCollapsed(!collapsed));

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

  if (restore && typeof restore.collapsed === 'boolean') setCollapsed(restore.collapsed);
  loadCurrent();
})();
