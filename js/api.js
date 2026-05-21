const API = {
  async fetchNews(category = 'general', query = '') {
    try {
      let newsUrl;
      if (query) {
        newsUrl = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&pageSize=10&apiKey=${CONFIG.API_KEY}`;
      } else {
        newsUrl = `https://newsapi.org/v2/top-headlines?category=${category}&pageSize=10&country=us&apiKey=${CONFIG.API_KEY}`;
      }
      const proxyUrl = `https://corsproxy.io/?${encodeURIComponent(newsUrl)}`;
      const response = await fetch(proxyUrl);
      const data = await response.json();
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
