// Data produk dengan foto asli
const saltbread = [
  { nama: 'Keju', deskripsi: 'Gurih dan legit dengan taburan keju melt di atasnya.', harga: 'Rp 15.000', foto: 'assets/saltbread-keju.png', type: 'saltbread', id: 'sb-keju' },
  { nama: 'Coklat', deskripsi: 'Coklat leleh yang melekat pada setiap gigitan.', harga: 'Rp 16.000', foto: 'assets/saltbread-coklat.png', type: 'saltbread', id: 'sb-coklat' },
  { nama: 'Original', deskripsi: 'Rasa klasik yang tidak pernah bosan.', harga: 'Rp 14.000', foto: 'assets/saltbread-original.png', type: 'saltbread', id: 'sb-original' },
  { nama: 'Red Bean', deskripsi: 'Kacang merah Jepang yang lembut dan manis pas.', harga: 'Rp 17.000', foto: 'assets/saltbread-redbean.png', type: 'saltbread', id: 'sb-redbean' },
  { nama: 'Garlic Creamcheese', deskripsi: 'Bawang putih creamcheese, rasa unik dan khas.', harga: 'Rp 19.000', foto: 'assets/saltbread-garlic-creamcheese.png', type: 'saltbread', id: 'sb-garlic' },
];

const mochi = [
  { nama: 'Strawberry', deskripsi: 'Mochi lembut dengan isian stroberi segar.', harga: 'Rp 10.000', foto: 'assets/mochi-strawberry.jpeg', type: 'mochi', id: 'mc-strawberry' },
  { nama: 'Coklat', deskripsi: 'Coklat dalam mochi yang kenyal dan legit.', harga: 'Rp 10.000', foto: 'assets/mochi-coklat.jpeg', type: 'mochi', id: 'mc-coklat' },
  { nama: 'Mango', deskripsi: 'Mangga tropis yang segar dan menyegarkan.', harga: 'Rp 10.000', foto: 'assets/mochi-mango.jpeg', type: 'mochi', id: 'mc-mango' },
];

// Render produk ke grid
function renderProducts() {
  const grid = document.getElementById('product-grid');
  const semua = [...saltbread, ...mochi];

  grid.innerHTML = semua.map(item => `
    <div class="product-card reveal" data-type="${item.type}">
      <img class="product-img" src="${item.foto}" alt="${item.nama}" loading="lazy">
      <h3>${item.nama}</h3>
      <p>${item.deskripsi}</p>
      <span class="harga">${item.harga}</span>
      <a href="order.html?id=${encodeURIComponent(item.id)}&type=${encodeURIComponent(item.type)}" class="btn-order">Order Sekarang</a>
    </div>
  `).join('');
  
  // Setup 3D tilt effect after render
  setup3DTilt();
}

// 3D Tilt effect dengan throttle (requestAnimationFrame) agar tidak lag
function setup3DTilt() {
  const cards = document.querySelectorAll('.product-card');
  let ticking = false;

  cards.forEach(card => {
    const handleMove = (e) => {
      // Jangan tilt saat mouse di atas elemen interaktif di dalam kartu
      if (e.target.closest('.btn-order') || e.target.closest('img')) {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        card.style.transition = 'transform 0.3s ease';
        return;
      }
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          const rotateX = (y - centerY) / 20;
          const rotateY = (centerX - x) / 20;

          card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
          card.style.transition = 'none';
          ticking = false;
        });
        ticking = true;
      }
    };

    const handleLeave = () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
      card.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
    };

    card.addEventListener('mousemove', handleMove);
    card.addEventListener('mouseleave', handleLeave);
  });
}

// Hero image parallax (ringan, hanya gerak horizontal)
function setupHeroParallax() {
  const heroImg = document.querySelector('.hero-img img');
  if (!heroImg) return;

  let ticking = false;
  document.addEventListener('mousemove', (e) => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const { innerWidth, innerHeight } = window;
        const x = (e.clientX - innerWidth / 2) / 40;
        const y = (e.clientY - innerHeight / 2) / 40;
        heroImg.style.transform = `perspective(1000px) rotateY(${-x}deg) rotateX(${y}deg) scale(1.02)`;
        heroImg.style.transition = 'none';
        ticking = false;
      });
      ticking = true;
    }
  });

  document.addEventListener('mouseleave', () => {
    heroImg.style.transform = 'perspective(1000px) rotateY(0) rotateX(0) scale(1)';
    heroImg.style.transition = 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
  });
}

// Filter produk
function setupFilters() {
  const btns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.product-card');

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      cards.forEach(card => {
        const type = card.getAttribute('data-type');

        let show = false;
        if (filter === 'all') show = true;
        if (filter === 'saltbread' && type === 'saltbread') show = true;
        if (filter === 'mochi' && type === 'mochi') show = true;

        card.style.display = show ? 'block' : 'none';
      });
    });
  });
}

// Navbar mobile toggle
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
  nav.classList.toggle('active');
});

// Scroll reveal animasi
const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -60px 0px',
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

function checkVisibleOnLoad() {
  document.querySelectorAll('.reveal').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100 && rect.bottom > 0) {
      el.classList.add('active');
    }
  });
}

function activateAllReveals() {
  document.querySelectorAll('.reveal').forEach(el => {
    el.classList.add('active');
  });
}

// Inisialisasi
renderProducts();
setupFilters();
setupHeroParallax();
checkVisibleOnLoad();

document.querySelectorAll('.reveal').forEach(el => {
  revealObserver.observe(el);
});

// Fallback kalau reveal tidak aktif
setTimeout(activateAllReveals, 800);