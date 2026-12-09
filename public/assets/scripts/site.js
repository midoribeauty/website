// Shared site interactions - Midori Beauty
// Extracted during Refactor Phase 3: Shared Scripts & Head.
// Handles behavior shared by normal site pages: footer year, mobile menu,
// back-to-top button, and scroll reveal animation.
//
// Runs on first load and after every client-side navigation (Astro View
// Transitions fire `astro:page-load`). Every binding is guarded, so a
// second run on the same DOM never double-binds: element listeners are
// marked with a dataset flag, document/window listeners are bound once,
// and the reveal observer is shared.

function initSite() {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  function closeMenu() {
    const panel = document.getElementById('mobilePanel');
    const button = document.querySelector('.mobile-menu');
    if (panel) panel.classList.remove('is-open');
    if (button) button.setAttribute('aria-expanded', 'false');
  }

  const menuButton = document.querySelector('.mobile-menu');
  const mobilePanel = document.getElementById('mobilePanel');

  if (menuButton && mobilePanel && !menuButton.dataset.bound) {
    menuButton.dataset.bound = 'true';
    menuButton.addEventListener('click', (event) => {
      event.stopPropagation();
      const open = mobilePanel.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    mobilePanel.addEventListener('click', (event) => event.stopPropagation());
    mobilePanel.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  }

  // Document-level menu handlers resolve the current panel on every
  // event, so they keep working after a client-side navigation swaps
  // the menu for a fresh copy. Bound once for the whole session.
  if (!window.__midoriSiteDocBound) {
    window.__midoriSiteDocBound = true;
    document.addEventListener('click', closeMenu);
    document.addEventListener(
      'touchstart',
      (event) => {
        const panel = document.getElementById('mobilePanel');
        const button = document.querySelector('.mobile-menu');
        if (panel && button && !panel.contains(event.target) && !button.contains(event.target)) {
          closeMenu();
        }
      },
      { passive: true },
    );
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  const topButton = document.querySelector('.back-to-top');
  if (topButton && !topButton.dataset.bound) {
    topButton.dataset.bound = 'true';
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    topButton.addEventListener('click', () =>
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }),
    );
  }

  // One scroll listener for the session; it always looks up the
  // current back-to-top button, so it survives navigations.
  if (!window.__midoriTopScrollBound) {
    window.__midoriTopScrollBound = true;
    window.addEventListener('scroll', () => {
      const button = document.querySelector('.back-to-top');
      if (button) button.classList.toggle('is-visible', window.scrollY > 700);
    });
  }

  // Hide-on-scroll header: scrolling down past 120px slides the nav
  // away (and closes the mobile panel); any scroll up, or returning
  // near the top, brings it back. Bound once for the session; the
  // current header is looked up on every event, so it survives
  // client-side navigations. lastY resets on every page load so the
  // first scroll after a navigation compares against the landing
  // position, not the previous page's.
  window.__midoriNavLastY = window.scrollY;
  if (!window.__midoriNavScrollBound) {
    window.__midoriNavScrollBound = true;
    window.addEventListener(
      'scroll',
      () => {
        const nav = document.querySelector('.nav');
        const y = window.scrollY;
        const lastY = window.__midoriNavLastY;
        if (nav) {
          if (y <= 120 || y < lastY) {
            nav.classList.remove('is-hidden');
          } else if (y > lastY) {
            nav.classList.add('is-hidden');
            closeMenu();
          }
        }
        window.__midoriNavLastY = y;
      },
      { passive: true },
    );
  }

  const revealSelector = document.body?.dataset?.revealSelector;
  if (!revealSelector) return;

  // Only new elements (no .reveal yet) are processed, so a second run
  // on the same page changes nothing.
  const revealItems = Array.from(document.querySelectorAll(revealSelector)).filter(
    (el) => !el.classList.contains('reveal'),
  );
  revealItems.forEach((el, index) => {
    el.classList.add('reveal');
    if (index % 3 === 1) el.classList.add('reveal-delay-1');
    if (index % 3 === 2) el.classList.add('reveal-delay-2');
  });

  if (!window.__midoriRevealObserver) {
    if ('IntersectionObserver' in window) {
      window.__midoriRevealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              window.__midoriRevealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.16, rootMargin: '0px 0px -40px 0px' },
      );
    }
  }

  const revealObserver = window.__midoriRevealObserver;
  if (revealObserver) {
    revealItems.forEach((el) => revealObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }
}

initSite();
if (!window.__midoriSitePageLoadBound) {
  window.__midoriSitePageLoadBound = true;
  document.addEventListener('astro:page-load', initSite);
}
