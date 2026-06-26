/**
 * BookNest — Wishlist Module
 */

const Wishlist = {
  storageKey: 'booknest_wishlist',

  getItems() {
    return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
  },

  saveItems(items) {
    localStorage.setItem(this.storageKey, JSON.stringify(items));
    BookNest.updateBadges();
  },

  toggle(bookId) {
    const items = this.getItems();
    const index = items.indexOf(bookId);

    if (index > -1) {
      items.splice(index, 1);
      BookNest.showToast('Removed from wishlist');
    } else {
      items.push(bookId);
      const book = BookNest.getBookById(bookId);
      BookNest.showToast(`"${book.title}" added to wishlist`, 'success');
    }

    this.saveItems(items);
    this.updateButtons(bookId);
    this.render();
  },

  remove(bookId) {
    const items = this.getItems().filter(id => id !== bookId);
    this.saveItems(items);
    this.render();
    BookNest.showToast('Removed from wishlist');
  },

  moveToCart(bookId) {
    if (typeof Cart !== 'undefined') {
      Cart.addItem(bookId);
    }
    this.remove(bookId);
  },

  updateButtons(bookId) {
    const inWishlist = this.getItems().includes(bookId);
    document.querySelectorAll(`.wishlist-btn[data-id="${bookId}"]`).forEach(btn => {
      btn.classList.toggle('active', inWishlist);
      const svg = btn.querySelector('svg');
      if (svg) svg.setAttribute('fill', inWishlist ? 'currentColor' : 'none');

      if (btn.textContent.trim() && !btn.querySelector('svg')) {
        btn.textContent = inWishlist ? 'In Wishlist' : 'Add to Wishlist';
      }

      btn.setAttribute('aria-label', `${inWishlist ? 'Remove from' : 'Add to'} wishlist`);
    });
  },

  render() {
    const container = document.querySelector('#wishlist-items');
    if (!container) return;

    const items = this.getItems();

    if (items.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          <h3>Your wishlist is empty</h3>
          <p>Save books you love and come back to them anytime.</p>
          <a href="books.html" class="btn btn-primary">Discover Books</a>
        </div>
      `;
      return;
    }

    container.innerHTML = `<div class="books-grid">${items.map(id => {
      const book = BookNest.getBookById(id);
      if (!book) return '';
      return `
        <article class="book-card" data-id="${book.id}">
          <div class="book-card-cover">
            <img src="${book.cover}" alt="${book.title} book cover" loading="lazy">
          </div>
          <div class="book-card-body">
            <span class="book-card-category">${book.category}</span>
            <h3 class="book-card-title"><a href="book-details.html?id=${book.id}">${book.title}</a></h3>
            <p class="book-card-author">by ${book.author}</p>
            <div class="book-card-footer">
              <span class="book-card-price">${BookNest.formatPrice(book.price)}</span>
              <span class="book-card-rating"><span class="stars">${BookNest.renderStars(book.rating)}</span></span>
            </div>
            <div class="book-card-buttons">
              <button class="btn btn-secondary btn-sm remove-wishlist-btn" data-id="${book.id}">Remove</button>
              <button class="btn btn-primary btn-sm move-to-cart-btn" data-id="${book.id}">Move to Cart</button>
            </div>
          </div>
        </article>
      `;
    }).join('')}</div>`;
  },

  init() {
    this.render();

    document.addEventListener('click', (e) => {
      if (e.target.closest('.remove-wishlist-btn')) {
        this.remove(parseInt(e.target.closest('.remove-wishlist-btn').dataset.id, 10));
      }
      if (e.target.closest('.move-to-cart-btn')) {
        this.moveToCart(parseInt(e.target.closest('.move-to-cart-btn').dataset.id, 10));
      }
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  if (document.querySelector('#wishlist-items')) {
    Wishlist.init();
  }
});
