(() => {
  const root = document.documentElement;
  const widget = document.getElementById('reading-settings');
  const panel = document.getElementById('settings-panel');
  const toggle = widget.querySelector('.settings-toggle');
  const theme = document.getElementById('settings-theme');
  const size = document.getElementById('settings-size');
  const lineSpacing = document.getElementById('settings-line-spacing');
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const get = (key) => { try { return localStorage.getItem(key); } catch (e) { return null; } };
  const save = (key, value) => { try { localStorage.setItem(key, value); } catch (e) {} };
  const remove = (key) => { try { localStorage.removeItem(key); } catch (e) {} };
  const themes = Array.from(theme.options, option => option.value);
  theme.value = themes.includes(get('nio-theme')) ? get('nio-theme') : 'system';
  size.value = ['small', 'normal', 'large', 'extra-large'].includes(get('nio-text-size')) ? get('nio-text-size') : 'normal';
  lineSpacing.value = ['compact', 'comfortable', 'spacious'].includes(get('nio-line-spacing')) ? get('nio-line-spacing') : 'comfortable';
  const apply = () => {
    root.dataset.theme = theme.value === 'system' ? (systemTheme.matches ? 'dark' : 'light') : theme.value;
    root.dataset.textSize = size.value;
    root.dataset.lineSpacing = lineSpacing.value;
  };
  const close = () => { panel.hidden = true; toggle.setAttribute('aria-expanded', 'false'); };
  toggle.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    toggle.setAttribute('aria-expanded', String(!panel.hidden));
  });
  theme.addEventListener('change', () => { save('nio-theme', theme.value); apply(); });
  size.addEventListener('change', () => { save('nio-text-size', size.value); apply(); });
  lineSpacing.addEventListener('change', () => { save('nio-line-spacing', lineSpacing.value); apply(); });
  widget.querySelector('.settings-reset').addEventListener('click', () => {
    remove('nio-theme'); remove('nio-text-size'); remove('nio-line-spacing');
    theme.value = 'system'; size.value = 'normal'; lineSpacing.value = 'comfortable'; apply();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !panel.hidden) { close(); toggle.focus(); }
  });
  document.addEventListener('click', (event) => { if (!widget.contains(event.target)) close(); });
  if (systemTheme.addEventListener) systemTheme.addEventListener('change', () => { if (theme.value === 'system') apply(); });
  else if (systemTheme.addListener) systemTheme.addListener(() => { if (theme.value === 'system') apply(); });
  apply(); widget.hidden = false;
})();
