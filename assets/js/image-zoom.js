(() => {
  const overlay = document.getElementById('image-zoom');
  if (!overlay) return;
  const content = overlay.querySelector('.image-zoom-content');
  const closeButton = overlay.querySelector('.image-zoom-close');
  let returnFocus = null;

  const close = () => {
    if (overlay.hidden) return;
    overlay.hidden = true;
    content.replaceChildren();
    if (returnFocus && returnFocus.isConnected) returnFocus.focus();
    returnFocus = null;
  };

  document.querySelectorAll('.article .prose img').forEach((image) => {
    // Do not take over images which already participate in a link or picture source.
    if (image.closest('a, button, picture')) return;
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'image-zoom-trigger';
    trigger.setAttribute('aria-label', image.alt ? `View larger image: ${image.alt}` : 'View larger image');
    trigger.title = 'View larger image';
    image.before(trigger);
    trigger.append(image);
    trigger.addEventListener('click', () => {
      returnFocus = trigger;
      const preview = image.cloneNode(false);
      preview.removeAttribute('width');
      preview.removeAttribute('height');
      preview.classList.add('image-zoom-preview');
      content.replaceChildren(preview);
      overlay.hidden = false;
      closeButton.focus();
    });
  });

  closeButton.addEventListener('click', close);
  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) close();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !overlay.hidden) {
      event.preventDefault();
      close();
    }
  });
})();
