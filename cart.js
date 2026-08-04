const cartKey = 'pw-music-cart';

function getCart() {
  const stored = localStorage.getItem(cartKey);
  return stored ? JSON.parse(stored) : [];
}

function saveCart(cart) {
  localStorage.setItem(cartKey, JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const badge = document.getElementById('cart-count');
  if (!badge) return;
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  badge.textContent = count;
}

function formatCurrency(value) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(value);
}

function renderCart() {
  const container = document.getElementById('cart-items');
  const subtotalEl = document.getElementById('subtotal');
  const discountEl = document.getElementById('discount');
  const totalEl = document.getElementById('total');
  if (!container || !subtotalEl || !discountEl || !totalEl) return;
  const cart = getCart();
  if (!cart.length) {
    container.innerHTML = `
      <div class="empty-state">
        <h2>Keranjang Kosong</h2>
        <p>Tambahkan jasa remix ke keranjang untuk melanjutkan proses.</p>
        <a href="index.html" class="btn btn-primary">Kembali ke Home</a>
      </div>
    `;
    subtotalEl.textContent = 'Rp0';
    discountEl.textContent = 'Rp0';
    totalEl.textContent = 'Rp0';
    return;
  }
  let subtotal = 0;
  container.innerHTML = cart.map((item) => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;
    return `
      <article class="cart-card">
        <img src="${item.image}" alt="${item.name}">
        <div>
          <h3>${item.name}</h3>
          <p>${item.description}</p>
          <div class="cart-meta">
            <span>${formatCurrency(item.price)} / pcs</span>
            <span>${item.quantity} qty</span>
          </div>
          <div class="quantity-controls">
            <button class="quantity-btn" data-action="decrease" data-id="${item.id}"><i class="fa-solid fa-minus"></i></button>
            <span>${item.quantity}</span>
            <button class="quantity-btn" data-action="increase" data-id="${item.id}"><i class="fa-solid fa-plus"></i></button>
          </div>
          <div class="cart-meta">
            <span>Subtotal</span>
            <strong>${formatCurrency(itemTotal)}</strong>
          </div>
          <button class="remove-btn" data-id="${item.id}">Hapus Produk</button>
        </div>
      </article>
    `;
  }).join('');
  const discount = subtotal >= 500000 ? Math.round(subtotal * 0.08) : 0;
  subtotalEl.textContent = formatCurrency(subtotal);
  discountEl.textContent = discount ? formatCurrency(discount) : 'Rp0';
  totalEl.textContent = formatCurrency(subtotal - discount);
}

function adjustQuantity(id, amount) {
  const cart = getCart();
  const item = cart.find((entry) => entry.id === id);
  if (!item) return;
  item.quantity = Math.max(1, item.quantity + amount);
  saveCart(cart);
  renderCart();
}

function removeItem(id) {
  const cart = getCart().filter((entry) => entry.id !== id);
  saveCart(cart);
  renderCart();
}

function clearCart() {
  localStorage.removeItem(cartKey);
  updateCartCount();
  renderCart();
}

function bindCartEvents() {
  const container = document.getElementById('cart-items');
  const emptyButton = document.getElementById('empty-button');
  const checkoutButton = document.getElementById('checkout-button');
  if (container) {
    container.addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (!button) return;
      const id = Number(button.dataset.id);
      if (button.classList.contains('quantity-btn')) {
        adjustQuantity(id, button.dataset.action === 'increase' ? 1 : -1);
      }
      if (button.classList.contains('remove-btn')) {
        removeItem(id);
      }
    });
  }
  if (emptyButton) {
    emptyButton.addEventListener('click', clearCart);
  }
  if (checkoutButton) {
    checkoutButton.addEventListener('click', () => {
      window.location.href = 'checkout.html';
    });
  }
}

function initCartPage() {
  updateCartCount();
  renderCart();
  bindCartEvents();
}

initCartPage();
