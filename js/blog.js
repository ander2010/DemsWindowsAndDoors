/* ════════════════════════════════════════════════
   DEM Blog — blog.js
   Reads blog-data.json and renders article cards.
   Supports bilingual (EN/ES), category filter,
   search, and load-more pagination.
════════════════════════════════════════════════ */

// ── TRANSLATIONS (blog-specific) ──────────────
const BT = {
  en: {
    nav_services: 'Services', nav_about: 'About', nav_blog: 'Blog', nav_cta: 'Free Quote',
    bc_home: 'Home', bc_blog: 'Blog',
    blog_eyebrow: 'Resources &amp; Guides',
    blog_title: 'Impact Windows &amp; Doors<br><em>Blog</em>',
    blog_desc: 'Expert tips, cost guides, and how-tos from Miami\'s licensed impact window and door specialists.',
    filter_label: 'Filter by:',
    cat_all: 'All Articles', cat_windows: 'Impact Windows', cat_doors: 'Impact Doors',
    cat_remodeling: 'Remodeling', cat_tips: 'Tips &amp; Guides',
    search_label: 'Search articles', search_ph: 'Search articles…',
    count_one: 'article', count_many: 'articles', count_showing: 'Showing',
    read_more: 'Read Article →', read_time: 'min read',
    load_more: 'Load More Articles',
    empty_title: 'No articles found', empty_sub: 'Try a different category or search term.',
    cta_eyebrow: 'Ready to Start?',
    cta_title: 'Get a Free Quote Today — <em>No Commitment</em>',
    cta_sub: 'Our licensed specialists serve Miami-Dade &amp; Broward County.',
    cta_btn: 'Request Free Quote →',
    footer_tagline: 'Impact Windows &amp; Doors<br>Miami-Dade &amp; Broward, Florida',
    footer_services_title: 'Services', footer_company_title: 'Company', footer_contact_title: 'Contact',
    footer_l1: 'Impact Windows', footer_l2: 'Impact Doors', footer_l3: 'General Remodeling',
    footer_about: 'About Us', footer_faq: 'FAQ', footer_privacy: 'Privacy Policy',
    footer_copy: '© 2025 DEM Remodeling Group. All rights reserved.',
    footer_lic: 'Florida Licensed Contractor · Miami-Dade NOA Certified'
  },
  es: {
    nav_services: 'Servicios', nav_about: 'Nosotros', nav_blog: 'Blog', nav_cta: 'Cotización',
    bc_home: 'Inicio', bc_blog: 'Blog',
    blog_eyebrow: 'Recursos y Guías',
    blog_title: 'Blog de Ventanas<br>y Puertas de <em>Impacto</em>',
    blog_desc: 'Consejos, guías de costos y tutoriales de los especialistas certificados en ventanas y puertas de impacto de Miami.',
    filter_label: 'Filtrar por:',
    cat_all: 'Todos los artículos', cat_windows: 'Ventanas de Impacto', cat_doors: 'Puertas de Impacto',
    cat_remodeling: 'Remodelación', cat_tips: 'Consejos y Guías',
    search_label: 'Buscar artículos', search_ph: 'Buscar artículos…',
    count_one: 'artículo', count_many: 'artículos', count_showing: 'Mostrando',
    read_more: 'Leer artículo →', read_time: 'min de lectura',
    load_more: 'Cargar más artículos',
    empty_title: 'No se encontraron artículos', empty_sub: 'Intenta con otra categoría o término de búsqueda.',
    cta_eyebrow: '¿Listo para empezar?',
    cta_title: 'Cotización Gratis Hoy — <em>Sin Compromiso</em>',
    cta_sub: 'Nuestros especialistas certificados atienden Miami-Dade y Broward.',
    cta_btn: 'Solicitar cotización gratis →',
    footer_tagline: 'Ventanas y Puertas de Impacto<br>Miami-Dade &amp; Broward, Florida',
    footer_services_title: 'Servicios', footer_company_title: 'Empresa', footer_contact_title: 'Contacto',
    footer_l1: 'Ventanas de Impacto', footer_l2: 'Puertas de Impacto', footer_l3: 'Remodelación General',
    footer_about: 'Nosotros', footer_faq: 'FAQ', footer_privacy: 'Política de Privacidad',
    footer_copy: '© 2025 DEM Remodeling Group. Todos los derechos reservados.',
    footer_lic: 'Contratista Licenciado en Florida · Certificado NOA Miami-Dade'
  }
};

// ── STATE ──────────────────────────────────────
let allArticles   = [];
let filteredList  = [];
let currentCat    = 'all';
let searchQuery   = '';
let visibleCount  = 6;
const PAGE_SIZE   = 6;
let currentLang   = localStorage.getItem('dem-lang') || 'en';

// ── ELEMENTS ──────────────────────────────────
const blogGrid    = document.getElementById('blog-grid');
const skeleton    = document.getElementById('blog-skeleton');
const emptyState  = document.getElementById('blog-empty');
const countLabel  = document.getElementById('articles-count');
const loadMoreWrap = document.getElementById('load-more-wrap');
const loadMoreBtn  = document.getElementById('load-more-btn');
const searchInput  = document.getElementById('blog-search-input');

// ── DATE FORMATTING ────────────────────────────
function formatDate(iso) {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString(currentLang === 'es' ? 'es-US' : 'en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  });
}

// ── RENDER A SINGLE CARD ──────────────────────
function renderCard(article, isFeatured) {
  const lang = currentLang;
  const title = article[`title_${lang}`] || article.title_en;
  const desc  = article[`description_${lang}`] || article.description_en;
  const cat   = article[`category_${lang}`]    || article.category_en;
  const d     = BT[lang];

  const imgEl = article.image
    ? `<img src="images/${article.image}" alt="${title}" width="600" height="338" loading="lazy" onerror="this.parentElement.classList.add('no-img');this.remove();">`
    : `<div class="card-img-placeholder" aria-hidden="true"><svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor"><path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/></svg></div>`;

  const card = document.createElement('article');
  card.className = `article-card${isFeatured ? ' featured' : ''}`;
  card.setAttribute('role', 'listitem');
  card.innerHTML = `
    <a href="${article.file}" class="card-img" aria-label="${title}">
      ${imgEl}
      <span class="card-cat" data-cat="${article.category}">${cat}</span>
    </a>
    <div class="card-body">
      <h2 class="card-title">${title}</h2>
      <p class="card-desc">${desc}</p>
      <div class="card-meta">
        <span class="card-date">${formatDate(article.date)}</span>
        ${article.read_time ? `<span class="card-read-time">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm.01 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/></svg>
          ${article.read_time} ${d.read_time}
        </span>` : ''}
      </div>
      <a href="${article.file}" class="card-link" aria-label="${title}">${d.read_more}</a>
    </div>`;

  card.querySelector('.card-img').addEventListener('click', () => { window.location.href = article.file; });
  return card;
}

// ── RENDER GRID ────────────────────────────────
function renderGrid() {
  const d = BT[currentLang];
  const slice = filteredList.slice(0, visibleCount);

  blogGrid.innerHTML = '';
  blogGrid.setAttribute('role', 'list');

  if (filteredList.length === 0) {
    blogGrid.hidden = true;
    emptyState.hidden = false;
    loadMoreWrap.hidden = true;
    countLabel.textContent = '';
    return;
  }

  emptyState.hidden = true;
  blogGrid.hidden = false;

  slice.forEach((article, i) => {
    const isFeatured = i === 0 && article.featured && filteredList.length > 1 && currentCat === 'all' && !searchQuery;
    blogGrid.appendChild(renderCard(article, isFeatured));
  });

  // Count label
  const total = filteredList.length;
  const shown = Math.min(visibleCount, total);
  countLabel.textContent = `${d.count_showing} ${shown} ${shown === 1 ? d.count_one : d.count_many}${total > shown ? ` of ${total}` : ''}`;

  // Load more
  if (visibleCount < filteredList.length) {
    loadMoreWrap.hidden = false;
    if (loadMoreBtn) loadMoreBtn.innerHTML = d.load_more;
  } else {
    loadMoreWrap.hidden = true;
  }
}

// ── APPLY FILTERS ─────────────────────────────
function applyFilters() {
  filteredList = allArticles.filter(a => {
    const matchCat  = currentCat === 'all' || a.category === currentCat;
    const q = searchQuery.toLowerCase();
    const matchSearch = !q
      || (a.title_en  || '').toLowerCase().includes(q)
      || (a.title_es  || '').toLowerCase().includes(q)
      || (a.description_en || '').toLowerCase().includes(q)
      || (a.description_es || '').toLowerCase().includes(q);
    return matchCat && matchSearch;
  });
  visibleCount = PAGE_SIZE;
  renderGrid();
}

// ── LOAD ARTICLES ─────────────────────────────
async function loadArticles() {
  try {
    const res  = await fetch('blog-data.json?_=' + Date.now());
    if (!res.ok) throw new Error('fetch failed');
    const data = await res.json();
    // Sort by date descending
    allArticles = data.sort((a, b) => new Date(b.date) - new Date(a.date));
  } catch {
    allArticles = [];
  }

  // Hide skeleton, show grid
  if (skeleton) skeleton.hidden = true;
  applyFilters();
}

// ── CATEGORY FILTER CLICKS ────────────────────
document.querySelectorAll('.filter-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    currentCat = btn.dataset.cat;
    applyFilters();
  });
});

// ── SEARCH ────────────────────────────────────
let searchTimer;
if (searchInput) {
  searchInput.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      searchQuery = searchInput.value.trim();
      applyFilters();
    }, 280);
  });
}

// ── LOAD MORE ────────────────────────────────
if (loadMoreBtn) {
  loadMoreBtn.addEventListener('click', () => {
    visibleCount += PAGE_SIZE;
    renderGrid();
    // Scroll to new content smoothly
    const cards = blogGrid.querySelectorAll('.article-card');
    const newCard = cards[visibleCount - PAGE_SIZE];
    if (newCard) newCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

// ── BLOG-SPECIFIC i18n ────────────────────────
function applyBlogLang(lang) {
  currentLang = lang;
  const d = BT[lang];

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (d[key] !== undefined) el.innerHTML = d[key];
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    if (d[key] !== undefined) el.placeholder = d[key];
  });

  // Update page meta
  document.title = lang === 'es'
    ? 'Blog de Ventanas de Impacto Miami | DEM Remodeling Group'
    : 'Impact Windows Blog Miami | DEM Remodeling Group';
  const metaDesc = document.getElementById('page-desc');
  if (metaDesc) {
    metaDesc.content = lang === 'es'
      ? 'Consejos, guías de costos y recursos sobre ventanas y puertas de impacto en Miami-Dade y Broward por DEM Remodeling Group.'
      : 'Expert tips, cost guides, and how-tos about impact windows and doors in Miami-Dade and Broward County.';
  }

  // Re-render cards in new language
  if (allArticles.length > 0) renderGrid();
}

// Override main.js applyLang for this page
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const lang = btn.dataset.lang;
    document.querySelectorAll('.lang-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.lang === lang);
      b.setAttribute('aria-pressed', (b.dataset.lang === lang).toString());
    });
    localStorage.setItem('dem-lang', lang);
    applyBlogLang(lang);
  });
});

// ── INIT ──────────────────────────────────────
applyBlogLang(currentLang);
loadArticles();
