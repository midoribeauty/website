// Reviews slider - Midori Beauty
// The reviews are server-rendered (Astro) from src/content/reviews.ts.
// This script only enhances them: the two side arrows page through
// three cards at a time and wrap around at each end, so the slider loops.
// The slider also advances on its own, one page at a time, slowly: it
// pauses while the visitor hovers over it, holds it (touch or mouse
// press), or focuses inside it, and resumes a moment after they let go;
// it also pauses while the tab is hidden, and never auto-advances when
// the visitor prefers reduced motion.
// With JS off, all nine reviews are already visible and the track scrolls
// natively (a swipe on a phone is enough); the arrows stay hidden.
//
// Runs on first load and after every client-side navigation (Astro View
// Transitions fire `astro:page-load`); a dataset flag keeps a second run
// on the same track from double-binding. The auto-advance controls live
// on `window.__midoriReviewsAuto` so a navigation stops the previous
// page's timer before starting the new one (and so the once-bound
// visibility handler always reaches the current page's timer).

function initReviews() {
  const track = document.getElementById('reviewTrack');
  const prevBtn = document.getElementById('reviewPrev');
  const nextBtn = document.getElementById('reviewNext');

  // A navigation away from the reviews (or to a fresh copy of them)
  // must not leave the old page's timer running behind it.
  if (!track) {
    if (window.__midoriReviewsAuto) window.__midoriReviewsAuto.stop();
    return;
  }
  if (track.dataset.reviewsBound) return;
  if (window.__midoriReviewsAuto) window.__midoriReviewsAuto.stop();
  track.dataset.reviewsBound = 'true';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrollBehavior = reduceMotion ? 'auto' : 'smooth';
  // One page every 5 seconds: slow enough to read three cards.
  const AUTO_MS = 5000;

  const cards = Array.from(track.querySelectorAll('.review'));
  const pageSize = 3;
  const pageCount = Math.max(1, Math.ceil(cards.length / pageSize));
  const slider = track.parentElement;

  function pageFromScroll() {
    if (!cards.length) return 1;
    const step = cards[0].offsetWidth + 16;
    const index = Math.round(track.scrollLeft / step);
    return Math.min(Math.max(Math.floor(index / pageSize) + 1, 1), pageCount);
  }

  function goTo(newPage) {
    // Wrap around: past the last page returns to the first, and before
    // the first page returns to the last, so the slider loops forever.
    const page = ((newPage - 1 + pageCount) % pageCount) + 1;
    const target = cards[(page - 1) * pageSize];
    if (target) track.scrollTo({ left: target.offsetLeft - track.offsetLeft, behavior: scrollBehavior });
  }

  // Auto-advance: one page per interval, looping back to the start.
  let autoTimer = null;

  function startAuto() {
    if (reduceMotion || pageCount <= 1 || autoTimer !== null) return;
    autoTimer = setInterval(() => goTo(pageFromScroll() + 1), AUTO_MS);
  }

  function stopAuto() {
    if (autoTimer !== null) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  function restartAuto() {
    stopAuto();
    startAuto();
  }

  window.__midoriReviewsAuto = { start: startAuto, stop: stopAuto, restart: restartAuto };

  if (prevBtn) {
    prevBtn.hidden = false;
    prevBtn.addEventListener('click', () => {
      goTo(pageFromScroll() - 1);
      restartAuto();
    });
  }
  if (nextBtn) {
    nextBtn.hidden = false;
    nextBtn.addEventListener('click', () => {
      goTo(pageFromScroll() + 1);
      restartAuto();
    });
  }

  if (slider) {
    // Hover pauses it; leaving resumes it. Holding it (a touch or a
    // mouse press) pauses it; letting go resumes it.
    slider.addEventListener('pointerenter', stopAuto);
    slider.addEventListener('pointerleave', restartAuto);
    slider.addEventListener('pointerdown', stopAuto);
    slider.addEventListener('pointerup', restartAuto);
    slider.addEventListener('pointercancel', restartAuto);
    // Keyboard focus inside the slider pauses it too; leaving resumes.
    slider.addEventListener('focusin', stopAuto);
    slider.addEventListener('focusout', (event) => {
      if (!slider.contains(event.relatedTarget)) restartAuto();
    });
  }

  if (!window.__midoriReviewsVisibilityBound) {
    window.__midoriReviewsVisibilityBound = true;
    document.addEventListener('visibilitychange', () => {
      const auto = window.__midoriReviewsAuto;
      if (!auto) return;
      if (document.hidden) auto.stop();
      else auto.restart();
    });
  }

  startAuto();
}

initReviews();
if (!window.__midoriReviewsPageLoadBound) {
  window.__midoriReviewsPageLoadBound = true;
  document.addEventListener('astro:page-load', initReviews);
}
