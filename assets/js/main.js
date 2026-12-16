(() => {
  const header = document.getElementById('site-header');
  const toggle = document.querySelector('.nav-toggle');
  const panel = document.getElementById('mobile-menu');
  const backdrop = document.getElementById('nav-backdrop');
  const closeBtn = document.querySelector('.nav-panel__close');
  const panelLinks = panel ? panel.querySelectorAll('a[href^="#"]') : [];

  const setMenu = (open) => {
    if (!panel || !toggle) return;
    panel.classList.toggle('is-open', open);
    backdrop.classList.toggle('is-visible', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      const first = panel.querySelector('a, button');
      if (first) first.focus({ preventScroll: true });
    }
  };

  toggle?.addEventListener('click', () => setMenu(!panel.classList.contains('is-open')));
  closeBtn?.addEventListener('click', () => {
    setMenu(false);
    toggle.focus({ preventScroll: true });
  });
  backdrop?.addEventListener('click', () => setMenu(false));
  panelLinks.forEach((link) => link.addEventListener('click', () => setMenu(false)));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel?.classList.contains('is-open')) {
      setMenu(false);
      toggle.focus({ preventScroll: true });
    }
  });

  const onScroll = () => header?.classList.toggle('is-stuck', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reduceMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('[data-reveal]').forEach((el, i) => {
      el.style.transitionDelay = `${Math.min(i % 3, 3) * 70}ms`;
      revealObserver.observe(el);
    });
  } else {
    document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
  }

  const navLinks = [...document.querySelectorAll('.header .nav__link')];
  const spySections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if (spySections.length) {
    let ticking = false;
    const updateSpy = () => {
      const marker = window.scrollY + 140;
      let current = spySections[0];
      spySections.forEach((section) => {
        if (section.getBoundingClientRect().top + window.scrollY <= marker) current = section;
      });
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) current = spySections[spySections.length - 1];
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${current.id}`);
      });
      ticking = false;
    };
    const requestSpy = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateSpy);
      }
    };
    updateSpy();
    window.addEventListener('scroll', requestSpy, { passive: true });
    window.addEventListener('resize', requestSpy);
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
