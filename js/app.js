// ============================================================
//  app.js  –  Main application logic
// ============================================================

const APP = {
  currentCategory: CONFIG.DEFAULT_CATEGORY,
  currentQuery:    '',
  articles:        [],

  async init() {
    APP.bindEvents();
    await APP.loadNews(CONFIG.DEFAULT_CATEGORY);
  },

  bindEvents() {
    // Category buttons
    document.querySelectorAll('.cat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        APP.currentCategory = btn.dataset.cat;
        APP.currentQuery    = '';
        document.getElementById('searchInput').value = '';
        APP.loadNews(APP.currentCategory);
      });
    });

    // Search
    const searchBtn   = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    searchBtn.addEventListener('click', APP.doSearch);
    searchInput.addEventListener('keydown', e => { if (e.key === 'Enter') APP.doSearch(); });

    // Modal close
    document.getElementById('modalClose').addEventListener('click', UI.closeModal);
    document.getElementById('modalOverlay').addEventListener('click', e => {
      if (e.target === e.currentTarget) UI.closeModal();
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') UI.closeModal(); });
  },

  async loadNews(category) {
    UI.hideError();
    UI.showLoader();
    document.getElementById('newsGrid').innerHTML = '';

    try {
      const data = await API.getTopHeadlines(category);
      APP.articles = data.articles || [];

      if (APP.articles.length === 0) {
        UI.showError('No articles found for this category.');
        return;
      }

      const validArticles = APP.articles.filter(a => a.title && a.title !== '[Removed]');
      UI.renderHero(validArticles[0]);
      UI.renderTicker(validArticles);
      UI.renderCards(validArticles.slice(1));
      UI.updateSectionTitle(category, data.totalResults);
    } catch (err) {
      console.error('News load error:', err);
      if (err.message.includes('apiKey') || err.message.includes('API key')) {
        UI.showError('Invalid API key. Open js/config.js and paste your key from https://newsapi.org');
      } else {
        UI.showError(err.message || 'Failed to fetch news. Please try again.');
      }
    } finally {
      UI.hideLoader();
    }
  },

  async doSearch() {
    const query = document.getElementById('searchInput').value.trim();
    if (!query) return;

    UI.hideError();
    UI.showLoader();
    document.getElementById('newsGrid').innerHTML = '';
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));

    try {
      const data = await API.searchArticles(query);
      APP.articles = data.articles || [];

      if (APP.articles.length === 0) {
        UI.showError(`No results found for "${query}"`);
        return;
      }

      const valid = APP.articles.filter(a => a.title && a.title !== '[Removed]');
      UI.renderHero(valid[0]);
      UI.renderCards(valid.slice(1));
      document.getElementById('sectionTitle').textContent = `Results for "${query}"`;
      document.getElementById('articleCount').textContent = `${data.totalResults || valid.length} articles`;
    } catch (err) {
      UI.showError(err.message || 'Search failed.');
    } finally {
      UI.hideLoader();
    }
  }

};

// Global retry (called from error box)
function retryFetch() {
  if (APP.currentQuery) {
    APP.doSearch();
  } else {
    APP.loadNews(APP.currentCategory);
  }
}

// Start the app
document.addEventListener('DOMContentLoaded', APP.init);
