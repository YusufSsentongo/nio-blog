(() => {
  const article = document.querySelector('.article > .prose');
  const button = document.querySelector('.continue-reading');
  if (!article || !button) return;
  const header = document.querySelector('.header');
  const key = 'nio-reading-position:' + location.pathname.replace(/\/index\.html$/, '/');
  const clamp = value => Math.max(0, Math.min(1, value));
  let saved = null;
  try {
    const value = JSON.parse(localStorage.getItem(key));
    if (value && value.v === 1 && Number.isInteger(value.index) && value.index >= 0 &&
        Number.isFinite(value.fraction) && value.fraction >= 0 && value.fraction <= 1 &&
        Number.isFinite(value.ratio) && value.ratio >= 0 && value.ratio <= 1) saved = value;
  } catch (e) {}
  let maySave = !saved;
  let dirty = false;
  let timer;
  if (saved) button.hidden = false;
  const headerOffset = () => (header ? header.getBoundingClientRect().height : 0) + 16;
  const markIntent = () => { maySave = true; };
  window.addEventListener('wheel', markIntent, { passive:true });
  window.addEventListener('touchmove', markIntent, { passive:true });
  window.addEventListener('pointerdown', markIntent, { passive:true });
  window.addEventListener('keydown', markIntent);
  const save = () => {
    if (!maySave || !dirty) return;
    dirty = false;
    const rect = article.getBoundingClientRect();
    if (rect.height <= 0) return;
    const offset = headerOffset();
    const ratio = (offset - rect.top) / rect.height;
    try {
      if (rect.bottom <= window.innerHeight + 2 && ratio > 0) {
        localStorage.removeItem(key);
        button.hidden = true;
        return;
      }
      if (ratio < 0.02 || ratio >= 1) return;
      const children = Array.from(article.children);
      const index = children.findIndex(child => {
        const r = child.getBoundingClientRect();
        return r.height > 0 && r.bottom > offset;
      });
      if (index < 0) return;
      const selected = children[index].getBoundingClientRect();
      localStorage.setItem(key, JSON.stringify({v:1, index, fraction:clamp((offset - selected.top) / selected.height), ratio:clamp(ratio)}));
    } catch (e) {}
  };
  window.addEventListener('scroll', () => {
    if (!maySave) return;
    dirty = true;
    clearTimeout(timer);
    timer = setTimeout(save, 250);
  }, { passive:true });
  window.addEventListener('pagehide', save);
  document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });
  button.addEventListener('click', () => {
    if (!saved) return;
    maySave = true;
    button.hidden = true;
    const children = Array.from(article.children);
    const target = children[saved.index];
    const rect = article.getBoundingClientRect();
    let point = rect.top + window.scrollY + rect.height * saved.ratio;
    if (target) {
      const item = target.getBoundingClientRect();
      if (item.height > 0) {
        point = item.top + window.scrollY + item.height * saved.fraction;
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({preventScroll:true});
      }
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({top:Math.max(0, point - headerOffset()), behavior:reduce ? 'instant' : 'smooth'});
  });
})();
