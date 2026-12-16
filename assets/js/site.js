(() => {
  const topicDropdown = document.querySelector('.topic-dropdown');
  if (topicDropdown) {
    document.addEventListener('click', (event) => {
      if (topicDropdown.open && !topicDropdown.contains(event.target)) topicDropdown.open = false;
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && topicDropdown.open) {
        topicDropdown.open = false;
        topicDropdown.querySelector('summary').focus();
      }
    });
  }

  const topicLinks = Array.from(document.querySelectorAll('[data-topic-target]'));
  const updateTopicSelection = () => {
    const selected = window.location.hash.slice(1);
    topicLinks.forEach((link) => {
      const active = Boolean(selected) && link.dataset.topicTarget === selected;
      if (active) {
        link.classList.add('selected');
        link.setAttribute('aria-current', 'true');
      } else {
        link.classList.remove('selected');
        link.removeAttribute('aria-current');
      }
    });
  };
  if (topicLinks.length) {
    updateTopicSelection();
    window.addEventListener('hashchange', updateTopicSelection);
  }

  const form = document.querySelector('.writing-search');
  const input = document.getElementById('writing-search-input');
  const clear = document.getElementById('writing-search-clear');
  const sort = document.getElementById('writing-sort');
  const status = document.getElementById('writing-search-status');
  const list = document.getElementById('writing-list');
  const noResults = document.querySelector('.search-no-results');
  if (!form || !input || !list || !status || !noResults) return;

  const articles = Array.from(list.querySelectorAll('.post[data-search]'));
  const initialOrder = new Map(articles.map((article, index) => [article, index]));
  form.hidden = false;
  const runSearch = () => {
    const query = input.value.trim().toLocaleLowerCase();
    const visibleArticles = [];
    articles.forEach((article) => {
      const match = !query || article.dataset.search.toLocaleLowerCase().includes(query);
      article.hidden = !match;
      if (match) visibleArticles.push(article);
    });
    const direction = sort && sort.value === 'oldest' ? 1 : -1;
    visibleArticles.sort((a, b) => {
      const dateA = Date.parse(a.querySelector('time').dateTime);
      const dateB = Date.parse(b.querySelector('time').dateTime);
      return direction * (dateA - dateB) || initialOrder.get(a) - initialOrder.get(b);
    });
    visibleArticles.forEach((article) => list.appendChild(article));
    noResults.hidden = visibleArticles.length !== 0;
    const noun = visibleArticles.length === 1 ? 'story' : 'stories';
    status.textContent = query ? `${visibleArticles.length} ${noun} found.` : `${visibleArticles.length} ${noun} available.`;
  };
  input.addEventListener('input', runSearch);
  if (sort) sort.addEventListener('change', runSearch);
  clear.addEventListener('click', () => {
    input.value = '';
    runSearch();
    input.focus();
  });
  runSearch();
})();
