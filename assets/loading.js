(() => {
  const loader = document.querySelector('.site-loader');
  const meter = loader.querySelector('.loader-track');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const portrait = new Image();
  portrait.src = document.getElementById('rei-print').getAttribute('href');
  const portraitReady = portrait.decode().then(() => true, () => false);
  window.sodicomPortraitReady = portraitReady;

  const fontReady = document.fonts?.load('800 48px Manrope', 'Sodicom');
  const effects = document.querySelector('script[src$="liquid-effects.js"]');
  const scriptEvents = new AbortController();
  const effectsReady = effects && new Promise(resolve => {
    const options = { once: true, signal: scriptEvents.signal };
    effects.addEventListener('load', resolve, options);
    effects.addEventListener('error', resolve, options);
  });
  const assets = [portraitReady, fontReady, effectsReady].filter(Boolean);
  const content = document.querySelectorAll('body > header, body > main, body > footer, body > .skip-link');
  const fillDuration = 2400;
  const exitDuration = 1050;
  const started = performance.now();
  let previous = started;
  let loaded = 0;
  let visibleProgress = 0;
  let frame;
  let fadeTimer;
  let hideTimer;
  let finished = false;

  loader.hidden = false;
  for (const element of content) element.inert = true;

  function finish() {
    if (finished) return;
    finished = true;
    clearTimeout(deadline);
    clearTimeout(fadeTimer);
    clearTimeout(hideTimer);
    cancelAnimationFrame(frame);
    scriptEvents.abort();
    loader.hidden = true;
    for (const element of content) element.inert = false;
    loader.dispatchEvent(new Event('sodicom:loader-complete'));
    document.dispatchEvent(new Event('sodicom:entry'));
  }

  function reveal() {
    if (reduced.matches || document.hidden) {
      finish();
      return;
    }
    loader.classList.add('is-dispersing');
    loader.dispatchEvent(new CustomEvent('sodicom:loader-disperse', { detail: exitDuration }));
    fadeTimer = setTimeout(() => loader.classList.add('is-leaving'), exitDuration - 520);
    hideTimer = setTimeout(finish, exitDuration);
  }

  function tick(now) {
    const readiness = loaded / assets.length;
    const elapsed = Math.min(1, (now - started) / fillDuration);
    const paced = elapsed * (2 - elapsed);
    const goal = Math.min(readiness, paced);
    visibleProgress = reduced.matches ? readiness : visibleProgress + (goal - visibleProgress) * (1 - Math.exp(-(now - previous) / 125));
    previous = now;
    loader.style.setProperty('--load-progress', visibleProgress.toFixed(5));
    if (readiness === 1 && (reduced.matches || (elapsed === 1 && visibleProgress > .994))) {
      loader.style.setProperty('--load-progress', '1');
      reveal();
    } else {
      frame = requestAnimationFrame(tick);
    }
  }

  const deadline = setTimeout(finish, 10000);
  function markReady() {
    loaded++;
    meter.setAttribute('aria-valuenow', String(Math.round(loaded / assets.length * 100)));
    if (loaded === assets.length && (reduced.matches || document.hidden)) finish();
  }
  for (const asset of assets) Promise.resolve(asset).then(markReady, markReady);
  frame = requestAnimationFrame(tick);
})();
