/* ===========================
   NAVBAR: toggle mobile
=========================== */
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');
const toggleIcon = document.getElementById('toggleIcon');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  toggleIcon.classList.toggle('fa-bars');
  toggleIcon.classList.toggle('fa-times');
});

// Tutup nav saat link diklik
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    toggleIcon.classList.add('fa-bars');
    toggleIcon.classList.remove('fa-times');
  });
});

/* ===========================
   NAVBAR: active link on scroll
=========================== */
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const y = window.scrollY + 90;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const h   = sec.offsetHeight;
    const id  = sec.getAttribute('id');
    const lnk = document.querySelector(`.nav-link[href="#${id}"]`);
    if (lnk) {
      if (y >= top && y < top + h) lnk.classList.add('active');
      else lnk.classList.remove('active');
    }
  });
});

/* ===========================
   REVEAL ON SCROLL
=========================== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // sedikit delay per item biar stagger
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ===========================
   STAR PICKER (form ulasan)
=========================== */
let selectedRating = 0;
const starBtns = document.querySelectorAll('#starPicker .star-btns i');

starBtns.forEach(star => {
  // hover: nyalakan bintang sampai posisi cursor
  star.addEventListener('mouseover', () => {
    const val = parseInt(star.dataset.val);
    starBtns.forEach(s => {
      const sv = parseInt(s.dataset.val);
      s.classList.remove('fas', 'far', 'active');
      s.classList.add(sv <= val ? 'fas' : 'far');
    });
  });

  // mouse keluar: kembalikan ke nilai yang dipilih
  star.addEventListener('mouseleave', () => {
    starBtns.forEach(s => {
      const sv = parseInt(s.dataset.val);
      s.classList.remove('fas', 'far', 'active');
      s.classList.add(sv <= selectedRating ? 'fas' : 'far');
      if (sv <= selectedRating) s.classList.add('active');
    });
  });

  // klik: set rating
  star.addEventListener('click', () => {
    selectedRating = parseInt(star.dataset.val);
    starBtns.forEach(s => {
      const sv = parseInt(s.dataset.val);
      s.classList.remove('fas', 'far', 'active');
      s.classList.add(sv <= selectedRating ? 'fas' : 'far');
      if (sv <= selectedRating) s.classList.add('active');
    });
  });
});

// Reset hover keluar dari container
document.querySelector('.star-btns').addEventListener('mouseleave', () => {
  starBtns.forEach(s => {
    const sv = parseInt(s.dataset.val);
    s.classList.remove('fas', 'far', 'active');
    s.classList.add(sv <= selectedRating ? 'fas' : 'far');
    if (sv <= selectedRating) s.classList.add('active');
  });
});

/* ===========================
   SUBMIT ULASAN
=========================== */
const ulasanForm  = document.getElementById('ulasanForm');
const ulasanGrid  = document.getElementById('ulasanGrid');
const totalSpan   = document.getElementById('totalUlasan');

const warnaCiri = ['#e85d04','#8b5cf6','#10b981','#3b82f6','#f59e0b','#ec4899'];
let ulasanCount = parseInt(totalSpan.textContent);

ulasanForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const nama     = document.getElementById('namaInput').value.trim();
  const komentar = document.getElementById('komentarInput').value.trim();

  if (!selectedRating) {
    alert('Berikan rating bintang dulu ya! ⭐');
    return;
  }
  if (!nama || !komentar) return;

  // Buat bintang HTML
  let starsHtml = '';
  for (let i = 1; i <= 5; i++) {
    starsHtml += `<i class="${i <= selectedRating ? 'fas' : 'far'} fa-star"></i>`;
  }

  // Warna avatar acak
  const warna = warnaCiri[Math.floor(Math.random() * warnaCiri.length)];
  const inisial = nama.charAt(0).toUpperCase();

  // Buat kartu ulasan baru
  const card = document.createElement('div');
  card.className = 'ulasan-card reveal';
  card.innerHTML = `
    <div class="ulasan-header">
      <div class="ulasan-avatar" style="background:${warna}">${inisial}</div>
      <div>
        <h4>${nama}</h4>
        <div class="stars-sm">${starsHtml}</div>
      </div>
      <span class="ulasan-date">Baru saja</span>
    </div>
    <p>"${komentar}"</p>
  `;

  // Masukkan di posisi pertama
  ulasanGrid.insertBefore(card, ulasanGrid.firstChild);

  // Trigger animasi reveal
  requestAnimationFrame(() => {
    requestAnimationFrame(() => card.classList.add('visible'));
  });

  // Update jumlah ulasan
  ulasanCount++;
  totalSpan.textContent = ulasanCount;

  // Reset form
  ulasanForm.reset();
  selectedRating = 0;
  starBtns.forEach(s => { s.classList.remove('fas','active'); s.classList.add('far'); });
});

/* ===========================
   SMOOTH SCROLL POLYFILL
   (untuk browser lama)
=========================== */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ===========================
   HERO FOTO: TILT + WOBBLE
=========================== */
const heroWrapper = document.querySelector('.hero-img-wrapper');
const heroFoto    = document.querySelector('.hero-foto');

if (heroWrapper && heroFoto) {

  // TILT 3D saat mouse bergerak di atas gambar (desktop)
  heroWrapper.addEventListener('mousemove', (e) => {
    const rect   = heroWrapper.getBoundingClientRect();
    const x      = e.clientX - rect.left;   // posisi X dalam elemen
    const y      = e.clientY - rect.top;    // posisi Y dalam elemen
    const cx     = rect.width  / 2;         // titik tengah X
    const cy     = rect.height / 2;         // titik tengah Y

    // Hitung sudut tilt: max ±8 derajat
    const tiltX = ((y - cy) / cy) * -8;
    const tiltY = ((x - cx) / cx) *  8;

    heroFoto.style.transform =
      `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.03)`;
    heroFoto.style.boxShadow =
      `${-tiltY * 2}px ${tiltX * 2}px 60px rgba(232,93,4,0.22)`;
  });

  // Reset saat mouse keluar
  heroWrapper.addEventListener('mouseleave', () => {
    heroFoto.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1)';
    heroFoto.style.boxShadow = '0 20px 60px rgba(0,0,0,0.15)';
  });

  // WOBBLE saat diklik / disentuh (mobile & desktop)
  heroWrapper.addEventListener('click', () => {
    heroFoto.classList.remove('wobbling');
    // force reflow biar animasi bisa main ulang
    void heroFoto.offsetWidth;
    heroFoto.classList.add('wobbling');
    heroFoto.addEventListener('animationend', () => {
      heroFoto.classList.remove('wobbling');
    }, { once: true });
  });

  // Touch tilt untuk HP/tablet
  heroWrapper.addEventListener('touchmove', (e) => {
    const touch  = e.touches[0];
    const rect   = heroWrapper.getBoundingClientRect();
    const x      = touch.clientX - rect.left;
    const y      = touch.clientY - rect.top;
    const cx     = rect.width  / 2;
    const cy     = rect.height / 2;

    const tiltX = ((y - cy) / cy) * -5;
    const tiltY = ((x - cx) / cx) *  5;

    heroFoto.style.transform =
      `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.02)`;
  }, { passive: true });

  heroWrapper.addEventListener('touchend', () => {
    heroFoto.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1)';
    heroFoto.style.boxShadow = '0 20px 60px rgba(0,0,0,0.15)';
  });
}
