(() => {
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
  const status = document.getElementById('writing-search-status');
  const list = document.getElementById('writing-list');
  const noResults = document.querySelector('.search-no-results');
  if (!form || !input || !list || !status || !noResults) return;

  const articles = Array.from(list.querySelectorAll('.post[data-search]'));
  form.hidden = false;
  const runSearch = () => {
    const query = input.value.trim().toLocaleLowerCase();
    let visible = 0;
    articles.forEach((article) => {
      const match = !query || article.dataset.search.toLocaleLowerCase().includes(query);
      article.hidden = !match;
      if (match) visible += 1;
    });
    noResults.hidden = visible !== 0;
    const noun = visible === 1 ? 'story' : 'stories';
    status.textContent = query ? `${visible} ${noun} found.` : `${visible} ${noun} available.`;
  };
  input.addEventListener('input', runSearch);
  clear.addEventListener('click', () => {
    input.value = '';
    runSearch();
    input.focus();
  });
  runSearch();
})();
