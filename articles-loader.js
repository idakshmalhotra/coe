// API Configuration for frontend
const API_URL = 'http://localhost:5000/api';

// Fetch and display articles on homepage
async function loadHomeArticles() {
    const articlesGrid = document.querySelector('.articles-grid');
    if (!articlesGrid) return;
    
    try {
        const response = await fetch(`${API_URL}/articles?status=published&limit=3&page=1`);
        const data = await response.json();
        
        if (data.success && data.articles.length > 0) {
            articlesGrid.innerHTML = data.articles.map(article => `
                <article class="article-card">
                    <div class="article-image">
                        <img src="${article.featuredImage ? 'http://localhost:5000' + article.featuredImage : generatePlaceholder(article.category)}" 
                             alt="${article.title}"
                             onerror="this.src='${generatePlaceholder(article.category)}';">
                        <span class="article-category">${article.category}</span>
                    </div>
                    <div class="article-content">
                        <div class="article-meta">
                            <span class="article-date">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                    <line x1="16" y1="2" x2="16" y2="6"></line>
                                    <line x1="8" y1="2" x2="8" y2="6"></line>
                                    <line x1="3" y1="10" x2="21" y2="10"></line>
                                </svg>
                                ${formatDate(article.publishedAt || article.createdAt)}
                            </span>
                        </div>
                        <h3 class="article-title">${article.title}</h3>
                        <p class="article-excerpt">${article.excerpt}</p>
                        <a href="article.html?slug=${article.slug}" class="article-link">Read more →</a>
                    </div>
                </article>
            `).join('');
        }
    } catch (error) {
        console.error('Failed to load articles:', error);
        // Keep the static fallback articles if API fails
    }
}

// Generate placeholder image
function generatePlaceholder(category) {
    return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='250'%3E%3Crect fill='%232563eb' width='400' height='250'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Inter, sans-serif' font-size='20' font-weight='600' fill='white'%3E${category}%3C/text%3E%3C/svg%3E`;
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Track article view
async function trackArticleView(articleId) {
    try {
        await fetch(`${API_URL}/articles/${articleId}/view`, {
            method: 'POST'
        });
    } catch (error) {
        console.error('Failed to track view:', error);
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadHomeArticles();
});
