const PRODUCTS = [
  {
    id: 1,
    name: 'NOCTURNAL BIKER LEATHER JACKET',
    category: 'outerwear',
    price: 1850000,
    badge: 'LIMITED',
    hot: true,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80',
    desc: 'Jaket kulit sintetis heavyweight dengan detail ritsleting metalik dan potongan boxy rockstar.'
  },
  {
    id: 2,
    name: 'RIOT SKULL OVERSIZED TEE',
    category: 'tees',
    price: 420000,
    badge: 'NEW',
    hot: true,
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80',
    desc: 'Kaos 280 GSM combed cotton dengan sablon plastisol distressed dan washed-acid finish.'
  },
  {
    id: 3,
    name: 'JAWSDEATH FLAME TRUCKER CAP',
    category: 'headwear',
    price: 340000,
    badge: 'BESTSELLER',
    hot: false,
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80',
    desc: 'Trucker cap klasik dengan bordir 3D Jawsdeath Rockstar dan panel mesh breathable.'
  },
  {
    id: 4,
    name: 'ANARCHY WASHED DENIM JACKET',
    category: 'outerwear',
    price: 1290000,
    badge: 'NEW',
    hot: false,
    image: 'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?auto=format&fit=crop&w=800&q=80',
    desc: 'Denim 14oz vintage wash dengan raw hem dan patch bordir eksklusif di punggung.'
  },
  {
    id: 5,
    name: 'STAGE DIVE BOXY TEE',
    category: 'tees',
    price: 395000,
    badge: '',
    hot: false,
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80',
    desc: 'Siluet boxy drop-shoulder dengan grafis tipografi punk-rock kontras tinggi.'
  },
  {
    id: 6,
    name: 'CHROME CHAIN WALLET STRAP',
    category: 'accessories',
    price: 280000,
    badge: 'LIMITED',
    hot: true,
    image: 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=800&q=80',
    desc: 'Rantai celana stainless steel heavy-duty dengan pengait carabiner ukiran Jawsdeath.'
  },
  {
    id: 7,
    name: 'MIDNIGHT STUDDED BEANIE',
    category: 'headwear',
    price: 265000,
    badge: '',
    hot: false,
    image: 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=800&q=80',
    desc: 'Beanie rajut rib tebal dengan pin metalik Jawsdeath Rockstar.'
  },
  {
    id: 8,
    name: 'VENOM DISTRESSED HOODIE',
    category: 'outerwear',
    price: 890000,
    badge: 'BESTSELLER',
    hot: true,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80',
    desc: 'Hoodie fleece 360 GSM dengan efek distressed di manset dan bordir dada.'
  }
];

let cart = [];
let activeFilter = 'all';
let searchQuery = '';

const formatIDR = (num) => 'Rp ' + num.toLocaleString('id-ID');

// Preloader
window.addEventListener('load', () => {
  const fill = document.getElementById('preloaderFill');
  const preloader = document.getElementById('preloader');
  if (fill) fill.style.width = '100%';
  setTimeout(() => {
    preloader?.classList.add('hide');
    observeReveals();
  }, 650);
});

// Custom Magnetic Cursor
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');

if (window.matchMedia('(pointer: fine)').matches && cursorDot && cursorRing) {
  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;
  });

  const animateRing = () => {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;
    requestAnimationFrame(animateRing);
  };
  animateRing();

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest('a, button, .product-card, .cat-card')) {
      cursorRing.classList.add('active');
    } else {
      cursorRing.classList.remove('active');
    }
  });
}

// Scroll Reveal
function observeReveals() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal-up').forEach((el) => observer.observe(el));
}

// Render Products
function renderProducts() {
  const grid = document.getElementById('productGrid');
  if (!grid) return;

  const filtered = PRODUCTS.filter((p) => {
    const matchCat = activeFilter === 'all' || p.category === activeFilter;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column:1/-1;color:var(--muted);padding:40px 0;">Produk tidak ditemukan.</p>`;
    return;
  }

  grid.innerHTML = filtered.map((p) => `
    <article class="product-card reveal-up visible">
      <div class="product-media">
        ${p.badge ? `<span class="product-badge ${p.hot ? 'hot' : ''}">${p.badge}</span>` : ''}
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        <div class="product-actions">
          <button class="quick-add-btn" onclick="addToCart(${p.id}, 'L')">+ ADD TO BAG</button>
          <button class="quick-view-btn" onclick="openQuickView(${p.id})">VIEW</button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-cat">${p.category}</div>
        <h3 class="product-title">${p.name}</h3>
        <div class="product-price">${formatIDR(p.price)}</div>
      </div>
    </article>
  `).join('');
}

// Filter & Nav Links
document.querySelectorAll('[data-filter]').forEach((el) => {
  el.addEventListener('click', () => {
    activeFilter = el.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.filter === activeFilter);
    });
    renderProducts();
    document.getElementById('navLinks')?.classList.remove('open');
  });
});

// Search
const searchToggle = document.getElementById('searchToggle');
const searchDrawer = document.getElementById('searchDrawer');
const searchInput = document.getElementById('searchInput');
const searchClose = document.getElementById('searchClose');

searchToggle?.addEventListener('click', () => {
  searchDrawer?.classList.toggle('open');
  if (searchDrawer?.classList.contains('open')) searchInput?.focus();
});

searchClose?.addEventListener('click', () => {
  searchDrawer?.classList.remove('open');
  searchQuery = '';
  if (searchInput) searchInput.value = '';
  renderProducts();
});

searchInput?.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

// Mobile Nav
document.getElementById('navToggle')?.addEventListener('click', () => {
  document.getElementById('navLinks')?.classList.toggle('open');
});

// Cart Logic
const cartDrawer = document.getElementById('cartDrawer');
const cartBackdrop = document.getElementById('cartBackdrop');

function toggleCart(open) {
  cartDrawer?.classList.toggle('open', open);
  cartBackdrop?.classList.toggle('open', open);
}

document.getElementById('cartToggle')?.addEventListener('click', () => toggleCart(true));
document.getElementById('cartClose')?.addEventListener('click', () => toggleCart(false));
cartBackdrop?.addEventListener('click', () => toggleCart(false));

window.addToCart = (id, size = 'L') => {
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return;

  const existing = cart.find((item) => item.id === id && item.size === size);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, size, qty: 1 });
  }
  updateCartUI();
  showToast(`${product.name} (${size}) ditambahkan ke bag`);
};

window.updateQty = (index, delta) => {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  updateCartUI();
};

function updateCartUI() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  document.getElementById('cartCount').textContent = totalQty;
  document.getElementById('drawerCount').textContent = totalQty;
  document.getElementById('cartSubtotal').textContent = formatIDR(subtotal);

  const container = document.getElementById('cartItems');
  if (cart.length === 0) {
    container.innerHTML = '<div class="cart-empty">Bag kamu masih kosong.</div>';
    return;
  }

  container.innerHTML = cart.map((item, idx) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" />
      <div>
        <div class="cart-item-title">${item.name}</div>
        <div class="cart-item-meta">SIZE: ${item.size} &bull; ${formatIDR(item.price)}</div>
        <div class="qty-controls">
          <button onclick="updateQty(${idx}, -1)">-</button>
          <span>${item.qty}</span>
          <button onclick="updateQty(${idx}, 1)">+</button>
        </div>
      </div>
      <button onclick="updateQty(${idx}, -${item.qty})" style="color:var(--muted);font-size:1.2rem;">&times;</button>
    </div>
  `).join('');
}

// Quick View Modal
const quickViewModal = document.getElementById('quickViewModal');
let selectedSize = 'L';

window.openQuickView = (id) => {
  const p = PRODUCTS.find((item) => item.id === id);
  if (!p) return;
  selectedSize = 'L';

  document.getElementById('modalContent').innerHTML = `
    <div class="modal-img"><img src="${p.image}" alt="${p.name}" /></div>
    <div>
      <span class="eyebrow">${p.category.toUpperCase()}</span>
      <h3 style="font-family:var(--font-display);font-size:2rem;line-height:1;margin-bottom:10px;">${p.name}</h3>
      <div style="font-size:1.15rem;font-weight:700;color:var(--accent);margin-bottom:14px;">${formatIDR(p.price)}</div>
      <p style="color:var(--muted);font-size:0.92rem;margin-bottom:18px;">${p.desc}</p>
      <div style="font-size:0.75rem;letter-spacing:0.14em;font-weight:700;">PILIH UKURAN</div>
      <div class="size-pills">
        ${['S', 'M', 'L', 'XL'].map((s) => `
          <button class="size-pill ${s === 'L' ? 'active' : ''}" onclick="selectSize(this, '${s}')">${s}</button>
        `).join('')}
      </div>
      <button class="btn btn-primary btn-full" onclick="addToCart(${p.id}, selectedSize); closeQuickView();">ADD TO BAG</button>
    </div>
  `;
  quickViewModal?.classList.add('open');
};

window.selectSize = (btn, size) => {
  selectedSize = size;
  document.querySelectorAll('.size-pill').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
};

window.closeQuickView = () => quickViewModal?.classList.remove('open');
document.getElementById('modalClose')?.addEventListener('click', closeQuickView);
quickViewModal?.addEventListener('click', (e) => {
  if (e.target === quickViewModal) closeQuickView();
});

// Checkout & Newsletter
const WHATSAPP_NUMBER = '6281234567890'; // Ganti dengan nomor WA resmi (format 62...)

document.getElementById('checkoutBtn')?.addEventListener('click', () => {
  if (cart.length === 0) return showToast('Bag kamu masih kosong!');

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const itemLines = cart
    .map((item, idx) => `${idx + 1}. ${item.name} (Size: ${item.size}) x${item.qty} - ${formatIDR(item.price * item.qty)}`)
    .join('\n');

  const message = `Halo JAWSDEATH ROCKSTAR, saya mau order:\n\n${itemLines}\n\nTotal: ${formatIDR(subtotal)}\n\nMohon info ketersediaan & pengirimannya. Terima kasih!`;
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(waUrl, '_blank');
});

document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  e.target.reset();
  showToast('Selamat datang di Jawsdeath Syndicate!');
});

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2600);
}

renderProducts();
