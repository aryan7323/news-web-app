const APP = { currentCategory: 'general' };

document.addEventListener('DOMContentLoaded', () => {
  const loadNews = async (category = 'general', query = '') => {
    UI.hideError();
    UI.showLoader();
    try {
      const articles = await API.fetchNews(category, query);
      UI.hideLoader();
      if (articles.length > 0) {
        UI.renderHero(articles[0]);
        UI.renderTicker(articles);
        UI.renderCards(articles.slice(1));
        UI.updateSectionTitle(category, articles.length);
      }
    } catch (error) {
      UI.showError(error.message);
    }
  };

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      APP.currentCategory = btn.dataset.category;
      loadNews(APP.currentCategory);
    });
  });

  const searchInput = document.querySelector('#search-input');
  const searchBtn = document.querySelector('#search-btn');
  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      const q = searchInput.value.trim();
      if (q) loadNews('general', q);
    });
  }
  if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        const q = searchInput.value.trim();
        if (q) loadNews('general', q);
      }
    });
  }

  loadNews(APP.currentCategory);
});
