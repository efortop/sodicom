(() => {
  const dialog = document.querySelector('.template-dialog');
  const frame = dialog.querySelector('iframe');
  const title = dialog.querySelector('h2');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let opener;

  if (typeof dialog.showModal !== 'function') return;

  function updateTitle() {
    const label = window.sodicomText('previewTitle');
    const name = opener?.closest('.template-card').querySelector('h3').textContent.trim();
    title.textContent = name ?? label;
    frame.title = name ? label + ' · ' + name : label;
  }

  for (const link of document.querySelectorAll('.template-preview-link')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      updateTitle();
      frame.src = link.href;
      dialog.showModal();
    });
  }

  async function dismiss(event) {
    event.preventDefault();
    if (dialog.classList.contains('is-closing')) return;
    if (!reducedMotion.matches) {
      dialog.classList.add('is-closing');
      const animations = dialog.getAnimations().filter(animation => animation.animationName === 'close-preview');
      await Promise.allSettled(animations.map(animation => animation.finished));
    }
    if (dialog.open) dialog.close();
  }

  dialog.addEventListener('cancel', dismiss);
  dialog.querySelector('form').addEventListener('submit', dismiss);
  dialog.addEventListener('close', () => {
    dialog.classList.remove('is-closing');
    frame.removeAttribute('src');
    opener?.focus();
    opener = undefined;
    updateTitle();
  });
  document.addEventListener('sodicom:languagechange', updateTitle);
  updateTitle();
})();
