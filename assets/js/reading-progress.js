(() => {
  const article = document.querySelector('.article > .prose');
  const fill = document.querySelector('.reading-progress-fill');
  if (!article || !fill) return;
  const header = document.querySelector('.header');
  let scheduled = false;
  const update = () => {
    scheduled = false;
    const rect = article.getBoundingClientRect();
    const start = rect.top + window.scrollY;
    const end = rect.bottom + window.scrollY;
    const headerHeight = header ? header.getBoundingClientRect().height : 0;
    const range = end - window.innerHeight - start + headerHeight;
    const position = window.scrollY + headerHeight - start;
    const amount = range > 0 ? position / range : (window.scrollY + window.innerHeight >= end ? 1 : 0);
    fill.style.transform = `scaleX(${Math.max(0, Math.min(1, amount))})`;
  };
  const schedule = () => {
    if (!scheduled) { scheduled = true; window.requestAnimationFrame(update); }
  };
  window.addEventListener('scroll', schedule, { passive:true });
  window.addEventListener('resize', schedule);
  window.addEventListener('load', schedule);
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(schedule);
    observer.observe(article);
    if (header) observer.observe(header);
  }
  schedule();
})();
