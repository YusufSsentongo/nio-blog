(() => {
  const actions = document.querySelector('.share-actions');
  if (!actions) return;
  const button = actions.querySelector('.share-article');
  const status = actions.querySelector('.share-status');
  const manual = actions.querySelector('.share-manual');
  const input = manual.querySelector('input');
  const canonical = document.querySelector('link[rel="canonical"]');
  const title = document.querySelector('.article h1');
  const url = canonical ? canonical.href : location.origin + location.pathname;
  input.value = url;
  actions.hidden = false;

  const legacyCopy = text => {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.cssText = 'position:fixed;left:-9999px;top:0';
    document.body.appendChild(field);
    field.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch (error) {}
    field.remove();
    button.focus({ preventScroll: true });
    return copied;
  };

  button.addEventListener('click', async () => {
    status.textContent = '';
    manual.hidden = true;
    if (navigator.share) {
      try {
        await navigator.share({ title: title ? title.textContent.trim() : document.title, url });
        return;
      } catch (error) {
        if (error && error.name === 'AbortError') return;
      }
    }
    let copied = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
        copied = true;
      } else copied = legacyCopy(url);
    } catch (error) { copied = legacyCopy(url); }
    if (copied) {
      status.textContent = 'Link copied';
    } else {
      status.textContent = 'Copying is unavailable. Select the link below.';
      manual.hidden = false;
      input.focus({ preventScroll: true });
      input.select();
    }
  });
})();
