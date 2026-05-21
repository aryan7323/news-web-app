const API = {
  async fetchNews(category = 'general', query = '') {
    try {
      let url;
      const topicMap = {
        general: 'breaking-news', tech: 'technology',
        business: 'business', sports: 'sports',
        health: 'health', science: 'science', entertainment: 'entertainment'
      };
      if (query) {
        url = `${CONFIG.BASE_URL}/search?q=${encodeURIComponent(query)}&lang=en&max=${CONFIG.PAGE_SIZE}&apikey=${CONFIG.API_KEY}`;
      } else {
        const topic = topicMap[category] || 'breaking-news';
        url = `${CONFIG.BASE_URL}/top-headlines?topic=${topic}&lang=en&max=${CONFIG.PAGE_SIZE}&apikey=${CONFIG.API_KEY}`;
      }
      const response = await fetch(url, {
        headers: { 'Accept': 'application/json' }
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.errors?.[0] || 'Failed to fetch');
      return data.articles.map(a => ({
        title: a.title,
        description: a.description,
        url: a.url,
        urlToImage: a.image,
        publishedAt: a.publishedAt,
        source: { name: a.source?.name || 'Unknown' },
      }));
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  },
};
/* updated */
