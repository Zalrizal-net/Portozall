/* ================================================================
   script.js — Portozall Modern Portfolio (2 Modes + 2 Languages)
   ================================================================
   Fitur:
   1. Theme switcher (Dark / Light) + localStorage persistence
   2. Bilingual i18n switcher (ID / EN) + localStorage persistence
   3. Navbar glass + Scroll progress bar + Back to top
   4. Active nav link (Intersection Observer)
   5. Mobile drawer menu
   6. Dynamic typing role animation (follows active language)
   7. Scroll reveal animation (AOS)
   8. Interactive 3D tilt & spotlight glow + portrait parallax
   9. Contact form validation, mailto & glass toast notification
   ================================================================ */

const htmlEl         = document.documentElement;
const navbar         = document.getElementById('navbar');
const scrollProgress = document.getElementById('scrollProgress');
const backToTop      = document.getElementById('backToTop');
const navLinks       = document.querySelectorAll('.nav-link');
const navToggle      = document.getElementById('navToggle');
const navMenu        = document.getElementById('navMenu');
const themeToggle    = document.getElementById('themeToggle');
const langButtons    = document.querySelectorAll('.lang-btn');
const sections       = document.querySelectorAll('main .section');
const contactForm    = document.getElementById('contactForm');
const typingEl       = document.getElementById('typingText');
const portraitStage  = document.getElementById('portraitStage');

/* ── KONFIGURASI ────────────────────────────────────────── */
const emailTujuan   = 'Abrizalrakafxtkj2@gmail.com';
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouchDevice = window.matchMedia('(hover: none)').matches;

const STORAGE_THEME = 'portozall-theme';
const STORAGE_LANG  = 'portozall-lang';

/* ── KAMUS 2 BAHASA (ID & EN) ───────────────────────────── */
const translations = {
  id: {
    pageTitle: 'Portozall — Abrizal Raka Firdiyanto',
    nav: {
      profil: 'Profil',
      about: 'Tentang',
      portofolio: 'Portofolio',
      contact: 'Kontak',
      cta: 'Kolaborasi'
    },
    hero: {
      badge: 'Tersedia untuk proyek & kolaborasi',
      greeting: 'Halo, Saya',
      rolePrefix: 'Fokus pada',
      desc: 'Saya adalah mahasiswa semester 4 Manajemen Informatika yang juga bekerja sebagai <strong>Junior Web Developer</strong>. Saya mengkhususkan diri dalam <em>requirement gathering</em>, koordinasi proyek, dan dokumentasi teknis untuk memastikan setiap proyek web house berjalan sempurna.',
      ctaPrimary: 'Hubungi Saya',
      ctaSecondary: 'Lihat Portofolio',
      stat1: 'Proyek Terpilih',
      stat2: 'Keahlian IT',
      stat3: 'Manajemen Informatika',
      chip1Sub: 'Frontend & Dokumentasi',
      chip2Sub: 'Requirement Gathering',
      scroll: 'Gulir',
      roles: [
        'Junior Web Developer',
        'Requirement Gathering',
        'Koordinasi Proyek Web',
        'Dokumentasi Teknis',
        'Konsultan IT'
      ]
    },
    marquee: {
      1: 'Requirement Gathering',
      2: 'Pengembangan Web',
      3: 'Dokumentasi Teknis',
      4: 'Koordinasi Proyek',
      5: 'Pengembangan Aplikasi Mobile',
      6: 'Jaringan Komputer',
      7: 'Konsultan IT'
    },
    about: {
      eyebrow: 'Tentang Saya',
      title: 'Pendidikan &amp; <span class="text-gradient">Keahlian</span>',
      subtitle: 'Latar belakang akademik serta kompetensi teknis yang saya kembangkan untuk membangun solusi digital yang terstruktur.',
      eduKicker: 'Riwayat',
      eduTitle: 'Pendidikan',
      edu1Tag: 'Kuliah • Aktif',
      edu1Desc: 'Manajemen Informatika — Semester 4',
      edu2Tag: 'SMK',
      edu2Desc: 'Teknik Komputer dan Jaringan',
      visualTitle: 'Jembatan Bisnis & Teknologi',
      visualDesc: 'Menerjemahkan kebutuhan klien menjadi spesifikasi teknis yang jelas dan siap dikembangkan.',
      skillsKicker: 'Kompetensi',
      skillsTitle: 'Keahlian',
      skill1: 'Analisis Kebutuhan Aplikasi',
      skill2: 'Pengembangan Web',
      skill3: 'Pengembangan Aplikasi Mobile',
      skill4: 'Jaringan Komputer',
      skill5: 'Konsultan IT'
    },
    porto: {
      eyebrow: 'Karya Pilihan',
      title: 'Portofolio <span class="text-gradient">Proyek</span>',
      subtitle: 'Beberapa aplikasi web dan landing page yang telah saya rancang dan kembangkan.',
      p1Badge: 'Sistem Informasi',
      p1Mock1: 'Jadwal Ruangan',
      p1Mock2: 'Bebas Konflik',
      p1Tag1: 'Aplikasi Web',
      p1Desc: 'SIPIRANG (Sistem Informasi Peminjaman Ruangan) merupakan aplikasi yang didesain untuk menjawab permasalahan konflik penggunaan ruangan di Fakultas Vokasi Universitas Negeri Surabaya.',
      p1Btn: 'Selengkapnya',
      p2Badge: 'Bimbel & Katalog',
      p2Mock1: 'Katalog Kelas',
      p2Mock2: 'Program Unggulan',
      p2Tag2: 'Katalog Web',
      p2Desc: 'Landing Page dan catalog web modern untuk perusahaan bimbingan belajar Aza Academy, dirancang untuk memudahkan calon peserta menelusuri program belajar.',
      p2Btn: 'Lihat Proyek',
      p3Tag1: 'Website Event',
      p3Desc: 'Landing Page interaktif untuk event Coaching Clinic Innovation Lab 2026 yang menyajikan informasi agenda, registrasi, dan detail kegiatan secara ringkas.',
      p3Btn: 'Kunjungi Website'
    },
    contact: {
      eyebrow: 'Hubungi Saya',
      title: 'Mari Mulai <span class="text-gradient">Kolaborasi</span>',
      subtitle: 'Punya ide proyek web, butuh analisis kebutuhan sistem, atau ingin berdiskusi? Kirim pesan langsung di bawah ini.',
      formTitle: 'Kirim Pesan',
      formSub: 'Isi formulir di bawah untuk terhubung langsung via email.',
      labelName: 'Nama Lengkap',
      placeholderName: 'Nama Anda',
      labelEmail: 'Alamat Email',
      placeholderEmail: 'email@anda.com',
      labelMsg: 'Pesan',
      placeholderMsg: 'Halo, saya ingin berkolaborasi...',
      submitBtn: 'Kirim via Email',
      fastResponse: 'Respon Cepat',
      heroRole: 'Junior Web Developer & Konsultan IT',
      directHeading: 'Saluran Kontak Langsung',
      waText: 'Klik untuk chat',
      emailSubject: 'Halo, saya ingin berkolaborasi!',
      emailIntro: (nama, email, pesan) => `Halo, nama saya ${nama} (${email}).\n\n${pesan}`
    },
    footer: {
      copy: '© 2026 <strong>Abrizal Raka Firdiyanto</strong>. Dibangun dengan dedikasi &amp; perhatian pada detail.'
    },
    toast: {
      emptyFields: 'Mohon isi semua field terlebih dahulu!',
      invalidEmail: 'Format alamat email belum valid.',
      emailOpened: 'Aplikasi email dibuka! Silakan kirim pesan Anda.',
      themeDark: 'Mode Gelap diaktifkan',
      themeLight: 'Mode Terang diaktifkan',
      langChanged: 'Bahasa diubah ke Indonesia'
    }
  },

  en: {
    pageTitle: 'Portozall — Abrizal Raka Firdiyanto | Portfolio',
    nav: {
      profil: 'Profile',
      about: 'About',
      portofolio: 'Portfolio',
      contact: 'Contact',
      cta: "Let's Talk"
    },
    hero: {
      badge: 'Available for projects & collaboration',
      greeting: "Hello, I'm",
      rolePrefix: 'Focused on',
      desc: "I'm a 4th-semester Informatics Management student also working as a <strong>Junior Web Developer</strong>. I specialize in <em>requirement gathering</em>, project coordination, and technical documentation to ensure every web house project runs smoothly.",
      ctaPrimary: 'Contact Me',
      ctaSecondary: 'View Portfolio',
      stat1: 'Selected Projects',
      stat2: 'IT Skills',
      stat3: 'Informatics Management',
      chip1Sub: 'Frontend & Docs',
      chip2Sub: 'Requirement Gathering',
      scroll: 'Scroll',
      roles: [
        'Junior Web Developer',
        'Requirement Gathering',
        'Web Project Coordination',
        'Technical Documentation',
        'IT Consultant'
      ]
    },
    marquee: {
      1: 'Requirement Gathering',
      2: 'Web Development',
      3: 'Technical Documentation',
      4: 'Project Coordination',
      5: 'Mobile App Development',
      6: 'Computer Networking',
      7: 'IT Consulting'
    },
    about: {
      eyebrow: 'About Me',
      title: 'Education &amp; <span class="text-gradient">Skills</span>',
      subtitle: 'My academic background and technical competencies built to deliver structured, reliable digital solutions.',
      eduKicker: 'Background',
      eduTitle: 'Education',
      edu1Tag: 'University • Active',
      edu1Desc: 'Informatics Management — 4th Semester',
      edu2Tag: 'Vocational High School',
      edu2Desc: 'Computer and Network Engineering',
      visualTitle: 'Bridging Business & Tech',
      visualDesc: 'Translating client requirements into clear, actionable technical specifications ready for development.',
      skillsKicker: 'Competencies',
      skillsTitle: 'Skills',
      skill1: 'Application Requirements Analysis',
      skill2: 'Web Development',
      skill3: 'Mobile App Development',
      skill4: 'Computer Networking',
      skill5: 'IT Consulting'
    },
    porto: {
      eyebrow: 'Featured Work',
      title: 'Project <span class="text-gradient">Portfolio</span>',
      subtitle: 'Selected web applications and landing pages I have designed and developed.',
      p1Badge: 'Information System',
      p1Mock1: 'Room Schedule',
      p1Mock2: 'Conflict-Free',
      p1Tag1: 'Web Application',
      p1Desc: 'SIPIRANG (Room Booking Information System) is a web application designed to eliminate room scheduling conflicts at the Vocational Faculty of Universitas Negeri Surabaya.',
      p1Btn: 'Learn More',
      p2Badge: 'Tutoring & Catalog',
      p2Mock1: 'Class Catalog',
      p2Mock2: 'Featured Programs',
      p2Tag2: 'Web Catalog',
      p2Desc: 'A modern landing page and web catalog for Aza Academy tutoring company, built to help prospective students explore learning programs effortlessly.',
      p2Btn: 'View Project',
      p3Tag1: 'Event Website',
      p3Desc: 'An interactive landing page for the 2026 Innovation Lab Coaching Clinic event, presenting schedules, registration, and event highlights cleanly.',
      p3Btn: 'Visit Website'
    },
    contact: {
      eyebrow: 'Get In Touch',
      title: "Let's Start a <span class=\"text-gradient\">Collaboration</span>",
      subtitle: 'Have a web project in mind, need system requirements analysis, or want to discuss ideas? Send a message below.',
      formTitle: 'Send a Message',
      formSub: 'Fill out the form below to connect directly via email.',
      labelName: 'Full Name',
      placeholderName: 'Your Name',
      labelEmail: 'Email Address',
      placeholderEmail: 'you@example.com',
      labelMsg: 'Message',
      placeholderMsg: "Hello, I'd love to collaborate...",
      submitBtn: 'Send via Email',
      fastResponse: 'Fast Response',
      heroRole: 'Junior Web Developer & IT Consultant',
      directHeading: 'Direct Contact Channels',
      waText: 'Click to chat',
      emailSubject: "Hello, I'd love to collaborate!",
      emailIntro: (nama, email, pesan) => `Hello, my name is ${nama} (${email}).\n\n${pesan}`
    },
    footer: {
      copy: '© 2026 <strong>Abrizal Raka Firdiyanto</strong>. Crafted with dedication &amp; attention to detail.'
    },
    toast: {
      emptyFields: 'Please fill in all fields first!',
      invalidEmail: 'Please enter a valid email address.',
      emailOpened: 'Email client opened! Please send your message.',
      themeDark: 'Dark Mode enabled',
      themeLight: 'Light Mode enabled',
      langChanged: 'Language switched to English'
    }
  }
};

function getNestedValue(obj, path) {
  return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : null), obj);
}


/* ── 1. THEME SWITCHER (DARK / LIGHT) ────────────────────── */
let currentTheme = localStorage.getItem(STORAGE_THEME) || 'dark';

function applyTheme(theme, announce = false) {
  currentTheme = theme === 'light' ? 'light' : 'dark';
  htmlEl.setAttribute('data-theme', currentTheme);
  localStorage.setItem(STORAGE_THEME, currentTheme);

  if (themeToggle) {
    const label = currentTheme === 'dark'
      ? (currentLang === 'en' ? 'Switch to Light Mode' : 'Ganti ke Mode Terang')
      : (currentLang === 'en' ? 'Switch to Dark Mode' : 'Ganti ke Mode Gelap');
    themeToggle.setAttribute('aria-label', label);
    themeToggle.setAttribute('title', label);
  }

  if (announce) {
    const t = translations[currentLang].toast;
    showToast(currentTheme === 'dark' ? t.themeDark : t.themeLight, 'info');
  }
}


/* ── 2. LANGUAGE SWITCHER (ID / EN) ──────────────────────── */
let currentLang = localStorage.getItem(STORAGE_LANG) || 'id';
let typingTimeoutId = null;

function applyLanguage(lang, announce = false) {
  currentLang = translations[lang] ? lang : 'id';
  const dict = translations[currentLang];

  htmlEl.setAttribute('lang', currentLang);
  document.title = dict.pageTitle;
  localStorage.setItem(STORAGE_LANG, currentLang);

  // Subtle transition pulse on language swap
  if (announce) {
    document.body.classList.add('lang-switching');
    setTimeout(() => document.body.classList.remove('lang-switching'), 180);
  }

  // Plain text elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const val = getNestedValue(dict, el.dataset.i18n);
    if (typeof val === 'string') el.textContent = val;
  });

  // Rich HTML elements
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const val = getNestedValue(dict, el.dataset.i18nHtml);
    if (typeof val === 'string') el.innerHTML = val;
  });

  // Input placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const val = getNestedValue(dict, el.dataset.i18nPlaceholder);
    if (typeof val === 'string') el.setAttribute('placeholder', val);
  });

  // Update lang switcher buttons
  langButtons.forEach(btn => {
    const isActive = btn.dataset.lang === currentLang;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  // Sync theme button tooltip in active language
  applyTheme(currentTheme, false);

  // Restart typing animation with active language roles
  startTypingAnimation(dict.hero.roles);

  if (announce) {
    showToast(dict.toast.langChanged, 'info');
  }
}

langButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const targetLang = btn.dataset.lang;
    if (targetLang && targetLang !== currentLang) {
      applyLanguage(targetLang, true);
    }
  });
});

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme, true);
  });
}


/* ── 3. TYPING ANIMATION (FOLLOWS LANGUAGE) ──────────────── */
function startTypingAnimation(roles) {
  if (!typingEl || !roles || !roles.length) return;

  if (typingTimeoutId) {
    clearTimeout(typingTimeoutId);
    typingTimeoutId = null;
  }

  if (reducedMotion) {
    typingEl.textContent = roles[0];
    return;
  }

  let roleIdx = 0;
  let charIdx = roles[0].length;
  let isDeleting = false;
  typingEl.textContent = roles[0];

  function step() {
    const current = roles[roleIdx];

    if (isDeleting) {
      charIdx--;
      typingEl.textContent = current.slice(0, charIdx);
    } else {
      charIdx++;
      typingEl.textContent = current.slice(0, charIdx);
    }

    let delay = isDeleting ? 40 : 76;

    if (!isDeleting && charIdx === current.length) {
      delay = 1900;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      delay = 340;
    }

    typingTimeoutId = setTimeout(step, delay);
  }

  typingTimeoutId = setTimeout(step, 1700);
}


/* ── 4. SCROLL HANDLER (Navbar, Progress Bar, Back-to-Top) ─ */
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


/* ── 5. ACTIVE NAV LINK ──────────────────────────────────── */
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


/* ── 6. HAMBURGER MOBILE MENU ────────────────────────────── */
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


/* ── 7. SCROLL REVEAL (AOS) ──────────────────────────────── */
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


/* ── 8. INTERACTIVE 3D TILT & SPOTLIGHT GLOW ─────────────── */
if (!reducedMotion && !isTouchDevice) {
  const tiltCards = document.querySelectorAll('.tilt-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);

      const rotateY = ((x / rect.width) - 0.5) * 7;
      const rotateX = ((y / rect.height) - 0.5) * -7;
      card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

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


/* ── 9. CONTACT FORM & TOAST NOTIFICATION ────────────────── */
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();

    const dict    = translations[currentLang];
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
      showToast(dict.toast.emptyFields, 'error');
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
      emailEl.focus();
      showToast(dict.toast.invalidEmail, 'error');
      return;
    }

    const body = dict.contact.emailIntro(nama, email, pesan);
    window.location.href =
      `mailto:${emailTujuan}` +
      `?subject=${encodeURIComponent(dict.contact.emailSubject)}` +
      `&body=${encodeURIComponent(body)}`;

    showToast(dict.toast.emailOpened, 'success');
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
  }, 3200);
}


/* ── INITIALIZE THEME & LANGUAGE ─────────────────────────── */
applyTheme(currentTheme, false);
applyLanguage(currentLang, false);
