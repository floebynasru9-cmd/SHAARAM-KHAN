(() => {
  const menuToggle = document.querySelector('#menu-toggle');
  const nav = document.querySelector('#main-nav');
  const navLinks = nav ? nav.querySelectorAll('a') : [];
  const progressBar = document.querySelector('#progress-bar');
  const year = document.querySelector('#year');
  const heroArt = document.querySelector('#hero-art');

  if (year) year.textContent = new Date().getFullYear();

  // Mobile navigation: close after selecting a section or pressing Escape.
  const closeMenu = () => {
    if (!menuToggle || !nav) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    nav.classList.remove('is-open');
    document.body.classList.remove('menu-open');
  };

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
      nav.classList.toggle('is-open', !isOpen);
      document.body.classList.toggle('menu-open', !isOpen);
    });
    navLinks.forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  // Scroll progress indicator.
  const updateProgress = () => {
    if (!progressBar) return;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // Reveal sections as they enter the viewport. Fall back to visible content if unsupported.
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    revealItems.forEach((item, index) => {
      item.style.transitionDelay = `${Math.min(index % 4, 3) * 75}ms`;
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  // Subtle pointer tilt on desktop cards and the hero artwork.
  const supportsFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (supportsFinePointer) {
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const bounds = card.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        card.style.transform = `perspective(700px) rotateX(${y * -5}deg) rotateY(${x * 6}deg) translateY(-3px)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });

    if (heroArt) {
      heroArt.addEventListener('pointermove', (event) => {
        const bounds = heroArt.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        heroArt.style.setProperty('--pointer-x', `${x * 13}px`);
        heroArt.style.setProperty('--pointer-y', `${y * 13}px`);
        heroArt.style.setProperty('--tilt-x', `${y * -3}deg`);
        heroArt.style.setProperty('--tilt-y', `${x * 4}deg`);
      });
      heroArt.addEventListener('pointerleave', () => {
        heroArt.style.setProperty('--pointer-x', '0px');
        heroArt.style.setProperty('--pointer-y', '0px');
        heroArt.style.setProperty('--tilt-x', '0deg');
        heroArt.style.setProperty('--tilt-y', '0deg');
      });
    }
  }
})();
