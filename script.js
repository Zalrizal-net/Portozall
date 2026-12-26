/* ================================================================
   script.js — Portozall Pro Interactive Engine
   ================================================================ */

(() => {
  'use strict';

  const CONFIG = {
    email: 'Abrizalrakafxtkj2@gmail.com',
    emailSubject: 'Halo Abrizal, saya ingin berkolaborasi!',
    whatsappNumber: '62895631175246',
    roles: [
      'Junior Web Developer',
      'Requirement Analyst',
      'Project Coordinator',
      'Technical Documenter',
      'IT Consultant'
    ]
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;

  /* ── 0. DYNAMIC YEAR ──────────────────────────────────────── */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ── 1. BOOT PRELOADER & HERO REVEAL ──────────────────────── */
  const preloader = document.getElementById('preloader');
  const preloaderBar = document.getElementById('preloaderBar');
  const preloaderPercent = document.getElementById('preloaderPercent');
  const preloaderStatus = document.getElementById('preloaderStatus');

  function finishPreloader() {
    if (preloader) preloader.classList.add('is-done');
    document.body.classList.remove('is-loading');
    requestAnimationFrame(() => {
      document.body.classList.add('hero-ready');
      updateNavPill();
    });
  }

  if (prefersReducedMotion || !preloader) {
    finishPreloader();
  } else {
    const stages = [
      { p: 28, text: 'LOADING CORE UI...' },
      { p: 64, text: 'MOUNTING INTERACTIVE ENGINE...' },
      { p: 92, text: 'SYNCING PORTOZALL PROFILE...' },
      { p: 100, text: 'SYSTEM READY.' }
    ];
    let step = 0;
    const bootTimer = setInterval(() => {
      const s = stages[step];
      if (!s) {
        clearInterval(bootTimer);
        setTimeout(finishPreloader, 180);
        return;
      }
      if (preloaderBar) preloaderBar.style.width = `${s.p}%`;
      if (preloaderPercent) preloaderPercent.textContent = `${s.p}%`;
      if (preloaderStatus) preloaderStatus.textContent = s.text;
      step++;
    }, 145);
  }

  /* ── 2. INTERACTIVE CONSTELLATION CANVAS ──────────────────── */
  const canvas = document.getElementById('bgCanvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = null;
    const pointer = { x: -9999, y: -9999 };

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(68, Math.max(28, Math.floor((width * height) / 22000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: Math.random() * 1.6 + 0.8,
        gold: Math.random() > 0.78
      }));
    }

    function drawCanvas() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Subtle attraction toward cursor
        const dxm = pointer.x - p.x;
        const dym = pointer.y - p.y;
        const distM = Math.hypot(dxm, dym);
        if (distM < 170 && distM > 20) {
          p.x += (dxm / distM) * 0.32;
          p.y += (dym / distM) * 0.32;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.gold ? 'rgba(251, 191, 36, 0.6)' : 'rgba(56, 189, 248, 0.55)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / 130) * 0.14})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        if (distM < 160) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(245, 166, 35, ${(1 - distM / 160) * 0.22})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
      }

      rafId = requestAnimationFrame(drawCanvas);
    }

    resizeCanvas();
    drawCanvas();

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', e => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    }, { passive: true });
    window.addEventListener('mouseleave', () => {
      pointer.x = -9999;
      pointer.y = -9999;
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        drawCanvas();
      }
    });
  }

  /* ── 3. CUSTOM CURSOR, SPOTLIGHT & MAGNETIC ELEMENTS ──────── */
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  const cursorLabel = document.getElementById('cursorLabel');
  const cursorSpotlight = document.getElementById('cursorSpotlight');

  if (isFinePointer && !prefersReducedMotion && cursorDot && cursorRing) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let activated = false;

    window.addEventListener('mousemove', e => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!activated) {
        activated = true;
        document.body.classList.add('has-custom-cursor');
        if (cursorSpotlight) cursorSpotlight.classList.add('is-visible');
      }

      cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      if (cursorSpotlight) {
        cursorSpotlight.style.setProperty('--spot-x', `${mouseX}px`);
        cursorSpotlight.style.setProperty('--spot-y', `${mouseY}px`);
      }
    }, { passive: true });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      requestAnimationFrame(animateRing);
    }
    animateRing();

    document.querySelectorAll('a, button, input, textarea, .term-tab').forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });

    document.querySelectorAll('[data-cursor]').forEach(el => {
      el.addEventListener('mouseenter', () => {
        if (cursorLabel) cursorLabel.textContent = el.getAttribute('data-cursor') || '';
        document.body.classList.add('cursor-badge');
      });
      el.addEventListener('mouseleave', () => {
        document.body.classList.remove('cursor-badge');
      });
    });

    // Magnetic Pull
    document.querySelectorAll('.magnetic').forEach(el => {
      const strength = parseFloat(el.dataset.strength || '0.25');
      el.addEventListener('mousemove', e => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * strength;
        const y = (e.clientY - rect.top - rect.height / 2) * strength;
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });
  }

  /* ── 4. CARD SPOTLIGHT BORDER & 3D TILT ───────────────────── */
  document.querySelectorAll('.spotlight-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    }, { passive: true });
  });

  if (isFinePointer && !prefersReducedMotion) {
    document.querySelectorAll('.tilt-card').forEach(card => {
      const maxTilt = parseFloat(card.dataset.tiltMax || '7');
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * maxTilt;
        const ry = (px - 0.5) * maxTilt;
        card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ── 5. NAVBAR SCROLL, PROGRESS BAR & SLIDING PILL ────────── */
  const navbar = document.getElementById('navbar');
  const scrollProgressBar = document.getElementById('scrollProgressBar');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const navPill = document.getElementById('navPill');
  const sections = document.querySelectorAll('main .section');

  function updateNavPill(targetLink) {
    if (!navPill || !navMenu) return;
    const activeLink = targetLink || navMenu.querySelector('.nav-link.active');
    if (!activeLink || navMenu.offsetParent === null) return;
    const menuRect = navMenu.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    navPill.style.width = `${linkRect.width}px`;
    navPill.style.transform = `translateX(${linkRect.left - menuRect.left - 5}px)`;
    navPill.style.opacity = '1';
  }

  function handleScroll() {
    const scrollTop = window.scrollY;
    if (navbar) navbar.classList.toggle('scrolled', scrollTop > 24);

    if (scrollProgressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      scrollProgressBar.style.width = `${pct}%`;
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', () => updateNavPill());
  handleScroll();

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          const isMatch = link.dataset.section === id;
          link.classList.toggle('active', isMatch);
          if (isMatch) updateNavPill(link);
        });
      }
    });
  }, { rootMargin: '-38% 0px -52% 0px' });

  sections.forEach(s => sectionObserver.observe(s));

  navLinks.forEach(link => {
    link.addEventListener('mouseenter', () => updateNavPill(link));
  });
  if (navMenu) {
    navMenu.addEventListener('mouseleave', () => updateNavPill());
  }

  /* ── 6. MOBILE DRAWER ─────────────────────────────────────── */
  const navToggle = document.getElementById('navToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function closeMobileDrawer() {
    if (!navToggle || !mobileDrawer) return;
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    mobileDrawer.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
  }

  if (navToggle && mobileDrawer) {
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      mobileDrawer.classList.toggle('open', isOpen);
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    });

    mobileDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMobileDrawer);
    });
  }

  /* ── 7. KINETIC ROLE TYPEWRITER ───────────────────────────── */
  const typedRoleEl = document.getElementById('typedRole');
  if (typedRoleEl && !prefersReducedMotion) {
    let roleIdx = 0;
    let charIdx = CONFIG.roles[0].length;
    let deleting = true;

    function tickRole() {
      const current = CONFIG.roles[roleIdx];
      if (!deleting) {
        charIdx++;
        typedRoleEl.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(tickRole, 2000);
          return;
        }
        setTimeout(tickRole, 65);
      } else {
        charIdx--;
        typedRoleEl.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % CONFIG.roles.length;
          setTimeout(tickRole, 320);
          return;
        }
        setTimeout(tickRole, 36);
      }
    }

    setTimeout(tickRole, 2200);
  }

  /* ── 8. INTERACTIVE HERO TERMINAL ─────────────────────────── */
  const terminalOutput = document.getElementById('terminalOutput');
  const termTabs = document.querySelectorAll('.term-tab');

  const TERMINAL_VIEWS = {
    whoami: [
      `<span class="t-cmd">$ whoami --verbose</span>`,
      `<span class="t-dim">{</span>`,
      `  <span class="t-key">"name"</span>: <span class="t-str">"Abrizal Raka Firdiyanto"</span>,`,
      `  <span class="t-key">"campus"</span>: <span class="t-str">"UNESA · Manajemen Informatika (Smt 4)"</span>,`,
      `  <span class="t-key">"status"</span>: <span class="t-ok">"Open for Web &amp; IT Projects"</span>`,
      `<span class="t-dim">}</span>`
    ],
    focus: [
      `<span class="t-cmd">$ cat core-focus.md</span>`,
      `<span class="t-ok">✔</span> Requirement Gathering &amp; Analisis Sistem`,
      `<span class="t-ok">✔</span> Koordinasi Proyek Web House End-to-End`,
      `<span class="t-ok">✔</span> Dokumentasi Teknis &amp; Pengembangan Web`
    ],
    stack: [
      `<span class="t-cmd">$ portozall --skills</span>`,
      `<span class="t-key">WEB</span>      → HTML5, CSS3, JavaScript, Responsive UI`,
      `<span class="t-key">MOBILE</span>   → Mobile App Architecture &amp; Prototyping`,
      `<span class="t-key">NETWORK</span>  → TKJ Infrastructure &amp; IT Consulting`
    ]
  };

  function renderTerminal(cmd) {
    if (!terminalOutput) return;
    const lines = TERMINAL_VIEWS[cmd] || TERMINAL_VIEWS.whoami;
    terminalOutput.innerHTML = lines.map(line => `<div>${line}</div>`).join('');
  }

  termTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      termTabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      renderTerminal(tab.dataset.cmd);
    });
  });

  renderTerminal('whoami');

  /* ── 9. SCROLL REVEAL, SKILL BARS & COUNTERS ──────────────── */
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));

  // Skill Bars
  const skillObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.skill-row').forEach((row, i) => {
          const val = row.dataset.skill || '80';
          const fill = row.querySelector('.skill-fill');
          if (fill) {
            setTimeout(() => {
              fill.style.width = `${val}%`;
            }, i * 110);
          }
        });
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  const skillsCard = document.querySelector('.bento-skills');
  if (skillsCard) skillObserver.observe(skillsCard);

  // Counters
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target || '0', 10);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const duration = 900;
      const start = performance.now();

      function stepCounter(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = Math.round(target * eased);
        el.textContent = `${prefix}${val}${suffix}`;
        if (progress < 1) requestAnimationFrame(stepCounter);
      }
      requestAnimationFrame(stepCounter);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('.counter').forEach(c => counterObserver.observe(c));

  /* ── 10. PROJECT CATEGORY FILTER ──────────────────────────── */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      projectCards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
        if (match) {
          card.classList.add('is-revealed');
        }
      });
    });
  });

  /* ── 11. CONTACT FORM, WHATSAPP & COPY EMAIL ──────────────── */
  const contactForm = document.getElementById('contactForm');
  const btnKirimWa = document.getElementById('btnKirimWa');
  const inputNama = document.getElementById('inputNama');
  const inputEmail = document.getElementById('inputEmail');
  const inputPesan = document.getElementById('inputPesan');

  function validateForm() {
    const fields = [inputNama, inputEmail, inputPesan];
    let valid = true;

    fields.forEach(input => {
      if (!input) return;
      const wrap = input.closest('.input-wrap');
      const ok = input.value.trim().length > 0 && (input.type !== 'email' || input.value.includes('@'));
      if (wrap) {
        wrap.classList.remove('is-error');
        if (!ok) {
          void wrap.offsetWidth; // trigger reflow for shake animation
          wrap.classList.add('is-error');
        }
      }
      if (!ok) valid = false;
    });

    if (!valid) {
      showToast('Mohon lengkapi nama, email valid, dan pesan Anda.', 'error');
    }
    return valid;
  }

  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      if (!validateForm()) return;

      const nama = inputNama.value.trim();
      const email = inputEmail.value.trim();
      const pesan = inputPesan.value.trim();
      const body = `Halo Abrizal,\n\nNama saya ${nama} (${email}).\n\n${pesan}`;

      window.location.href =
        `mailto:${CONFIG.email}` +
        `?subject=${encodeURIComponent(CONFIG.emailSubject)}` +
        `&body=${encodeURIComponent(body)}`;

      showToast('Email client dibuka! Silakan kirim pesan Anda.', 'success');
    });
  }

  if (btnKirimWa) {
    btnKirimWa.addEventListener('click', () => {
      if (!validateForm()) return;
      const nama = inputNama.value.trim();
      const email = inputEmail.value.trim();
      const pesan = inputPesan.value.trim();
      const text = `Halo Abrizal! Saya ${nama} (${email}).\n\n${pesan}`;
      window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      showToast('Membuka WhatsApp dengan pesan Anda...', 'success');
    });
  }

  // Copy-to-Clipboard buttons
  function copyText(text, successMsg = 'Disalin ke clipboard!') {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg, 'success'),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand('copy');
      showToast(successMsg, 'success');
    } catch {
      showToast(`Email: ${text}`, 'info');
    }
    area.remove();
  }

  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', () => {
      copyText(btn.dataset.copy, `Email ${btn.dataset.copy} berhasil disalin!`);
    });
  });

  /* ── 12. COMMAND PALETTE (CTRL + K) ───────────────────────── */
  const cmdModal = document.getElementById('cmdModal');
  const cmdBackdrop = document.getElementById('cmdBackdrop');
  const cmdTrigger = document.getElementById('cmdTrigger');
  const cmdInput = document.getElementById('cmdInput');
  const cmdList = document.getElementById('cmdList');

  const COMMANDS = [
    { label: 'Ke Bagian Profil', hint: '#profil', icon: 'ri-user-smile-line', action: () => scrollToSection('#profil') },
    { label: 'Ke Bagian About & Keahlian', hint: '#about', icon: 'ri-cpu-line', action: () => scrollToSection('#about') },
    { label: 'Lihat Portofolio Proyek', hint: '#portofolio', icon: 'ri-briefcase-4-line', action: () => scrollToSection('#portofolio') },
    { label: 'Hubungi / Kirim Pesan', hint: '#contact', icon: 'ri-send-plane-line', action: () => scrollToSection('#contact') },
    { label: 'Salin Alamat Email', hint: CONFIG.email, icon: 'ri-file-copy-line', action: () => copyText(CONFIG.email, 'Email Abrizal disalin!') },
    { label: 'Chat via WhatsApp', hint: 'wa.me', icon: 'ri-whatsapp-line', action: () => window.open(`https://wa.me/${CONFIG.whatsappNumber}`, '_blank', 'noopener') },
    { label: 'Buka GitHub (Zalrizal-net)', hint: 'github.com', icon: 'ri-github-fill', action: () => window.open('https://github.com/Zalrizal-net', '_blank', 'noopener') },
    { label: 'Buka LinkedIn', hint: 'linkedin.com', icon: 'ri-linkedin-box-fill', action: () => window.open('https://linkedin.com/in/abrizal-raka-firdiyanto', '_blank', 'noopener') },
    { label: 'Buka Proyek Innovation Lab (Live)', hint: 'unesa.me', icon: 'ri-external-link-line', action: () => window.open('https://unesa.me/Innovationlab', '_blank', 'noopener') }
  ];

  let filteredCmds = [...COMMANDS];
  let selectedIdx = 0;

  function scrollToSection(selector) {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  function renderCommands() {
    if (!cmdList) return;
    if (!filteredCmds.length) {
      cmdList.innerHTML = `<div class="cmd-empty">Tidak ada perintah yang cocok.</div>`;
      return;
    }
    cmdList.innerHTML = filteredCmds.map((c, idx) => `
      <button type="button" class="cmd-item ${idx === selectedIdx ? 'selected' : ''}" data-idx="${idx}">
        <span class="cmd-item-left">
          <i class="${c.icon}"></i>
          <span>${c.label}</span>
        </span>
        <small>${c.hint}</small>
      </button>
    `).join('');

    cmdList.querySelectorAll('.cmd-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = filteredCmds[Number(btn.dataset.idx)];
        closeCmd();
        if (item) item.action();
      });
    });
  }

  function openCmd() {
    if (!cmdModal) return;
    filteredCmds = [...COMMANDS];
    selectedIdx = 0;
    if (cmdInput) cmdInput.value = '';
    renderCommands();
    cmdModal.classList.add('open');
    cmdModal.setAttribute('aria-hidden', 'false');
    setTimeout(() => cmdInput && cmdInput.focus(), 60);
  }

  function closeCmd() {
    if (!cmdModal) return;
    cmdModal.classList.remove('open');
    cmdModal.setAttribute('aria-hidden', 'true');
  }

  if (cmdTrigger) cmdTrigger.addEventListener('click', openCmd);
  if (cmdBackdrop) cmdBackdrop.addEventListener('click', closeCmd);

  if (cmdInput) {
    cmdInput.addEventListener('input', () => {
      const q = cmdInput.value.trim().toLowerCase();
      filteredCmds = COMMANDS.filter(c =>
        c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
      );
      selectedIdx = 0;
      renderCommands();
    });
  }

  window.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdModal && cmdModal.classList.contains('open')) closeCmd();
      else openCmd();
      return;
    }

    if (!cmdModal || !cmdModal.classList.contains('open')) return;

    if (e.key === 'Escape') {
      closeCmd();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      selectedIdx = (selectedIdx + 1) % Math.max(1, filteredCmds.length);
      renderCommands();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      selectedIdx = (selectedIdx - 1 + filteredCmds.length) % Math.max(1, filteredCmds.length);
      renderCommands();
    } else if (e.key === 'Enter' && filteredCmds[selectedIdx]) {
      e.preventDefault();
      const item = filteredCmds[selectedIdx];
      closeCmd();
      item.action();
    }
  });

  /* ── 13. TOAST NOTIFICATIONS ──────────────────────────────── */
  const toastContainer = document.getElementById('toastContainer');
  function showToast(message, type = 'info') {
    if (!toastContainer) return;
    const icon = type === 'success'
      ? 'ri-checkbox-circle-fill'
      : type === 'error'
      ? 'ri-error-warning-fill'
      : 'ri-information-fill';

    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.innerHTML = `<i class="${icon}"></i><span>${message}</span>`;
    toastContainer.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 380);
    }, 3200);
  }

  /* ── CONSOLE SIGNATURE ────────────────────────────────────── */
  console.log(
    '%c<Portozall/> %cAbrizal Raka Firdiyanto — Pro Interactive Portfolio Ready.',
    'color:#38bdf8;font-weight:700;font-size:14px;font-family:monospace;',
    'color:#fbbf24;font-size:12px;font-family:sans-serif;'
  );
})();
