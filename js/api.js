const API = {
  async fetchNews(category = 'general', query = '') {
    try {
      const feed = CONFIG.FEEDS[category] || CONFIG.FEEDS.general;
      const url = `${CONFIG.RSS_URL}${encodeURIComponent(feed)}&count=${CONFIG.PAGE_SIZE}`;
      const response = await fetch(url);
      const data = await response.json();
      if (data.status !== 'ok') throw new Error('Failed to fetch news');
      return data.items.map(item => ({
        title: item.title,
        description: item.description?.replace(/<[^>]*>/g, ''),
        url: item.link,
        urlToImage: item.enclosure?.link || item.thumbnail || CONFIG.FALLBACK_IMG,
        publishedAt: item.pubDate,
        source: { name: data.feed?.title || 'BBC News' },
      }));
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  },
};
