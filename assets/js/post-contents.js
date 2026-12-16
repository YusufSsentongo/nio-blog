(() => {
  const contents = document.querySelector('.post-contents');
  const prose = document.querySelector('.article > .prose');
  if (!contents || !prose) return;
  const list = contents.querySelector('ul');
  const headings = Array.from(prose.querySelectorAll('h2')).filter(heading => heading.textContent.trim());
  if (!headings.length) return;
  headings.forEach((heading, index) => {
    if (!heading.id || document.getElementById(heading.id) !== heading) {
      let id = `section-${index + 1}`;
      let suffix = 2;
      while (document.getElementById(id)) id = `section-${index + 1}-${suffix++}`;
      heading.id = id;
    }
    if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1');
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.textContent = heading.textContent.trim();
    link.setAttribute('href', `#${encodeURIComponent(heading.id)}`);
    item.appendChild(link);
    list.appendChild(item);
  });
  const header = document.querySelector('.header');
  const updateOffset = () => {
    if (header) document.documentElement.style.setProperty('--contents-header-height', `${header.getBoundingClientRect().height}px`);
  };
  updateOffset();
  window.addEventListener('resize', updateOffset);
  if (header && 'ResizeObserver' in window) new ResizeObserver(updateOffset).observe(header);
  contents.hidden = false;
})();
