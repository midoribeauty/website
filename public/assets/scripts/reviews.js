// Reviews slider - Midori Beauty
// The reviews are server-rendered (Astro) from src/content/reviews.ts.
// This script only enhances them: the two side arrows page through
// three cards at a time and wrap around at each end, so the slider loops.
// With JS off, all ten reviews are already visible and the track scrolls
// natively (a swipe on a phone is enough); the arrows stay hidden.

(() => {
  const track = document.getElementById('reviewTrack');
  const prevBtn = document.getElementById('reviewPrev');
  const nextBtn = document.getElementById('reviewNext');

  if (!track) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrollBehavior = reduceMotion ? 'auto' : 'smooth';

  const cards = Array.from(track.querySelectorAll('.review'));
  const pageSize = 3;
  const pageCount = Math.max(1, Math.ceil(cards.length / pageSize));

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

  if (prevBtn) {
    prevBtn.hidden = false;
    prevBtn.addEventListener('click', () => goTo(pageFromScroll() - 1));
  }
  if (nextBtn) {
    nextBtn.hidden = false;
    nextBtn.addEventListener('click', () => goTo(pageFromScroll() + 1));
  }
})();
