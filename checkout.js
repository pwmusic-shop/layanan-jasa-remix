const cartKey = 'pw-music-cart';
const whatsappNumber = '62895368416228';

function getCart() {
  const stored = localStorage.getItem(cartKey);
  return stored ? JSON.parse(stored) : [];
}

function formatCurrency(value) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(value);
}

function updateCartCount() {
  const badge = document.getElementById('cart-count');
  if (!badge) return;
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  badge.textContent = count;
}

function renderCheckout() {
  const cart = getCart();
  const list = document.getElementById('checkout-list');
  const subtotalEl = document.getElementById('checkout-subtotal');
  const discountEl = document.getElementById('checkout-discount');
  const totalEl = document.getElementById('checkout-total');
  if (!list || !subtotalEl || !discountEl || !totalEl) return;
  if (!cart.length) {
    list.innerHTML = '<div class="empty-state"><h2>Keranjang kosong</h2><p>Tambahkan produk dahulu agar dapat melakukan checkout.</p><a href="index.html" class="btn btn-primary">Kembali ke Home</a></div>';
    subtotalEl.textContent = 'Rp0';
    discountEl.textContent = 'Rp0';
    totalEl.textContent = 'Rp0';
    return;
  }
  let subtotal = 0;
  list.innerHTML = cart.map((item) => {
    const itemTotal = item.quantity * item.price;
    subtotal += itemTotal;
    return `
      <div class="checkout-item">
        <strong>${item.name}</strong>
        <span>${item.quantity} x ${formatCurrency(item.price)}</span>
        <span>${formatCurrency(itemTotal)}</span>
      </div>
    `;
  }).join('');
  const discount = subtotal >= 500000 ? Math.round(subtotal * 0.08) : 0;
  subtotalEl.textContent = formatCurrency(subtotal);
  discountEl.textContent = discount ? formatCurrency(discount) : 'Rp0';
  totalEl.textContent = formatCurrency(subtotal - discount);
}

function getPaymentInfo(method) {
  if (method === 'BRI') {
    return 'No Rekening: 1234567890\nA/N PW MUSIC';
  }
  if (method === 'BCA') {
    return 'No Rekening: 9876543210\nA/N PW MUSIC';
  }
  return 'Nomor DANA: 0895368416228\nA/N PW MUSIC';
}

function updatePaymentInfo() {
  const payment = document.querySelector('input[name="payment"]:checked');
  const info = document.getElementById('payment-info');
  if (!payment || !info) return;
  const text = getPaymentInfo(payment.value).replace(/\n/g, '<br>');
  info.innerHTML = `<p><strong>Informasi Pembayaran</strong></p><p>${text}</p>`;
}

function buildMessage(data) {
  const cart = getCart();
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = subtotal >= 500000 ? Math.round(subtotal * 0.08) : 0;
  const total = subtotal - discount;
  let message = 'Halo PW MUSIC.\n\nSaya ingin memesan jasa berikut:\n\n';
  cart.forEach((item) => {
    message += `• ${item.name}\nQty : ${item.quantity}\nHarga : ${formatCurrency(item.price)}\n\n`;
  });
  message += `Total :\n${formatCurrency(total)}\n\n`;
  message += 'Metode Pembayaran :\n' + data.payment + '\n\n';
  message += 'Nama :\n' + data.name + '\n\n';
  message += 'Nomor WA :\n' + data.phone + '\n\n';
  message += 'Catatan :\n' + (data.note || '-') + '\n\n';
  message += 'Mohon diproses.';
  return encodeURIComponent(message);
}

function bindCheckoutForm() {
  const form = document.getElementById('checkout-form');
  const paymentRadios = document.querySelectorAll('input[name="payment"]');
  if (!form) return;
  paymentRadios.forEach((radio) => {
    radio.addEventListener('change', updatePaymentInfo);
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('customer-name').value.trim();
    const phone = document.getElementById('customer-phone').value.trim();
    const note = document.getElementById('customer-note').value.trim();
    const payment = document.querySelector('input[name="payment"]:checked').value;
    if (!name || !phone) {
      alert('Silakan isi nama dan nomor WhatsApp.');
      return;
    }
    if (!getCart().length) {
      alert('Keranjang kosong, silakan tambahkan layanan terlebih dahulu.');
      return;
    }
    const message = buildMessage({ name, phone, note, payment });
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  });
}

function initCheckout() {
  updateCartCount();
  renderCheckout();
  bindCheckoutForm();
  updatePaymentInfo();
}

initCheckout();
