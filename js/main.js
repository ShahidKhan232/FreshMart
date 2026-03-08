// ===== FreshMart Grocery - Main JavaScript =====

// Cart functionality
let cart = JSON.parse(localStorage.getItem('freshmart-cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('freshmart-wishlist')) || [];

// Update cart badge count
function updateCartBadge() {
  const badges = document.querySelectorAll('.cart-badge');
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  badges.forEach(badge => badge.textContent = count);
}

// Add to cart
function addToCart(name, price, img) {
  const existing = cart.find(item => item.name === name);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ name, price: parseFloat(price), img, qty: 1 });
  }
  localStorage.setItem('freshmart-cart', JSON.stringify(cart));
  updateCartBadge();
  showToast(`${name} added to cart!`);
}

// Remove from cart
function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem('freshmart-cart', JSON.stringify(cart));
  updateCartBadge();
  if (typeof renderCart === 'function') renderCart();
}

// Toggle wishlist
function toggleWishlist(name, price, img) {
  const index = wishlist.findIndex(item => item.name === name);
  if (index > -1) {
    wishlist.splice(index, 1);
    showToast(`${name} removed from wishlist`);
  } else {
    wishlist.push({ name, price: parseFloat(price), img });
    showToast(`${name} added to wishlist!`);
  }
  localStorage.setItem('freshmart-wishlist', JSON.stringify(wishlist));
}

// Toast notification
function showToast(message) {
  const existing = document.querySelector('.custom-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'custom-toast';
  toast.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
  toast.style.cssText = `
    position: fixed; bottom: 30px; right: 30px; z-index: 9999;
    background: #1a1a2e; color: #fff; padding: 14px 24px;
    border-radius: 12px; font-family: 'Poppins', sans-serif;
    font-size: 0.9rem; display: flex; align-items: center; gap: 10px;
    box-shadow: 0 8px 30px rgba(0,0,0,0.2);
    animation: slideInRight 0.4s ease;
  `;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'slideOutRight 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// Inject toast animations
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInRight {
    from { opacity: 0; transform: translateX(50px); }
    to { opacity: 1; transform: translateX(0); }
  }
  @keyframes slideOutRight {
    from { opacity: 1; transform: translateX(0); }
    to { opacity: 0; transform: translateX(50px); }
  }
`;
document.head.appendChild(style);

// Quantity stepper
function changeQty(index, delta) {
  if (cart[index]) {
    cart[index].qty = Math.max(1, cart[index].qty + delta);
    localStorage.setItem('freshmart-cart', JSON.stringify(cart));
    updateCartBadge();
    if (typeof renderCart === 'function') renderCart();
  }
}

// Search functionality
function initSearch() {
  const searchInput = document.querySelector('.search-bar input');
  if (!searchInput) return;
  searchInput.addEventListener('input', function() {
    const query = this.value.toLowerCase();
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
      const name = card.querySelector('.product-name')?.textContent.toLowerCase() || '';
      card.closest('.col-lg-3, .col-md-4, .col-lg-4, .col-md-6, .col-sm-6').style.display =
        name.includes(query) ? '' : 'none';
    });
  });
}

// Countdown timer
function initCountdown() {
  const countdowns = document.querySelectorAll('[data-countdown]');
  countdowns.forEach(el => {
    const end = new Date(el.dataset.countdown).getTime();
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const diff = end - now;
      if (diff <= 0) { clearInterval(timer); return; }
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);
      el.querySelector('.days').textContent = String(d).padStart(2, '0');
      el.querySelector('.hours').textContent = String(h).padStart(2, '0');
      el.querySelector('.minutes').textContent = String(m).padStart(2, '0');
      el.querySelector('.seconds').textContent = String(s).padStart(2, '0');
    }, 1000);
  });
}

// Back to top button
function initBackToTop() {
  const btn = document.createElement('button');
  btn.innerHTML = '<i class="fas fa-chevron-up"></i>';
  btn.className = 'back-to-top';
  btn.style.cssText = `
    position: fixed; bottom: 30px; left: 30px; z-index: 9999;
    width: 45px; height: 45px; border-radius: 50%;
    background: var(--primary, #2ecc71); color: #fff; border: none;
    font-size: 1rem; cursor: pointer; opacity: 0; visibility: hidden;
    transition: all 0.3s ease; box-shadow: 0 4px 15px rgba(46,204,113,0.3);
  `;
  document.body.appendChild(btn);
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.style.opacity = '1';
      btn.style.visibility = 'visible';
    } else {
      btn.style.opacity = '0';
      btn.style.visibility = 'hidden';
    }
  });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// Init on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  initSearch();
  initCountdown();
  initBackToTop();
});
