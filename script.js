(() => {
  'use strict';

  // Reading progress hairline
  const progressBar = document.getElementById('progressBar');
  const updateProgress = () => {
    if (!progressBar) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    progressBar.style.width = `${pct}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // Active section highlight in top nav
  const navLinks = Array.from(document.querySelectorAll('.site-nav .nav-link'));
  const sectionIds = navLinks.map((link) => link.getAttribute('href')?.slice(1)).filter(Boolean);
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${activeId}`);
            });
          }
        });
      },
      { rootMargin: '-28% 0px -60% 0px', threshold: 0 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // Mobile navigation drawer
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  if (menuToggle && mobileNav) {
    const setMenuOpen = (open) => {
      menuToggle.setAttribute('aria-expanded', String(open));
      mobileNav.hidden = !open;
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });
  }

  // Service menu tier focus filter
  const tierButtons = Array.from(document.querySelectorAll('.tier-chip'));
  const serviceRows = Array.from(document.querySelectorAll('.service-row'));

  tierButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.tier;
      tierButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      serviceRows.forEach((row) => {
        const match = selected === 'all' || row.dataset.tier === selected;
        row.classList.toggle('is-dimmed', !match);
        row.classList.toggle('is-focused', selected !== 'all' && match);
      });
    });
  });

  // Print / Save PDF button
  const printBtn = document.getElementById('printBtn');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }
})();
