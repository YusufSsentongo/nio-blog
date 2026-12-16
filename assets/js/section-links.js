(() => {
  const prose = document.querySelector('.article > .prose');
  if (!prose) return;

  const copyFallback = text => {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.cssText = 'position:fixed;left:-9999px;top:0;';
    document.body.appendChild(field);
    const focused = document.activeElement;
    field.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch (error) {}
    field.remove();
    if (focused && focused.isConnected) focused.focus({preventScroll:true});
    return copied;
  };

  prose.querySelectorAll('h2[id]').forEach(heading => {
    const title = heading.textContent.trim();
    if (!title) return;
    const fragment = '#' + encodeURIComponent(heading.id);
    const link = document.createElement('a');
    link.className = 'section-link';
    link.href = fragment;
    link.setAttribute('aria-label', `Copy link to ${title}`);
    link.title = 'Copy link to this section';
    const status = document.createElement('span');
    status.className = 'section-link-status';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    let timer;
    link.addEventListener('click', async event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const url = location.origin + location.pathname + fragment;
      let copied = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(url);
          copied = true;
        } else copied = copyFallback(url);
      } catch (error) { copied = copyFallback(url); }
      clearTimeout(timer);
      status.textContent = copied ? 'Link copied' : 'Copy the link from your address bar';
      timer = setTimeout(() => { status.textContent = ''; }, 3500);
    });
    heading.append(link, status);
  });
})();
