(() => {
  const portrait = document.getElementById('rei-portrait');
  const eyes = [...portrait.querySelectorAll('.iris')].map((iris, index) => ({
    iris,
    centerX: index ? 822 : 617,
    x: 0,
    y: 0,
  }));
  const mouse = matchMedia('(any-hover: hover) and (any-pointer: fine)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  let onscreen = false;
  let imageReady = false;
  let active = false;
  let pointer;
  let point;
  let recalculate = false;
  let idleX = 0;
  let idleY = 0;
  let frame = 0;
  let previous = 0;
  let idleTimer;

  function projectPointer() {
    recalculate = false;
    const matrix = pointer && portrait.getScreenCTM();
    point = matrix ? new DOMPoint(pointer.x, pointer.y).matrixTransform(matrix.inverse()) : undefined;
  }

  function animate(time) {
    frame = 0;
    if (!active) return;
    if (recalculate) projectPointer();

    const delta = previous ? Math.min(time - previous, 45) : 16;
    previous = time;
    let moving = false;
    let displaced = false;
    for (const eye of eyes) {
      // Use one shared gaze direction, with a little convergence toward a nearby pointer.
      const dx = point ? point.x - (720 * .82 + eye.centerX * .18) : 0;
      const dy = point ? point.y - 386 : 0;
      const distance = Math.max(150, Math.hypot(dx, dy));
      const x = point ? 18 * dx / distance : idleX;
      const y = point ? 7.5 * dy / distance : idleY;
      const speed = Math.abs(x - eye.x) + Math.abs(y - eye.y) > 5 ? 27 : 52;
      const amount = 1 - Math.exp(-delta / speed);
      eye.x += (x - eye.x) * amount;
      eye.y += (y - eye.y) * amount;
      moving ||= Math.abs(x - eye.x) + Math.abs(y - eye.y) > .045;
      displaced ||= Math.abs(eye.x) + Math.abs(eye.y) > .065;
      eye.iris.setAttribute('transform', 'translate(' + eye.x.toFixed(2) + ' ' + eye.y.toFixed(2) + ')');
    }

    portrait.classList.toggle('is-tracking', Boolean(pointer || displaced));

    if (moving) schedule();
    else previous = 0;
  }

  function schedule() {
    if (active && !frame) frame = requestAnimationFrame(animate);
  }

  function release() {
    pointer = point = undefined;
    idleX = idleY = 0;
    schedule();
  }

  function glance() {
    if (!pointer) {
      idleX = (Math.random() - .5) * 3;
      idleY = (Math.random() - .5) * 1.4;
      schedule();
    }
    idleTimer = setTimeout(glance, 1450 + Math.random() * 1750);
  }

  function sync() {
    const enabled = imageReady && onscreen && !reduced.matches && !document.hidden;
    if (enabled === active) return;
    active = enabled;
    if (active) {
      idleTimer = setTimeout(glance, 1300);
      return;
    }
    clearTimeout(idleTimer);
    cancelAnimationFrame(frame);
    frame = previous = 0;
    release();
    portrait.classList.remove('is-tracking');
    for (const eye of eyes) {
      eye.x = eye.y = 0;
      eye.iris.removeAttribute('transform');
    }
  }

  function reposition() {
    if (!pointer) return;
    recalculate = true;
    schedule();
  }

  new IntersectionObserver(([entry]) => {
    onscreen = entry.isIntersecting;
    sync();
  }).observe(portrait);
  window.sodicomPortraitReady.then(ready => {
    imageReady = ready;
    sync();
  });
  window.addEventListener('pointermove', event => {
    if (!active || event.pointerType !== 'mouse' || !mouse.matches) return;
    pointer = { x: event.clientX, y: event.clientY };
    reposition();
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', release);
  window.addEventListener('blur', release);
  window.addEventListener('resize', reposition, { passive: true });
  window.addEventListener('scroll', reposition, { passive: true });
  document.addEventListener('visibilitychange', sync);
  mouse.addEventListener('change', release);
  reduced.addEventListener('change', sync);
})();
