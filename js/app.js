/* ==========================================================================
   Book Store — Asosiy dastur logikasi
   3D Sahifa Skrinshotlari, Buyurtma formasi (Admin panelga), 3 til, Dark/Light
   Muallif: No'monjon Alisherov
   ========================================================================== */

window.BookStore = window.BookStore || {};

(function () {
  const CART_KEY = 'bs_cart_v1';
  const THEME_KEY = 'bs_theme';
  const LANG_KEY = 'bs_lang';

  const GENRES = ['all', 'folk', 'programming', 'english', 'classic', 'historical', 'modern', 'poetry', 'selfdev'];

  let state = {
    genre: 'all',
    search: '',
    sort: 'default',
    cart: loadCart(),
    pendingCheckoutItems: [],
    pendingFromCart: false
  };

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(state.cart));
    } catch (e) {
      console.warn('Cart saqlashda xatolik:', e);
    }
  }

  /* ========================================================================
     TEMA (DARK / LIGHT MODE)
     ======================================================================== */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    const sun = document.getElementById('iconSun');
    const moon = document.getElementById('iconMoon');
    if (theme === 'dark') {
      sun.style.display = 'block';
      moon.style.display = 'none';
    } else {
      sun.style.display = 'none';
      moon.style.display = 'block';
    }
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || 'dark';
    applyTheme(saved);
    document.getElementById('themeToggle').addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  /* ========================================================================
     3 TIL (UZ / EN / RU)
     ======================================================================== */
  function applyLanguage(lang, animate) {
    window.BookStore.currentLang = lang;
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.setAttribute('lang', lang);

    if (animate) {
      document.body.classList.add('lang-transitioning');
      setTimeout(() => document.body.classList.remove('lang-transitioning'), 340);
    }

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      el.textContent = window.BookStore.t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      el.setAttribute('placeholder', window.BookStore.t(key));
    });

    refreshAll();
    if (window.BookStore.Admin) {
      window.BookStore.Admin.renderAdminList();
      window.BookStore.Admin.renderOrdersList();
    }
  }

  function initLanguageSwitcher() {
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang');
        if (lang !== window.BookStore.currentLang) {
          applyLanguage(lang, true);
        }
      });
    });
  }

  /* ========================================================================
     HERO VITRINA VA STATISTIKA
     ======================================================================== */
  function renderHeroShowcase() {
    const container = document.getElementById('heroShowcaseBooks');
    const statCount = document.getElementById('statTotalBooks');
    const books = window.BookStore.books || [];

    if (statCount) {
      statCount.textContent = books.length + '+';
    }

    if (!container) return;
    const featured = books.slice(0, 2);
    container.innerHTML = featured.map((book) => `
      <div class="showcase-mini-book" data-open-detail="${book.id}" title="${window.BookStore.escapeSvgText(window.BookStore.getLocalized(book.title))}">
        ${window.BookStore.renderBookCover(book)}
      </div>
    `).join('');

    container.querySelectorAll('[data-open-detail]').forEach((el) => {
      el.addEventListener('click', () => openBookDetail(el.getAttribute('data-open-detail'), false));
    });
  }

  /* ========================================================================
     JANR FILTRLARI VA KATALOG RENDER
     ======================================================================== */
  function renderGenreFilters() {
    const container = document.getElementById('genreFilters');
    if (!container) return;

    container.innerHTML = GENRES.map((g) => {
      const label = window.BookStore.t('genre_' + g);
      const isActive = state.genre === g ? 'active' : '';
      return `<button type="button" class="filter-chip ${isActive}" data-genre="${g}" role="tab" aria-selected="${state.genre === g}">${label}</button>`;
    }).join('');

    container.querySelectorAll('.filter-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.genre = btn.getAttribute('data-genre');
        renderGenreFilters();
        renderBooksGrid();
      });
    });
  }

  function getFilteredBooks() {
    const books = window.BookStore.books || [];
    const q = state.search.trim().toLowerCase();

    let list = books.filter((book) => {
      if (state.genre !== 'all' && book.genre !== state.genre) return false;
      if (!q) return true;

      const titleAll = Object.values(book.title || {}).join(' ').toLowerCase();
      const authorAll = Object.values(book.author || {}).join(' ').toLowerCase();
      const descAll = Object.values(book.description || {}).join(' ').toLowerCase();
      return titleAll.includes(q) || authorAll.includes(q) || descAll.includes(q);
    });

    if (state.sort === 'price-asc') {
      list = list.slice().sort((a, b) => (a.price || 0) - (b.price || 0));
    } else if (state.sort === 'price-desc') {
      list = list.slice().sort((a, b) => (b.price || 0) - (a.price || 0));
    } else if (state.sort === 'title-asc') {
      list = list.slice().sort((a, b) => {
        const ta = window.BookStore.getLocalized(a.title);
        const tb = window.BookStore.getLocalized(b.title);
        return ta.localeCompare(tb);
      });
    }

    return list;
  }

  function renderBooksGrid() {
    const grid = document.getElementById('booksGrid');
    const countLabel = document.getElementById('catalogCountLabel');
    if (!grid) return;

    const list = getFilteredBooks();
    if (countLabel) {
      countLabel.textContent = `${list.length} ${window.BookStore.t('books_found')}`;
    }

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="var(--accent-indigo)" stroke-width="1.8">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <h3>${window.BookStore.t('empty_title')}</h3>
          <p>${window.BookStore.t('empty_desc')}</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = list.map((book, index) => {
      const title = window.BookStore.getLocalized(book.title);
      const author = window.BookStore.getLocalized(book.author);
      const desc = window.BookStore.getLocalized(book.description);
      const genreLabel = window.BookStore.t('genre_' + book.genre);
      const delay = Math.min(index * 0.04, 0.32);

      return `
        <article class="book-card" style="animation-delay: ${delay}s">
          <div class="book-cover-wrap" data-open-detail="${book.id}">
            ${window.BookStore.renderBookCover(book)}
            <span class="book-genre-badge">${genreLabel}</span>
          </div>
          <div class="book-body">
            <h3 class="book-title" data-open-detail="${book.id}">${window.BookStore.escapeSvgText(title)}</h3>
            <div class="book-author">${window.BookStore.escapeSvgText(author)}</div>
            <p class="book-desc">${window.BookStore.escapeSvgText(desc)}</p>

            <div class="book-price-row">
              <span class="book-price">${window.BookStore.formatPrice(book.price)}</span>
              <span class="book-meta-mini">${book.pages || 150} ${window.BookStore.t('pages_unit')}</span>
            </div>

            <div class="book-actions">
              <button type="button" class="btn btn-glass btn-sm" data-open-screenshots="${book.id}">
                ${window.BookStore.t('btn_read')}
              </button>
              <button type="button" class="btn btn-glass btn-sm" data-add-cart="${book.id}">
                ${window.BookStore.t('btn_add_cart')}
              </button>
              <button type="button" class="btn btn-primary btn-sm btn-cart-full" data-buy-preview="${book.id}">
                ${window.BookStore.t('btn_buy_now')}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-open-detail]').forEach((el) => {
      el.addEventListener('click', () => openBookDetail(el.getAttribute('data-open-detail'), false));
    });

    grid.querySelectorAll('[data-open-screenshots]').forEach((el) => {
      el.addEventListener('click', () => openBookDetail(el.getAttribute('data-open-screenshots'), true));
    });

    // Sotib olish bosilganda avval ertak/kitobning 3D sahifa skrinshotlari ochiladi!
    grid.querySelectorAll('[data-buy-preview]').forEach((el) => {
      el.addEventListener('click', () => openBookDetail(el.getAttribute('data-buy-preview'), true));
    });

    grid.querySelectorAll('[data-add-cart]').forEach((el) => {
      el.addEventListener('click', () => addToCart(el.getAttribute('data-add-cart')));
    });
  }

  /* ========================================================================
     KITOB TAFSILOTI + 3D SAHIFA SKRINSHOTLARI GALEREYASI
     ======================================================================== */
  function buildBookScreenshots(book) {
    if (Array.isArray(book.screenshots) && book.screenshots.length > 0) {
      return book.screenshots;
    }
    const title = window.BookStore.getLocalized(book.title);
    const desc = window.BookStore.getLocalized(book.description);
    const excerpt = window.BookStore.getLocalized(book.excerpt) || desc;
    return [
      {
        heading: { uz: `1-bet: ${title} — Kirish`, en: `Page 1: ${title} — Intro`, ru: `Стр. 1: ${title} — Введение` },
        text: { uz: excerpt, en: excerpt, ru: excerpt }
      },
      {
        heading: { uz: '2-bet: Asosiy voqea va mazmun', en: 'Page 2: Core Story & Insights', ru: 'Стр. 2: Основной сюжет' },
        text: { uz: desc, en: desc, ru: desc }
      },
      {
        heading: { uz: '3-bet: Xulosa va qimmatli saboq', en: 'Page 3: Key Takeaway', ru: 'Стр. 3: Вывод и урок' },
        text: { uz: excerpt, en: excerpt, ru: excerpt }
      }
    ];
  }

  function openBookDetail(bookId, focusScreenshots) {
    const book = window.BookStore.books.find((b) => b.id === bookId);
    if (!book) return;

    const title = window.BookStore.getLocalized(book.title);
    const author = window.BookStore.getLocalized(book.author);
    const desc = window.BookStore.getLocalized(book.description);
    const genreLabel = window.BookStore.t('genre_' + book.genre);
    const pages = buildBookScreenshots(book);

    document.getElementById('detailModalHeading').textContent = title;
    const content = document.getElementById('bookDetailContent');

    content.innerHTML = `
      <div class="detail-grid">
        <div class="detail-cover">
          ${window.BookStore.renderBookCover(book)}
        </div>
        <div>
          <span class="showcase-tag">${genreLabel}</span>
          <h2 style="margin-top:10px; font-size:1.55rem; line-height:1.2;">${window.BookStore.escapeSvgText(title)}</h2>
          <p style="color:var(--text-muted); font-weight:600; margin-top:4px;">${window.BookStore.escapeSvgText(author)}</p>

          <div class="detail-meta-list">
            <span class="meta-pill">${window.BookStore.t('modal_year')}: <strong>${book.year || '2025'}</strong></span>
            <span class="meta-pill">${window.BookStore.t('modal_pages')}: <strong>${book.pages || 160} ${window.BookStore.t('pages_unit')}</strong></span>
          </div>

          <p style="color:var(--text-secondary); font-size:0.95rem; margin-bottom:20px;">
            ${window.BookStore.escapeSvgText(desc)}
          </p>

          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; padding-top:14px; border-top:1px solid var(--border-subtle);">
            <div style="font-size:1.45rem; font-weight:800; color:var(--accent-indigo);">
              ${window.BookStore.formatPrice(book.price)}
            </div>
            <div style="display:flex; gap:10px; flex-wrap:wrap;">
              <button type="button" class="btn btn-glass" id="detailAddCartBtn">
                ${window.BookStore.t('btn_add_cart')}
              </button>
              <button type="button" class="btn btn-primary" id="detailBuyNowBtn">
                ${window.BookStore.t('btn_buy_now')}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- 3D Sahifa Skrinshotlari Galereyasi -->
      <div class="screenshots-section" id="screenshotsSection">
        <div class="screenshots-header">
          <span class="screenshots-title">${window.BookStore.t('screenshots_title')}</span>
          <div class="screenshot-tabs" id="screenshotTabs">
            ${pages.map((_, idx) => `
              <button type="button" class="screenshot-tab-btn ${idx === 0 ? 'active' : ''}" data-shot-idx="${idx}">
                ${idx + 1}-${window.BookStore.t('page_label')}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="screenshot-stage" id="screenshotStage"></div>

        <div class="screenshot-thumbs" id="screenshotThumbs">
          ${pages.map((_, idx) => `
            <div class="screenshot-thumb ${idx === 0 ? 'active' : ''}" data-shot-idx="${idx}">
              ${window.BookStore.renderPageScreenshot(book, idx)}
            </div>
          `).join('')}
        </div>
      </div>
    `;

    function renderActiveShot(idx) {
      const page = pages[idx] || pages[0];
      const heading = window.BookStore.getLocalized(page.heading);
      const body = window.BookStore.getLocalized(page.text);

      document.getElementById('screenshotStage').innerHTML = `
        <div class="screenshot-art">
          ${window.BookStore.renderPageScreenshot(book, idx)}
        </div>
        <div class="screenshot-page-text">
          <div>
            <span class="screenshot-page-badge">${idx + 1}-${window.BookStore.t('page_label')} · 3D</span>
            <h4 class="screenshot-page-heading">${window.BookStore.escapeSvgText(heading)}</h4>
            <p class="screenshot-page-body">“${window.BookStore.escapeSvgText(body)}”</p>
          </div>
          <div style="font-size:0.78rem; color:var(--text-muted); margin-top:12px;">
            Book Store · ${window.BookStore.escapeSvgText(title)}
          </div>
        </div>
      `;

      content.querySelectorAll('[data-shot-idx]').forEach((el) => {
        el.classList.toggle('active', Number(el.getAttribute('data-shot-idx')) === idx);
      });
    }

    renderActiveShot(0);

    content.querySelectorAll('[data-shot-idx]').forEach((el) => {
      el.addEventListener('click', () => {
        renderActiveShot(Number(el.getAttribute('data-shot-idx')));
      });
    });

    document.getElementById('detailAddCartBtn').addEventListener('click', () => {
      addToCart(book.id);
    });

    document.getElementById('detailBuyNowBtn').addEventListener('click', () => {
      closeModal('bookDetailModal');
      openCheckoutModal([{ id: book.id, qty: 1 }], false);
    });

    openModal('bookDetailModal');

    if (focusScreenshots) {
      setTimeout(() => {
        const sec = document.getElementById('screenshotsSection');
        if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 220);
    }
  }

  /* ========================================================================
     BUYURTMA BERISH (CHECKOUT) MODALI — Admin panelga yuboriladi
     ======================================================================== */
  function openCheckoutModal(items, fromCart) {
    if (!items || items.length === 0) return;
    state.pendingCheckoutItems = items;
    state.pendingFromCart = Boolean(fromCart);

    let total = 0;
    const rowsHtml = items.map((it) => {
      const book = window.BookStore.books.find((b) => b.id === it.id);
      if (!book) return '';
      const title = window.BookStore.getLocalized(book.title);
      const sub = (Number(book.price) || 0) * it.qty;
      total += sub;
      return `
        <div class="checkout-summary-row">
          <span>${window.BookStore.escapeSvgText(title)} × ${it.qty}</span>
          <strong>${window.BookStore.formatPrice(sub)}</strong>
        </div>
      `;
    }).join('');

    document.getElementById('checkoutSummary').innerHTML = `
      ${rowsHtml}
      <div class="checkout-summary-total">
        <span>${window.BookStore.t('cart_total')}</span>
        <span>${window.BookStore.formatPrice(total)}</span>
      </div>
    `;

    document.getElementById('checkoutForm').reset();
    openModal('checkoutModal');
    setTimeout(() => {
      document.getElementById('orderFirstName').focus();
    }, 140);
  }

  function handleCheckoutSubmit(e) {
    e.preventDefault();
    const firstName = document.getElementById('orderFirstName').value.trim();
    const lastName = document.getElementById('orderLastName').value.trim();
    const phone = document.getElementById('orderPhone').value.trim();
    const gmail = document.getElementById('orderGmail').value.trim();

    if (!firstName || !lastName || !phone) return;

    let total = 0;
    const orderItems = state.pendingCheckoutItems.map((it) => {
      const book = window.BookStore.books.find((b) => b.id === it.id);
      if (!book) return null;
      const price = Number(book.price) || 0;
      total += price * it.qty;
      return {
        id: book.id,
        title: window.BookStore.getLocalized(book.title, 'uz'),
        qty: it.qty,
        price
      };
    }).filter(Boolean);

    window.BookStore.addOrder({
      firstName,
      lastName,
      phone,
      gmail,
      items: orderItems,
      total
    });

    if (state.pendingFromCart) {
      state.cart = [];
      saveCart();
      renderCart();
    }

    if (window.BookStore.Admin && window.BookStore.Admin.renderOrdersList) {
      window.BookStore.Admin.renderOrdersList();
    }

    closeModal('checkoutModal');
    showToast(window.BookStore.t('order_success_toast'), 'success');
  }

  /* ========================================================================
     SAVATCHA (CART DRAWER)
     ======================================================================== */
  function addToCart(bookId) {
    const existing = state.cart.find((item) => item.id === bookId);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ id: bookId, qty: 1 });
    }
    saveCart();
    renderCart();
    showToast(window.BookStore.t('cart_added'), 'success');
  }

  function updateCartQty(bookId, delta) {
    const item = state.cart.find((i) => i.id === bookId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.cart = state.cart.filter((i) => i.id !== bookId);
    }
    saveCart();
    renderCart();
  }

  function removeFromCart(bookId, silent) {
    state.cart = state.cart.filter((i) => i.id !== bookId);
    saveCart();
    renderCart();
    if (!silent) {
      showToast(window.BookStore.t('toast_book_deleted'), 'info');
    }
  }

  function renderCart() {
    const container = document.getElementById('cartItemsContainer');
    const badge = document.getElementById('cartBadge');
    const totalEl = document.getElementById('cartTotalPrice');
    if (!container) return;

    const validIds = new Set((window.BookStore.books || []).map((b) => b.id));
    state.cart = state.cart.filter((i) => validIds.has(i.id));

    const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
    badge.textContent = totalQty;
    badge.classList.toggle('empty', totalQty === 0);

    if (state.cart.length === 0) {
      container.innerHTML = `<p style="color:var(--text-muted); text-align:center; padding:42px 12px;">${window.BookStore.t('cart_empty')}</p>`;
      totalEl.textContent = window.BookStore.formatPrice(0);
      return;
    }

    let totalPrice = 0;
    container.innerHTML = state.cart.map((item) => {
      const book = window.BookStore.books.find((b) => b.id === item.id);
      if (!book) return '';
      const sub = (Number(book.price) || 0) * item.qty;
      totalPrice += sub;
      const title = window.BookStore.getLocalized(book.title);

      return `
        <div class="cart-item">
          <div class="cart-item-thumb">${window.BookStore.renderBookCover(book)}</div>
          <div class="cart-item-info">
            <div class="cart-item-title">${window.BookStore.escapeSvgText(title)}</div>
            <div class="cart-item-price">${window.BookStore.formatPrice(sub)}</div>
            <div style="display:flex; align-items:center; justify-content:space-between;">
              <div class="qty-controls">
                <button type="button" class="qty-btn" data-qty-dec="${book.id}">−</button>
                <span style="font-size:0.86rem; font-weight:700;">${item.qty}</span>
                <button type="button" class="qty-btn" data-qty-inc="${book.id}">+</button>
              </div>
              <button type="button" class="btn btn-danger btn-sm" data-cart-rem="${book.id}" style="padding:4px 10px;">✕</button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    totalEl.textContent = window.BookStore.formatPrice(totalPrice);

    container.querySelectorAll('[data-qty-dec]').forEach((b) => {
      b.addEventListener('click', () => updateCartQty(b.getAttribute('data-qty-dec'), -1));
    });
    container.querySelectorAll('[data-qty-inc]').forEach((b) => {
      b.addEventListener('click', () => updateCartQty(b.getAttribute('data-qty-inc'), 1));
    });
    container.querySelectorAll('[data-cart-rem]').forEach((b) => {
      b.addEventListener('click', () => removeFromCart(b.getAttribute('data-cart-rem'), true));
    });
  }

  /* ========================================================================
     MODALLAR, DRAWER, TOAST VA SCROLL REVEAL
     ======================================================================== */
  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
    if (!document.querySelector('.modal-overlay.open') && !document.querySelector('.drawer-overlay.open')) {
      document.body.style.overflow = '';
    }
  }

  function showToast(message, type) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type || 'info'}`;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3200);
  }

  function initScrollReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    els.forEach((el) => observer.observe(el));
  }

  function jumpToGenre(genre) {
    state.genre = genre;
    renderGenreFilters();
    renderBooksGrid();
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  }

  function refreshAll() {
    renderHeroShowcase();
    renderGenreFilters();
    renderBooksGrid();
    renderCart();
  }

  window.BookStore.openModal = openModal;
  window.BookStore.closeModal = closeModal;
  window.BookStore.showToast = showToast;
  window.BookStore.refreshAll = refreshAll;
  window.BookStore.removeFromCart = removeFromCart;

  /* ========================================================================
     ISHGA TUSHIRISH (DOMContentLoaded)
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    window.BookStore.books = window.BookStore.loadBooks();

    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    initTheme();
    initLanguageSwitcher();
    window.BookStore.Admin.init();
    applyLanguage(window.BookStore.currentLang, false);
    initScrollReveal();

    // Qidiruv va saralash
    document.getElementById('searchInput').addEventListener('input', (e) => {
      state.search = e.target.value;
      renderBooksGrid();
    });

    document.getElementById('sortSelect').addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderBooksGrid();
    });

    // Tezkor janr tugmalari
    document.getElementById('heroFolkBtn').addEventListener('click', () => jumpToGenre('folk'));
    document.getElementById('heroProgBtn').addEventListener('click', () => jumpToGenre('programming'));

    document.getElementById('navFolkLink').addEventListener('click', (e) => {
      e.preventDefault();
      jumpToGenre('folk');
      document.getElementById('navLinks').classList.remove('mobile-open');
    });
    document.getElementById('navProgLink').addEventListener('click', (e) => {
      e.preventDefault();
      jumpToGenre('programming');
      document.getElementById('navLinks').classList.remove('mobile-open');
    });
    document.getElementById('navEngLink').addEventListener('click', (e) => {
      e.preventDefault();
      jumpToGenre('english');
      document.getElementById('navLinks').classList.remove('mobile-open');
    });

    // Footer janr linklari
    document.querySelectorAll('.footer-genre-link').forEach((link) => {
      link.addEventListener('click', () => jumpToGenre(link.getAttribute('data-genre')));
    });

    // Footer eng pastidagi Admin Panel tugmasi
    document.getElementById('footerAdminBtn').addEventListener('click', () => {
      window.BookStore.Admin.openAdminEntry();
    });

    // Buyurtma formasi
    document.getElementById('checkoutForm').addEventListener('submit', handleCheckoutSubmit);

    // Savatcha Drawer
    const cartDrawer = document.getElementById('cartDrawer');
    document.getElementById('cartOpenBtn').addEventListener('click', () => {
      renderCart();
      cartDrawer.classList.add('open');
      cartDrawer.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });

    const closeCart = () => {
      cartDrawer.classList.remove('open');
      cartDrawer.setAttribute('aria-hidden', 'true');
      if (!document.querySelector('.modal-overlay.open')) {
        document.body.style.overflow = '';
      }
    };

    document.getElementById('cartCloseBtn').addEventListener('click', closeCart);
    cartDrawer.addEventListener('click', (e) => {
      if (e.target === cartDrawer) closeCart();
    });

    document.getElementById('checkoutBtn').addEventListener('click', () => {
      if (state.cart.length === 0) return;
      const itemsCopy = state.cart.map((i) => ({ id: i.id, qty: i.qty }));
      closeCart();
      openCheckoutModal(itemsCopy, true);
    });

    // Modallarni yopish
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.getAttribute('data-close-modal')));
    });
    document.querySelectorAll('.modal-overlay').forEach((overlay) => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal(overlay.id);
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.open').forEach((m) => closeModal(m.id));
        closeCart();
      }
    });

    // Mobil menyu
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    mobileBtn.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-open');
    });
    navLinks.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => navLinks.classList.remove('mobile-open'));
    });
  });
})();
