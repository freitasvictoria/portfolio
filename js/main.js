/* Victoria Alves — Portfolio 2026
   Smooth scrolling, scroll reveals, page color themes, parallax,
   lightbox and click-to-copy color swatches. No build step needed. */

(() => {
  const root = document.documentElement;
  root.classList.remove('no-js');

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nav = document.querySelector('.nav');
  const progress = document.querySelector('.nav__progress span');
  const themed = [...document.querySelectorAll('[data-theme]')].filter(el => el !== document.body);
  const parallax = [...document.querySelectorAll('.parallax')];

  // Nav text color over each kind of section
  const NAV_INK = { 'poeta-dark': '#F4EFE6', dark: '#F4EFE6', sun: '#1F5E57', migos: '#7C3822', dusky: '#2B2340' };

  /* ---------- Smooth scroll (Lenis, bundled in js/vendor) ---------- */
  let lenis = null;
  const NAV_OFFSET = () => -(nav ? nav.offsetHeight : 0);

  function startLenis() {
    if (reduceMotion || !window.Lenis) return;
    lenis = new window.Lenis({ duration: 1.15, easing: t => 1 - Math.pow(1 - t, 4), smoothWheel: true });
    const raf = time => { lenis.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    lenis.on('scroll', onScroll);
  }

  if (!reduceMotion) {
    const s = document.createElement('script');
    s.src = 'js/vendor/lenis.min.js';
    s.async = true;
    s.onload = startLenis; // if it fails, native smooth scrolling from CSS still works
    document.head.appendChild(s);
  }

  // Anchor links: glide to the section
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    const target = id === '#top' ? document.body : document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(target, { offset: id === '#top' ? 0 : NAV_OFFSET() + 1 });
    else target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    history.replaceState(null, '', id);
  });

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* ---------- Hero folders intro ---------- */
  const folders = document.querySelector('.folders');
  if (folders && !reduceMotion) {
    const gs = folders.querySelectorAll('.folder');
    folders.classList.add('is-intro');
    gs.forEach((g, i) => (g.style.transitionDelay = `${200 + i * 110}ms`));
    requestAnimationFrame(() => requestAnimationFrame(() => folders.classList.remove('is-intro')));
    setTimeout(() => gs.forEach(g => (g.style.transitionDelay = '')), 1800);
  }

  /* ---------- Scroll-driven bits ---------- */
  let lastY = window.scrollY;
  let ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  }

  function update() {
    ticking = false;
    const y = window.scrollY;
    const vh = window.innerHeight;

    // nav: hide when scrolling down, show when scrolling up
    if (nav) {
      nav.classList.toggle('is-scrolled', y > 40);
      nav.classList.toggle('is-hidden', y > lastY && y > vh * 0.6);
      const max = document.documentElement.scrollHeight - vh;
      if (progress) progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    }
    lastY = y;

    // page theme from the section in the middle of the screen; nav ink from the one under the nav
    const mid = vh * 0.55, top = 40;
    let bodyTheme = 'base', navTheme = 'base';
    for (const el of themed) {
      const r = el.getBoundingClientRect();
      if (r.top <= mid && r.bottom > mid) bodyTheme = el.dataset.theme;
      if (r.top <= top && r.bottom > top) navTheme = el.dataset.theme;
    }
    if (document.body.dataset.theme !== bodyTheme) document.body.dataset.theme = bodyTheme;
    if (nav) nav.style.color = NAV_INK[navTheme] || '';

    // gentle parallax on project logos
    if (!reduceMotion) {
      for (const el of parallax) {
        const sec = el.closest('.opener');
        const r = sec.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) continue;
        const p = (r.top + r.height / 2 - vh / 2) / vh; // -1 … 1
        el.style.transform = `translate3d(0, ${p * -70}px, 0) scale(${1 - Math.abs(p) * 0.06})`;
      }
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();

  /* ---------- Lightbox ---------- */
  const box = document.querySelector('.lightbox');
  const boxImg = box.querySelector('img');
  function openBox(src, alt) {
    boxImg.src = src; boxImg.alt = alt || '';
    box.hidden = false;
    requestAnimationFrame(() => box.classList.add('is-open'));
    lenis && lenis.stop();
    box.querySelector('.lightbox__close').focus();
  }
  function closeBox() {
    box.classList.remove('is-open');
    lenis && lenis.start();
    setTimeout(() => (box.hidden = true), 400);
  }
  document.querySelectorAll('.pic img').forEach(img => img.addEventListener('click', () => openBox(img.currentSrc || img.src, img.alt)));
  box.addEventListener('click', closeBox);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) closeBox(); });

  /* ---------- Copy a color ---------- */
  const toast = document.querySelector('.toast');
  let toastT;
  function say(msg) {
    toast.textContent = msg; toast.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('is-on'), 1600);
  }
  document.querySelectorAll('.swatch').forEach(btn => {
    btn.setAttribute('aria-label', `Copy ${btn.querySelector('b').textContent} ${btn.querySelector('code').textContent}`);
    btn.addEventListener('click', async () => {
      const hex = btn.querySelector('code').textContent.trim();
      try { await navigator.clipboard.writeText(hex); say(`${hex} copied`); }
      catch { say(hex); }
    });
  });
})();
