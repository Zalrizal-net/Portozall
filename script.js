/* ================================================================
   script.js — Portozall Modern Portfolio
   ================================================================
   Fitur:
   1. Navbar glass + Scroll progress bar + Back to top
   2. Active nav link (Intersection Observer)
   3. Mobile drawer menu
   4. Typing role animation (Hero)
   5. Scroll reveal animation (AOS)
   6. Interactive 3D tilt & spotlight glow on cards + portrait parallax
   7. Contact form validation, mailto & glass toast notification
   ================================================================ */

const navbar         = document.getElementById('navbar');
const scrollProgress = document.getElementById('scrollProgress');
const backToTop      = document.getElementById('backToTop');
const navLinks       = document.querySelectorAll('.nav-link');
const navToggle      = document.getElementById('navToggle');
const navMenu        = document.getElementById('navMenu');
const sections       = document.querySelectorAll('main .section');
const contactForm    = document.getElementById('contactForm');
const typingEl       = document.getElementById('typingText');
const portraitStage  = document.getElementById('portraitStage');

/* ── KONFIGURASI ────────────────────────────────────────── */
const emailTujuan  = 'Abrizalrakafxtkj2@gmail.com';
const emailSubject = 'Halo, saya ingin berkolaborasi!';
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouchDevice = window.matchMedia('(hover: none)').matches;


/* ── 1. SCROLL HANDLER (Navbar, Progress Bar, Back-to-Top) ─ */
let scrollTicking = false;

function updateScrollUI() {
  const scrollY = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? Math.min((scrollY / docHeight) * 100, 100) : 0;

  if (scrollProgress) scrollProgress.style.width = `${pct}%`;
  if (navbar) navbar.classList.toggle('scrolled', scrollY > 40);
  if (backToTop) backToTop.classList.toggle('visible', scrollY > 420);

  scrollTicking = false;
}

window.addEventListener('scroll', () => {
  if (!scrollTicking) {
    requestAnimationFrame(updateScrollUI);
    scrollTicking = true;
  }
}, { passive: true });
updateScrollUI();

if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


/* ── 2. ACTIVE NAV LINK ──────────────────────────────────── */
const sectionObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(link => {
        link.classList.toggle('active', link.dataset.section === id);
      });
    }
  });
}, { rootMargin: '-38% 0px -52% 0px' });

sections.forEach(sec => sectionObs.observe(sec));


/* ── 3. HAMBURGER MOBILE MENU ────────────────────────────── */
function closeMobileMenu() {
  if (!navToggle || !navMenu) return;
  navToggle.classList.remove('open');
  navMenu.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
}

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', e => {
    if (navMenu.classList.contains('open') &&
        !navMenu.contains(e.target) &&
        !navToggle.contains(e.target)) {
      closeMobileMenu();
    }
  });
}

navLinks.forEach(link => {
  link.addEventListener('click', e => {
    closeMobileMenu();
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const navHeight = navbar ? navbar.offsetHeight : 74;
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - navHeight,
          behavior: 'smooth'
        });
      }
    }
  });
});


/* ── 4. TYPING ANIMATION (HERO ROLES) ────────────────────── */
if (typingEl && !reducedMotion) {
  const roles = [
    'Junior Web Developer',
    'Requirement Gathering',
    'Koordinasi Proyek Web',
    'Dokumentasi Teknis',
    'Konsultan IT'
  ];

  let roleIdx = 0;
  let charIdx = roles[0].length;
  let isDeleting = false;

  function runTyping() {
    const current = roles[roleIdx];

    if (isDeleting) {
      charIdx--;
      typingEl.textContent = current.slice(0, charIdx);
    } else {
      charIdx++;
      typingEl.textContent = current.slice(0, charIdx);
    }

    let delay = isDeleting ? 42 : 78;

    if (!isDeleting && charIdx === current.length) {
      delay = 1900;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      delay = 360;
    }

    setTimeout(runTyping, delay);
  }

  setTimeout(runTyping, 1800);
}


/* ── 5. SCROLL REVEAL (AOS) ──────────────────────────────── */
const aosElements = document.querySelectorAll('[data-aos]');
if (reducedMotion) {
  aosElements.forEach(el => el.classList.add('aos-animate'));
} else {
  const aosObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-animate');
        aosObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  aosElements.forEach(el => aosObs.observe(el));
}


/* ── 6. INTERACTIVE 3D TILT & SPOTLIGHT GLOW ─────────────── */
if (!reducedMotion && !isTouchDevice) {
  const tiltCards = document.querySelectorAll('.tilt-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Update spotlight coordinates
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);

      // Subtle 3D tilt (max ±4deg)
      const rotateY = ((x / rect.width) - 0.5) * 7;
      const rotateX = ((y / rect.height) - 0.5) * -7;
      card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // Gentle parallax on Hero Portrait Stage
  if (portraitStage) {
    const heroSection = document.getElementById('profil');
    if (heroSection) {
      heroSection.addEventListener('mousemove', e => {
        const rect = heroSection.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;
        portraitStage.style.transform = `translate3d(${(relX * 14).toFixed(1)}px, ${(relY * 14).toFixed(1)}px, 0)`;
      });
      heroSection.addEventListener('mouseleave', () => {
        portraitStage.style.transform = '';
      });
    }
  }
}


/* ── 7. CONTACT FORM & TOAST NOTIFICATION ────────────────── */
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();

    const namaEl  = document.getElementById('inputNama');
    const emailEl = document.getElementById('inputEmail');
    const pesanEl = document.getElementById('inputPesan');

    const nama  = namaEl.value.trim();
    const email = emailEl.value.trim();
    const pesan = pesanEl.value.trim();

    if (!nama || !email || !pesan) {
      contactForm.classList.remove('form-shake');
      void contactForm.offsetWidth;
      contactForm.classList.add('form-shake');
      showToast('Mohon isi semua field terlebih dahulu!', 'error');
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
      emailEl.focus();
      showToast('Format alamat email belum valid.', 'error');
      return;
    }

    const body = `Halo, nama saya ${nama} (${email}).\n\n${pesan}`;
    window.location.href =
      `mailto:${emailTujuan}` +
      `?subject=${encodeURIComponent(emailSubject)}` +
      `&body=${encodeURIComponent(body)}`;

    showToast('Aplikasi email dibuka! Silakan kirim pesan Anda.', 'success');
  });
}

function showToast(msg, type = 'info') {
  const existing = document.getElementById('toast-notif');
  if (existing) existing.remove();

  const iconMap = {
    success: 'ri-checkbox-circle-fill',
    error:   'ri-error-warning-fill',
    info:    'ri-information-fill'
  };

  const toast = document.createElement('div');
  toast.id = 'toast-notif';
  toast.className = `toast-notif toast-notif--${type}`;
  toast.setAttribute('role', 'status');
  toast.innerHTML = `<i class="${iconMap[type] || iconMap.info}"></i><span></span>`;
  toast.querySelector('span').textContent = msg;

  document.body.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add('show'));

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 380);
  }, 3400);
}
