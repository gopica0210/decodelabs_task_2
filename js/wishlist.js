/**
 * BookNest — Wishlist Module
 * Persists wishlist via backend API (wishlist.json)
 */

const Wishlist = {
  storageKey: 'booknest_wishlist',

  async getItems() {
    try {
      const items = await apiRequest('/wishlist');
      this.saveItems(items);
      return items;
    } catch (error) {
      return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
    }
  },

  saveItems(items) {
    localStorage.setItem(this.storageKey, JSON.stringify(items));
    BookNest.updateBadges();
  },

  async toggle(bookId) {
    const items = await this.getItems();
    const index = items.findIndex(id => String(id) === String(bookId));

    try {
      if (index > -1) {
        await apiRequest(`/wishlist/${bookId}`, { method: 'DELETE' });
        items.splice(index, 1);
        BookNest.showToast('Removed from wishlist');
      } else {
        await apiRequest('/wishlist', {
          method: 'POST',
          body: JSON.stringify({ id: bookId })
        });
        items.push(Number(bookId));
        const book = await fetchBookById(bookId);
        BookNest.showToast(`"${book ? book.title : 'Book'}" added to wishlist`, 'success');
      }

      this.saveItems(items);
      this.updateButtons(bookId);
      await this.render();
    } catch (error) {
      BookNest.showToast(error.message || 'Unable to update wishlist');
    }
  },

  async remove(bookId) {
    try {
      await apiRequest(`/wishlist/${bookId}`, { method: 'DELETE' });
    } catch (error) {
      // Continue with local update if API fails
    }

    const items = (await this.getItems()).filter(id => String(id) !== String(bookId));
    this.saveItems(items);
    await this.render();
    BookNest.showToast('Removed from wishlist');
  },

  async moveToCart(bookId) {
    if (typeof Cart !== 'undefined') {
      await Cart.addItem(bookId);
    }
    await this.remove(bookId);
  },

  updateButtons(bookId) {
    const wishlist = JSON.parse(localStorage.getItem(this.storageKey) || '[]');
    const inWishlist = wishlist.some(id => String(id) === String(bookId));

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

  async render() {
    const container = document.querySelector('#wishlist-items');
    if (!container) return;

    const items = await this.getItems();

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

    const cards = [];
    for (const id of items) {
      const book = await fetchBookById(id);
      if (!book) continue;

      cards.push(`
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
      `);
    }

    container.innerHTML = `<div class="books-grid">${cards.join('')}</div>`;
  },

  async syncFromApi() {
    const items = await this.getItems();
    this.saveItems(items);
  },

  init() {
    void this.syncFromApi().then(() => this.render());

    document.addEventListener('click', (e) => {
      if (e.target.closest('.remove-wishlist-btn')) {
        void this.remove(parseInt(e.target.closest('.remove-wishlist-btn').dataset.id, 10));
      }
      if (e.target.closest('.move-to-cart-btn')) {
        void this.moveToCart(parseInt(e.target.closest('.move-to-cart-btn').dataset.id, 10));
      }
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  if (document.querySelector('#wishlist-items')) {
    Wishlist.init();
  }
});
