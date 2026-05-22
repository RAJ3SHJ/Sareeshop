/* ============================================================
   GO WOMEN – main.js | Cart, Filters, Animations
   ============================================================ */

/* ── Cart State ─────────────────────────────────────────────── */
let cart = JSON.parse(localStorage.getItem('gowomen_cart')) || [];

function saveCart() {
  localStorage.setItem('gowomen_cart', JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('.cart-badge').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}

function addToCart(id, name, price, image, type) {
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, name, price, image, type, qty: 1 });
  }
  saveCart();
  showToast('✨ Added to cart — ' + name, 'success');
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  if (typeof renderCart === 'function') renderCart();
}

function updateQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  if (typeof renderCart === 'function') renderCart();
}

/* ── Toast Notifications ────────────────────────────────────── */
function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${type === 'success' ? '🛍️' : 'ℹ️'}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('removing');
    toast.addEventListener('animationend', () => toast.remove());
  }, 3000);
}

/* ── Wishlist ───────────────────────────────────────────────── */
let wishlist = JSON.parse(localStorage.getItem('gowomen_wishlist')) || [];

function toggleWishlist(id, name, btn) {
  const idx = wishlist.indexOf(id);
  if (idx === -1) {
    wishlist.push(id);
    btn.classList.add('active');
    btn.innerHTML = '❤️';
    showToast('💖 Added to wishlist — ' + name);
  } else {
    wishlist.splice(idx, 1);
    btn.classList.remove('active');
    btn.innerHTML = '🤍';
  }
  localStorage.setItem('gowomen_wishlist', JSON.stringify(wishlist));
}

function initWishlistBtns() {
  document.querySelectorAll('.wishlist-btn').forEach(btn => {
    const id = btn.dataset.id;
    if (wishlist.includes(id)) {
      btn.classList.add('active');
      btn.innerHTML = '❤️';
    }
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      e.preventDefault();
      toggleWishlist(id, btn.dataset.name || '', btn);
    });
  });
}

/* ── Scroll Reveal ──────────────────────────────────────────── */
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    observer.observe(el);
  });
}

/* ── Navbar Scroll Effect ───────────────────────────────────── */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });

  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      hamburger.querySelectorAll('span').forEach((s, i) => {
        if (navLinks.classList.contains('open')) {
          if (i === 0) s.style.transform = 'rotate(45deg) translate(5px, 5px)';
          if (i === 1) s.style.opacity = '0';
          if (i === 2) s.style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
          s.style.transform = ''; s.style.opacity = '';
        }
      });
    });
  }
}

/* ── Newsletter Form ────────────────────────────────────────── */
function initNewsletter() {
  const form = document.querySelector('.newsletter-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input');
    if (input.value.trim()) {
      showToast('🎉 Thank you for subscribing!');
      input.value = '';
    }
  });
}

/* ── Smooth Active Nav Link ─────────────────────────────────── */
function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

/* ── Product Data ───────────────────────────────────────────── */
const products = [
  { id: 'p01', name: 'Crimson Zari Banarasi', type: 'Banarasi', fabric: 'Silk', occasion: 'Wedding', color: 'red', price: 8500, mrp: 12000, image: 'images/saree_banarasi_red.png', badge: 'bestseller', rating: 4.8, reviews: 124 },
  { id: 'p02', name: 'Royal Peacock Kanjivaram', type: 'Kanjivaram', fabric: 'Silk', occasion: 'Wedding', color: 'blue', price: 12000, mrp: 16500, image: 'images/saree_kanjivaram_blue.png', badge: 'bestseller', rating: 4.9, reviews: 98 },
  { id: 'p03', name: 'Emerald Silver Chanderi', type: 'Chanderi', fabric: 'Cotton Silk', occasion: 'Party', color: 'green', price: 3500, mrp: 5000, image: 'images/saree_chanderi_green.png', badge: 'new', rating: 4.6, reviews: 57 },
  { id: 'p04', name: 'Blush Embroidered Georgette', type: 'Georgette', fabric: 'Georgette', occasion: 'Party', color: 'pink', price: 2800, mrp: 4200, image: 'images/saree_georgette_pink.png', badge: 'new', rating: 4.7, reviews: 83 },
  { id: 'p05', name: 'Golden Amber Tussar', type: 'Tussar', fabric: 'Tussar Silk', occasion: 'Festival', color: 'gold', price: 6800, mrp: 9500, image: 'images/saree_tussar_gold.png', badge: '', rating: 4.5, reviews: 42 },
  { id: 'p06', name: 'Wine Red Net Elegance', type: 'Net', fabric: 'Net', occasion: 'Party', color: 'wine', price: 5500, mrp: 7800, image: 'images/saree_net_wine.png', badge: '', rating: 4.6, reviews: 61 },
  { id: 'p07', name: 'Mustard Ikat Cotton', type: 'Cotton', fabric: 'Cotton', occasion: 'Casual', color: 'yellow', price: 1800, mrp: 2800, image: 'images/saree_cotton_mustard.png', badge: 'new', rating: 4.4, reviews: 39 },
  { id: 'p08', name: 'Peacock Silk Grandeur', type: 'Silk', fabric: 'Pure Silk', occasion: 'Wedding', color: 'green', price: 11000, mrp: 15000, image: 'images/saree_silk_peacock.png', badge: 'bestseller', rating: 4.9, reviews: 156 },
  { id: 'p09', name: 'Purple Brocade Banarasi', type: 'Banarasi', fabric: 'Silk', occasion: 'Festival', color: 'purple', price: 9200, mrp: 13000, image: 'images/saree_banarasi_red.png', badge: '', rating: 4.7, reviews: 71 },
  { id: 'p10', name: 'Teal Temple Kanjivaram', type: 'Kanjivaram', fabric: 'Silk', occasion: 'Wedding', color: 'teal', price: 14500, mrp: 20000, image: 'images/saree_kanjivaram_blue.png', badge: 'bestseller', rating: 5.0, reviews: 88 },
  { id: 'p11', name: 'Ivory Silver Chanderi', type: 'Chanderi', fabric: 'Cotton Silk', occasion: 'Office', color: 'white', price: 4200, mrp: 6000, image: 'images/saree_chanderi_green.png', badge: '', rating: 4.5, reviews: 33 },
  { id: 'p12', name: 'Coral Mirror Georgette', type: 'Georgette', fabric: 'Georgette', occasion: 'Party', color: 'orange', price: 3100, mrp: 4500, image: 'images/saree_georgette_pink.png', badge: 'new', rating: 4.6, reviews: 46 },
  { id: 'p13', name: 'Indigo Handloom Cotton', type: 'Cotton', fabric: 'Cotton', occasion: 'Casual', color: 'blue', price: 2200, mrp: 3200, image: 'images/saree_cotton_mustard.png', badge: '', rating: 4.3, reviews: 28 },
  { id: 'p14', name: 'Gold Kantha Tussar', type: 'Tussar', fabric: 'Tussar Silk', occasion: 'Festival', color: 'gold', price: 7200, mrp: 10000, image: 'images/saree_tussar_gold.png', badge: '', rating: 4.7, reviews: 55 },
  { id: 'p15', name: 'Black Zardozi Net', type: 'Net', fabric: 'Net', occasion: 'Party', color: 'black', price: 4800, mrp: 7000, image: 'images/saree_net_wine.png', badge: 'new', rating: 4.8, reviews: 72 },
  { id: 'p16', name: 'Black Gold Banarasi', type: 'Banarasi', fabric: 'Silk', occasion: 'Wedding', color: 'black', price: 10500, mrp: 14500, image: 'images/saree_banarasi_red.png', badge: '', rating: 4.8, reviews: 93 },
  { id: 'p17', name: 'Orange Temple Kanjivaram', type: 'Kanjivaram', fabric: 'Silk', occasion: 'Festival', color: 'orange', price: 13800, mrp: 18500, image: 'images/saree_kanjivaram_blue.png', badge: 'bestseller', rating: 4.9, reviews: 77 },
  { id: 'p18', name: 'Lavender Floral Chanderi', type: 'Chanderi', fabric: 'Cotton Silk', occasion: 'Casual', color: 'purple', price: 3800, mrp: 5500, image: 'images/saree_chanderi_green.png', badge: 'new', rating: 4.5, reviews: 41 },
  { id: 'p19', name: 'Maroon Kalamkari Cotton', type: 'Cotton', fabric: 'Cotton', occasion: 'Casual', color: 'red', price: 2000, mrp: 3000, image: 'images/saree_cotton_mustard.png', badge: '', rating: 4.4, reviews: 36 },
  { id: 'p20', name: 'Turquoise Stone Net', type: 'Net', fabric: 'Net', occasion: 'Party', color: 'teal', price: 4800, mrp: 6800, image: 'images/saree_net_wine.png', badge: 'new', rating: 4.7, reviews: 58 },
  { id: 'p21', name: 'Beige Madhubani Tussar', type: 'Tussar', fabric: 'Tussar Silk', occasion: 'Office', color: 'beige', price: 7200, mrp: 9800, image: 'images/saree_tussar_gold.png', badge: '', rating: 4.6, reviews: 49 },
  { id: 'p22', name: 'Rose Gold Pure Silk', type: 'Silk', fabric: 'Pure Silk', occasion: 'Wedding', color: 'pink', price: 9800, mrp: 13500, image: 'images/saree_silk_peacock.png', badge: 'bestseller', rating: 4.8, reviews: 104 },
  { id: 'p23', name: 'Magenta Sequence Georgette', type: 'Georgette', fabric: 'Georgette', occasion: 'Party', color: 'pink', price: 3300, mrp: 5000, image: 'images/saree_georgette_pink.png', badge: '', rating: 4.5, reviews: 67 },
  { id: 'p24', name: 'Sapphire Zari Pure Silk', type: 'Silk', fabric: 'Pure Silk', occasion: 'Wedding', color: 'blue', price: 12500, mrp: 17000, image: 'images/saree_silk_peacock.png', badge: 'new', rating: 4.9, reviews: 82 },
];

function productCardHTML(p, linkPrefix = '') {
  const stars = '★'.repeat(Math.floor(p.rating)) + (p.rating % 1 >= 0.5 ? '½' : '');
  const discount = Math.round(((p.mrp - p.price) / p.mrp) * 100);
  return `
    <div class="product-card reveal" data-id="${p.id}" data-type="${p.type}" data-fabric="${p.fabric}" data-occasion="${p.occasion}" data-color="${p.color}" data-price="${p.price}">
      <div class="product-card-img">
        <img src="${linkPrefix}${p.image}" alt="${p.name}" loading="lazy">
        ${p.badge ? `<div class="product-badge ${p.badge}">${p.badge === 'bestseller' ? '🔥 Best Seller' : '✨ New'}</div>` : ''}
        <button class="wishlist-btn" data-id="${p.id}" data-name="${p.name}" title="Add to Wishlist">🤍</button>
        <div class="product-card-overlay">
          <div class="overlay-actions">
            <button class="overlay-btn add-cart" onclick="addToCart('${p.id}','${p.name}',${p.price},'${linkPrefix}${p.image}','${p.type}')">🛒 Add to Cart</button>
            <a href="${linkPrefix}product.html?id=${p.id}" class="overlay-btn view-btn">👁 View</a>
          </div>
        </div>
      </div>
      <div class="product-card-info">
        <div class="product-type">${p.type} · ${p.fabric}</div>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-rating">
          <span class="stars">${'★'.repeat(Math.floor(p.rating))}${ p.rating % 1 >= 0.5 ? '⯨' : ''}</span>
          <span class="rating-count">(${p.reviews})</span>
        </div>
        <div class="product-price-row">
          <span class="price-current">₹${p.price.toLocaleString('en-IN')}</span>
          <span class="price-original">₹${p.mrp.toLocaleString('en-IN')}</span>
          <span class="price-discount">${discount}% off</span>
        </div>
      </div>
    </div>`;
}

/* ── Global Init ────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  initNavbar();
  initScrollReveal();
  initNewsletter();
  setActiveNav();
  initWishlistBtns();
});
