/* ============================================================
   KIDZEE Pre-School — site script
   Vanilla JS, no dependencies. ~2 KB.
   ============================================================ */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', init);

  function init() {
    setupHeroPhoto();
    setupNavToggle();
    setupStickyNav();
    setupSmoothScroll();
    setupFaq();
    setupFadeIn();
  }

  /* ----- Hero: load user-supplied photo if present, else keep gradient ----- */
  function setupHeroPhoto() {
    var photo = document.querySelector('.hero-photo');
    if (!photo) return;

    var img = new Image();
    img.onload = function () {
      photo.style.backgroundImage =
        'linear-gradient(135deg, rgba(92,45,145,0.05), rgba(255,214,0,0.05)),' +
        'url(images/sch.webp)';
      photo.style.backgroundSize = 'contain';
      photo.style.backgroundPosition = 'center';
      photo.style.backgroundRepeat = 'no-repeat';
      photo.style.backgroundColor = '#FFF8DC';
    };
    img.onerror = function () {
      // No photo provided — keep the gradient placeholder from CSS
    };
    img.src = 'images/sch.webp';
  }

  function setupNavToggle() {
    var toggle = document.getElementById('nav-toggle');
    var nav = document.getElementById('nav-menu');
    if (!toggle || !nav) return;

    function closeMenu() {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
    }

    function openMenu() {
      nav.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close menu');
    }

    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.contains('is-open');
      if (isOpen) closeMenu(); else openMenu();
    });

    // Close on link click
    nav.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    // Close on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        closeMenu();
        toggle.focus();
      }
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!nav.classList.contains('is-open')) return;
      if (nav.contains(e.target) || toggle.contains(e.target)) return;
      closeMenu();
    });
  }
  function setupStickyNav() {
    var header = document.getElementById('site-header');
    if (!header) return;

    var threshold = 40;

    function update() {
      if (window.scrollY > threshold) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    }

    // Initial state
    update();

    // Throttle scroll events with rAF
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          update();
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }
  function setupSmoothScroll() {
    // Native `scroll-behavior: smooth` from CSS handles most cases.
    // This function only intercepts nav clicks so we can close the mobile menu
    // first (handled in setupNavToggle) and respect reduced-motion.
    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      document.documentElement.style.scrollBehavior = 'auto';
    }
    // No-op when motion is allowed — CSS handles it.
  }
  function setupFaq() {
    var items = document.querySelectorAll('.faq-item');
    if (!items.length) return;

    items.forEach(function (item) {
      var summary = item.querySelector('.faq-question');
      if (!summary) return;

      summary.addEventListener('click', function (e) {
        // Defer to native toggle, but close others first
        setTimeout(function () {
          if (item.open) {
            items.forEach(function (other) {
              if (other !== item && other.open) other.open = false;
            });
          }
        }, 0);
      });
    });
  }

  function setupFadeIn() {
    var targets = document.querySelectorAll('.section, .program-card, .gallery-item, .testimonial-card, .stat-card');
    if (!targets.length) return;

    // Add the base fade-in class
    targets.forEach(function (el) { el.classList.add('fade-in'); });

    if (!('IntersectionObserver' in window)) {
      // Fallback: just show everything
      targets.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    targets.forEach(function (el) { observer.observe(el); });
  }

})();
