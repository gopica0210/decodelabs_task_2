/**
 * BookNest — Search & Filter Module
 */

const Search = {
  currentCategory: 'all',
  currentSort: 'default',
  searchQuery: '',

  filterBooks() {
    let books = [...BOOKS_DATA];

    if (this.currentCategory !== 'all') {
      books = books.filter(book => book.category === this.currentCategory);
    }

    if (this.searchQuery) {
      const query = this.searchQuery.toLowerCase();
      books = books.filter(book =>
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.category.toLowerCase().includes(query) ||
        book.description.toLowerCase().includes(query)
      );
    }

    switch (this.currentSort) {
      case 'price-low':
        books.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        books.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        books.sort((a, b) => b.rating - a.rating);
        break;
      case 'title':
        books.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        break;
    }

    return books;
  },

  render() {
    const container = document.querySelector('#books-grid');
    const countEl = document.querySelector('#results-count');
    if (!container) return;

    const books = this.filterBooks();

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

  setCategory(category) {
    this.currentCategory = category;
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.category === category);
    });
    this.render();
  },

  initBooksPage() {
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

    this.renderFilters();
    this.render();

    const searchInput = document.querySelector('#books-search');
    if (searchInput) {
      let debounce;
      searchInput.addEventListener('input', (e) => {
        clearTimeout(debounce);
        debounce = setTimeout(() => {
          this.searchQuery = e.target.value.trim();
          this.render();
        }, 300);
      });
    }

    const sortSelect = document.querySelector('#sort-select');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        this.currentSort = e.target.value;
        this.render();
      });
    }

    document.addEventListener('click', (e) => {
      const filterBtn = e.target.closest('.filter-btn');
      if (filterBtn) {
        this.setCategory(filterBtn.dataset.category);
      }
    });
  },

  renderFilters() {
    const filterGroup = document.querySelector('#category-filters');
    if (!filterGroup) return;

    const categories = BookNest.getCategories();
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
  Search.initBooksPage();
  Search.initNavSearch();
});
