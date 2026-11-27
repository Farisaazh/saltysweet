// Order Page - Saltbread & Mochi
// Data produk (sinkron dengan script.js halaman utama)
const saltbread = [
  { id: 'sb-keju', nama: 'Keju', deskripsi: 'Gurih dan legit dengan taburan keju melt di atasnya.', harga: 15000, foto: 'assets/saltbread-keju.png', type: 'saltbread' },
  { id: 'sb-coklat', nama: 'Coklat', deskripsi: 'Coklat leleh yang melekat pada setiap gigitan.', harga: 16000, foto: 'assets/saltbread-coklat.png', type: 'saltbread' },
  { id: 'sb-original', nama: 'Original', deskripsi: 'Rasa klasik yang tidak pernah bosan.', harga: 14000, foto: 'assets/saltbread-original.png', type: 'saltbread' },
  { id: 'sb-redbean', nama: 'Red Bean', deskripsi: 'Kacang merah Jepang yang lembut dan manis pas.', harga: 17000, foto: 'assets/saltbread-redbean.png', type: 'saltbread' },
  { id: 'sb-garlic', nama: 'Garlic Creamcheese', deskripsi: 'Bawang putih creamcheese, rasa unik dan khas.', harga: 19000, foto: 'assets/saltbread-garlic-creamcheese.png', type: 'saltbread' },
];

const mochi = [
  { id: 'mc-strawberry', nama: 'Strawberry', deskripsi: 'Mochi lembut dengan isian stroberi segar.', harga: 10000, foto: 'assets/mochi-strawberry.jpeg', type: 'mochi' },
  { id: 'mc-coklat', nama: 'Coklat', deskripsi: 'Coklat dalam mochi yang kenyal dan legit.', harga: 10000, foto: 'assets/mochi-coklat.jpeg', type: 'mochi' },
  { id: 'mc-mango', nama: 'Mango', deskripsi: 'Mangga tropis yang segar dan menyegarkan.', harga: 10000, foto: 'assets/mochi-mango.jpeg', type: 'mochi' },
];

const semuaProduk = [...saltbread, ...mochi];

// Cart state
let cart = JSON.parse(localStorage.getItem('sbm_cart')) || [];

// DOM Elements
const productGrid = document.getElementById('product-grid');
const cartItems = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotalPrice = document.getElementById('cart-total-price');
const btnCheckout = document.getElementById('btn-checkout');
const btnClear = document.getElementById('btn-clear');

// Init
function init() {
  renderProducts();
  renderCart();
  updateCheckoutButton();
  handleUrlParam();
}

// Render product list
function renderProducts() {
  productGrid.innerHTML = semuaProduk.map(item => `
    <div class="product-card reveal">
      <img class="product-img" src="${item.foto}" alt="${item.nama}" loading="lazy">
      <h3>${item.nama}</h3>
      <p>${item.deskripsi}</p>
      <span class="harga">${formatRupiah(item.harga)}</span>
      <button class="btn-add" onclick="addToCart('${item.id}')">Tambah ke Keranjang</button>
    </div>
  `).join('');

  document.querySelectorAll('.reveal').forEach(el => {
    el.classList.add('active');
  });
}

// Handle URL param (dari homepage klik order pada produk tertentu)
function handleUrlParam() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const type = params.get('type');
  if (id) {
    const produk = semuaProduk.find(p => p.id === id);
    if (produk) {
      // Scroll ke produk yang match
      addToCart(id);
      // Highlight card
      setTimeout(() => {
        const card = document.querySelector(`button[onclick="addToCart('${id}')"]`).closest('.product-card');
        if (card) {
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
          card.style.border = '3px solid var(--terracotta)';
          card.style.boxShadow = '0 0 20px rgba(200, 64, 56, 0.3)';
          setTimeout(() => {
            card.style.border = '';
            card.style.boxShadow = '';
          }, 2000);
        }
      }, 100);
    }
  }
}

// Format rupiah
function formatRupiah(angka) {
  return 'Rp ' + angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

// Add to cart
function addToCart(id) {
  const produk = semuaProduk.find(p => p.id === id);
  if (!produk) return;

  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...produk, qty: 1 });
  }

  saveCart();
  renderCart();
  updateCheckoutButton();

  // Feedback visual
  const btn = document.querySelector(`button[onclick="addToCart('${id}')"]`);
  const originalText = btn.textContent;
  btn.textContent = 'Ditambahkan ✓';
  btn.style.background = 'var(--terracotta-light)';
  setTimeout(() => {
    btn.textContent = originalText;
    btn.style.background = '';
  }, 1000);
}

// Remove from cart
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  renderCart();
  updateCheckoutButton();
}

// Change qty
function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  saveCart();
  renderCart();
  updateCheckoutButton();
}

// Save to localStorage
function saveCart() {
  localStorage.setItem('sbm_cart', JSON.stringify(cart));
}

// Render cart
function renderCart() {
  cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        <p>Keranjang masih kosong</p>
        <p style="font-size:0.9rem; margin-top:8px;">Pilih menu di atas untuk memesan</p>
      </div>
    `;
    cartTotalPrice.textContent = formatRupiah(0);
    return;
  }

  let total = 0;
  cartItems.innerHTML = cart.map(item => {
    total += item.harga * item.qty;
    return `
      <div class="cart-item">
        <img src="${item.foto}" alt="${item.nama}">
        <div class="cart-item-info">
          <h3>${item.nama}</h3>
          <p>${formatRupiah(item.harga)}</p>
          <div class="cart-item-controls">
            <button class="btn-qty" onclick="changeQty('${item.id}', -1)">−</button>
            <span class="cart-item-qty">${item.qty}</span>
            <button class="btn-qty" onclick="changeQty('${item.id}', 1)">+</button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart('${item.id}')">×</button>
      </div>
    `;
  }).join('');

  cartTotalPrice.textContent = formatRupiah(total);
}

// Update checkout button
function updateCheckoutButton() {
  if (cart.length === 0) {
    btnCheckout.disabled = true;
    btnCheckout.textContent = 'Keranjang Kosong';
  } else {
    btnCheckout.disabled = false;
    btnCheckout.textContent = 'Checkout via WhatsApp';
  }
}

// Checkout via WhatsApp
btnCheckout.addEventListener('click', () => {
  if (cart.length === 0) return;

  let pesan = 'Halo, saya mau pesan:%0A%0A';
  let total = 0;

  cart.forEach((item, i) => {
    const itemTotal = item.harga * item.qty;
    total += itemTotal;
    pesan += `${i + 1}. ${item.nama} (${item.qty}x) - ${formatRupiah(itemTotal)}%0A`;
  });

  pesan += `%0A%0ATotal: ${formatRupiah(total)}%0A%0Terima kasih!`;

  const waUrl = `https://wa.me/6281958100315?text=${pesan}`;
  window.open(waUrl, '_blank');
});

// Clear cart
btnClear.addEventListener('click', () => {
  if (confirm('Hapus semua item dari keranjang?')) {
    cart = [];
    saveCart();
    renderCart();
    updateCheckoutButton();
  }
});

// Expose functions globally for inline onclick
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.changeQty = changeQty;

// Start
init();
