(() => {
  const canvas = document.querySelector('.snowfall');
  const context = canvas.getContext('2d');
  if (!context) return;

  const toggle = document.querySelector('.motion-toggle');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const storageKey = 'sodicom-background-paused';
  let paused = false;
  try {
    paused = sessionStorage.getItem(storageKey) === 'true';
  } catch {
    // The toggle still works when browser storage is unavailable.
  }

  const crystal = document.createElement('canvas');
  crystal.width = crystal.height = 48;
  const brush = crystal.getContext('2d');
  brush.translate(24, 24);
  brush.strokeStyle = '#e8efff';
  brush.lineWidth = 1.8;
  brush.lineCap = 'round';
  for (let arm = 0; arm < 6; arm++) {
    brush.beginPath();
    brush.moveTo(0, 0);
    brush.lineTo(0, -19);
    brush.moveTo(-4, -15);
    brush.lineTo(0, -11);
    brush.lineTo(4, -15);
    brush.stroke();
    brush.rotate(Math.PI / 3);
  }

  let flakes = [];
  let width = 0;
  let height = 0;
  let ratio = 1;
  let frame = 0;
  let previous = 0;

  function makeFlake(scatter) {
    const depth = Math.random();
    return {
      x: Math.random() * width,
      y: scatter ? Math.random() * height : -16 - Math.random() * 48,
      speed: 17 + depth * 38,
      size: 2 + depth ** 1.7 * 14,
      opacity: 0.15 + depth * 0.27,
      angle: Math.random() * 2 * Math.PI,
      drift: 5 + depth * 10,
      phase: Math.random() * 2 * Math.PI,
    };
  }

  function draw(seconds) {
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);
    for (let index = 0; index < flakes.length; index++) {
      let flake = flakes[index];
      flake.y += flake.speed * seconds;
      flake.phase += seconds * 0.52;
      flake.angle += seconds * 0.12;
      if (flake.y > height + flake.size) {
        flake = flakes[index] = makeFlake(false);
      }
      const x = flake.x + Math.sin(flake.phase) * flake.drift;
      context.globalAlpha = flake.opacity;
      if (flake.size < 5) {
        context.fillStyle = '#dce7f9';
        context.beginPath();
        context.arc(x, flake.y, flake.size * 0.27, 0, Math.PI * 2);
        context.fill();
      } else {
        context.save();
        context.translate(x, flake.y);
        context.rotate(flake.angle);
        context.drawImage(crystal, -flake.size / 2, -flake.size / 2, flake.size, flake.size);
        context.restore();
      }
    }
    context.globalAlpha = 1;
  }

  function animate(time) {
    frame = 0;
    if (paused || reduced.matches || document.hidden) return;
    if (!previous || time - previous >= 32) {
      draw(previous ? Math.min(0.05, (time - previous) / 1000) : 0);
      previous = time;
    }
    frame = requestAnimationFrame(animate);
  }

  function updateMotion() {
    cancelAnimationFrame(frame);
    frame = previous = 0;
    toggle.hidden = reduced.matches;
    toggle.dataset.i18n = paused ? 'resumeSnow' : 'pauseSnow';
    updateLabel();
    if (!paused && !reduced.matches && !document.hidden) frame = requestAnimationFrame(animate);
  }

  function updateLabel() {
    toggle.textContent = window.sodicomText(toggle.dataset.i18n);
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    ratio = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(1400000 / (width * height)));
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    const count = Math.max(30, Math.min(125, Math.round(width * height / 8800)));
    flakes = Array.from({ length: count }, () => makeFlake(true));
    draw(0);
  }

  toggle.addEventListener('click', () => {
    paused = !paused;
    try {
      sessionStorage.setItem(storageKey, String(paused));
    } catch {
      // The current page still remembers the selected state.
    }
    updateMotion();
  });
  reduced.addEventListener('change', updateMotion);
  document.addEventListener('sodicom:languagechange', updateLabel);
  document.addEventListener('visibilitychange', updateMotion);
  window.addEventListener('resize', resize, { passive: true });
  resize();
  updateMotion();
})();
