/* BOOM FITNESS v2 — Interactive JavaScript */
document.addEventListener('DOMContentLoaded', () => {
  /* ---- PROMO BANNER CLOSE ---- */
  const promoBanner = document.getElementById('promo-banner');
  const promoClose  = document.getElementById('promo-close');
  const navbar      = document.getElementById('navbar');
  let bannerVisible = true;
  const updateNavTop = () => {
    if (bannerVisible && promoBanner) {
      navbar.classList.add('has-banner');
    } else {
      navbar.classList.remove('has-banner');
    }
  };
  updateNavTop();
  if (promoClose) {
    promoClose.addEventListener('click', () => {
      promoBanner.style.display = 'none';
      bannerVisible = false;
      updateNavTop();
    });
  }
  /* ---- NAVBAR SCROLL ---- */
  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
  /* ---- HAMBURGER MENU ---- */
  const hamburger    = document.getElementById('hamburger');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const toggleMenu = (open) => {
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    mobileDrawer.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  hamburger.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.contains('open');
    toggleMenu(!isOpen);
  });
  document.querySelectorAll('.mobile-link, .mobile-drawer-footer .btn').forEach(el => {
    el.addEventListener('click', () => toggleMenu(false));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') toggleMenu(false);
  });
  /* ---- SMOOTH SCROLL ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 70;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
  /* ---- SCROLL REVEAL ---- */
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right')
    .forEach(el => revealObserver.observe(el));
  /* ---- ACTIVE NAV HIGHLIGHT ---- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const activeObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          const isActive = link.getAttribute('href') === `#${id}`;
          link.style.color = isActive ? 'var(--teal)' : '';
        });
      }
    });
  }, { threshold: 0.45, rootMargin: '-68px 0px 0px 0px' });
  sections.forEach(s => activeObserver.observe(s));
  /* ---- HERO PARALLAX ---- */
  const heroContent = document.querySelector('.hero-content');
  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    if (sy < window.innerHeight && heroContent) {
      heroContent.style.transform = `translateY(${sy * 0.16}px)`;
      heroContent.style.opacity = 1 - sy / (window.innerHeight * 0.75);
    }
  }, { passive: true });
  /* ---- FACILITY CARD GLOW EFFECT ---- */
  document.querySelectorAll('.facility-card, .class-card, .membership-card').forEach(card => {
    card.addEventListener('mousemove', function (e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      this.style.setProperty('--mx', `${x}px`);
      this.style.setProperty('--my', `${y}px`);
    });
  });
  /* ---- TICKER PAUSE ON HOVER ---- */
  const ticker = document.querySelector('.ticker-track');
  if (ticker) {
    ticker.addEventListener('mouseenter', () => ticker.style.animationPlayState = 'paused');
    ticker.addEventListener('mouseleave', () => ticker.style.animationPlayState = 'running');
  }
  /* ---- CALL FLOAT PULSE (mobile) ---- */
  const callFloat = document.getElementById('call-float');
  if (callFloat && window.innerWidth <= 480) {
    setTimeout(() => {
      callFloat.style.animation = 'none';
      callFloat.style.boxShadow = '0 0 0 0 rgba(37,145,156,0.6)';
    }, 1800);
  }
  /* ---- LOG ---- */
  console.log('%c⚡ BOOM FITNESS', 'font-size:22px;font-weight:bold;color:#25919c;');
  console.log('%cLocally Owned & Operated · Open 24 Hours · boomfitness.net', 'font-size:13px;color:#888;');
});
