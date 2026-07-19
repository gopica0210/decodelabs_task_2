/**
 * BookNest — Shopping Cart Module
 * Persists cart via backend API (cart.json)
 */

const Cart = {
  storageKey: 'booknest_cart',

  async getItems() {
    try {
      const items = await apiRequest('/cart');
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

  async resolveBook(bookId) {
    return fetchBookById(bookId);
  },

  async addItem(bookId, quantity = 1) {
    const book = await this.resolveBook(bookId);
    if (!book) return;

    const numericQty = Number(quantity) || 1;
    const items = await this.getItems();
    const existing = items.find(item => String(item.id) === String(bookId));

    try {
      if (existing) {
        const newQty = existing.quantity + numericQty;
        await apiRequest(`/cart/${bookId}`, {
          method: 'PUT',
          body: JSON.stringify({ quantity: newQty })
        });
        existing.quantity = newQty;
      } else {
        await apiRequest('/cart', {
          method: 'POST',
          body: JSON.stringify({ id: bookId, quantity: numericQty })
        });
        items.push({ id: Number(bookId), quantity: numericQty });
      }

      this.saveItems(items);
      BookNest.showToast(`"${book.title}" added to cart`, 'success');
      await this.render();
    } catch (error) {
      BookNest.showToast(error.message || 'Unable to add item to cart');
    }
  },

  async removeItem(bookId) {
    try {
      await apiRequest(`/cart/${bookId}`, { method: 'DELETE' });
    } catch (error) {
      // Continue with local update if API fails
    }

    const items = (await this.getItems()).filter(item => String(item.id) !== String(bookId));
    this.saveItems(items);
    await this.render();
    BookNest.showToast('Item removed from cart');
  },

  async updateQuantity(bookId, change) {
    const items = await this.getItems();
    const item = items.find(i => String(i.id) === String(bookId));
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
      await this.removeItem(bookId);
      return;
    }

    try {
      await apiRequest(`/cart/${bookId}`, {
        method: 'PUT',
        body: JSON.stringify({ quantity: item.quantity })
      });
      this.saveItems(items);
      await this.render();
    } catch (error) {
      BookNest.showToast(error.message || 'Unable to update quantity');
    }
  },

  async getSubtotal() {
    const items = await this.getItems();
    let total = 0;

    for (const item of items) {
      const book = await this.resolveBook(item.id);
      if (book) total += book.price * item.quantity;
    }

    return total;
  },

  async getDiscount() {
    const promo = localStorage.getItem('booknest_promo');
    const subtotal = await this.getSubtotal();
    if (promo === 'BOOKNEST10') return subtotal * 0.1;
    if (promo === 'READ20') return subtotal * 0.2;
    return 0;
  },

  async getShipping() {
    return (await this.getSubtotal()) >= 50 ? 0 : 4.99;
  },

  async getTotal() {
    return (await this.getSubtotal()) - (await this.getDiscount()) + (await this.getShipping());
  },

  async applyPromo(code) {
    const validCodes = ['BOOKNEST10', 'READ20'];
    if (validCodes.includes(code.toUpperCase())) {
      localStorage.setItem('booknest_promo', code.toUpperCase());
      BookNest.showToast('Promo code applied!', 'success');
      await this.render();
      return true;
    }
    BookNest.showToast('Invalid promo code');
    return false;
  },

  async render() {
    const container = document.querySelector('#cart-items');
    const summary = document.querySelector('#cart-summary');
    if (!container) return;

    const items = await this.getItems();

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

    const cartHtml = [];
    for (const item of items) {
      const book = await this.resolveBook(item.id);
      if (!book) continue;

      cartHtml.push(`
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
      `);
    }

    container.innerHTML = cartHtml.join('');

    const subtotal = await this.getSubtotal();
    const discount = await this.getDiscount();
    const shipping = await this.getShipping();
    const total = await this.getTotal();

    if (summary) {
      summary.innerHTML = `
        <h3>Order Summary</h3>
        <div class="summary-row"><span>Subtotal</span><span>${BookNest.formatPrice(subtotal)}</span></div>
        ${discount > 0 ? `<div class="summary-row"><span>Discount</span><span>-${BookNest.formatPrice(discount)}</span></div>` : ''}
        <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'Free' : BookNest.formatPrice(shipping)}</span></div>
        <div class="summary-row total"><span>Total</span><span>${BookNest.formatPrice(total)}</span></div>
        <form class="promo-form">
          <input type="text" placeholder="Promo code" aria-label="Promo code">
          <button type="submit" class="btn btn-secondary btn-sm">Apply</button>
        </form>
        <button class="btn btn-primary checkout-btn">Proceed to Checkout</button>
      `;
    }
  },

  init() {
    void this.render();

    document.addEventListener('click', (e) => {
      if (e.target.closest('.qty-increase')) {
        void this.updateQuantity(parseInt(e.target.closest('.qty-increase').dataset.id, 10), 1);
      }
      if (e.target.closest('.qty-decrease')) {
        void this.updateQuantity(parseInt(e.target.closest('.qty-decrease').dataset.id, 10), -1);
      }
      if (e.target.closest('.remove-cart-btn')) {
        void this.removeItem(parseInt(e.target.closest('.remove-cart-btn').dataset.id, 10));
      }
      if (e.target.closest('.checkout-btn')) {
        BookNest.showToast('Checkout is a demo feature. Thank you for exploring BookNest!', 'success');
      }
    });

    document.addEventListener('submit', (e) => {
      if (e.target.closest('.promo-form')) {
        e.preventDefault();
        const input = e.target.querySelector('input');
        void this.applyPromo(input.value.trim());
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
