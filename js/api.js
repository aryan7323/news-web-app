// ============================================================
//  api.js  –  NewsAPI fetch helpers
// ============================================================

const API = {

  // Fetch top headlines by category
  async getTopHeadlines(category = CONFIG.DEFAULT_CATEGORY, page = 1) {
    const url = `${CONFIG.BASE_URL}/top-headlines?country=${CONFIG.DEFAULT_COUNTRY}&category=${category}&pageSize=${CONFIG.PAGE_SIZE}&page=${page}&apiKey=${CONFIG.API_KEY}`;
    return await API._fetch(url);
  },

  // Search articles by keyword
  async searchArticles(query, page = 1) {
    const url = `${CONFIG.BASE_URL}/everything?q=${encodeURIComponent(query)}&pageSize=${CONFIG.PAGE_SIZE}&page=${page}&sortBy=publishedAt&language=en&apiKey=${CONFIG.API_KEY}`;
    return await API._fetch(url);
  },

  // Internal fetch with error handling
  async _fetch(url) {
    const res = await fetch(url);
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || `HTTP ${res.status}`);
    }
    const data = await res.json();
    if (data.status === 'error') throw new Error(data.message);
    return data;
  }

};
