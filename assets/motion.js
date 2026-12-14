(() => {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const hero = document.querySelector('.hero');
  const header = document.querySelector('.site-header');
  const gallery = document.querySelector('.template-grid');
  const progress = document.querySelector('.scroll-progress');
  const picker = document.querySelector('.language-picker');
  const stage = document.querySelector('.liquid-logo-stage');
  const emblem = document.querySelector('.hero-emblem');
  const dock = header.querySelector('.brand-mark');
  const easing = 'cubic-bezier(.16, 1, .3, 1)';
  const running = new Set();
  let frame = 0;

  function animate(element, keyframes, duration, delay = 0) {
    if (!element || preference.matches) return;
    const animation = element.animate(keyframes, { duration, delay, easing, fill: 'backwards' });
    running.add(animation);
    const forget = () => running.delete(animation);
    animation.addEventListener('cancel', forget, { once: true });
    animation.addEventListener('finish', forget, { once: true });
  }

  const lift = amount => [
    { opacity: .38, translate: '0 ' + amount + 'px' },
    { opacity: 1, translate: '0 0' },
  ];

  function enterHero() {
    if (location.hash || scrollY) return;
    animate(document.querySelector('.hero h1'), [
      { clipPath: 'inset(-12% 100% -16% -3%)', translate: '0 14px' },
      { clipPath: 'inset(-12% -4% -16% -3%)', translate: '0 0' },
    ], 790);
    animate(document.querySelector('.hero-description'), lift(16), 570, 100);
    animate(document.querySelector('.hero-action'), lift(14), 560, 165);
    animate(document.querySelector('.hero-art'), [
      { opacity: .12, translate: '0 25px', scale: .96 },
      { opacity: 1, translate: '0 0', scale: 1 },
    ], 1000, 40);
  }
  const loader = document.querySelector('.site-loader');
  if (loader && !loader.hidden && !loader.classList.contains('is-leaving')) {
    document.addEventListener('sodicom:entry', enterHero, { once: true });
  } else {
    enterHero();
  }
  animate(document.querySelector('.error-content'), lift(20), 650);

  if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        if (!isIntersecting) continue;
        reveal.unobserve(target);
        // Content already in the reading area stays still on deep links or browser restoration.
        if (boundingClientRect.top < innerHeight * .48 || target.contains(document.activeElement)) continue;
        if (target.matches('.process-list')) {
          [...target.children].forEach((step, index) => animate(step, lift(18), 560, index * 68));
        } else {
          animate(target, lift(target.matches('.template-details') ? 12 : 19), 640);
        }
      }
    }, { rootMargin: '0px 0px -9% 0px', threshold: .08 });

    for (const element of document.querySelectorAll('.section-heading, .template-details, .service-list dd, .process-list, .contact-inner')) {
      reveal.observe(element);
    }
  }

  const clamp = value => Math.max(0, Math.min(1, value));
  const mix = (from, to, amount) => from + (to - from) * amount;

  function placeLogo(heroBounds) {
    if (!stage) return;
    const enabled = !preference.matches;
    if (enabled) {
      const start = emblem.getBoundingClientRect();
      const end = dock.getBoundingClientRect();
      const headerEdge = header.getBoundingClientRect().bottom;
      const spinEnd = Math.max(1, heroBounds.bottom + scrollY - headerEdge);
      const turn = clamp(scrollY / spinEnd);
      const travelStart = Math.max(0, start.top + scrollY - headerEdge - 84);
      const travel = clamp((scrollY - travelStart) / Math.max(1, spinEnd - travelStart));
      const blend = travel * travel * (3 - 2 * travel);
      const size = mix(start.width, end.width, blend);
      const x = mix(start.left + start.width / 2, end.left + end.width / 2, blend) - start.width / 2;
      const y = mix(Math.max(start.top + start.height / 2, headerEdge + size / 2 + 8), end.top + end.height / 2, blend) - start.height / 2;
      stage.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) scale(' + size / start.width + ')';
      stage.style.setProperty('--logo-angle', turn * 360 + 'deg');
      const distanceToDock = y + start.height / 2 - (end.top + end.height / 2);
      header.style.setProperty('--brand-anchor-opacity', clamp((distanceToDock - 60) / 45));
      document.body.classList.toggle('logo-docked', travel >= 1);
      const value = turn.toFixed(5);
      if (stage.dataset.progress !== value) {
        stage.dataset.progress = value;
        stage.dispatchEvent(new Event('sodicom:logo-scroll'));
      }
    } else {
      document.body.classList.remove('logo-docked');
      header.style.removeProperty('--brand-anchor-opacity');
    }
    document.body.classList.toggle('logo-motion', enabled);
  }

  function renderScroll() {
    frame = 0;
    const height = innerHeight;
    const scrollRange = document.documentElement.scrollHeight - height;
    const heroBounds = hero?.getBoundingClientRect();
    const galleryTop = gallery?.getBoundingClientRect().top;
    placeLogo(heroBounds);
    if (progress) progress.style.transform = 'scaleX(' + clamp(scrollY / Math.max(scrollRange, 1)) + ')';
    if (hero) {
      const visible = heroBounds.bottom > 0 && heroBounds.top < height;
      hero.style.setProperty('--hero-drift', preference.matches || !visible ? '0px' : Math.min(scrollY * .095, 55) + 'px');
    }
    if (gallery) {
      const spread = preference.matches ? 0 : clamp((galleryTop / height - .29) / .61);
      gallery.style.setProperty('--fan', spread.toFixed(3));
    }
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(renderScroll);
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  window.addEventListener('pageshow', schedule);
  document.fonts?.ready.then(schedule);
  preference.addEventListener('change', () => {
    if (preference.matches) {
      for (const animation of running) animation.cancel();
      running.clear();
    }
    schedule();
  });
  document.addEventListener('sodicom:languagechange', () => {
    animate(picker.querySelector('.language-code'), lift(4), 250);
    schedule();
  });
  renderScroll();
})();
