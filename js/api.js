const API = {
  async fetchNews(category = 'general', query = '') {
    try {
      let newsUrl;
      if (query) {
        newsUrl = `${CONFIG.BASE_URL}/everything?q=${encodeURIComponent(query)}&pageSize=${CONFIG.PAGE_SIZE}&apiKey=${CONFIG.API_KEY}`;
      } else {
        newsUrl = `${CONFIG.BASE_URL}/top-headlines?category=${category}&pageSize=${CONFIG.PAGE_SIZE}&country=us&apiKey=${CONFIG.API_KEY}`;
      }
      const proxyUrl = `${CONFIG.PROXY_URL}${encodeURIComponent(newsUrl)}`;
      const response = await fetch(proxyUrl);
      const raw = await response.json();
      const data = JSON.parse(raw.contents);
      if (data.status !== 'ok') throw new Error(data.message || 'Failed to fetch news');
      return data.articles.map(article => ({
        title: article.title,
        description: article.description,
        url: article.url,
        urlToImage: article.urlToImage,
        publishedAt: article.publishedAt,
        source: { name: article.source?.name || 'Unknown' },
      }));
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  },
};
