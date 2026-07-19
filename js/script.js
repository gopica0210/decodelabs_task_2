/**
 * BookNest — Main Script
 * Core utilities, book data, UI components
 */

/* ============================================
   Book Data
   ============================================ */
const BOOKS_DATA_FALLBACK = [
  {
    id: 1,
    title: "The Midnight Library",
    author: "Matt Haig",
    category: "Fiction",
    price: 24.99,
    rating: 4.8,
    description: "Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived.",
    publisher: "Canongate Books",
    language: "English",
    pages: 304,
    cover: "images/assets/book-1.svg",
    featured: true,
    bestseller: true
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self-Help",
    price: 27.99,
    rating: 4.9,
    description: "An easy and proven way to build good habits and break bad ones. Tiny changes, remarkable results.",
    publisher: "Avery",
    language: "English",
    pages: 320,
    cover: "images/assets/book-2.svg",
    featured: true,
    bestseller: true
  },
  {
    id: 3,
    title: "The Silent Patient",
    author: "Alex Michaelides",
    category: "Mystery",
    price: 22.99,
    rating: 4.6,
    description: "A woman refuses to speak after allegedly murdering her husband. A psychotherapist is determined to unravel her mystery.",
    publisher: "Celadon Books",
    language: "English",
    pages: 336,
    cover: "images/assets/book-3.svg",
    featured: true,
    bestseller: true
  },
  {
    id: 4,
    title: "Project Hail Mary",
    author: "Andy Weir",
    category: "Sci-Fi",
    price: 28.99,
    rating: 4.9,
    description: "A lone astronaut must save the earth from disaster in this incredible new science-based thriller from the author of The Martian.",
    publisher: "Ballantine Books",
    language: "English",
    pages: 496,
    cover: "images/assets/book-4.svg",
    featured: true,
    bestseller: false
  },
  {
    id: 5,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    category: "Classic",
    price: 18.99,
    rating: 4.7,
    description: "The timeless story of Elizabeth Bennet and Mr. Darcy, exploring love, class, and social expectations in Regency England.",
    publisher: "Penguin Classics",
    language: "English",
    pages: 432,
    cover: "images/assets/book-5.svg",
    featured: false,
    bestseller: true
  },
  {
    id: 6,
    title: "Becoming",
    author: "Michelle Obama",
    category: "Biography",
    price: 32.99,
    rating: 4.8,
    description: "An intimate, powerful, and inspiring memoir by the former First Lady of the United States.",
    publisher: "Crown Publishing",
    language: "English",
    pages: 448,
    cover: "images/assets/book-6.svg",
    featured: false,
    bestseller: true
  },
  {
    id: 7,
    title: "The Seven Husbands of Evelyn Hugo",
    author: "Taylor Jenkins Reid",
    category: "Fiction",
    price: 26.99,
    rating: 4.7,
    description: "A reclusive Hollywood icon finally tells her story to an unknown journalist, revealing decades of secrets.",
    publisher: "Atria Books",
    language: "English",
    pages: 400,
    cover: "images/assets/book-7.svg",
    featured: true,
    bestseller: true
  },
  {
    id: 8,
    title: "Sapiens",
    author: "Yuval Noah Harari",
    category: "Non-Fiction",
    price: 29.99,
    rating: 4.6,
    description: "A brief history of humankind, exploring how Homo sapiens came to dominate the world.",
    publisher: "Harper",
    language: "English",
    pages: 464,
    cover: "images/assets/book-8.svg",
    featured: false,
    bestseller: true
  },
  {
    id: 9,
    title: "The Notebook",
    author: "Nicholas Sparks",
    category: "Romance",
    price: 19.99,
    rating: 4.5,
    description: "A love story that spans decades, told through the pages of a notebook read aloud to a woman with memory loss.",
    publisher: "Warner Books",
    language: "English",
    pages: 214,
    cover: "images/assets/book-9.svg",
    featured: false,
    bestseller: false
  },
  {
    id: 10,
    title: "Dune",
    author: "Frank Herbert",
    category: "Sci-Fi",
    price: 21.99,
    rating: 4.8,
    description: "Set on the desert planet Arrakis, the story of Paul Atreides and the most valuable substance in the universe.",
    publisher: "Ace Books",
    language: "English",
    pages: 688,
    cover: "images/assets/book-10.svg",
    featured: true,
    bestseller: true
  },
  {
    id: 11,
    title: "The Alchemist",
    author: "Paulo Coelho",
    category: "Fiction",
    price: 17.99,
    rating: 4.4,
    description: "A shepherd boy travels from Spain to Egypt in search of treasure, discovering the true wealth lies within.",
    publisher: "HarperOne",
    language: "English",
    pages: 208,
    cover: "images/assets/book-11.svg",
    featured: false,
    bestseller: true
  },
  {
    id: 12,
    title: "Deep Work",
    author: "Cal Newport",
    category: "Self-Help",
    price: 25.99,
    rating: 4.7,
    description: "Rules for focused success in a distracted world. Learn to work deeply and produce at an elite level.",
    publisher: "Grand Central",
    language: "English",
    pages: 296,
    cover: "images/assets/book-12.svg",
    featured: false,
    bestseller: false
  },
  {
    id: 13,
    title: "Gone Girl",
    author: "Gillian Flynn",
    category: "Mystery",
    price: 23.99,
    rating: 4.5,
    description: "On the morning of their fifth anniversary, Nick's wife Amy disappears. The police suspect Nick — but did he?",
    publisher: "Crown Publishing",
    language: "English",
    pages: 432,
    cover: "images/assets/book-13.svg",
    featured: false,
    bestseller: true
  },
  {
    id: 14,
    title: "1984",
    author: "George Orwell",
    category: "Classic",
    price: 16.99,
    rating: 4.6,
    description: "A dystopian masterpiece depicting a totalitarian society under constant surveillance and thought control.",
    publisher: "Signet Classic",
    language: "English",
    pages: 328,
    cover: "images/assets/book-14.svg",
    featured: false,
    bestseller: true
  },
  {
    id: 15,
    title: "Educated",
    author: "Tara Westover",
    category: "Biography",
    price: 28.99,
    rating: 4.7,
    description: "A memoir about a woman who grows up in a survivalist family and eventually earns a PhD from Cambridge.",
    publisher: "Random House",
    language: "English",
    pages: 352,
    cover: "images/assets/book-15.svg",
    featured: true,
    bestseller: false
  },
  {
    id: 16,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    category: "Non-Fiction",
    price: 24.99,
    rating: 4.8,
    description: "Timeless lessons on wealth, greed, and happiness. Doing well with money has little to do with intelligence.",
    publisher: "Harriman House",
    language: "English",
    pages: 256,
    cover: "images/assets/book-16.svg",
    featured: false,
    bestseller: true
  }
];

let BOOKS_DATA = [];
const API_BASE = '/api';

async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  });

  const contentType = response.headers.get('content-type') || '';
  const isJson = response.status !== 204 && contentType.includes('application/json');
  const payload = isJson ? await response.json() : (response.status === 204 ? null : await response.text());

  if (!response.ok) {
    const message = (payload && payload.message) || 'Request failed';
    throw new Error(message);
  }

  return payload;
}

async function loadBooks() {
  if (BOOKS_DATA.length) return BOOKS_DATA;
  try {
    const books = await apiRequest('/books');
    BOOKS_DATA = Array.isArray(books) ? books : [];
    return BOOKS_DATA;
  } catch (error) {
    console.error('Unable to load books from API:', error);
    BOOKS_DATA = BOOKS_DATA_FALLBACK;
    return BOOKS_DATA;
  }
}

async function fetchBookById(id) {
  const cached = BOOKS_DATA.find(book => String(book.id) === String(id));
  if (cached) return cached;

  try {
    const book = await apiRequest(`/books/${id}`);
    cacheBook(book);
    return book;
  } catch (error) {
    await loadBooks();
    return BOOKS_DATA.find(book => String(book.id) === String(id)) || null;
  }
}

function cacheBook(book) {
  if (!book) return;
  const index = BOOKS_DATA.findIndex(item => String(item.id) === String(book.id));
  if (index >= 0) {
    BOOKS_DATA[index] = book;
  } else {
    BOOKS_DATA.push(book);
  }
}

/* ============================================
   Utility Functions
   ============================================ */
const BookNest = {
  getBookById(id) {
    return BOOKS_DATA.find(book => book.id === parseInt(id, 10));
  },

  getCategories() {
    return [...new Set(BOOKS_DATA.map(book => book.category))].sort();
  },

  formatPrice(price) {
    return `$${price.toFixed(2)}`;
  },

  renderStars(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5 ? 1 : 0;
    const empty = 5 - full - half;
    let stars = '';
    for (let i = 0; i < full; i++) stars += '★';
    if (half) stars += '½';
    for (let i = 0; i < empty; i++) stars += '☆';
    return stars;
  },

  isInWishlist(bookId) {
    const wishlist = JSON.parse(localStorage.getItem('booknest_wishlist') || '[]');
    return wishlist.some(id => String(id) === String(bookId));
  },

  async updateBadges() {
    try {
      const cartItems = await apiRequest('/cart');
      const wishlistItems = await apiRequest('/wishlist');
      const cartBadge = document.querySelector('.cart-badge');
      const wishlistBadge = document.querySelector('.wishlist-badge');
      const cartCount = Array.isArray(cartItems)
        ? cartItems.reduce((sum, item) => sum + Number(item.quantity || 1), 0)
        : 0;
      const wishlistCount = Array.isArray(wishlistItems) ? wishlistItems.length : 0;

      if (cartBadge) {
        cartBadge.textContent = cartCount;
        cartBadge.style.display = cartCount > 0 ? 'block' : 'none';
      }
      if (wishlistBadge) {
        wishlistBadge.textContent = wishlistCount;
        wishlistBadge.style.display = wishlistCount > 0 ? 'block' : 'none';
      }
    } catch (error) {
      const cart = JSON.parse(localStorage.getItem('booknest_cart') || '[]');
      const wishlist = JSON.parse(localStorage.getItem('booknest_wishlist') || '[]');
      const cartBadge = document.querySelector('.cart-badge');
      const wishlistBadge = document.querySelector('.wishlist-badge');
      const cartCount = Array.isArray(cart) ? cart.reduce((sum, item) => sum + Number(item.quantity || 1), 0) : 0;
      const wishlistCount = Array.isArray(wishlist) ? wishlist.length : 0;

      if (cartBadge) {
        cartBadge.textContent = cartCount;
        cartBadge.style.display = cartCount > 0 ? 'block' : 'none';
      }
      if (wishlistBadge) {
        wishlistBadge.textContent = wishlistCount;
        wishlistBadge.style.display = wishlistCount > 0 ? 'block' : 'none';
      }
    }
  },

  showToast(message, type = 'default') {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  },

  createRipple(e, btn) {
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  },

  renderBookCard(book, options = {}) {
    const { showDesc = true, showButtons = true } = options;
    const inWishlist = this.isInWishlist(book.id);
    const badge = book.bestseller ? '<span class="book-card-badge">Bestseller</span>' : '';

    return `
      <article class="book-card" data-id="${book.id}">
        <div class="book-card-cover">
          <img src="${book.cover}" alt="${book.title} book cover" loading="lazy">
          ${badge}
          <div class="book-card-actions-overlay">
            <button class="btn btn-icon btn-primary quick-view-btn" data-id="${book.id}" aria-label="Quick view ${book.title}">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
          </div>
        </div>
        <div class="book-card-body">
          <span class="book-card-category">${book.category}</span>
          <h3 class="book-card-title"><a href="book-details.html?id=${book.id}">${book.title}</a></h3>
          <p class="book-card-author">by ${book.author}</p>
          ${showDesc ? `<p class="book-card-desc">${book.description}</p>` : ''}
          <div class="book-card-footer">
            <span class="book-card-price">${this.formatPrice(book.price)}</span>
            <span class="book-card-rating"><span class="stars">${this.renderStars(book.rating)}</span> ${book.rating}</span>
          </div>
          ${showButtons ? `
          <div class="book-card-buttons">
            <button class="btn btn-icon btn-secondary wishlist-btn ${inWishlist ? 'active' : ''}" data-id="${book.id}" aria-label="${inWishlist ? 'Remove from' : 'Add to'} wishlist">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="${inWishlist ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </button>
            <button class="btn btn-primary btn-sm add-to-cart-btn" data-id="${book.id}">Add to Cart</button>
          </div>` : ''}
        </div>
      </article>
    `;
  }
};

/* ============================================
   Navigation & Header
   ============================================ */
function initNavigation() {
  const header = document.querySelector('.header');
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
    });
  }

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });
}

/* ============================================
   Dark Mode
   ============================================ */
function initDarkMode() {
  const toggle = document.querySelector('.dark-mode-toggle');
  const saved = localStorage.getItem('booknest_theme');

  if (saved) {
    document.documentElement.setAttribute('data-theme', saved);
  }

  if (toggle) {
    toggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('booknest_theme', next);
    });
  }
}

/* ============================================
   Back to Top
   ============================================ */
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ============================================
   Ripple Effect on Buttons
   ============================================ */
function initRipple() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-primary, .btn-outline');
    if (btn) BookNest.createRipple(e, btn);
  });
}

/* ============================================
   Quick View Modal
   ============================================ */
function initQuickView() {
  let overlay = document.querySelector('.modal-overlay');

  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Book quick view');
    overlay.innerHTML = `
      <div class="modal">
        <button class="modal-close" aria-label="Close modal">&times;</button>
        <div class="modal-content"></div>
      </div>
    `;
    document.body.appendChild(overlay);
  }

  const content = overlay.querySelector('.modal-content');
  const closeBtn = overlay.querySelector('.modal-close');

  function openModal(bookId) {
    void fetchBookById(bookId).then(book => {
      if (!book) return;

      content.innerHTML = `
      <div class="modal-cover">
        <img src="${book.cover}" alt="${book.title} cover">
      </div>
      <div>
        <span class="book-card-category">${book.category}</span>
        <h2>${book.title}</h2>
        <p class="book-card-author">by ${book.author}</p>
        <p class="book-card-rating"><span class="stars">${BookNest.renderStars(book.rating)}</span> ${book.rating}</p>
        <p class="book-card-desc">${book.description}</p>
        <p class="book-details-price">${BookNest.formatPrice(book.price)}</p>
        <div class="book-details-actions">
          <button class="btn btn-primary add-to-cart-btn" data-id="${book.id}">Add to Cart</button>
          <a href="book-details.html?id=${book.id}" class="btn btn-secondary">View Details</a>
        </div>
      </div>
    `;

      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    });
  }

  function closeModal() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) closeModal();
  });

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.quick-view-btn');
    if (btn) openModal(btn.dataset.id);
  });
}

/* ============================================
   Newsletter Form
   ============================================ */
function initNewsletter() {
  const form = document.querySelector('.newsletter-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    const errorEl = form.querySelector('.form-error') || document.createElement('p');
    errorEl.className = 'form-error';
    let successEl = form.querySelector('.form-success');

    if (!form.querySelector('.form-error')) {
      form.appendChild(errorEl);
    }

    const email = input.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      errorEl.textContent = 'Please enter your email address.';
      input.focus();
      return;
    }

    if (!emailRegex.test(email)) {
      errorEl.textContent = 'Please enter a valid email address.';
      input.focus();
      return;
    }

    try {
      errorEl.textContent = '';
      if (!successEl) {
        successEl = document.createElement('p');
        successEl.className = 'form-success';
        form.appendChild(successEl);
      }
      await apiRequest('/newsletter', {
        method: 'POST',
        body: JSON.stringify({ email })
      });
      successEl.textContent = 'Thank you for subscribing! Welcome to the BookNest family.';
      input.value = '';
      BookNest.showToast('Successfully subscribed to newsletter!', 'success');
    } catch (error) {
      errorEl.textContent = error.message || 'Unable to subscribe right now.';
      input.focus();
    }
  });
}

/* ============================================
   FAQ Accordion
   ============================================ */
function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ============================================
   Contact Form Validation
   ============================================ */
function initContactForm() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    let valid = true;

    form.querySelectorAll('[required]').forEach(field => {
      const group = field.closest('.form-group');
      if (!field.value.trim()) {
        group.classList.add('error');
        valid = false;
      } else {
        group.classList.remove('error');
      }
    });

    const email = form.querySelector('[type="email"]');
    if (email && email.value.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.value.trim())) {
        email.closest('.form-group').classList.add('error');
        valid = false;
      }
    }

    if (!valid) {
      BookNest.showToast('Please fill in all required fields correctly.');
      return;
    }

    try {
      await apiRequest('/contact', {
        method: 'POST',
        body: JSON.stringify({
          name: form.querySelector('[name="name"]').value.trim(),
          email: form.querySelector('[name="email"]').value.trim(),
          subject: form.querySelector('[name="subject"]')?.value.trim() || '',
          message: form.querySelector('[name="message"]').value.trim()
        })
      });
      BookNest.showToast('Message sent successfully! We\'ll get back to you soon.', 'success');
      form.reset();
    } catch (error) {
      BookNest.showToast(error.message || 'Unable to send message right now.');
    }
  });

  form.querySelectorAll('[required]').forEach(field => {
    field.addEventListener('input', () => {
      field.closest('.form-group').classList.remove('error');
    });
  });
}

/* ============================================
   Home Page
   ============================================ */
async function initHomePage() {
  await loadBooks();
  const featuredGrid = document.querySelector('#featured-books');
  const bestsellersGrid = document.querySelector('#bestsellers');
  const categoriesGrid = document.querySelector('#categories');

  if (featuredGrid) {
    const featured = BOOKS_DATA.filter(b => b.featured).slice(0, 4);
    featuredGrid.innerHTML = featured.map(book => BookNest.renderBookCard(book)).join('');
  }

  if (bestsellersGrid) {
    const bestsellers = BOOKS_DATA.filter(b => b.bestseller).slice(0, 4);
    bestsellersGrid.innerHTML = bestsellers.map(book => BookNest.renderBookCard(book)).join('');
  }

  if (categoriesGrid) {
    const categories = BookNest.getCategories();
    const icons = {
      'Fiction': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
      'Non-Fiction': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
      'Mystery': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
      'Romance': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
      'Sci-Fi': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/></svg>',
      'Biography': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
      'Self-Help': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
      'Classic': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>'
    };

    categoriesGrid.innerHTML = categories.map(cat => {
      const count = BOOKS_DATA.filter(b => b.category === cat).length;
      return `
        <a href="books.html?category=${encodeURIComponent(cat)}" class="category-card">
          <div class="category-icon">${icons[cat] || icons['Fiction']}</div>
          <h3>${cat}</h3>
          <span>${count} book${count !== 1 ? 's' : ''}</span>
        </a>
      `;
    }).join('');
  }
}

/* ============================================
   Book Details Page
   ============================================ */
async function initBookDetailsPage() {
  const container = document.querySelector('#book-details');
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const bookId = params.get('id');

  if (!bookId) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>Book Not Found</h3>
        <p>Sorry, we couldn't find the book you're looking for.</p>
        <a href="books.html" class="btn btn-primary">Browse Books</a>
      </div>
    `;
    return;
  }

  const book = await fetchBookById(bookId);

  if (!book) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>Book Not Found</h3>
        <p>Sorry, we couldn't find the book you're looking for.</p>
        <a href="books.html" class="btn btn-primary">Browse Books</a>
      </div>
    `;
    return;
  }

  await loadBooks();

  document.title = `${book.title} — BookNest`;

  const breadcrumbTitle = document.querySelector('#breadcrumb-title');
  if (breadcrumbTitle) breadcrumbTitle.textContent = book.title;

  container.innerHTML = `
    <div class="book-details-grid">
      <div class="book-details-cover">
        <img src="${book.cover}" alt="${book.title} book cover">
      </div>
      <div class="book-details-info">
        <span class="book-card-category">${book.category}</span>
        <h1>${book.title}</h1>
        <p class="book-card-author">by ${book.author}</p>
        <p class="book-card-rating"><span class="stars">${BookNest.renderStars(book.rating)}</span> ${book.rating} out of 5</p>
        <p class="book-details-price">${BookNest.formatPrice(book.price)}</p>
        <div class="book-details-actions">
          <button class="btn btn-primary add-to-cart-btn" data-id="${book.id}">Add to Cart</button>
          <button class="btn btn-secondary wishlist-btn ${BookNest.isInWishlist(book.id) ? 'active' : ''}" data-id="${book.id}">
            ${BookNest.isInWishlist(book.id) ? 'In Wishlist' : 'Add to Wishlist'}
          </button>
        </div>
        <div class="book-details-meta">
          <div class="meta-item"><strong>Publisher</strong>${book.publisher}</div>
          <div class="meta-item"><strong>Language</strong>${book.language}</div>
          <div class="meta-item"><strong>Pages</strong>${book.pages}</div>
          <div class="meta-item"><strong>Category</strong>${book.category}</div>
        </div>
      </div>
    </div>
    <div class="book-description">
      <h2>About This Book</h2>
      <p>${book.description}</p>
      <p>Immerse yourself in this captivating ${book.category.toLowerCase()} work by ${book.author}. Published by ${book.publisher}, this ${book.pages}-page edition is perfect for readers who appreciate quality literature. Available in ${book.language}.</p>
    </div>
    <div class="book-reviews-section">
      <h2>Customer Reviews</h2>
      ${generateReviews(book)}
    </div>
  `;

  const recommended = document.querySelector('#recommended-books');
  if (recommended) {
    const related = BOOKS_DATA
      .filter(b => b.category === book.category && b.id !== book.id)
      .slice(0, 4);
    const fallback = BOOKS_DATA.filter(b => b.id !== book.id).slice(0, 4);
    const books = related.length >= 2 ? related : fallback;
    recommended.innerHTML = books.map(b => BookNest.renderBookCard(b, { showDesc: false })).join('');
  }
}

function generateReviews(book) {
  const reviews = [
    { name: 'Sarah M.', text: `Absolutely loved "${book.title}"! ${book.author} has a remarkable way with words. Couldn't put it down.` },
    { name: 'James L.', text: 'A wonderful addition to my collection. The writing is elegant and the story is compelling from start to finish.' },
    { name: 'Emily R.', text: 'One of the best books I\'ve read this year. Highly recommend to anyone who enjoys great literature.' }
  ];

  return reviews.map(r => `
    <div class="review-item">
      <div class="review-stars">${BookNest.renderStars(book.rating - 0.2 + Math.random() * 0.4)}</div>
      <p class="review-text">"${r.text}"</p>
      <div class="review-author">
        <div class="review-avatar">${r.name.charAt(0)}</div>
        <div class="review-author-info"><strong>${r.name}</strong><span>Verified Purchase</span></div>
      </div>
    </div>
  `).join('');
}

/* ============================================
   Global Event Delegation
   ============================================ */
function initGlobalEvents() {
  document.addEventListener('click', (e) => {
    const cartBtn = e.target.closest('.add-to-cart-btn');
    if (cartBtn && typeof Cart !== 'undefined') {
      Cart.addItem(parseInt(cartBtn.dataset.id, 10));
    }

    const wishlistBtn = e.target.closest('.wishlist-btn');
    if (wishlistBtn && typeof Wishlist !== 'undefined') {
      Wishlist.toggle(parseInt(wishlistBtn.dataset.id, 10));
    }
  });
}

/* ============================================
   Initialize
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initDarkMode();
  initBackToTop();
  initRipple();
  initQuickView();
  initNewsletter();
  initFAQ();
  initContactForm();
  initGlobalEvents();
  void Promise.all([
    initHomePage(),
    initBookDetailsPage(),
    BookNest.updateBadges()
  ]);
});
