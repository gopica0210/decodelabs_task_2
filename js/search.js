/**
 * BookNest — Search & Filter Module
 */

const Search = {
  currentCategory: 'all',
  currentSort: 'default',
  searchQuery: '',
  books: [],

  async loadBooks() {
    if (this.books.length) return this.books;
    try {
      const response = await apiRequest('/books');
      this.books = Array.isArray(response) ? response : [];
      return this.books;
    } catch (error) {
      console.error('Unable to load books for search:', error);
      this.books = [];
      return this.books;
    }
  },

  async fetchBooks() {
    await this.loadBooks();
    if (this.searchQuery) {
      const response = await apiRequest(`/books/search?q=${encodeURIComponent(this.searchQuery)}`);
      return Array.isArray(response) ? response : [];
    }
    if (this.currentCategory !== 'all') {
      const response = await apiRequest(`/books/category/${encodeURIComponent(this.currentCategory)}`);
      return Array.isArray(response) ? response : [];
    }
    return this.books;
  },

  async filterBooks() {
    const books = await this.fetchBooks();
    let result = [...books];

    switch (this.currentSort) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'title':
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        break;
    }

    return result;
  },

  async render() {
    const container = document.querySelector('#books-grid');
    const countEl = document.querySelector('#results-count');
    if (!container) return;

    const books = await this.filterBooks();

    if (countEl) {
      countEl.textContent = `${books.length} book${books.length !== 1 ? 's' : ''} found`;
    }

    if (books.length === 0) {
      container.innerHTML = `
        <div class="no-results">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <h3>No books found</h3>
          <p>Try adjusting your search or filter criteria.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = books.map(book => BookNest.renderBookCard(book)).join('');
  },

  async setCategory(category) {
    this.currentCategory = category;
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.category === category);
    });
    await this.render();
  },

  async initBooksPage() {
    const container = document.querySelector('#books-grid');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const categoryParam = params.get('category');
    const searchParam = params.get('search');

    if (categoryParam) {
      this.currentCategory = categoryParam;
    }
    if (searchParam) {
      this.searchQuery = searchParam;
      const searchInput = document.querySelector('#books-search');
      if (searchInput) searchInput.value = searchParam;
    }

    await this.loadBooks();
    this.renderFilters();
    await this.render();

    const searchInput = document.querySelector('#books-search');
    if (searchInput) {
      let debounce;
      searchInput.addEventListener('input', (e) => {
        clearTimeout(debounce);
        debounce = setTimeout(() => {
          this.searchQuery = e.target.value.trim();
          void this.render();
        }, 300);
      });
    }

    const sortSelect = document.querySelector('#sort-select');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        this.currentSort = e.target.value;
        void this.render();
      });
    }

    document.addEventListener('click', (e) => {
      const filterBtn = e.target.closest('.filter-btn');
      if (filterBtn) {
        void this.setCategory(filterBtn.dataset.category);
      }
    });
  },

  renderFilters() {
    const filterGroup = document.querySelector('#category-filters');
    if (!filterGroup) return;

    const categories = [...new Set(this.books.map(book => book.category))].sort();
    filterGroup.innerHTML = `
      <button class="filter-btn ${this.currentCategory === 'all' ? 'active' : ''}" data-category="all">All</button>
      ${categories.map(cat => `
        <button class="filter-btn ${this.currentCategory === cat ? 'active' : ''}" data-category="${cat}">${cat}</button>
      `).join('')}
    `;
  },

  initNavSearch() {
    const navSearchInputs = document.querySelectorAll('.nav-search input, .hero-search input');
    navSearchInputs.forEach(input => {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const query = input.value.trim();
          if (query) {
            window.location.href = `books.html?search=${encodeURIComponent(query)}`;
          } else {
            window.location.href = 'books.html';
          }
        }
      });
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  void Search.initBooksPage();
  Search.initNavSearch();
});
