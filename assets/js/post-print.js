(() => {
  const button = document.querySelector('.print-fallback');
  if (!button || typeof window.print !== 'function') return;
  button.addEventListener('click', () => window.print());
  button.hidden = false;
})();
