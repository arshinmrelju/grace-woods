/* ============================================================
   Grace Wood — motion layer
   Pairs with assets/css/motion.css. Loaded before main.js so the
   auto-staggered children are part of main.js's reveal observer.
   ============================================================ */

(function () {
  'use strict';

  var root = document.documentElement;
  var prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canHover = window.matchMedia && window.matchMedia('(hover: hover)').matches;
  var wantsDesktop = window.matchMedia && window.matchMedia('(min-width: 961px)').matches;

  /* ------------------------------------------------------------
     Stagger groups
     Children of [data-stagger] fade in one after another. Runs
     before main.js so its reveal observer sees these elements.
     ------------------------------------------------------------ */
  Array.prototype.forEach.call(document.querySelectorAll('[data-stagger]'), function (group) {
    var step = parseInt(group.getAttribute('data-stagger'), 10);
    if (isNaN(step)) step = 70;

    Array.prototype.forEach.call(group.children, function (child, index) {
      if (!child.classList.contains('reveal')) child.classList.add('reveal');
      if (!child.style.getPropertyValue('--delay')) {
        child.style.setProperty('--delay', index * step + 'ms');
      }
    });
  });

  /* ------------------------------------------------------------
     Number counters
     ------------------------------------------------------------ */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    if (isNaN(target)) return;

    var prefix = el.getAttribute('data-prefix') || '';
    var suffix = el.getAttribute('data-suffix') || '';
    var duration = 850;
    var started = null;

    function frame(now) {
      if (started === null) started = now;
      var progress = Math.min(1, (now - started) / duration);
      var eased = 1 - Math.pow(1 - progress, 3);
      var value = Math.round(target * eased);
      el.textContent = prefix + value.toLocaleString('en-IN') + suffix;
      if (progress < 1) {
        window.requestAnimationFrame(frame);
      }
    }

    window.requestAnimationFrame(frame);
  }

  var counters = Array.prototype.slice.call(document.querySelectorAll('[data-count]'));

  if (counters.length && 'IntersectionObserver' in window) {
    var counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          counterObserver.unobserve(entry.target);
          if (!prefersReduced) animateCount(entry.target);
        });
      },
      { threshold: 0.45 }
    );

    counters.forEach(function (el) {
      counterObserver.observe(el);
    });
  }

  /* ------------------------------------------------------------
     Photo parallax — desktop only, subtle and capped
     ------------------------------------------------------------ */
  var parallaxImages = Array.prototype.slice.call(document.querySelectorAll('img[data-parallax]'));

  if (parallaxImages.length && wantsDesktop && !prefersReduced) {
    var parallaxTicking = false;

    function paintParallax() {
      var viewport = window.innerHeight || 1;

      parallaxImages.forEach(function (image) {
        var rect = image.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > viewport + 120) return;

        var strength = parseFloat(image.getAttribute('data-parallax')) || 20;
        var centre = rect.top + rect.height / 2;
        var progress = (centre - viewport / 2) / viewport;
        var shift = Math.max(-1, Math.min(1, progress)) * strength;

        image.style.setProperty('--parallax', (-shift).toFixed(1) + 'px');
      });

      parallaxTicking = false;
    }

    function onParallaxScroll() {
      if (parallaxTicking) return;
      parallaxTicking = true;
      window.requestAnimationFrame(paintParallax);
    }

    window.addEventListener('scroll', onParallaxScroll, { passive: true });
    window.addEventListener('resize', onParallaxScroll);
    paintParallax();
  }

  /* ------------------------------------------------------------
     Header: tuck away when scrolling down, return on the way up
     ------------------------------------------------------------ */
  var header = document.getElementById('site-header');
  var mobileMenu = document.getElementById('mobile-menu');
  var openingEl = document.getElementById('opening');
  var openingStageEl = openingEl ? openingEl.querySelector('.opening-stage') : null;
  var lastScroll = window.pageYOffset || 0;
  var headerTicking = false;

  function updateHeaderTuck() {
    if (!header) return;

    var y = Math.max(0, window.pageYOffset || 0);
    var delta = y - lastScroll;
    var introHold = root.classList.contains('is-intro-active');

    /* Stay put while the mist still holds the screen and for a beat after
       landing, so the header does not vanish the moment the hero arrives. */
    if (!introHold && openingEl && openingStageEl) {
      var land = openingEl.offsetHeight - openingStageEl.offsetHeight;
      if (y <= land + 110) introHold = true;
    }

    if (introHold) {
      header.classList.remove('is-tucked');
    } else if (mobileMenu && mobileMenu.classList.contains('is-open')) {
      header.classList.remove('is-tucked');
    } else if (y < 120) {
      header.classList.remove('is-tucked');
    } else if (delta > 7) {
      header.classList.add('is-tucked');
    } else if (delta < -7) {
      header.classList.remove('is-tucked');
    }

    lastScroll = y;
    headerTicking = false;
  }

  function onHeaderScroll() {
    if (headerTicking) return;
    headerTicking = true;
    window.requestAnimationFrame(updateHeaderTuck);
  }

  if (header) {
    window.addEventListener('scroll', onHeaderScroll, { passive: true });

    var menuToggle = document.getElementById('menu-toggle');
    if (menuToggle) {
      menuToggle.addEventListener('click', function () {
        header.classList.remove('is-tucked');
      });
    }
  }

  /* ------------------------------------------------------------
     Pointer spotlight on the ledger-style cards
     ------------------------------------------------------------ */
  if (canHover && !prefersReduced) {
    var spotCards = document.querySelectorAll('.step-card, .rate-card, .amenity-cell');

    Array.prototype.forEach.call(spotCards, function (card) {
      card.classList.add('has-spot');

      card.addEventListener(
        'pointermove',
        function (event) {
          var rect = card.getBoundingClientRect();
          var x = ((event.clientX - rect.left) / rect.width) * 100;
          var y = ((event.clientY - rect.top) / rect.height) * 100;
          card.style.setProperty('--mx', x.toFixed(1) + '%');
          card.style.setProperty('--my', y.toFixed(1) + '%');
        },
        { passive: true }
      );
    });
  }

  /* ------------------------------------------------------------
     Hero depth — the photo panel leans toward the pointer
     Desktop fine pointers only; phones stay at rest.
     ------------------------------------------------------------ */
  var hero = document.querySelector('.hero');
  var tiltQuery =
    window.matchMedia &&
    window.matchMedia('(min-width: 961px) and (hover: hover) and (pointer: fine)');

  if (hero && tiltQuery && tiltQuery.matches && !prefersReduced) {
    var tiltFrame = null;
    var tiltX = 0.5;
    var tiltY = 0.3;

    function paintTilt() {
      tiltFrame = null;
      var rect = hero.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      var x = Math.max(0, Math.min(1, (tiltX - rect.left) / rect.width));
      var y = Math.max(0, Math.min(1, (tiltY - rect.top) / rect.height));

      hero.style.setProperty('--tilt-x', ((x - 0.5) * 2).toFixed(3));
      hero.style.setProperty('--tilt-y', ((y - 0.5) * 2).toFixed(3));
      hero.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
      hero.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
    }

    function queueTilt() {
      if (tiltFrame) return;
      tiltFrame = window.requestAnimationFrame(paintTilt);
    }

    function resetTilt() {
      hero.classList.remove('is-tilting');
      hero.style.setProperty('--tilt-x', '0');
      hero.style.setProperty('--tilt-y', '0');
    }

    hero.addEventListener('pointerenter', function (event) {
      if (event.pointerType === 'touch') return;
      hero.classList.add('is-tilting');
      tiltX = event.clientX;
      tiltY = event.clientY;
      queueTilt();
    });

    hero.addEventListener(
      'pointermove',
      function (event) {
        if (event.pointerType === 'touch') return;
        if (!hero.classList.contains('is-tilting')) hero.classList.add('is-tilting');
        tiltX = event.clientX;
        tiltY = event.clientY;
        queueTilt();
      },
      { passive: true }
    );

    hero.addEventListener('pointerleave', resetTilt);

    if (tiltQuery.addEventListener) {
      tiltQuery.addEventListener('change', function (event) {
        if (!event.matches) resetTilt();
      });
    }
  }

  /* ------------------------------------------------------------
     No-JS safety: if the reveal observer never runs, reveal all
     ------------------------------------------------------------ */
  if (!('IntersectionObserver' in window)) {
    root.classList.add('motion-fallback');
    Array.prototype.forEach.call(document.querySelectorAll('.reveal'), function (el) {
      el.classList.add('is-visible');
    });
  }
})();
