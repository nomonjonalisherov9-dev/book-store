/* ==========================================================================
   Book Store — Minimalistik va Zamonaviy Icon Muqovalar
   Muallif: No'monjon Alisherov
   ========================================================================== */

window.BookStore = window.BookStore || {};

window.BookStore.coverPalettes = {
  indigo: { bg1: '#0B1128', bg2: '#3B4BFF', bg3: '#7C3AED', accent: '#C7D2FE' },
  emerald: { bg1: '#062422', bg2: '#0F766E', bg3: '#10B981', accent: '#A7F3D0' },
  crimson: { bg1: '#280915', bg2: '#BE123C', bg3: '#F43F5E', accent: '#FECDD3' },
  gold: { bg1: '#1E1407', bg2: '#B45309', bg3: '#F59E0B', accent: '#FEF3C7' },
  ocean: { bg1: '#071A30', bg2: '#1D4ED8', bg3: '#06B6D4', accent: '#BAE6FD' },
  violet: { bg1: '#160B2E', bg2: '#6D28D9', bg3: '#A855F7', accent: '#DDD6FE' }
};

window.BookStore.escapeSvgText = function (str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
};

window.BookStore.getGenreIconPath = function (genre) {
  switch (genre) {
    case 'folk':
      // Sehrli yulduz / ertak iconi
      return `
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      `;
    case 'programming':
      // Kod </> iconi
      return `
        <polyline points="16 18 22 12 16 6"/>
        <polyline points="8 6 2 12 8 18"/>
        <line x1="14" y1="4" x2="10" y2="20"/>
      `;
    case 'english':
      // Globus / til iconi
      return `
        <circle cx="12" cy="12" r="10"/>
        <line x1="2" y1="12" x2="22" y2="12"/>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      `;
    case 'selfdev':
      // O'sish / maqsad iconi
      return `
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
        <polyline points="17 6 23 6 23 12"/>
      `;
    case 'poetry':
      // Pat qalam / nazm iconi
      return `
        <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/>
        <line x1="16" y1="8" x2="2" y2="22"/>
        <line x1="17.5" y1="15" x2="9" y2="15"/>
      `;
    case 'historical':
      // Kompas / tarix iconi
      return `
        <circle cx="12" cy="12" r="10"/>
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>
      `;
    default:
      // Ochiq kitob iconi (mumtoz va zamonaviy adabiyot)
      return `
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
      `;
  }
};

/* Asosiy Icon-uslubidagi Kitob Muqovasi */
window.BookStore.renderBookCover = function (book, lang) {
  const title = window.BookStore.getLocalized(book.title, lang);

  if (book.coverImage && book.coverImage.trim() !== '') {
    return `<img src="${book.coverImage}" alt="${window.BookStore.escapeSvgText(title)}" loading="lazy">`;
  }

  const p = window.BookStore.coverPalettes[book.palette] || window.BookStore.coverPalettes.indigo;
  const uid = 'ic_' + String(book.id).replace(/[^a-zA-Z0-9]/g, '') + '_' + Math.floor(Math.random() * 10000);
  const iconPath = window.BookStore.getGenreIconPath(book.genre);

  return `
    <svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${window.BookStore.escapeSvgText(title)}">
      <defs>
        <linearGradient id="${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${p.bg1}"/>
          <stop offset="55%" stop-color="${p.bg2}"/>
          <stop offset="100%" stop-color="${p.bg3}"/>
        </linearGradient>
        <radialGradient id="${uid}_glow" cx="50%" cy="46%" r="48%">
          <stop offset="0%" stop-color="${p.accent}" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="${p.bg1}" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <rect width="300" height="400" fill="url(#${uid})"/>
      <rect width="300" height="400" fill="url(#${uid}_glow)"/>

      <!-- Ingichka ramka -->
      <rect x="20" y="20" width="260" height="360" rx="18" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="1.2"/>

      <!-- Markaziy shisha doira + Icon -->
      <circle cx="150" cy="188" r="64" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.28)" stroke-width="1.5"/>
      <g transform="translate(114, 152) scale(3)" fill="none" stroke="#FFFFFF" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
        ${iconPath}
      </g>

      <text x="150" y="346" text-anchor="middle" fill="rgba(255,255,255,0.62)" font-family="Plus Jakarta Sans, sans-serif" font-weight="700" font-size="11" letter-spacing="2.4">BOOK STORE</text>
    </svg>
  `;
};

/* Sahifa preview uchun toza Icon kartasi */
window.BookStore.renderPageScreenshot = function (book, pageIdx) {
  const p = window.BookStore.coverPalettes[book.palette] || window.BookStore.coverPalettes.indigo;
  const uid = 'pgi_' + String(book.id).replace(/[^a-zA-Z0-9]/g, '') + '_' + pageIdx + '_' + Math.floor(Math.random() * 10000);
  const iconPath = window.BookStore.getGenreIconPath(book.genre);
  const pageNum = pageIdx + 1;

  return `
    <svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${p.bg1}"/>
          <stop offset="55%" stop-color="${p.bg2}"/>
          <stop offset="100%" stop-color="${p.bg3}"/>
        </linearGradient>
      </defs>
      <rect width="320" height="220" fill="url(#${uid})"/>
      <rect x="14" y="14" width="292" height="192" rx="14" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1.2"/>
      <circle cx="160" cy="110" r="46" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.3)" stroke-width="1.4"/>
      <g transform="translate(133, 83) scale(2.25)" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        ${iconPath}
      </g>
    </svg>
    <span class="screenshot-art-badge">#${pageNum}</span>
  `;
};
