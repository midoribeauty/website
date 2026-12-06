// Gallery interactions - Midori Beauty
// The gallery is server-rendered (Astro) from src/content/gallery.ts.
// This script only enhances it: lightbox, carousel scrolling, pagination.
// With JS off, every photo is already visible and the carousel scrolls natively.
//
// Runs on first load and after every client-side navigation (Astro View
// Transitions fire `astro:page-load`); a dataset flag keeps a second run
// on the same track from double-binding, and the document-level keydown
// handler is replaced (not stacked) on each fresh gallery visit.

function initGallery() {
  const galleryTrack = document.getElementById('galleryTrack');
  const galleryThumbGrid = document.getElementById('galleryThumbGrid');
  const galleryPrevPage = document.getElementById('galleryPrevPage');
  const galleryNextPage = document.getElementById('galleryNextPage');
  const galleryPageStatus = document.getElementById('galleryPageStatus');
  const galleryPrev = document.querySelector('.gallery-nav.prev');
  const galleryNext = document.querySelector('.gallery-nav.next');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxPrev = document.querySelector('.lightbox-prev');
  const lightboxNext = document.querySelector('.lightbox-next');

  if (!galleryTrack || !galleryThumbGrid) return;
  if (galleryTrack.dataset.galleryBound) return;
  galleryTrack.dataset.galleryBound = 'true';

  const lang = document.documentElement.lang === 'fi' ? 'fi' : 'en';
  const fallbackText = {
    fi: { page: 'Sivu', openImage: 'Avaa galleriakuva', photos: 'kuvaa' },
    en: { page: 'Page', openImage: 'Open gallery image', photos: 'photos' },
  }[lang];

  const runtimeConfig = window.MidoriGallery || {};
  const text = runtimeConfig.text || fallbackText;
  const galleryPageSize = runtimeConfig.pageSize || 20;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrollBehavior = reduceMotion ? 'auto' : 'smooth';

  // Photo data comes from the server-rendered grid: one source of truth.
  const thumbButtons = Array.from(galleryThumbGrid.querySelectorAll('.gallery-thumb'));
  const galleryItems = thumbButtons.map((button) => ({
    medium: button.dataset.medium || '',
    alt: button.dataset.alt || '',
    caption: button.dataset.caption || '',
  }));
  const slides = Array.from(galleryTrack.querySelectorAll('.gallery-slide'));

  let activeGalleryIndex = 0;
  let galleryPage = 1;

  function renderGalleryPage() {
    const pageCount = Math.max(1, Math.ceil(galleryItems.length / galleryPageSize));
    galleryPage = Math.min(Math.max(galleryPage, 1), pageCount);
    const start = (galleryPage - 1) * galleryPageSize;
    thumbButtons.forEach((button, index) => {
      button.hidden = index < start || index >= start + galleryPageSize;
    });
    if (galleryPageStatus) galleryPageStatus.textContent = `${text.page} ${galleryPage} / ${pageCount}`;
    if (galleryPrevPage) galleryPrevPage.disabled = galleryPage <= 1;
    if (galleryNextPage) galleryNextPage.disabled = galleryPage >= pageCount;
  }

  function showLightboxImage(index) {
    if (!galleryItems.length || !lightboxImg) return;
    activeGalleryIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[activeGalleryIndex];
    lightboxImg.src = item.medium;
    lightboxImg.alt = item.alt;
    if (lightboxCaption) lightboxCaption.textContent = item.caption;
  }

  function openLightbox(index) {
    if (!lightbox) return;
    showLightboxImage(index);
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function stepLightbox(direction) {
    if (lightbox && lightbox.classList.contains('is-open')) showLightboxImage(activeGalleryIndex + direction);
  }

  if (lightbox) {
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox || event.target.classList.contains('lightbox-close')) closeLightbox();
    });
    // Replace (never stack) the document keydown handler, so repeated
    // gallery visits leave exactly one listener behind.
    if (window.__midoriGalleryKeyHandler) {
      document.removeEventListener('keydown', window.__midoriGalleryKeyHandler);
    }
    window.__midoriGalleryKeyHandler = (event) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') stepLightbox(-1);
      if (event.key === 'ArrowRight') stepLightbox(1);
    };
    document.addEventListener('keydown', window.__midoriGalleryKeyHandler);
  }

  if (lightboxPrev) lightboxPrev.addEventListener('click', () => stepLightbox(-1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => stepLightbox(1));

  slides.forEach((slide) => {
    const index = Number(slide.dataset.index || 0);
    slide.addEventListener('click', () => openLightbox(index));
    slide.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox(index);
      }
    });
  });
  thumbButtons.forEach((button, index) => {
    button.addEventListener('click', () => openLightbox(index));
  });

  function scrollGallery(direction) {
    const card = galleryTrack.querySelector('.gallery-slide');
    const step = card ? card.getBoundingClientRect().width + 16 : 320;
    const max = galleryTrack.scrollWidth - galleryTrack.clientWidth;
    if (direction > 0 && galleryTrack.scrollLeft >= max - 4) galleryTrack.scrollTo({ left: 0, behavior: scrollBehavior });
    else if (direction < 0 && galleryTrack.scrollLeft <= 4) galleryTrack.scrollTo({ left: max, behavior: scrollBehavior });
    else galleryTrack.scrollBy({ left: direction * step, behavior: scrollBehavior });
  }

  if (galleryPrev) galleryPrev.addEventListener('click', () => scrollGallery(-1));
  if (galleryNext) galleryNext.addEventListener('click', () => scrollGallery(1));
  if (galleryPrevPage) galleryPrevPage.addEventListener('click', () => { galleryPage -= 1; renderGalleryPage(); });
  if (galleryNextPage) galleryNextPage.addEventListener('click', () => { galleryPage += 1; renderGalleryPage(); });

  // Reveal the JS-only controls (hidden in the markup until JS runs).
  [galleryPrev, galleryNext, galleryPrevPage, galleryNextPage].forEach((button) => {
    if (button) button.hidden = false;
  });
  renderGalleryPage();
}

initGallery();
if (!window.__midoriGalleryPageLoadBound) {
  window.__midoriGalleryPageLoadBound = true;
  document.addEventListener('astro:page-load', initGallery);
}
