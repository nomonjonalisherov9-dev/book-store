/* ==========================================================================
   Book Store — Parol bilan himoyalangan Admin Panel (Kitoblar CRUD + Buyurtmalar)
   Parol: n1monjon_alisherov
   Muallif: No'monjon Alisherov
   ========================================================================== */

window.BookStore = window.BookStore || {};

window.BookStore.Admin = (function () {
  const ADMIN_SECRET = 'n1monjon_alisherov';
  let isAuthenticated = false;
  let uploadedBase64 = '';
  let activeAdminTab = 'books';

  function init() {
    const loginForm = document.getElementById('adminLoginForm');
    const passwordInput = document.getElementById('adminPasswordInput');
    const toggleVisBtn = document.getElementById('togglePasswordVis');
    const bookForm = document.getElementById('adminBookForm');
    const cancelEditBtn = document.getElementById('adminCancelEditBtn');
    const logoutBtn = document.getElementById('adminLogoutBtn');
    const resetDataBtn = document.getElementById('adminResetDataBtn');
    const coverFileInput = document.getElementById('bookCoverFile');

    // Parol ko'rsatish / yashirish
    toggleVisBtn.addEventListener('click', () => {
      const isPass = passwordInput.type === 'password';
      passwordInput.type = isPass ? 'text' : 'password';
    });

    // Admin login formasi
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = passwordInput.value.trim();
      const errBox = document.getElementById('adminLoginError');
      const dialog = document.getElementById('adminLoginDialog');

      if (val === ADMIN_SECRET) {
        isAuthenticated = true;
        errBox.classList.remove('show');
        passwordInput.value = '';
        window.BookStore.closeModal('adminLoginModal');
        openDashboard();
        window.BookStore.showToast(window.BookStore.t('toast_admin_welcome'), 'success');
      } else {
        errBox.textContent = window.BookStore.t('admin_wrong_password');
        errBox.classList.add('show');
        dialog.classList.remove('shake');
        void dialog.offsetWidth;
        dialog.classList.add('shake');
        passwordInput.focus();
      }
    });

    // Admin asosiy tablar (Kitoblar | Buyurtmalar)
    document.querySelectorAll('[data-admin-tab]').forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        activeAdminTab = tabBtn.getAttribute('data-admin-tab');
        document.querySelectorAll('[data-admin-tab]').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-admin-tab') === activeAdminTab);
        });
        document.getElementById('adminBooksTab').style.display = activeAdminTab === 'books' ? 'block' : 'none';
        document.getElementById('adminOrdersTab').style.display = activeAdminTab === 'orders' ? 'block' : 'none';
        if (activeAdminTab === 'orders') {
          renderOrdersList();
        }
      });
    });

    // Forma til tablari (UZ / EN / RU)
    document.querySelectorAll('[data-form-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetLang = btn.getAttribute('data-form-lang');
        document.querySelectorAll('[data-form-lang]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        document.querySelectorAll('.form-lang-pane').forEach((pane) => {
          pane.style.display = pane.getAttribute('data-pane') === targetLang ? 'block' : 'none';
        });
      });
    });

    // Qurilmadan rasm yuklash (Base64)
    coverFileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) {
        uploadedBase64 = '';
        return;
      }
      const reader = new FileReader();
      reader.onload = function (ev) {
        uploadedBase64 = ev.target.result;
      };
      reader.readAsDataURL(file);
    });

    // Kitob qo'shish / tahrirlash saqlash
    bookForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleSaveBook();
    });

    cancelEditBtn.addEventListener('click', () => {
      resetForm();
    });

    logoutBtn.addEventListener('click', () => {
      isAuthenticated = false;
      resetForm();
      window.BookStore.closeModal('adminPanelModal');
    });

    resetDataBtn.addEventListener('click', () => {
      if (confirm(window.BookStore.t('confirm_reset'))) {
        window.BookStore.books = window.BookStore.resetBooks();
        resetForm();
        window.BookStore.refreshAll();
        renderAdminList();
        window.BookStore.showToast(window.BookStore.t('toast_reset_done'), 'info');
      }
    });
  }

  function openAdminEntry() {
    if (isAuthenticated) {
      openDashboard();
    } else {
      document.getElementById('adminLoginError').classList.remove('show');
      document.getElementById('adminPasswordInput').value = '';
      window.BookStore.openModal('adminLoginModal');
      setTimeout(() => {
        document.getElementById('adminPasswordInput').focus();
      }, 150);
    }
  }

  function openDashboard() {
    renderAdminList();
    renderOrdersList();
    window.BookStore.openModal('adminPanelModal');
  }

  function inferSceneByGenre(genre) {
    const map = {
      folk: 'zumrad',
      programming: 'python',
      english: 'english',
      selfdev: 'selfdev',
      classic: 'samarkand',
      historical: 'stars',
      poetry: 'poetry',
      modern: 'mother'
    };
    return map[genre] || 'default';
  }

  function handleSaveBook() {
    const editId = document.getElementById('editBookId').value.trim();

    const titleUz = document.getElementById('bookTitleUz').value.trim();
    const authorUz = document.getElementById('bookAuthorUz').value.trim();
    const descUz = document.getElementById('bookDescUz').value.trim();
    const excerptUz = document.getElementById('bookExcerptUz').value.trim();

    const titleEn = document.getElementById('bookTitleEn').value.trim() || titleUz;
    const authorEn = document.getElementById('bookAuthorEn').value.trim() || authorUz;
    const descEn = document.getElementById('bookDescEn').value.trim() || descUz;
    const excerptEn = document.getElementById('bookExcerptEn').value.trim() || excerptUz;

    const titleRu = document.getElementById('bookTitleRu').value.trim() || titleUz;
    const authorRu = document.getElementById('bookAuthorRu').value.trim() || authorUz;
    const descRu = document.getElementById('bookDescRu').value.trim() || descUz;
    const excerptRu = document.getElementById('bookExcerptRu').value.trim() || excerptUz;

    const genre = document.getElementById('bookGenre').value;
    const price = Math.max(0, Number(document.getElementById('bookPrice').value) || 0);
    const year = document.getElementById('bookYear').value.trim() || '2025';
    const pages = Math.max(1, Number(document.getElementById('bookPages').value) || 120);
    const palette = document.getElementById('bookPalette').value || 'indigo';
    const urlInput = document.getElementById('bookCoverUrl').value.trim();

    const existingBook = editId ? window.BookStore.books.find((b) => b.id === editId) : null;
    let finalCover = urlInput;
    if (uploadedBase64) {
      finalCover = uploadedBase64;
    } else if (!urlInput && existingBook && existingBook.coverImage && existingBook.coverImage.startsWith('data:')) {
      finalCover = existingBook.coverImage;
    }

    const bookObj = {
      id: editId || ('book-' + Date.now()),
      genre,
      scene: (existingBook && existingBook.scene) || inferSceneByGenre(genre),
      price,
      year,
      pages,
      palette,
      coverImage: finalCover,
      title: { uz: titleUz, en: titleEn, ru: titleRu },
      author: { uz: authorUz, en: authorEn, ru: authorRu },
      description: { uz: descUz, en: descEn, ru: descRu },
      excerpt: {
        uz: excerptUz || descUz,
        en: excerptEn || descEn,
        ru: excerptRu || descRu
      },
      screenshots: existingBook && existingBook.screenshots ? existingBook.screenshots : undefined
    };

    if (editId) {
      const idx = window.BookStore.books.findIndex((b) => b.id === editId);
      if (idx !== -1) {
        window.BookStore.books[idx] = bookObj;
      }
      window.BookStore.showToast(window.BookStore.t('toast_book_updated'), 'success');
    } else {
      window.BookStore.books.unshift(bookObj);
      window.BookStore.showToast(window.BookStore.t('toast_book_added'), 'success');
    }

    window.BookStore.saveBooks(window.BookStore.books);
    resetForm();
    window.BookStore.refreshAll();
    renderAdminList();
  }

  function startEdit(bookId) {
    const book = window.BookStore.books.find((b) => b.id === bookId);
    if (!book) return;

    document.getElementById('editBookId').value = book.id;
    document.getElementById('bookTitleUz').value = book.title.uz || '';
    document.getElementById('bookAuthorUz').value = book.author.uz || '';
    document.getElementById('bookDescUz').value = book.description.uz || '';
    document.getElementById('bookExcerptUz').value = (book.excerpt && book.excerpt.uz) || '';

    document.getElementById('bookTitleEn').value = book.title.en || '';
    document.getElementById('bookAuthorEn').value = book.author.en || '';
    document.getElementById('bookDescEn').value = book.description.en || '';
    document.getElementById('bookExcerptEn').value = (book.excerpt && book.excerpt.en) || '';

    document.getElementById('bookTitleRu').value = book.title.ru || '';
    document.getElementById('bookAuthorRu').value = book.author.ru || '';
    document.getElementById('bookDescRu').value = book.description.ru || '';
    document.getElementById('bookExcerptRu').value = (book.excerpt && book.excerpt.ru) || '';

    document.getElementById('bookGenre').value = book.genre || 'folk';
    document.getElementById('bookPrice').value = book.price || 0;
    document.getElementById('bookYear').value = book.year || '2025';
    document.getElementById('bookPages').value = book.pages || 150;
    document.getElementById('bookPalette').value = book.palette || 'indigo';
    document.getElementById('bookCoverUrl').value = (book.coverImage && !book.coverImage.startsWith('data:')) ? book.coverImage : '';
    document.getElementById('bookCoverFile').value = '';
    uploadedBase64 = '';

    document.getElementById('adminFormHeading').textContent = window.BookStore.t('admin_edit_title');
    document.getElementById('adminSaveBtn').textContent = window.BookStore.t('admin_update_btn');
    document.getElementById('adminCancelEditBtn').style.display = 'inline-flex';

    document.querySelector('[data-form-lang="uz"]').click();
  }

  function deleteBook(bookId) {
    if (!confirm(window.BookStore.t('confirm_delete'))) return;

    window.BookStore.books = window.BookStore.books.filter((b) => b.id !== bookId);
    window.BookStore.saveBooks(window.BookStore.books);

    if (window.BookStore.removeFromCart) {
      window.BookStore.removeFromCart(bookId, true);
    }

    if (document.getElementById('editBookId').value === bookId) {
      resetForm();
    }

    window.BookStore.refreshAll();
    renderAdminList();
    window.BookStore.showToast(window.BookStore.t('toast_book_deleted'), 'info');
  }

  function resetForm() {
    document.getElementById('adminBookForm').reset();
    document.getElementById('editBookId').value = '';
    uploadedBase64 = '';
    document.getElementById('adminFormHeading').textContent = window.BookStore.t('admin_add_title');
    document.getElementById('adminSaveBtn').textContent = window.BookStore.t('admin_save_btn');
    document.getElementById('adminCancelEditBtn').style.display = 'none';
  }

  function updateAdminStats() {
    const books = window.BookStore.books || [];
    const orders = window.BookStore.loadOrders();
    const total = books.length;
    const folkCount = books.filter((b) => b.genre === 'folk').length;
    const avgPrice = total > 0 ? Math.round(books.reduce((sum, b) => sum + (Number(b.price) || 0), 0) / total) : 0;

    const elCount = document.getElementById('adminStatCount');
    const elOrders = document.getElementById('adminStatOrders');
    const elFolk = document.getElementById('adminStatFolk');
    const elAvg = document.getElementById('adminStatAvgPrice');
    const badge = document.getElementById('adminOrdersBadge');

    if (elCount) elCount.textContent = total;
    if (elOrders) elOrders.textContent = orders.length;
    if (elFolk) elFolk.textContent = folkCount;
    if (elAvg) elAvg.textContent = window.BookStore.formatPrice(avgPrice);
    if (badge) badge.textContent = orders.length;
  }

  function renderAdminList() {
    updateAdminStats();
    const listEl = document.getElementById('adminBookList');
    if (!listEl) return;

    const books = window.BookStore.books || [];
    if (books.length === 0) {
      listEl.innerHTML = `<p style="color:var(--text-muted); text-align:center; padding:24px;">${window.BookStore.t('empty_title')}</p>`;
      return;
    }

    listEl.innerHTML = books.map((book) => {
      const title = window.BookStore.getLocalized(book.title);
      const author = window.BookStore.getLocalized(book.author);
      const genreLabel = window.BookStore.t('genre_' + book.genre);

      return `
        <div class="admin-book-row">
          <div class="admin-book-thumb">
            ${window.BookStore.renderBookCover(book)}
          </div>
          <div class="admin-book-info">
            <h4 title="${window.BookStore.escapeSvgText(title)}">${window.BookStore.escapeSvgText(title)}</h4>
            <p>${window.BookStore.escapeSvgText(author)} · ${genreLabel} · ${window.BookStore.formatPrice(book.price)}</p>
          </div>
          <div class="admin-book-btns">
            <button type="button" class="btn btn-glass btn-sm" data-admin-edit="${book.id}">${window.BookStore.t('admin_edit_btn')}</button>
            <button type="button" class="btn btn-danger btn-sm" data-admin-delete="${book.id}">${window.BookStore.t('admin_delete_btn')}</button>
          </div>
        </div>
      `;
    }).join('');

    listEl.querySelectorAll('[data-admin-edit]').forEach((btn) => {
      btn.addEventListener('click', () => startEdit(btn.getAttribute('data-admin-edit')));
    });

    listEl.querySelectorAll('[data-admin-delete]').forEach((btn) => {
      btn.addEventListener('click', () => deleteBook(btn.getAttribute('data-admin-delete')));
    });
  }

  /* ========================================================================
     KELGAN BUYURTMALARNI KO'RISH VA BOSHQARISH
     ======================================================================== */
  function renderOrdersList() {
    updateAdminStats();
    const listEl = document.getElementById('adminOrdersList');
    if (!listEl) return;

    const orders = window.BookStore.loadOrders();
    if (orders.length === 0) {
      listEl.innerHTML = `<p style="color:var(--text-muted); text-align:center; padding:36px 12px;">${window.BookStore.t('admin_orders_empty')}</p>`;
      return;
    }

    listEl.innerHTML = orders.map((order) => {
      const statusClass = order.status === 'done' ? 'done' : 'new';
      const statusText = order.status === 'done' ? window.BookStore.t('order_status_done') : window.BookStore.t('order_status_new');
      const itemsHtml = (order.items || []).map((it) => `
        <div>• ${window.BookStore.escapeSvgText(it.title)} × ${it.qty} — <strong>${window.BookStore.formatPrice(it.price * it.qty)}</strong></div>
      `).join('');

      return `
        <div class="order-card">
          <div class="order-card-top">
            <div>
              <span class="order-customer">${window.BookStore.escapeSvgText(order.firstName)} ${window.BookStore.escapeSvgText(order.lastName)}</span>
              <span style="font-size:0.78rem; color:var(--text-muted); margin-left:8px;">#${order.id} · ${order.createdAt}</span>
            </div>
            <span class="order-status-badge ${statusClass}">${statusText}</span>
          </div>

          <div class="order-meta">
            <span>📞 <a href="tel:${window.BookStore.escapeSvgText(order.phone)}" style="color:var(--accent-indigo); font-weight:600;">${window.BookStore.escapeSvgText(order.phone)}</a></span>
            ${order.gmail ? `<span>✉️ ${window.BookStore.escapeSvgText(order.gmail)}</span>` : ''}
            <span>💰 <strong>${window.BookStore.formatPrice(order.total)}</strong></span>
          </div>

          <div class="order-books-list">
            ${itemsHtml}
          </div>

          <div style="display:flex; gap:8px; justify-content:flex-end;">
            ${order.status !== 'done' ? `<button type="button" class="btn btn-primary btn-sm" data-order-done="${order.id}">${window.BookStore.t('order_mark_done')}</button>` : ''}
            <button type="button" class="btn btn-danger btn-sm" data-order-del="${order.id}">${window.BookStore.t('order_delete')}</button>
          </div>
        </div>
      `;
    }).join('');

    listEl.querySelectorAll('[data-order-done]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-order-done');
        const all = window.BookStore.loadOrders();
        const target = all.find((o) => o.id === id);
        if (target) target.status = 'done';
        window.BookStore.saveOrders(all);
        renderOrdersList();
      });
    });

    listEl.querySelectorAll('[data-order-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-order-del');
        const all = window.BookStore.loadOrders().filter((o) => o.id !== id);
        window.BookStore.saveOrders(all);
        renderOrdersList();
      });
    });
  }

  return {
    init,
    openAdminEntry,
    renderAdminList,
    renderOrdersList
  };
})();
