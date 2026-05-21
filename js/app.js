document.addEventListener('DOMContentLoaded', () => {
  let currentCategory = 'general';
  let currentQuery = '';

  const loadNews = async (category = 'general', query = '') => {
    UI.showLoader();
    try {
      const articles = await API.fetchNews(category, query);
      UI.renderArticles(articles);
    } catch (error) {
      UI.showError(error.message);
    }
  };

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.dataset.category;
      currentQuery = '';
      loadNews(currentCategory);
    });
  });

  const searchInput = document.querySelector('#search-input');
  const searchBtn = document.querySelector('#search-btn');

  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      currentQuery = searchInput.value.trim();
      if (currentQuery) loadNews('general', currentQuery);
    });
  }

  if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        currentQuery = searchInput.value.trim();
        if (currentQuery) loadNews('general', currentQuery);
      }
    });
  }

  loadNews(currentCategory);
});
