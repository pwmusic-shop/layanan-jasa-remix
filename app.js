const cartKey = 'pw-music-cart';

const services = [
  {
    id: 1,
    name: 'Style Maman FVNDY',
    price: 120000,
    description: 'Remix Style Maman FVNDY dengan karakter bass tebal dan sound modern.',
    rating: 4.8,
    orders: 86,
    category: 'Terlaris',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 2,
    name: 'Distan',
    price: 150000,
    description: 'Remix Distan berkualitas profesional dengan mixing jernih.',
    rating: 4.7,
    orders: 72,
    category: 'Trending',
    image: 'https://images.unsplash.com/photo-1497032205916-ac775f0649ae?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 3,
    name: 'House Progressive',
    price: 180000,
    description: 'Progressive House dengan melodi energik dan drop berkualitas.',
    rating: 4.9,
    orders: 61,
    category: 'Premium',
    image: 'https://images.unsplash.com/photo-1533236896206-722011d4c1f7?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 4,
    name: 'EDM Remix',
    price: 200000,
    description: 'Electronic Dance Music profesional untuk event maupun konten.',
    rating: 4.6,
    orders: 54,
    category: 'Hot',
    image: 'https://images.unsplash.com/photo-1519999482648-25049ddd37b1?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 5,
    name: 'Jungle Dutch',
    price: 200000,
    description: 'Jungle Dutch Full Bass dengan karakter keras dan modern.',
    rating: 4.7,
    orders: 68,
    category: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 6,
    name: 'Breakbeat',
    price: 140000,
    description: 'Beat breakbeat enerjik dengan groove kuat dan sentuhan modern.',
    rating: 4.7,
    orders: 54,
    category: 'Breakbeat',
    image: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 7,
    name: 'Breakbeat Sidrap',
    price: 300000,
    description: 'Breakbeat Sidrap dengan energi tinggi dan ritme khas Nusantara.',
    rating: 4.9,
    orders: 42,
    category: 'Eksklusif',
    image: 'https://images.unsplash.com/photo-1511376777868-611b54f68947?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 8,
    name: 'Slow Remix',
    price: 100000,
    description: 'Remix slow dengan nuansa emosional dan produksi lembut.',
    rating: 4.6,
    orders: 38,
    category: 'Emosional',
    image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 9,
    name: 'Koploisme',
    price: 150000,
    description: 'Koploisme enerjik dengan unsur tradisional dan beat modern.',
    rating: 4.8,
    orders: 46,
    category: 'Koplo',
    image: 'https://images.unsplash.com/photo-1497032205916-ac775f0649ae?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 10,
    name: 'Cinematic',
    price: 130000,
    description: 'Latar suara cinematic dengan atmosfer epic dan dramatis.',
    rating: 4.7,
    orders: 50,
    category: 'Cinematic',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 11,
    name: 'Velocity',
    price: 140000,
    description: 'Remix Velocity dengan tempo cepat dan transisi bass tajam.',
    rating: 4.6,
    orders: 48,
    category: 'Fast',
    image: 'https://images.unsplash.com/photo-1519999482648-25049ddd37b1?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 12,
    name: 'Pargoy Tiktok',
    price: 120000,
    description: 'Pargoy TikTok viral dengan hook mudah dan energi danceable.',
    rating: 4.8,
    orders: 62,
    category: 'Viral',
    image: 'https://images.unsplash.com/photo-1518459031867-a89b944bffe4?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 13,
    name: 'Djopus',
    price: 130000,
    description: 'Djopus catchy dengan beat house modern dan drop dinamis.',
    rating: 4.6,
    orders: 44,
    category: 'DJ',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 14,
    name: 'Full Beat',
    price: 130000,
    description: 'Full Beat lengkap untuk konten dan video musik yang powerful.',
    rating: 4.7,
    orders: 55,
    category: 'Beat',
    image: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 15,
    name: 'Jedag Jedug',
    price: 150000,
    description: 'Jedag Jedug penuh energi untuk tiktok, party, dan live performance.',
    rating: 4.8,
    orders: 58,
    category: 'Party',
    image: 'https://images.unsplash.com/photo-1518459031867-a89b944bffe4?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 16,
    name: 'Style Custom',
    price: 120000,
    description: 'Layanan style remix khusus dengan nuansa modern dan profesional.',
    rating: 4.7,
    orders: 38,
    category: 'Style',
    image: 'https://images.unsplash.com/photo-1519999482648-25049ddd37b1?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 17,
    name: 'Single Breakbeat',
    price: 200000,
    description: 'Single Breakbeat intens dengan groove kuat untuk club dan event.',
    rating: 4.8,
    orders: 44,
    category: 'Single',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 18,
    name: 'Single Funkot',
    price: 200000,
    description: 'Single Funkot enerjik dengan bass nendang dan feel pesta.',
    rating: 4.7,
    orders: 42,
    category: 'Single',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 19,
    name: 'Single Jungle Dutch',
    price: 200000,
    description: 'Single Jungle Dutch dengan karakter keras dan build-up tegas.',
    rating: 4.7,
    orders: 39,
    category: 'Single',
    image: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 20,
    name: 'Single EDM',
    price: 300000,
    description: 'Single EDM profesional untuk event club dan konten digital.',
    rating: 4.9,
    orders: 52,
    category: 'Single',
    image: 'https://images.unsplash.com/photo-1497032205916-ac775f0649ae?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 21,
    name: 'Mixtape Funkot',
    price: 120000,
    description: 'Mixtape Funkot kompak untuk tiktok, konten live, dan party ringan.',
    rating: 4.6,
    orders: 45,
    category: 'Mixtape',
    image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 22,
    name: 'Mixtape EDM',
    price: 300000,
    description: 'Mixtape EDM dengan transisi halus dan energi tinggi sepanjang durasi.',
    rating: 4.9,
    orders: 34,
    category: 'Mixtape',
    image: 'https://images.unsplash.com/photo-1519999482648-25049ddd37b1?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 23,
    name: 'Mixtape Breakbeat',
    price: 200000,
    description: 'Mixtape Breakbeat dengan variasi beat kuat untuk set live Anda.',
    rating: 4.7,
    orders: 37,
    category: 'Mixtape',
    image: 'https://images.unsplash.com/photo-1518459031867-a89b944bffe4?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 24,
    name: 'Indobounce',
    price: 200000,
    description: 'Indobounce modern dengan feel danceable dan karakter lokal.',
    rating: 4.8,
    orders: 41,
    category: 'Indo',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 25,
    name: 'Style Becak Wisnu Santika',
    price: 200000,
    description: 'Style Becak khas Wisnu Santika dengan vibe lokal dan modern.',
    rating: 4.7,
    orders: 33,
    category: 'Style',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 26,
    name: 'Soundtrack Film',
    price: 200000,
    description: 'Soundtrack film cinematic untuk opening, trailer, dan mood scene.',
    rating: 4.8,
    orders: 29,
    category: 'Soundtrack',
    image: 'https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 27,
    name: 'Sound Dance',
    price: 200000,
    description: 'Sound Dance energetik cocok untuk panggung, event, dan konten viral.',
    rating: 4.7,
    orders: 36,
    category: 'Sound',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 28,
    name: 'Hipdut',
    price: 180000,
    description: 'Hipdut dengan mood jalanan dan groove yang mudah diingat.',
    rating: 4.6,
    orders: 40,
    category: 'Hip-Hop',
    image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 29,
    name: 'Party Sentak',
    price: 180000,
    description: 'Party Sentak dengan drop keras dan energi pesta tinggi.',
    rating: 4.7,
    orders: 43,
    category: 'Party',
    image: 'https://images.unsplash.com/photo-1496180727794-817822f65950?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 30,
    name: 'Rekaman Lagu Online',
    price: 400000,
    description: 'Rekaman lagu online profesional dengan mixing dan mastering lengkap.',
    rating: 4.9,
    orders: 27,
    category: 'Recording',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 31,
    name: 'Jasa Musik Tugas Kuliah',
    price: 120000,
    description: 'Produksi musik tugas kuliah dengan kualitas rapih, siap presentasi dan upload.',
    rating: 4.8,
    orders: 34,
    category: 'Tugas',
    duration: '1-2 hari',
    level: 'Tugas Kuliah',
    image: 'https://images.unsplash.com/photo-1519999482648-25049ddd37b1?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 32,
    name: 'Jasa Musik Tugas Sekolah',
    price: 100000,
    description: 'Layanan musik khusus untuk tugas sekolah dengan hasil cepat dan rapi.',
    rating: 4.7,
    orders: 28,
    category: 'Tugas',
    duration: '1 hari',
    level: 'Tugas Sekolah',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 33,
    name: 'Jasa Musik Tugas Kerja',
    price: 130000,
    description: 'Produksi audio profesional untuk kebutuhan presentasi kerja atau portofolio.',
    rating: 4.8,
    orders: 22,
    category: 'Tugas',
    duration: '1-2 hari',
    level: 'Tugas Kerja',
    image: 'https://images.unsplash.com/photo-1497032205916-ac775f0649ae?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 34,
    name: 'Konsultasi Musik Gratis',
    price: 0,
    description: 'Sesi konsultasi gratis untuk strategi musik, tugas, sekolah, dan rencana produksi konten.',
    rating: 5.0,
    orders: 99,
    category: 'Konsultasi',
    duration: '30 menit',
    level: 'Gratis',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 35,
    name: 'Inisial Remix',
    price: 30000,
    description: 'Layanan inisial remix cepat dengan harga terjangkau, cocok untuk demo dan sample awal.',
    rating: 4.5,
    orders: 22,
    category: 'Inisial',
    duration: '1 hari',
    level: 'Inisial',
    image: 'https://images.unsplash.com/photo-1518459031867-a89b944bffe4?auto=format&fit=crop&w=900&q=80'
  }
];

let activeCategory = 'Semua';

const testimonials = [
  {
    name: 'Riko A.',
    role: 'Producer',
    feedback: 'Hasil remix sangat punchy dan terasa profesional. Saya rekomendasikan PW MUSIC!',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80'
  },
  {
    name: 'Nadia W.',
    role: 'Content Creator',
    feedback: 'Mixing dan mastering bersih dengan vibe modern. Sangat puas dengan hasilnya.',
    avatar: 'https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?auto=format&fit=crop&w=200&q=80'
  },
  {
    name: 'Gilang S.',
    role: 'DJ',
    feedback: 'Beat lebih kuat dan drop lebih tajam. Semua lagu jadi lebih hidup.',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80'
  },
  {
    name: 'Maya K.',
    role: 'Singer',
    feedback: 'Proses cepat dan responsif. Detail remix sangat sesuai dengan briefing.',
    avatar: 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?auto=format&fit=crop&w=200&q=80'
  },
  {
    name: 'Andi P.',
    role: 'Musisi',
    feedback: 'Vocal tetap clear dan bass terasa punchy. Sangat worth it.',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80'
  },
  {
    name: 'Sinta R.',
    role: 'Streamer',
    feedback: 'Editing audio jadi cepat dan hasilnya pas untuk konten stream.',
    avatar: 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?auto=format&fit=crop&w=200&q=80'
  }
];

function getCart() {
  const stored = localStorage.getItem(cartKey);
  return stored ? JSON.parse(stored) : [];
}

function saveCart(cart) {
  localStorage.setItem(cartKey, JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  const badge = document.getElementById('cart-count');
  if (badge) badge.textContent = count;
}

function formatCurrency(value) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(value);
}

function renderServices(items = services) {
  const grid = document.querySelector('.product-grid');
  if (!grid) return;
  if (!items.length) {
    grid.innerHTML = '<div class="empty-feedback"><p>Tidak ada layanan yang cocok. Coba kata kunci lain atau pilih kategori lain.</p></div>';
    return;
  }
  grid.innerHTML = items.map((service) => `
    <article class="service-card">
      <img src="${service.image}" alt="${service.name}" loading="lazy">
      <div class="service-content">
        <div class="service-header">
          <span class="service-badge">${getServiceBadge(service)}</span>
          <span class="category">${service.category}</span>
        </div>
        <h3>${service.name}</h3>
        <div class="meta">
          <span class="stars">${renderStars(service.rating)}</span>
          <span>${service.orders}+ pelanggan</span>
        </div>
        <p class="service-description">${service.description}</p>
        <button type="button" class="toggle-more">Lihat detail</button>
        <div class="service-more-info" id="more-info-${service.id}">
          <div class="service-info-row">
            <span><i class="fa-solid fa-clock"></i> ${service.duration || '1-2 hari'}</span>
            <span><i class="fa-solid fa-signal"></i> ${service.level || 'Premium'}</span>
          </div>
          <div class="service-info-row service-info-bottom">
            <span><i class="fa-solid fa-users"></i> ${service.orders} klien</span>
            <span><i class="fa-solid fa-star"></i> ${service.rating}</span>
          </div>
          ${service.promoDay ? `<div class="promo-note"><strong>${service.promoDay}</strong> · ${service.promoNote}</div>` : ''}
        </div>
        <div class="price-row">
          <span>Harga</span>
          <span class="price">${service.price === 0 ? 'Gratis' : formatCurrency(service.price)}</span>
        </div>
        <button class="btn add-cart" data-id="${service.id}">Tambah ke Keranjang</button>
      </div>
    </article>
  `).join('');
}

function filterServices(query = '') {
  const clean = query.trim().toLowerCase();
  let items = activeCategory === 'Semua' ? services : services.filter((service) => service.category === activeCategory);
  if (!clean) {
    renderServices(items);
    return;
  }
  const filtered = items.filter((service) => {
    return service.name.toLowerCase().includes(clean) || service.description.toLowerCase().includes(clean) || service.category.toLowerCase().includes(clean);
  });
  renderServices(filtered);
}

function renderCategoryFilters() {
  const container = document.getElementById('category-filters');
  if (!container) return;
  const categories = ['Semua', ...new Set(services.map((service) => service.category))];
  container.innerHTML = categories.map((category) => `
    <button class="filter-btn ${category === activeCategory ? 'active' : ''}" data-category="${category}">${category}</button>
  `).join('');
}

function filterByCategory(category) {
  activeCategory = category;
  renderCategoryFilters();
  filterServices(document.getElementById('service-search')?.value || '');
}

function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.classList.add('visible'), 20);
  setTimeout(() => {
    toast.classList.remove('visible');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function animateCounters() {
  const counters = document.querySelectorAll('.counter');
  counters.forEach((counter) => {
    const target = Number(counter.dataset.target);
    const step = Math.max(1, Math.floor(target / 120));
    const update = () => {
      const current = Number(counter.textContent);
      if (current < target) {
        counter.textContent = String(Math.min(current + step, target));
        requestAnimationFrame(update);
      }
    };
    update();
  });
}

function renderTestimonials() {
  const container = document.querySelector('.testimonials-grid');
  if (!container) return;
  container.innerHTML = testimonials.map((item) => `
    <article class="testimonial-card">
      <p>"${item.feedback}"</p>
      <div class="author">
        <img src="${item.avatar}" alt="${item.name}">
        <div>
          <strong>${item.name}</strong>
          <span>${item.role}</span>
        </div>
      </div>
    </article>
  `).join('');
}

function getServiceBadge(service) {
  const badges = ['Terlaris', 'Style Trending', 'Style Promo'];
  return service.badge || badges[service.id % badges.length];
}

function renderStars(rating) {
  const filled = Math.round(rating);
  return Array.from({ length: 5 }, (_, index) => `<i class="fa-solid fa-star ${index < filled ? 'active' : ''}"></i>`).join('');
}

function addToCart(id) {
  const product = services.find((item) => item.id === id);
  if (!product) return;
  const cart = getCart();
  const item = cart.find((entry) => entry.id === id);
  if (item) {
    item.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  saveCart(cart);
  animateButton();
}

function animateButton() {
  const cartButton = document.querySelector('.cart');
  if (!cartButton) return;
  cartButton.classList.add('pop');
  setTimeout(() => cartButton.classList.remove('pop'), 300);
}

let currentSlide = 0;

function showSlide(index) {
  const slides = document.querySelectorAll('.slide');
  slides.forEach((slide, idx) => {
    slide.classList.toggle('active', idx === index);
  });
}

function startSlider() {
  const slides = document.querySelectorAll('.slide');
  if (!slides.length) return;
  setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }, 4500);
}

function startCountdown() {
  const countdownEl = document.querySelector('.promo-countdown');
  if (!countdownEl) return;
  const targetDate = new Date(countdownEl.dataset.target);
  let timerInterval;

  const updateTimer = () => {
    const diff = targetDate - new Date();
    if (diff <= 0) {
      countdownEl.textContent = 'BERAKHIR';
      clearInterval(timerInterval);
      return;
    }
    const hours = String(Math.floor(diff / 36e5) % 24).padStart(2, '0');
    const minutes = String(Math.floor(diff / 6e4) % 60).padStart(2, '0');
    const seconds = String(Math.floor(diff / 1000) % 60).padStart(2, '0');
    countdownEl.textContent = `${hours}:${minutes}:${seconds}`;
  };

  updateTimer();
  timerInterval = setInterval(updateTimer, 1000);
}

function startBackToTop() {
  const button = document.getElementById('back-to-top');
  if (!button) return;
  window.addEventListener('scroll', () => {
    button.classList.toggle('visible', window.scrollY > 320);
  });
}

function toggleNavbarShadow() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });
}

function updateActiveNav() {
  const sections = document.querySelectorAll('main section[id]');
  const links = document.querySelectorAll('.menu a[href^="#"]');
  const scrollPosition = window.scrollY + 140;
  sections.forEach((section) => {
    if (scrollPosition >= section.offsetTop && scrollPosition < section.offsetTop + section.offsetHeight) {
      links.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${section.id}`);
      });
    }
  });
}

function toggleMobileNav() {
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (!navToggle || !navLinks) return;
  navToggle.classList.toggle('open');
  navLinks.classList.toggle('open');
}

function closeMobileNav() {
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (!navToggle || !navLinks) return;
  navToggle.classList.remove('open');
  navLinks.classList.remove('open');
}

function animateReveal() {
  const targets = Array.from(document.querySelectorAll('header, .hero-inner, .promo-card, .section-header, .product-grid, .about-card, .stats-grid, .timeline-step, .affiliate-card, .testimonial-card, .faq-item, .contact-card, .footer-grid'));
  targets.forEach((el, index) => {
    el.classList.add('reveal-item');
    setTimeout(() => el.classList.add('visible'), 140 + index * 80);
  });
}

function bindActions() {
  const grid = document.querySelector('.product-grid');
  const searchInput = document.getElementById('service-search');
  const claimPromo = document.getElementById('claim-promo');
  const categoryFilters = document.getElementById('category-filters');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (grid) {
    grid.addEventListener('click', (event) => {
      const addButton = event.target.closest('.add-cart');
      if (addButton) {
        const id = Number(addButton.dataset.id);
        addToCart(id);
        showToast('Produk berhasil ditambahkan ke keranjang');
        return;
      }
      const toggleButton = event.target.closest('.toggle-more');
      if (toggleButton) {
        const card = toggleButton.closest('.service-card');
        if (!card) return;
        const extra = card.querySelector('.service-more-info');
        extra.classList.toggle('open');
        toggleButton.textContent = extra.classList.contains('open') ? 'Sembunyikan detail' : 'Lihat detail';
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      filterServices(searchInput.value);
    });
  }

  if (categoryFilters) {
    categoryFilters.addEventListener('click', (event) => {
      const button = event.target.closest('.filter-btn');
      if (!button) return;
      filterByCategory(button.dataset.category);
    });
  }

  if (claimPromo) {
    claimPromo.addEventListener('click', () => {
      showToast('Promo berhasil diklaim! Diskon Rp30.000 berlaku untuk belanja minimal Rp300.000.');
    });
  }

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      toggleMobileNav();
    });
  }

  if (navLinks) {
    navLinks.addEventListener('click', (event) => {
      if (event.target.matches('.menu a')) {
        closeMobileNav();
      }
    });
  }

  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  document.querySelectorAll('.faq-question').forEach((question) => {
    question.addEventListener('click', () => {
      const item = question.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const expanded = answer.classList.toggle('open');
      question.classList.toggle('active', expanded);
      answer.style.maxHeight = expanded ? `${answer.scrollHeight}px` : null;
    });
  });

  document.querySelectorAll('.btn').forEach((button) => {
    button.addEventListener('click', (event) => {
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      const rect = event.currentTarget.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
      event.currentTarget.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  window.addEventListener('scroll', updateActiveNav);
  updateActiveNav();
}

function initHome() {
  renderCategoryFilters();
  renderServices();
  renderTestimonials();
  bindActions();
  updateCartCount();
  startSlider();
  startCountdown();
  startBackToTop();
  animateCounters();
  toggleNavbarShadow();
  animateReveal();
}

if (document.body.classList.contains('home-page')) {
  initHome();
} else {
  updateCartCount();
}
