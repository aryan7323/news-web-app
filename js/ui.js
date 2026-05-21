// ============================================================
//  ui.js  –  DOM rendering helpers
// ============================================================

const CATEGORY_EMOJI = {
  general: '📰', technology: '💻', business: '💼',
  sports: '⚽', health: '🏥', science: '🔬', entertainment: '🎬'
};

const UI = {

  // Render hero card from first article
  renderHero(article) {
    const el = (id) => document.getElementById(id);
    el('heroImg').src    = article.urlToImage || CONFIG.FALLBACK_IMG;
    el('heroImg').alt    = article.title;
    el('heroTag').textContent  = article.source?.name || 'Top Story';
    el('heroTitle').textContent = article.title || 'No title';
    el('heroDesc').textContent  = article.description || '';
    el('heroLink').href         = article.url || '#';

    // Click hero → open modal
    const card = document.getElementById('heroCard');
    card.onclick = () => UI.openModal(article);
  },

  // Render the scrolling ticker
  renderTicker(articles) {
    const track = document.getElementById('tickerTrack');
    const headlines = articles.slice(0, 10).map(a => a.title).join('   ·   ');
    track.textContent = headlines || 'No headlines available';
  },

  // Render article cards into the grid
  renderCards(articles, append = false) {
    const grid = document.getElementById('newsGrid');
    if (!append) grid.innerHTML = '';

    articles.forEach((article, i) => {
      if (!article.title || article.title === '[Removed]') return;

      const card = document.createElement('article');
      card.className = 'news-card';
      card.style.animationDelay = `${(i % 10) * 0.04}s`;

      const cat  = APP.currentCategory;
      const emoji = CATEGORY_EMOJI[cat] || '📰';
      const imgHTML = article.urlToImage
        ? `<img src="${UI._esc(article.urlToImage)}" alt="${UI._esc(article.title)}"
             onerror="this.parentElement.innerHTML='<div class=\'card-img-placeholder\'>${emoji}</div>'">`
        : `<div class="card-img-placeholder">${emoji}</div>`;

      const timeStr = article.publishedAt
        ? UI.timeAgo(new Date(article.publishedAt))
        : '';

      card.innerHTML = `
        <div class="card-img-wrap">${imgHTML}</div>
        <div class="card-body">
          <span class="card-tag">${UI._esc(article.source?.name || cat)}</span>
          <h3 class="card-title">${UI._esc(article.title)}</h3>
          <p class="card-desc">${UI._esc(article.description || '')}</p>
          <div class="card-meta">
            <span class="card-source">${UI._esc(article.source?.name || 'Unknown')}</span>
            <span class="dot">·</span>
            <span>${timeStr}</span>
          </div>
        </div>
      `;
      card.addEventListener('click', () => UI.openModal(article));
      grid.appendChild(card);
    });
  },

  // Open article modal
  openModal(article) {
    const overlay = document.getElementById('modalOverlay');
    document.getElementById('modalImg').src       = article.urlToImage || CONFIG.FALLBACK_IMG;
    document.getElementById('modalTag').textContent   = article.source?.name || 'News';
    document.getElementById('modalTitle').textContent  = article.title || '';
    document.getElementById('modalDesc').textContent   = article.description || article.content || 'No description available.';
    document.getElementById('modalLink').href          = article.url || '#';

    const date = article.publishedAt
      ? new Date(article.publishedAt).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })
      : '';
    const author = article.author ? `By ${article.author}  ·  ` : '';
    document.getElementById('modalMeta').textContent = `${author}${date}`;

    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  },

  closeModal() {
    document.getElementById('modalOverlay').classList.remove('open');
    document.body.style.overflow = '';
  },

  showLoader()  { document.getElementById('loader').style.display = 'block'; },
  hideLoader()  { document.getElementById('loader').style.display = 'none'; },

  showError(msg) {
    document.getElementById('errorBox').style.display = 'block';
    document.getElementById('errorMsg').textContent = msg;
    UI.hideLoader();
  },
  hideError() { document.getElementById('errorBox').style.display = 'none'; },

  updateSectionTitle(cat, total) {
    const titles = { general:'Top Stories', technology:'Technology', business:'Business',
                     sports:'Sports', health:'Health', science:'Science', entertainment:'Entertainment' };
    document.getElementById('sectionTitle').textContent  = titles[cat] || cat;
    document.getElementById('articleCount').textContent = total ? `${total} articles` : '';
  },

  // Helpers
  _esc(str = '') {
    return String(str)
      .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
      .replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  },

  timeAgo(date) {
    const secs = Math.floor((Date.now() - date) / 1000);
    if (secs < 60)   return `${secs}s ago`;
    if (secs < 3600) return `${Math.floor(secs/60)}m ago`;
    if (secs < 86400)return `${Math.floor(secs/3600)}h ago`;
    return `${Math.floor(secs/86400)}d ago`;
  }

};
