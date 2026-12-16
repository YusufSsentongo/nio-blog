(() => {
  const key = 'nio-saved-articles-v1';
  const actions = document.querySelector('.bookmark-actions');
  const section = document.querySelector('.saved-articles');
  if (!actions && !section) return;

  const articleButton = actions && actions.querySelector('.bookmark-toggle');
  const articleStatus = actions && actions.querySelector('.bookmark-status');
  const items = section ? Array.from(section.querySelectorAll('.saved-item')) : [];
  const empty = section && section.querySelector('.saved-empty');
  const note = section && section.querySelector('.saved-note');
  const count = section && section.querySelector('.saved-count');
  const status = section && section.querySelector('.saved-status');
  let store;
  try {
    store = window.localStorage;
    const probe = `${key}-probe-${Math.random()}`;
    store.setItem(probe, '1');
    store.removeItem(probe);
  } catch (error) {
    if (section) {
      section.hidden = false;
      empty.hidden = true;
      note.hidden = true;
      status.textContent = 'Bookmarks are unavailable in this browser.';
    }
    return;
  }

  const read = () => {
    const raw = store.getItem(key);
    if (!raw) return [];
    try {
      const data = JSON.parse(raw);
      return Array.isArray(data) ? [...new Set(data.filter(value => typeof value === 'string' && value.startsWith('/') && value.length < 2048))] : [];
    } catch (error) { return []; }
  };
  const render = saved => {
    if (articleButton) articleButton.setAttribute('aria-pressed', String(saved.includes(articleButton.dataset.bookmarkPath)));
    if (section) {
      let visible = 0;
      items.forEach(item => {
        const selected = saved.includes(item.dataset.savedPath);
        item.hidden = !selected;
        if (selected) visible++;
      });
      empty.hidden = visible > 0;
      count.textContent = `${visible} ${visible === 1 ? 'article' : 'articles'}`;
    }
  };
  const change = (path, removeOnly) => {
    try {
      const saved = read();
      const exists = saved.includes(path);
      const next = exists ? saved.filter(item => item !== path) : (removeOnly ? saved : [...saved, path]);
      store.setItem(key, JSON.stringify(next));
      render(next);
      const message = exists ? 'Removed from saved articles.' : 'Saved on this device.';
      if (articleStatus) articleStatus.textContent = message;
      if (status) status.textContent = message;
      return true;
    } catch (error) {
      if (articleStatus) articleStatus.textContent = 'Could not update bookmarks in this browser.';
      if (status) status.textContent = 'Could not update bookmarks in this browser.';
      return false;
    }
  };
  try { render(read()); } catch (error) {
    if (section) {
      section.hidden = false;
      empty.hidden = true;
      note.hidden = true;
      status.textContent = 'Bookmarks are unavailable in this browser.';
    }
    return;
  }
  if (actions) actions.hidden = false;
  if (section) section.hidden = false;
  if (articleButton) articleButton.addEventListener('click', () => change(articleButton.dataset.bookmarkPath, false));
  items.forEach(item => {
    const button = item.querySelector('.saved-remove');
    button.addEventListener('click', () => {
      if (change(button.dataset.bookmarkPath, true)) section.querySelector('#saved-heading').focus({preventScroll:true});
    });
  });
  window.addEventListener('storage', event => {
    if (event.key !== key && event.key !== null) return;
    try { render(read()); } catch (error) {}
  });
})();
