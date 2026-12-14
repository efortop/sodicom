(() => {
  const header = document.querySelector('.site-header');
  const trail = document.querySelector('.section-trail');
  const current = trail.querySelector('[aria-current]');
  const sections = [...document.querySelectorAll('main > section[id]')];
  const links = [...header.querySelectorAll('.main-nav a, .header-contact')];
  let frame = 0;

  function update() {
    frame = 0;
    const threshold = header.offsetHeight + 64;
    let active;
    for (const section of sections) {
      if (section.getBoundingClientRect().top > threshold) break;
      active = section;
    }
    if (active && scrollY + innerHeight >= document.documentElement.scrollHeight - 2) {
      active = sections.at(-1);
    }
    trail.hidden = !active;
    if (active) {
      const name = window.sodicomText(active.id);
      if (current.textContent !== name) current.textContent = name;
    }
    for (const link of links) {
      if (active && link.hash === '#' + active.id) {
        if (!link.hasAttribute('aria-current')) link.setAttribute('aria-current', 'location');
      } else if (link.hasAttribute('aria-current')) {
        link.removeAttribute('aria-current');
      }
    }
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  document.addEventListener('sodicom:languagechange', schedule);
  update();
})();
