/**
 * BookNest — Shopping Cart Module
 */

const Cart = {
  storageKey: 'booknest_cart',

  getItems() {
    return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
  },

  saveItems(items) {
    localStorage.setItem(this.storageKey, JSON.stringify(items));
    BookNest.updateBadges();
  },

  addItem(bookId, quantity = 1) {
    const book = BookNest.getBookById(bookId);
    if (!book) return;

    const items = this.getItems();
    const existing = items.find(item => item.id === bookId);

    if (existing) {
      existing.quantity += quantity;
    } else {
      items.push({ id: bookId, quantity });
    }

    this.saveItems(items);
    BookNest.showToast(`"${book.title}" added to cart`, 'success');
    this.render();
  },

  removeItem(bookId) {
    const items = this.getItems().filter(item => item.id !== bookId);
    this.saveItems(items);
    this.render();
    BookNest.showToast('Item removed from cart');
  },

  updateQuantity(bookId, change) {
    const items = this.getItems();
    const item = items.find(i => i.id === bookId);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
      this.removeItem(bookId);
      return;
    }

    this.saveItems(items);
    this.render();
  },

  getSubtotal() {
    return this.getItems().reduce((sum, item) => {
      const book = BookNest.getBookById(item.id);
      return sum + (book ? book.price * item.quantity : 0);
    }, 0);
  },

  getDiscount() {
    const promo = localStorage.getItem('booknest_promo');
    if (promo === 'BOOKNEST10') return this.getSubtotal() * 0.1;
    if (promo === 'READ20') return this.getSubtotal() * 0.2;
    return 0;
  },

  getShipping() {
    return this.getSubtotal() >= 50 ? 0 : 4.99;
  },

  getTotal() {
    return this.getSubtotal() - this.getDiscount() + this.getShipping();
  },

  applyPromo(code) {
    const validCodes = ['BOOKNEST10', 'READ20'];
    if (validCodes.includes(code.toUpperCase())) {
      localStorage.setItem('booknest_promo', code.toUpperCase());
      BookNest.showToast('Promo code applied!', 'success');
      this.render();
      return true;
    }
    BookNest.showToast('Invalid promo code');
    return false;
  },

  render() {
    const container = document.querySelector('#cart-items');
    const summary = document.querySelector('#cart-summary');
    if (!container) return;

    const items = this.getItems();

    if (items.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          <h3>Your cart is empty</h3>
          <p>Looks like you haven't added any books yet. Start exploring our collection!</p>
          <a href="books.html" class="btn btn-primary">Browse Books</a>
        </div>
      `;
      if (summary) summary.style.display = 'none';
      return;
    }

    if (summary) summary.style.display = 'block';

    container.innerHTML = items.map(item => {
      const book = BookNest.getBookById(item.id);
      if (!book) return '';
      return `
        <div class="cart-item" data-id="${book.id}">
          <div class="cart-item-cover">
            <a href="book-details.html?id=${book.id}">
              <img src="${book.cover}" alt="${book.title}">
            </a>
          </div>
          <div class="cart-item-info">
            <h3><a href="book-details.html?id=${book.id}">${book.title}</a></h3>
            <p class="author">by ${book.author}</p>
            <p class="cart-item-price">${BookNest.formatPrice(book.price)}</p>
          </div>
          <div class="cart-item-actions">
            <div class="quantity-control">
              <button class="qty-decrease" data-id="${book.id}" aria-label="Decrease quantity">−</button>
              <span>${item.quantity}</span>
              <button class="qty-increase" data-id="${book.id}" aria-label="Increase quantity">+</button>
            </div>
            <button class="btn btn-sm btn-secondary remove-cart-btn" data-id="${book.id}">Remove</button>
          </div>
        </div>
      `;
    }).join('');

    if (summary) {
      summary.innerHTML = `
        <h3>Order Summary</h3>
        <div class="summary-row"><span>Subtotal</span><span>${BookNest.formatPrice(this.getSubtotal())}</span></div>
        ${this.getDiscount() > 0 ? `<div class="summary-row"><span>Discount</span><span>-${BookNest.formatPrice(this.getDiscount())}</span></div>` : ''}
        <div class="summary-row"><span>Shipping</span><span>${this.getShipping() === 0 ? 'Free' : BookNest.formatPrice(this.getShipping())}</span></div>
        <div class="summary-row total"><span>Total</span><span>${BookNest.formatPrice(this.getTotal())}</span></div>
        <form class="promo-form">
          <input type="text" placeholder="Promo code" aria-label="Promo code">
          <button type="submit" class="btn btn-secondary btn-sm">Apply</button>
        </form>
        <button class="btn btn-primary checkout-btn">Proceed to Checkout</button>
      `;
    }
  },

  init() {
    this.render();

    document.addEventListener('click', (e) => {
      if (e.target.closest('.qty-increase')) {
        this.updateQuantity(parseInt(e.target.closest('.qty-increase').dataset.id, 10), 1);
      }
      if (e.target.closest('.qty-decrease')) {
        this.updateQuantity(parseInt(e.target.closest('.qty-decrease').dataset.id, 10), -1);
      }
      if (e.target.closest('.remove-cart-btn')) {
        this.removeItem(parseInt(e.target.closest('.remove-cart-btn').dataset.id, 10));
      }
      if (e.target.closest('.checkout-btn')) {
        BookNest.showToast('Checkout is a demo feature. Thank you for exploring BookNest!', 'success');
      }
    });

    document.addEventListener('submit', (e) => {
      if (e.target.closest('.promo-form')) {
        e.preventDefault();
        const input = e.target.querySelector('input');
        this.applyPromo(input.value.trim());
        input.value = '';
      }
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  if (document.querySelector('#cart-items')) {
    Cart.init();
  }
});
