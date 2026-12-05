// Reviews slider — Midori Beauty
// The reviews are server-rendered (Astro) from src/content/reviews.ts.
// This script only enhances them: paging prev/next + status, kept in sync
// when the user swipes or scrolls the track natively.
// With JS off, all nine reviews are already visible and the track scrolls
// natively; the prev/next buttons stay hidden.

(() => {
  const track = document.getElementById('reviewTrack');
  const prevBtn = document.getElementById('reviewPrevPage');
  const nextBtn = document.getElementById('reviewNextPage');
  const status = document.getElementById('reviewPageStatus');

  if (!track) return;

  const lang = document.documentElement.lang === 'fi' ? 'fi' : 'en';
  const text = { fi: { page: 'Sivu' }, en: { page: 'Page' } }[lang];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrollBehavior = reduceMotion ? 'auto' : 'smooth';

  const cards = Array.from(track.querySelectorAll('.review'));
  const pageSize = 3;
  const pageCount = Math.max(1, Math.ceil(cards.length / pageSize));
  let page = 1;

  function render() {
    page = Math.min(Math.max(page, 1), pageCount);
    if (status) status.textContent = `${text.page} ${page} / ${pageCount}`;
    if (prevBtn) prevBtn.disabled = page <= 1;
    if (nextBtn) nextBtn.disabled = page >= pageCount;
  }

  function goTo(newPage) {
    page = Math.min(Math.max(newPage, 1), pageCount);
    const target = cards[(page - 1) * pageSize];
    if (target) track.scrollTo({ left: target.offsetLeft - track.offsetLeft, behavior: scrollBehavior });
    render();
  }

  let scrollTimer;
  track.addEventListener(
    'scroll',
    () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        if (!cards.length) return;
        const step = cards[0].offsetWidth + 16;
        const index = Math.round(track.scrollLeft / step);
        page = Math.min(Math.max(Math.floor(index / pageSize) + 1, 1), pageCount);
        render();
      }, 120);
    },
    { passive: true },
  );

  if (prevBtn) {
    prevBtn.hidden = false;
    prevBtn.addEventListener('click', () => goTo(page - 1));
  }
  if (nextBtn) {
    nextBtn.hidden = false;
    nextBtn.addEventListener('click', () => goTo(page + 1));
  }

  render();
})();
