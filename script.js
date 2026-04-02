/* ============================================================
   NocapFinds — Main JavaScript Engine
   Product rendering, filtering, search, and affiliate tracking
   ============================================================ */

// ── State ────────────────────────────────────────────────────
let allProducts = [];
let filteredProducts = [];
let currentCategory = 'all';
let currentSearch = '';

// ── Initialize ───────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initScrollEffects();
  loadProducts();
  initMobileMenu();
  initScrollTop();
});

// ── Header scroll effect ─────────────────────────────────────
function initHeader() {
  const header = document.querySelector('.header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

// ── Mobile Menu ──────────────────────────────────────────────
function initMobileMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const overlay = document.querySelector('.mobile-overlay');

  if (!toggle || !navLinks) return;

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    navLinks.classList.toggle('open');
    if (overlay) overlay.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  if (overlay) {
    overlay.addEventListener('click', () => {
      toggle.classList.remove('active');
      navLinks.classList.remove('open');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      navLinks.classList.remove('open');
      if (overlay) overlay.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

// ── Scroll-to-top button ─────────────────────────────────────
function initScrollTop() {
  const btn = document.querySelector('.scroll-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ── Scroll reveal animation ──────────────────────────────────
function initScrollEffects() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// ── Load Products ────────────────────────────────────────────
async function loadProducts() {
  const grid = document.getElementById('product-grid');
  const featuredGrid = document.getElementById('featured-grid');

  if (!grid && !featuredGrid) return;

  // Show skeletons while loading
  if (grid) grid.innerHTML = generateSkeletons(8);
  if (featuredGrid) featuredGrid.innerHTML = generateSkeletons(4);

  try {
    const response = await fetch('products.json');
    if (!response.ok) throw new Error('Failed to load products');
    allProducts = await response.json();

    // Render featured products on homepage
    if (featuredGrid) {
      const featured = allProducts.filter(p => p.featured);
      renderProducts(featured, featuredGrid);
    }

    // Render all products on products page
    if (grid) {
      filteredProducts = [...allProducts];
      renderProducts(filteredProducts, grid);
      initFilters();
      initSearch();
      updateProductCount();
    }
  } catch (error) {
    console.error('Error loading products:', error);
    const target = grid || featuredGrid;
    if (target) {
      target.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--color-text-muted);">
          <p style="font-size: 1.2rem; margin-bottom: 8px;">Oops! Couldn't load products</p>
          <p>Make sure <code>products.json</code> is in the same folder.</p>
        </div>`;
    }
  }
}

// ── Render Products ──────────────────────────────────────────
function renderProducts(products, container) {
  if (!container) return;

  if (products.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--color-text-muted);">
        <p style="font-size: 3rem; margin-bottom: 12px;">🔍</p>
        <p style="font-size: 1.1rem; margin-bottom: 8px;">No products found</p>
        <p>Try a different search or category</p>
      </div>`;
    return;
  }

  container.innerHTML = products.map(product => createProductCard(product)).join('');

  // Re-init scroll effects for new elements
  setTimeout(() => initScrollEffects(), 50);
}

// ── Create Product Card HTML ─────────────────────────────────
function createProductCard(product) {
  const badge = product.badge ? `<span class="product-card__badge">${product.badge}</span>` : '';
  const originalPrice = product.originalPrice ? `<span class="original">${product.originalPrice}</span>` : '';

  return `
    <article class="product-card fade-in" data-id="${product.id}" data-category="${product.category}">
      <div class="product-card__image">
        ${badge}
        <button class="product-card__wishlist" onclick="toggleWishlist('${product.id}', this)" title="Save for later">♡</button>
        <a href="post.html?id=${product.id}">
          <img src="${product.image}" alt="${product.title}" loading="lazy">
        </a>
      </div>
      <div class="product-card__body">
        <span class="product-card__category">${product.category}</span>
        <h3 class="product-card__title">
          <a href="post.html?id=${product.id}">${product.title}</a>
        </h3>
        <p class="product-card__desc">${product.description}</p>
        <div class="product-card__footer">
          <span class="product-card__price">${product.price} ${originalPrice}</span>
          <a href="${product.affiliateLink}" target="_blank" rel="noopener noreferrer" 
             class="product-card__cta" onclick="trackClick('${product.id}', '${product.title}')">
            Shop Now →
          </a>
        </div>
      </div>
    </article>`;
}

// ── Skeleton Loading ─────────────────────────────────────────
function generateSkeletons(count) {
  return Array(count).fill(`
    <div class="product-card">
      <div class="product-card__image skeleton" style="aspect-ratio: 4/5;"></div>
      <div class="product-card__body">
        <div class="skeleton" style="width: 60px; height: 12px; margin-bottom: 8px;"></div>
        <div class="skeleton" style="width: 100%; height: 20px; margin-bottom: 8px;"></div>
        <div class="skeleton" style="width: 80%; height: 14px; margin-bottom: 12px;"></div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div class="skeleton" style="width: 60px; height: 18px;"></div>
          <div class="skeleton" style="width: 80px; height: 32px; border-radius: 50px;"></div>
        </div>
      </div>
    </div>`
  ).join('');
}

// ── Category Filter ──────────────────────────────────────────
function initFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.dataset.category;
      applyFilters();
    });
  });
}

// ── Search ───────────────────────────────────────────────────
function initSearch() {
  const searchInput = document.getElementById('search-input');
  if (!searchInput) return;

  let debounceTimer;
  searchInput.addEventListener('input', (e) => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      currentSearch = e.target.value.toLowerCase().trim();
      applyFilters();
    }, 300);
  });
}

// ── Apply Filters ────────────────────────────────────────────
function applyFilters() {
  filteredProducts = allProducts.filter(product => {
    const matchesCategory = currentCategory === 'all' || product.category.toLowerCase() === currentCategory.toLowerCase();
    const matchesSearch = !currentSearch ||
      product.title.toLowerCase().includes(currentSearch) ||
      product.description.toLowerCase().includes(currentSearch) ||
      product.tags.some(tag => tag.toLowerCase().includes(currentSearch));
    return matchesCategory && matchesSearch;
  });

  const grid = document.getElementById('product-grid');
  renderProducts(filteredProducts, grid);
  updateProductCount();
}

// ── Update Product Count ─────────────────────────────────────
function updateProductCount() {
  const countEl = document.getElementById('product-count');
  if (countEl) {
    countEl.textContent = `${filteredProducts.length} product${filteredProducts.length !== 1 ? 's' : ''} found`;
  }
}

// ── Wishlist Toggle ──────────────────────────────────────────
function toggleWishlist(productId, btn) {
  const wishlist = JSON.parse(localStorage.getItem('nocap_wishlist') || '[]');
  const index = wishlist.indexOf(productId);

  if (index > -1) {
    wishlist.splice(index, 1);
    btn.textContent = '♡';
    btn.style.background = '';
    btn.style.color = '';
  } else {
    wishlist.push(productId);
    btn.textContent = '♥';
    btn.style.background = 'var(--color-accent-rose)';
    btn.style.color = 'white';
  }

  localStorage.setItem('nocap_wishlist', JSON.stringify(wishlist));
  showToast(index > -1 ? 'Removed from favorites' : 'Added to favorites ♥');
}

// ── Affiliate Click Tracking ─────────────────────────────────
function trackClick(productId, productTitle) {
  const clicks = JSON.parse(localStorage.getItem('nocap_clicks') || '[]');
  clicks.push({
    productId,
    productTitle,
    timestamp: new Date().toISOString(),
    page: window.location.pathname
  });
  localStorage.setItem('nocap_clicks', JSON.stringify(clicks));
}

// ── Load Single Product (Post Page) ──────────────────────────
async function loadPostDetail() {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id');

  if (!productId) {
    window.location.href = 'products.html';
    return;
  }

  try {
    const response = await fetch('products.json');
    const products = await response.json();
    const product = products.find(p => p.id === productId);

    if (!product) {
      window.location.href = 'products.html';
      return;
    }

    // Fill in post detail
    document.getElementById('post-image').src = product.image;
    document.getElementById('post-image').alt = product.title;
    document.getElementById('post-category').textContent = product.category;
    document.getElementById('post-title').textContent = product.title;
    document.getElementById('post-date').textContent = formatDate(product.dateAdded);
    document.getElementById('post-body').textContent = product.description;
    document.getElementById('post-price').textContent = product.price;
    document.getElementById('post-cta').href = product.affiliateLink;
    document.getElementById('post-cta').onclick = () => trackClick(product.id, product.title);

    // Update page title
    document.title = `${product.title} — nocapfinds`;

    // Load related products
    const related = products
      .filter(p => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
    const relatedGrid = document.getElementById('related-grid');
    if (relatedGrid && related.length > 0) {
      renderProducts(related, relatedGrid);
    }
  } catch (error) {
    console.error('Error loading product:', error);
  }
}

// ── Format Date ──────────────────────────────────────────────
function formatDate(dateString) {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-US', options);
}

// ── Toast Notification ───────────────────────────────────────
function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 2500);
}

// ── Newsletter Form ──────────────────────────────────────────
function handleNewsletter(event) {
  event.preventDefault();
  const email = event.target.querySelector('input[type="email"]').value;
  if (email) {
    showToast('Thanks for subscribing! 💌');
    event.target.reset();
  }
}
