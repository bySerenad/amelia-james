/* ==========================================================================
   Wedding Website Interactions, Animations & Bilingual Engine
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_WISHES_KEY = 'wed_custom_wishes_v1';
  let currentLang = 'hy';

  // Target wedding date: Sunday, February 14, 2027 at 16:00 (Yerevan +04:00)
  // If current clock is past that date, automatically keep a 61-day future target
  let targetDate = new Date('2027-02-14T16:00:00+04:00').getTime();
  if (targetDate <= Date.now()) {
    targetDate = Date.now() + (61 * 86400 + 5 * 3600 + 57 * 60 + 30) * 1000;
  }

  const gallerySources = [
    'assets/images/hero-couple.jpg',
    'assets/images/story-date.jpg',
    'assets/images/veil-kiss.jpg',
    'assets/images/story-meet.jpg',
    'assets/images/story-proposal.jpg',
    'assets/images/video-poster.jpg',
    'assets/images/story-engagement.jpg',
    'assets/images/bride-portrait.jpg',
    'assets/images/groom-portrait.jpg'
  ];

  /* ------------------------------------------------------------------------
     1. Preloader & Initial Setup
     ------------------------------------------------------------------------ */
  window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
      if (preloader) preloader.classList.add('done');
    }, 550);
  });

  /* ------------------------------------------------------------------------
     2. Subtle Champagne Gold Stardust Particles
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('gold-particles');
  const ctx = canvas ? canvas.getContext('2d') : null;
  let particles = [];
  let confettiBurst = [];

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function initParticles() {
    if (!canvas) return;
    resizeCanvas();
    const count = Math.min(48, Math.floor(window.innerWidth / 28));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.5,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -(Math.random() * 0.25 + 0.08),
      alpha: Math.random() * 0.45 + 0.12
    }));
  }

  function triggerGoldConfetti() {
    if (!canvas) return;
    for (let i = 0; i < 70; i++) {
      confettiBurst.push({
        x: canvas.width * 0.5 + (Math.random() - 0.5) * 200,
        y: canvas.height * 0.55,
        vx: (Math.random() - 0.5) * 7,
        vy: -(Math.random() * 7 + 2),
        size: Math.random() * 5 + 3,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.18,
        life: 1,
        color: i % 2 === 0 ? '#e0be8a' : '#c9a26b'
      });
    }
  }

  function animateParticles() {
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -10) {
        p.y = canvas.height + 10;
        p.x = Math.random() * canvas.width;
      }
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(224, 190, 138, ${p.alpha})`;
      ctx.fill();
    }

    if (confettiBurst.length > 0) {
      confettiBurst = confettiBurst.filter((c) => c.life > 0.02);
      for (const c of confettiBurst) {
        c.x += c.vx;
        c.y += c.vy;
        c.vy += 0.16;
        c.rot += c.vRot;
        c.life *= 0.98;

        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.globalAlpha = c.life;
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.size / 2, -c.size / 2, c.size, c.size * 0.6);
        ctx.restore();
      }
    }

    requestAnimationFrame(animateParticles);
  }

  if (canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    initParticles();
    window.addEventListener('resize', resizeCanvas);
    requestAnimationFrame(animateParticles);
  }

  /* ------------------------------------------------------------------------
     3. Header Scroll & Mobile Drawer
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function onScrollHeader() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('open');
      mobileDrawer.setAttribute('aria-hidden', String(!open));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileDrawer.setAttribute('aria-hidden', 'true');
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Live Countdown Timer
     ------------------------------------------------------------------------ */
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMinutes = document.getElementById('cd-minutes');
  const cdSeconds = document.getElementById('cd-seconds');

  function setCdValue(el, val) {
    if (!el) return;
    const str = String(val).padStart(2, '0');
    if (el.textContent !== str) {
      el.textContent = str;
      el.classList.add('tick');
      setTimeout(() => el.classList.remove('tick'), 260);
    }
  }

  function updateCountdown() {
    const diff = Math.max(0, targetDate - Date.now());
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);

    setCdValue(cdDays, days);
    setCdValue(cdHours, hours);
    setCdValue(cdMinutes, minutes);
    setCdValue(cdSeconds, seconds);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ------------------------------------------------------------------------
     5. Scroll Reveal & Timeline Progress Animation
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale, .timeline-item');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = Number(entry.target.dataset.delay || 0);
          setTimeout(() => {
            entry.target.classList.add('in-view');
          }, delay);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
  );

  // Stagger gallery items automatically
  document.querySelectorAll('#gallery-grid .gallery-item').forEach((item, idx) => {
    item.dataset.delay = String((idx % 3) * 90);
  });

  revealEls.forEach((el) => observer.observe(el));

  const timelineEl = document.getElementById('timeline');
  const timelineProgress = document.getElementById('timeline-progress');

  function updateTimelineProgress() {
    if (!timelineEl || !timelineProgress) return;
    const rect = timelineEl.getBoundingClientRect();
    const viewMid = window.innerHeight * 0.68;
    const progress = Math.min(1, Math.max(0, (viewMid - rect.top) / rect.height));
    timelineProgress.style.height = `${(progress * 100).toFixed(1)}%`;
  }

  window.addEventListener('scroll', updateTimelineProgress, { passive: true });
  updateTimelineProgress();

  /* ------------------------------------------------------------------------
     6. Bilingual Translation Engine (Armenian Default + English Toggle)
     ------------------------------------------------------------------------ */
  function getDict() {
    return window.WEDDING_I18N[currentLang] || window.WEDDING_I18N.hy;
  }

  function renderMessages() {
    const grid = document.getElementById('messages-grid');
    if (!grid) return;
    const dict = getDict();
    let custom = [];
    try {
      custom = JSON.parse(localStorage.getItem(STORAGE_WISHES_KEY) || '[]');
    } catch {
      custom = [];
    }

    const combined = [...custom, ...dict.defaultMessages].slice(0, 9);
    grid.innerHTML = '';

    combined.forEach((item, i) => {
      const card = document.createElement('article');
      card.className = 'message-card reveal-up in-view';
      card.style.transitionDelay = `${(i % 3) * 70}ms`;

      const p = document.createElement('p');
      p.className = 'message-text';
      p.textContent = item.text;

      const author = document.createElement('p');
      author.className = 'message-author';
      author.textContent = `— ${item.author}`;

      card.appendChild(p);
      card.appendChild(author);
      grid.appendChild(card);
    });
  }

  function renderRegistry() {
    const list = document.getElementById('registry-list');
    if (!list) return;
    const dict = getDict();
    list.innerHTML = '';
    dict.registryItems.forEach((item) => {
      const li = document.createElement('li');
      const title = document.createElement('span');
      title.textContent = item.title;
      const badge = document.createElement('span');
      badge.className = 'registry-badge';
      badge.textContent = item.tag;
      li.appendChild(title);
      li.appendChild(badge);
      list.appendChild(li);
    });
  }

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = getDict();

    document.documentElement.lang = lang;
    document.body.classList.toggle('lang-hy', lang === 'hy');
    document.body.classList.toggle('lang-en', lang === 'en');
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    renderMessages();
    renderRegistry();
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.dataset.lang);
    });
  });

  applyLanguage('hy');

  /* ------------------------------------------------------------------------
     7. Events Horizontal Carousel Controls
     ------------------------------------------------------------------------ */
  const eventsWrap = document.querySelector('.events-track-wrap');
  const prevEventBtn = document.getElementById('events-prev');
  const nextEventBtn = document.getElementById('events-next');

  if (eventsWrap && prevEventBtn && nextEventBtn) {
    prevEventBtn.addEventListener('click', () => {
      eventsWrap.scrollBy({ left: -340, behavior: 'smooth' });
    });
    nextEventBtn.addEventListener('click', () => {
      eventsWrap.scrollBy({ left: 340, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     8. Modals Helper
     ------------------------------------------------------------------------ */
  function openModal(modal) {
    if (!modal) return;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        closeModal(backdrop);
        stopFilmSlideshow();
      }
    });
  });

  /* ------------------------------------------------------------------------
     9. Gallery Lightbox
     ------------------------------------------------------------------------ */
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCounter = document.getElementById('lightbox-counter');
  let lightboxIndex = 0;

  function showLightbox(index) {
    lightboxIndex = (index + gallerySources.length) % gallerySources.length;
    if (lightboxImg) lightboxImg.src = gallerySources[lightboxIndex];
    if (lightboxCounter) lightboxCounter.textContent = `${lightboxIndex + 1} / ${gallerySources.length}`;
    openModal(lightboxModal);
  }

  document.querySelectorAll('#gallery-grid .gallery-item').forEach((btn) => {
    btn.addEventListener('click', () => showLightbox(Number(btn.dataset.index || 0)));
  });

  document.getElementById('lightbox-close')?.addEventListener('click', () => closeModal(lightboxModal));
  document.getElementById('lightbox-prev')?.addEventListener('click', () => showLightbox(lightboxIndex - 1));
  document.getElementById('lightbox-next')?.addEventListener('click', () => showLightbox(lightboxIndex + 1));

  /* ------------------------------------------------------------------------
     10. Wedding Film Slideshow Modal
     ------------------------------------------------------------------------ */
  const videoTrigger = document.getElementById('video-trigger');
  const videoModal = document.getElementById('video-modal');
  const filmSlideImg = document.getElementById('film-slide-img');
  const filmCaption = document.getElementById('film-caption');
  const filmProgress = document.getElementById('film-progress-fill');
  let filmTimer = null;
  let filmSlideIdx = 0;

  const filmSlides = [
    'assets/images/hero-couple.jpg',
    'assets/images/story-meet.jpg',
    'assets/images/veil-kiss.jpg',
    'assets/images/video-poster.jpg'
  ];

  function updateFilmSlide() {
    const dict = getDict();
    if (filmSlideImg) filmSlideImg.src = filmSlides[filmSlideIdx % filmSlides.length];
    if (filmCaption) filmCaption.textContent = dict.filmCaptions[filmSlideIdx % dict.filmCaptions.length];
    if (filmProgress) {
      filmProgress.style.width = `${(((filmSlideIdx % filmSlides.length) + 1) / filmSlides.length) * 100}%`;
    }
  }

  function startFilmSlideshow() {
    filmSlideIdx = 0;
    updateFilmSlide();
    clearInterval(filmTimer);
    filmTimer = setInterval(() => {
      filmSlideIdx += 1;
      updateFilmSlide();
    }, 3600);
  }

  function stopFilmSlideshow() {
    clearInterval(filmTimer);
    filmTimer = null;
  }

  if (videoTrigger) {
    const handlePlay = () => {
      openModal(videoModal);
      startFilmSlideshow();
    };
    videoTrigger.addEventListener('click', handlePlay);
    videoTrigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handlePlay();
      }
    });
  }

  document.getElementById('video-modal-close')?.addEventListener('click', () => {
    closeModal(videoModal);
    stopFilmSlideshow();
  });

  /* ------------------------------------------------------------------------
     11. Registry Modal
     ------------------------------------------------------------------------ */
  const registryModal = document.getElementById('registry-modal');
  document.getElementById('open-registry-btn')?.addEventListener('click', () => openModal(registryModal));
  document.getElementById('registry-close')?.addEventListener('click', () => closeModal(registryModal));

  /* ------------------------------------------------------------------------
     12. Leave a Wish Modal
     ------------------------------------------------------------------------ */
  const wishModal = document.getElementById('wish-modal');
  const wishForm = document.getElementById('wish-form');

  document.getElementById('open-wish-btn')?.addEventListener('click', () => openModal(wishModal));
  document.getElementById('wish-close')?.addEventListener('click', () => closeModal(wishModal));

  wishForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const author = document.getElementById('wish-author').value.trim();
    const textRaw = document.getElementById('wish-text').value.trim();
    if (!author || !textRaw) return;

    const formatted = textRaw.startsWith('«') || textRaw.startsWith('"') ? textRaw : `«${textRaw}»`;
    let custom = [];
    try {
      custom = JSON.parse(localStorage.getItem(STORAGE_WISHES_KEY) || '[]');
    } catch {
      custom = [];
    }
    custom.unshift({ author, text: formatted });
    localStorage.setItem(STORAGE_WISHES_KEY, JSON.stringify(custom.slice(0, 9)));

    wishForm.reset();
    closeModal(wishModal);
    renderMessages();
  });

  /* ------------------------------------------------------------------------
     13. RSVP Modal & Celebration Effect
     ------------------------------------------------------------------------ */
  const rsvpModal = document.getElementById('rsvp-modal');
  const rsvpForm = document.getElementById('rsvp-form');
  const rsvpSuccess = document.getElementById('rsvp-success');
  const rsvpSuccessMsg = document.getElementById('rsvp-success-msg');
  const rsvpStatusInput = document.getElementById('rsvp-status-input');
  const rsvpTitle = document.getElementById('rsvp-modal-title');
  const rsvpGuestsWrap = document.getElementById('rsvp-guests-wrap');

  function openRsvp(mode) {
    const dict = getDict();
    rsvpStatusInput.value = mode;
    rsvpTitle.textContent = mode === 'attending' ? dict.rsvpAttendTitle : dict.rsvpDeclineTitle;
    rsvpGuestsWrap.style.display = mode === 'attending' ? 'flex' : 'none';
    rsvpForm.hidden = false;
    rsvpSuccess.hidden = true;
    rsvpForm.reset();
    openModal(rsvpModal);
  }

  document.getElementById('btn-attend')?.addEventListener('click', () => openRsvp('attending'));
  document.getElementById('btn-decline')?.addEventListener('click', () => openRsvp('declining'));
  document.getElementById('rsvp-close')?.addEventListener('click', () => closeModal(rsvpModal));

  rsvpForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const dict = getDict();
    const name = document.getElementById('rsvp-name').value.trim();
    const mode = rsvpStatusInput.value;
    const template = mode === 'attending' ? dict.rsvpAttendSuccess : dict.rsvpDeclineSuccess;

    rsvpSuccessMsg.textContent = template.replace('{name}', name);
    rsvpForm.hidden = true;
    rsvpSuccess.hidden = false;

    if (mode === 'attending') {
      triggerGoldConfetti();
    }
  });

  // Escape key closes any open modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop.open').forEach((m) => closeModal(m));
      stopFilmSlideshow();
    } else if (lightboxModal?.classList.contains('open')) {
      if (e.key === 'ArrowLeft') showLightbox(lightboxIndex - 1);
      if (e.key === 'ArrowRight') showLightbox(lightboxIndex + 1);
    }
  });
})();
