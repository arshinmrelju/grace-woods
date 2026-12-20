/* ============================================================
   Grace Wood — site interactions
   Plain JavaScript. No frameworks, no build step.
   ============================================================ */

(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('has-js');

  var prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------
     Mist intro — the hero is held in place while the opening cloud
     scene clears over it, then the page scrolls on. `is-intro-done`
     latches once the hero starts to show; `is-intro-active` tracks
     the pinned opening.
     ------------------------------------------------------------ */

  var opening = document.getElementById('opening');
  var openingStage = opening ? opening.querySelector('.opening-stage') : null;
  var intro = document.getElementById('mist-intro');
  var introHero = document.getElementById('hero');
  var introDone = false;
  var introTicking = false;
  var autoScroll = null;
  var autoRaf = 0;
  var introTouch = null;

  function markIntroDone() {
    if (introDone) return;
    introDone = true;
    root.classList.add('is-intro-done');
    if (introHero && 'inert' in introHero) introHero.inert = false;
  }

  function isNarrowIntro() {
    return !!(window.matchMedia && window.matchMedia('(max-width: 680px)').matches);
  }

  function introDistance() {
    var height = window.innerHeight || 800;
    return Math.round(height * (isNarrowIntro() ? 0.62 : 0.9));
  }

  /* The mist mark sits centred in the pin; measure where it should land in
     the header brand so the scroll flight ends exactly on the header logo. */
  function offsetCenterIn(el, rootEl) {
    var x = 0;
    var y = 0;
    var node = el;
    while (node && node !== rootEl) {
      x += node.offsetLeft;
      y += node.offsetTop;
      node = node.offsetParent;
    }
    if (node !== rootEl) return null;
    return { x: x + el.offsetWidth / 2, y: y + el.offsetHeight / 2 };
  }

  function measureLogoFlight() {
    if (!intro) return;
    var stack = intro.querySelector('.mist-logo-stack');
    var brand = document.querySelector('.site-header .brand');
    if (!stack || !brand || !stack.offsetHeight) return;
    var start = offsetCenterIn(stack, intro);
    if (!start) return;
    var targetX = brand.offsetLeft + brand.offsetWidth / 2;
    var targetY = brand.offsetTop + brand.offsetHeight / 2;
    intro.style.setProperty('--mist-logo-x', (targetX - start.x).toFixed(1) + 'px');
    intro.style.setProperty('--mist-logo-y', (targetY - start.y).toFixed(1) + 'px');
    intro.style.setProperty('--mist-logo-scale', (brand.offsetHeight / stack.offsetHeight).toFixed(4));
  }

  function layoutIntro() {
    if (!opening || !openingStage || !intro || prefersReducedMotion) return;
    opening.style.height = openingStage.offsetHeight + introDistance() + 'px';
    intro.style.height = (window.innerHeight || 800) + 'px';
    measureLogoFlight();
  }

  function smoothIntro(t) {
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    return t * t * (3 - 2 * t);
  }

  function introPhase(from, to, value) {
    return smoothIntro((value - from) / (to - from));
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function paintIntro(p) {
    intro.style.setProperty('--mist-e', introPhase(0.06, 0.86, p).toFixed(4));
    intro.style.setProperty('--mist-core', (1 - introPhase(0.14, 0.46, p)).toFixed(4));
    intro.style.setProperty('--mist-lift', introPhase(0.14, 0.6, p).toFixed(4));
    intro.style.setProperty('--mist-hint', (1 - introPhase(0, 0.12, p)).toFixed(4));
    intro.style.setProperty('--mist-fly', introPhase(0.1, 0.88, p).toFixed(4));
    /* Phones land in a light header, so the mark inks over as it settles. */
    intro.style.setProperty('--mist-ink', isNarrowIntro() ? introPhase(0.52, 0.84, p).toFixed(4) : '0');

    if (p >= 0.4) markIntroDone();
    var active = p < 0.9;
    root.classList.toggle('is-intro-active', active);
    if (introHero && 'inert' in introHero) introHero.inert = active;
  }

  /* ---------------------------
     One scroll gesture carries the opening all the way in (or back up
     to the mist), so the scene never rests half-parted. Only real
     gestures (wheel, touch, keys) drive this — programmatic and anchor
     scrolling just paints the opening as it passes.
     --------------------------- */

  function startAutoScroll(to) {
    if (!opening || !openingStage || !intro || prefersReducedMotion) return;
    if (autoScroll) return;

    var distance = opening.offsetHeight - openingStage.offsetHeight;
    var y = Math.max(0, window.pageYOffset || window.scrollY || 0);
    to = Math.max(0, Math.min(distance, Math.round(to)));
    if (distance <= 0 || Math.abs(to - y) < 1) return;

    var span = Math.abs(to - y);
    autoScroll = {
      from: y,
      to: to,
      distance: distance,
      start: 0,
      duration: 680 + Math.round(580 * Math.min(1, span / Math.max(1, distance))),
    };
    if (autoRaf) cancelAnimationFrame(autoRaf);
    autoRaf = requestAnimationFrame(stepAutoScroll);
  }

  function stepAutoScroll(now) {
    if (!autoScroll) return;
    var run = autoScroll;
    if (!run.start) run.start = now;
    var t = Math.min(1, (now - run.start) / run.duration);
    var y = run.from + (run.to - run.from) * easeInOutCubic(t);

    window.scrollTo({ top: y, left: 0, behavior: 'instant' });
    paintIntro(Math.min(1, Math.max(0, y / run.distance)));

    if (t < 1) {
      autoRaf = requestAnimationFrame(stepAutoScroll);
      return;
    }

    autoRaf = 0;
    autoScroll = null;
    window.scrollTo({ top: run.to, left: 0, behavior: 'instant' });
    paintIntro(Math.min(1, Math.max(0, run.to / run.distance)));
  }

  function updateIntro() {
    introTicking = false;
    if (!opening || !openingStage || !intro || prefersReducedMotion) {
      root.classList.remove('is-intro-active');
      markIntroDone();
      return;
    }

    var distance = opening.offsetHeight - openingStage.offsetHeight;
    var y = Math.max(0, window.pageYOffset || window.scrollY || 0);
    paintIntro(distance > 0 ? Math.min(1, y / distance) : 1);
  }

  function onIntroScroll() {
    if (introTicking) return;
    introTicking = true;
    requestAnimationFrame(updateIntro);
  }

  function refreshIntro() {
    layoutIntro();
    onIntroScroll();
  }

  function introSuppressed() {
    if (root.classList.contains('has-avail')) return true;
    var menu = document.getElementById('mobile-menu');
    return !!(menu && menu.classList.contains('is-open'));
  }

  /* Returns true when the gesture is being handled by the opening. */
  function scrollIntent(direction) {
    if (prefersReducedMotion || !opening || !openingStage || !intro) return false;
    if (autoScroll) return true;
    if (introSuppressed()) return false;

    var distance = opening.offsetHeight - openingStage.offsetHeight;
    if (distance <= 0) return false;
    var y = Math.max(0, window.pageYOffset || window.scrollY || 0);

    if (direction > 0) {
      if (y >= distance - 1) return false;
      startAutoScroll(distance);
      return true;
    }

    if (y <= 0 || y > distance + 1) return false;
    startAutoScroll(0);
    return true;
  }

  function onIntroWheel(event) {
    if (event.ctrlKey) return;
    var dy = event.deltaY;
    if (!dy) return;
    if (scrollIntent(dy > 0 ? 1 : -1)) event.preventDefault();
  }

  function onIntroTouchStart(event) {
    if (prefersReducedMotion || event.touches.length !== 1) {
      introTouch = null;
      return;
    }
    var touch = event.touches[0];
    introTouch = { x: touch.clientX, y: touch.clientY };
  }

  function onIntroTouchMove(event) {
    if (!introTouch || event.touches.length !== 1) return;
    var touch = event.touches[0];
    var dy = touch.clientY - introTouch.y;
    var dx = touch.clientX - introTouch.x;
    if (Math.abs(dy) < 8 || Math.abs(dx) > Math.abs(dy)) return;

    /* Swipe up (finger rising) reads on down the page. */
    if (scrollIntent(dy < 0 ? 1 : -1)) {
      event.preventDefault();
      introTouch = null;
    }
  }

  function onIntroTouchEnd() {
    introTouch = null;
  }

  function onIntroKeydown(event) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    var target = event.target;
    var tag = target && target.tagName ? target.tagName : '';
    if (
      tag === 'INPUT' ||
      tag === 'TEXTAREA' ||
      tag === 'SELECT' ||
      (target && target.isContentEditable)
    ) {
      return;
    }

    var key = event.key;
    var down =
      key === 'ArrowDown' || key === 'PageDown' || key === ' ' || key === 'Spacebar' || key === 'End';
    var up = key === 'ArrowUp' || key === 'PageUp' || key === 'Home';
    if (!down && !up) return;
    if ((key === ' ' || key === 'Spacebar') && (tag === 'BUTTON' || tag === 'A' || tag === 'SUMMARY')) {
      return;
    }
    if (scrollIntent(down ? 1 : -1)) event.preventDefault();
  }

  if (opening && openingStage && intro) {
    if (!prefersReducedMotion && introHero && 'inert' in introHero) {
      introHero.inert = true;
    }
    layoutIntro();
    window.addEventListener('scroll', onIntroScroll, { passive: true });
    window.addEventListener('resize', refreshIntro);
    window.addEventListener('load', refreshIntro);
    if ('ResizeObserver' in window) {
      new ResizeObserver(refreshIntro).observe(openingStage);
    }
    if (!prefersReducedMotion) {
      window.addEventListener('wheel', onIntroWheel, { passive: false });
      window.addEventListener('touchstart', onIntroTouchStart, { passive: true });
      window.addEventListener('touchmove', onIntroTouchMove, { passive: false });
      window.addEventListener('touchend', onIntroTouchEnd, { passive: true });
      window.addEventListener('touchcancel', onIntroTouchEnd, { passive: true });
      window.addEventListener('keydown', onIntroKeydown);
    }
    updateIntro();
  } else {
    root.classList.remove('is-intro-active');
    markIntroDone();
  }

  var WHATSAPP_NUMBER = '919495318491';

  var PACKAGES = {
    family: { name: 'Family Package', price: 2500, maxMembers: 3 },
    full: { name: 'Full Property Booking', price: 5000, maxMembers: 10 },
    day: { name: 'Day Package', price: 2500, maxMembers: 30 },
  };
  var DEFAULT_PACKAGE = 'full';
  var DEFAULT_MEMBERS = 8;

  var money = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });

  function formatINR(value) {
    return '₹' + money.format(Math.max(0, Math.round(value)));
  }

  function packageFor(key) {
    return PACKAGES[key] || PACKAGES[DEFAULT_PACKAGE];
  }

  function memberLabel(n) {
    return n + (n === 1 ? ' member' : ' members');
  }

  function nightLabel(n) {
    return n + (n === 1 ? ' night' : ' nights');
  }

  function toISODate(date) {
    var year = date.getFullYear();
    var month = String(date.getMonth() + 1).padStart(2, '0');
    var day = String(date.getDate()).padStart(2, '0');
    return year + '-' + month + '-' + day;
  }

  function addDays(date, days) {
    var copy = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    copy.setDate(copy.getDate() + days);
    return copy;
  }

  function parseDate(value) {
    if (!value) return null;
    var parts = value.split('-');
    if (parts.length !== 3) return null;
    return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  }

  function prettyDate(value) {
    var date = parseDate(value);
    if (!date) return '—';
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  }

  function nightsBetween(checkIn, checkOut) {
    var start = parseDate(checkIn);
    var end = parseDate(checkOut);
    if (!start || !end) return 0;
    var diff = Math.round((end.getTime() - start.getTime()) / 86400000);
    return diff > 0 ? diff : 0;
  }

  /* ------------------------------------------------------------
     Header, Hero state & Floating WhatsApp
     ------------------------------------------------------------ */

  var header = document.getElementById('site-header');
  var hero = document.getElementById('hero');
  var footer = document.querySelector('.site-footer');
  var bookingSection = document.getElementById('booking');
  var progressBar = document.getElementById('scroll-progress');
  var whatsappFloat = document.getElementById('whatsapp-float');
  var menuToggle = document.getElementById('menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');
  var menuScrim = document.getElementById('menu-scrim');
  var menuIcon = menuToggle ? menuToggle.querySelector('use') : null;
  var appTabs = Array.prototype.slice.call(document.querySelectorAll('.app-tab'));
  var appTabSections = appTabs
    .map(function (tab) {
      return { tab: tab, el: document.getElementById(tab.getAttribute('data-tab')) };
    })
    .filter(function (item) {
      return item.el;
    });
  var menuOpen = false;
  var footerInView = false;
  var bookingInView = false;
  var scrollTicking = false;

  /* ------------------------------------------------------------
     Rotating hero photography
     ------------------------------------------------------------ */

  (function initHeroSlides() {
    var slides = Array.prototype.slice.call(document.querySelectorAll('.hero-slide'));
    if (slides.length < 2) return;

    var groups = {};
    slides.forEach(function (slide) {
      var name = slide.getAttribute('data-hero-group') || 'default';
      if (!groups[name]) groups[name] = [];
      groups[name].push(slide);
    });

    var rotatable = Object.keys(groups).filter(function (name) {
      return groups[name].length > 1;
    });
    if (!rotatable.length) return;

    var mobileQuery = window.matchMedia('(max-width: 680px)');
    var current = 0;
    var timer = null;
    var heroInView = true;

    function paint(index) {
      current = index;
      rotatable.forEach(function (name) {
        var set = groups[name];
        var active = index % set.length;
        set.forEach(function (slide, i) {
          slide.classList.toggle('is-active', i === active);
        });
      });
      syncScenes();
    }

    function stop() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    function start() {
      if (prefersReducedMotion || timer || document.hidden || !heroInView) return;
      timer = window.setInterval(function () {
        paint(current + 1);
      }, 5600);
    }

    /* Scene rail (desktop) and dots (phone) share one index. */
    var sceneButtons = Array.prototype.slice.call(
      document.querySelectorAll('.hero-scenes [data-scene]')
    );
    var dotButtons = Array.prototype.slice.call(
      document.querySelectorAll('.hero-dots [data-scene]')
    );

    function activeLength() {
      var name = mobileQuery.matches ? 'mobile' : 'desktop';
      return groups[name] ? groups[name].length : 1;
    }

    function syncScenes() {
      var length = activeLength();
      var active = ((current % length) + length) % length;

      [sceneButtons, dotButtons].forEach(function (set) {
        set.forEach(function (button, i) {
          var on = i === active && i < length;
          button.classList.toggle('is-active', on);
          button.setAttribute('aria-pressed', on ? 'true' : 'false');
          if (button.classList.contains('hero-dot')) {
            button.setAttribute('aria-label', 'Photo ' + (i + 1) + ' of ' + length);
          }
        });
      });
    }

    function selectScene(index) {
      paint(index);
      if (!prefersReducedMotion) {
        stop();
        start();
      }
    }

    Array.prototype.forEach.call(sceneButtons.concat(dotButtons), function (button) {
      button.addEventListener('click', function () {
        var index = parseInt(button.getAttribute('data-scene'), 10);
        if (!isNaN(index)) selectScene(index);
      });
    });

    /* Swipe the hero photo sideways on touch screens. */
    if (hero) {
      var swipeFrom = null;

      hero.addEventListener(
        'touchstart',
        function (event) {
          var touch = event.touches[0];
          if (!touch) return;
          swipeFrom = { x: touch.clientX, y: touch.clientY };
        },
        { passive: true }
      );

      hero.addEventListener(
        'touchend',
        function (event) {
          var touch = event.changedTouches[0];
          if (!swipeFrom || !touch) {
            swipeFrom = null;
            return;
          }
          var dx = touch.clientX - swipeFrom.x;
          var dy = touch.clientY - swipeFrom.y;
          swipeFrom = null;
          if (Math.abs(dx) < 44 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
          selectScene(current + (dx < 0 ? 1 : -1));
        },
        { passive: true }
      );

      hero.addEventListener(
        'touchcancel',
        function () {
          swipeFrom = null;
        },
        { passive: true }
      );
    }

    syncScenes();

    if (prefersReducedMotion) return;

    if (hero && 'IntersectionObserver' in window) {
      new IntersectionObserver(
        function (entries) {
          heroInView = entries[0].isIntersecting;
          hero.classList.toggle('is-slides-paused', !heroInView);
          if (heroInView) start();
          else stop();
        },
        { threshold: 0.1 }
      ).observe(hero);
    } else {
      start();
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        hero.classList.add('is-slides-paused');
        stop();
      } else {
        hero.classList.remove('is-slides-paused');
        start();
      }
    });

    if (mobileQuery.addEventListener) {
      mobileQuery.addEventListener('change', function (event) {
        paint(current);
        stop();
        start();
      });
    }
  })();

  function updateHeaderState() {
    var heroBottom = hero ? hero.getBoundingClientRect().bottom : 0;
    var pastHero = heroBottom <= 96;
    if (header) {
      header.classList.toggle('is-over-hero', !pastHero && !menuOpen);
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    }
    if (appTabs.length) {
      document.documentElement.classList.toggle('is-past-hero', pastHero);
    }
    if (whatsappFloat) {
      var showFloat = hero ? heroBottom < window.innerHeight * 0.45 : window.scrollY > 360;
      whatsappFloat.classList.toggle(
        'is-visible',
        showFloat && !menuOpen && !footerInView && !bookingInView
      );
    }
  }

  function updateAppTabs() {
    if (!appTabSections.length) return;

    // Anchor jumps land ~150px down (72px scroll padding + 78px scroll
    // margin), so a section counts as current a little below the header.
    var line = 168;
    var activeId = 'top';

    appTabSections.forEach(function (item) {
      if (item.el.getBoundingClientRect().top <= line) {
        activeId = item.tab.getAttribute('data-tab');
      }
    });

    appTabSections.forEach(function (item) {
      var on = item.tab.getAttribute('data-tab') === activeId;
      item.tab.classList.toggle('is-active', on);
      if (item.tab.tagName === 'A') {
        if (on) {
          item.tab.setAttribute('aria-current', 'location');
        } else {
          item.tab.removeAttribute('aria-current');
        }
      }
    });
  }

  function updateScrollMotion() {
    if (hero) {
      var rect = hero.getBoundingClientRect();
      var heroProgress = Math.min(1, Math.max(0, -rect.top / (rect.height || 1)));
      var shift = prefersReducedMotion ? 0 : heroProgress * 56;
      var fade = prefersReducedMotion ? 1 : Math.max(0, 1 - heroProgress * 1.3);
      hero.style.setProperty('--hero-shift', shift.toFixed(1) + 'px');
      hero.style.setProperty('--hero-facts', (shift * 0.42).toFixed(1) + 'px');
      hero.style.setProperty('--hero-fade', fade.toFixed(3));
    }

    if (progressBar) {
      var doc = document.documentElement;
      var scrollable = doc.scrollHeight - window.innerHeight;
      var pageProgress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      progressBar.style.transform = 'scaleX(' + pageProgress.toFixed(4) + ')';
    }
  }

  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(function () {
      scrollTicking = false;
      updateHeaderState();
      updateAppTabs();
      updateScrollMotion();
    });
  }

  if ('IntersectionObserver' in window) {
    if (footer) {
      new IntersectionObserver(
        function (entries) {
          footerInView = entries[0].isIntersecting;
          updateHeaderState();
        },
        { rootMargin: '0px 0px -16px 0px' }
      ).observe(footer);
    }

    if (bookingSection) {
      new IntersectionObserver(
        function (entries) {
          bookingInView = entries[0].isIntersecting;
          updateHeaderState();
        },
        { rootMargin: '0px 0px -80px 0px', threshold: 0.02 }
      ).observe(bookingSection);
    }
  }

  function setMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    menuOpen = open;
    mobileMenu.classList.toggle('is-open', open);
    if (menuScrim) menuScrim.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (menuIcon) menuIcon.setAttribute('href', open ? '#i-x' : '#i-menu');
    document.body.style.overflow = open ? 'hidden' : '';
    updateHeaderState();
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      setMenu(!menuOpen);
    });
  }

  if (mobileMenu) {
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenu(false);
      });
    });
  }

  if (menuScrim) {
    menuScrim.addEventListener('click', function () {
      setMenu(false);
    });
  }

  window.addEventListener('resize', function () {
    if (window.innerWidth > 960 && menuOpen) setMenu(false);
    updateHeaderState();
    updateAppTabs();
    updateScrollMotion();
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  updateHeaderState();
  updateAppTabs();
  updateScrollMotion();

  /* ------------------------------------------------------------
     Scroll Reveal Choreography
     ------------------------------------------------------------ */

  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && revealEls.length) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -12px 0px' }
    );
    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* ------------------------------------------------------------
     Spaces Switcher (with preload & smooth crossfade)
     ------------------------------------------------------------ */

  var SPACES = {
    hall: {
      index: '01',
      name: 'Family living hall',
      category: 'Interior · Seating',
      image: 'assets/img/living-hall.jpg',
      gradeClass: '',
      alt: 'The family living hall with a wooden bench, TV and window grille at Grace Wood',
      tagline: 'Wooden bench seating, a TV, and light from the veranda',
      description:
        'The heart of the house: wooden bench seating, a TV, a ceiling fan, and the window grille opening to the veranda.',
      specs: ['Bench seating', 'TV', 'Ceiling fan', 'Opens to the veranda'],
    },
    master: {
      index: '02',
      name: 'Master bedroom',
      category: 'Bedroom · Green room',
      image: 'assets/img/bedroom-master.jpg',
      gradeClass: '',
      alt: 'Master bedroom with a wooden double bed, green accent wall and wood-finished ceiling',
      tagline: 'A wooden double bed under a warm wood-finished ceiling',
      description:
        'A green accent wall, a wooden double bed, a wardrobe and a study desk, with louvre windows for airflow.',
      specs: ['Double bed', 'Wardrobe', 'Study desk', 'Wall fan'],
    },
    guest: {
      index: '03',
      name: 'Guest bedrooms',
      category: '2 rooms · Shared bath',
      image: 'assets/img/bedroom-blue.jpg',
      gradeClass: '',
      alt: 'A guest bedroom with a blue accent wall and a wooden double bed',
      tagline: 'A blue room and a lavender room, each with a double bed',
      description:
        'Two rooms off the hall — one blue, one lavender — each with a double bed, wardrobe and desk.',
      specs: ['2 double beds', 'Wardrobes', 'Study desks', 'Shared bath'],
    },
    kitchen: {
      index: '04',
      name: 'Kitchen & dining',
      category: 'Self-catering · Cook',
      image: 'assets/img/kitchen.jpg',
      gradeClass: '',
      alt: 'The blue modular kitchen with a work counter and sink at Grace Wood',
      tagline: 'Cook for yourself, or ask the local cook to prepare Kerala meals',
      description:
        'A blue modular kitchen with work counter, sink, cabinets and a separate cooking counter beside the dining space.',
      specs: ['Modular kitchen', 'Work counter', 'Cabinets', 'Cook on request'],
    },
    bath: {
      index: '05',
      name: 'Bathrooms',
      category: '2 · Tiled',
      image: 'assets/img/bathroom.jpg',
      gradeClass: '',
      alt: 'A tiled bathroom with a wash basin, WC and shower area at Grace Wood',
      tagline: 'Two clean, tiled bathrooms for the house',
      description:
        'Two tiled bathrooms: one attached to the master, one shared by the guest rooms.',
      specs: ['2 bathrooms', 'Wash basin', 'WC', 'Running water'],
    },
    courtyard: {
      index: '06',
      name: 'Courtyard & parking',
      category: 'Outdoor · Gated',
      image: 'assets/img/courtyard.jpg',
      gradeClass: '',
      alt: 'The paved courtyard, drive and coconut palms at Grace Wood Service Villa',
      tagline: 'A gated paved courtyard with covered parking and palms',
      description:
        'A walled, gated compound with a paved courtyard and covered parking under the palms.',
      specs: ['Paved courtyard', 'Covered parking', 'Gated compound', 'Outdoor lighting'],
    },
  };

  var spaceImage = document.getElementById('space-image');
  var spaceDetail = document.getElementById('space-detail');
  var spaceIdx = document.getElementById('space-idx');
  var spaceTagline = document.getElementById('space-tagline');
  var spaceCategory = document.getElementById('space-category');
  var spaceName = document.getElementById('space-name');
  var spaceDescription = document.getElementById('space-description');
  var spaceSpecs = document.getElementById('space-specs');
  var spaceTabs = Array.prototype.slice.call(document.querySelectorAll('.space-tab'));
  var currentSpaceId = 'hall';
  var spaceTimer = null;

  // Preload space photos so switching is crisp
  Object.keys(SPACES).forEach(function (key) {
    var preload = new Image();
    preload.src = SPACES[key].image;
  });

  function renderSpaceContent(space) {
    if (spaceImage) {
      spaceImage.className = space.gradeClass || '';
      spaceImage.src = space.image;
      spaceImage.alt = space.alt;
    }
    if (spaceIdx) spaceIdx.textContent = space.index;
    if (spaceTagline) spaceTagline.textContent = space.tagline;
    if (spaceCategory) spaceCategory.textContent = space.category;
    if (spaceName) spaceName.textContent = space.name;
    if (spaceDescription) spaceDescription.textContent = space.description;
    if (spaceSpecs) spaceSpecs.textContent = space.specs.join(' · ');
  }

  function setSpace(id) {
    var space = SPACES[id];
    if (!space || id === currentSpaceId) return;
    currentSpaceId = id;

    spaceTabs.forEach(function (tab) {
      var isActive = tab.getAttribute('data-space') === id;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
      tab.setAttribute('tabindex', isActive ? '0' : '-1');
      if (isActive && window.innerWidth <= 680) {
        tab.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });

    if (spaceTimer) clearTimeout(spaceTimer);

    if (spaceImage) spaceImage.classList.add('is-switching');
    if (spaceDetail) spaceDetail.classList.add('is-switching');

    spaceTimer = setTimeout(function () {
      renderSpaceContent(space);
      requestAnimationFrame(function () {
        if (spaceImage) spaceImage.classList.remove('is-switching');
        if (spaceDetail) spaceDetail.classList.remove('is-switching');
      });
    }, 150);
  }

  spaceTabs.forEach(function (tab, index) {
    tab.setAttribute('tabindex', index === 0 ? '0' : '-1');
    tab.addEventListener('click', function () {
      setSpace(tab.getAttribute('data-space'));
    });
    tab.addEventListener('keydown', function (event) {
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
      event.preventDefault();
      var direction = event.key === 'ArrowDown' ? 1 : -1;
      var next = (index + direction + spaceTabs.length) % spaceTabs.length;
      spaceTabs[next].focus();
      spaceTabs[next].click();
    });
  });

  /* ------------------------------------------------------------
     Gallery Lightbox (with crossfade & swipe)
     ------------------------------------------------------------ */

  var galleryButtons = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));
  var lightbox = document.getElementById('lightbox');
  var lightboxImage = document.getElementById('lightbox-image');
  var lightboxTitle = document.getElementById('lightbox-title');
  var lightboxCaption = document.getElementById('lightbox-caption');
  var lightboxCount = document.getElementById('lightbox-count');
  var lightboxClose = document.getElementById('lightbox-close');
  var lightboxPrev = document.getElementById('lightbox-prev');
  var lightboxNext = document.getElementById('lightbox-next');
  var galleryIndex = 0;
  var lastFocused = null;
  var lightboxTimer = null;
  var touchStartX = 0;

  var photos = galleryButtons.map(function (button) {
    return {
      src: button.getAttribute('data-src'),
      title: button.getAttribute('data-title'),
      category: button.getAttribute('data-category'),
      caption: button.getAttribute('data-caption'),
    };
  });

  function renderPhoto() {
    var photo = photos[galleryIndex];
    if (!photo) return;
    if (lightboxImage) {
      lightboxImage.src = photo.src;
      lightboxImage.alt = photo.title;
    }
    if (lightboxTitle) lightboxTitle.textContent = photo.title;
    if (lightboxCaption) lightboxCaption.textContent = photo.category + ' — ' + photo.caption;
    if (lightboxCount) {
      lightboxCount.textContent = String(galleryIndex + 1).padStart(2, '0') + ' / ' + String(photos.length).padStart(2, '0');
    }
  }

  function openLightbox(index) {
    if (!lightbox || !photos.length) return;
    if (lightboxTimer) clearTimeout(lightboxTimer);
    lastFocused = document.activeElement;
    galleryIndex = (index + photos.length) % photos.length;
    renderPhoto();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    document.documentElement.classList.add('has-lightbox');
    requestAnimationFrame(function () {
      lightbox.classList.add('is-open');
    });
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
    lightboxTimer = setTimeout(function () {
      lightbox.hidden = true;
      document.documentElement.classList.remove('has-lightbox');
      if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    }, 260);
  }

  function stepLightbox(direction) {
    if (!lightbox || lightbox.hidden) return;
    galleryIndex = (galleryIndex + direction + photos.length) % photos.length;
    if (!lightboxImage) {
      renderPhoto();
      return;
    }
    lightboxImage.classList.add('is-stepping');
    setTimeout(function () {
      renderPhoto();
      requestAnimationFrame(function () {
        lightboxImage.classList.remove('is-stepping');
      });
    }, 120);
  }

  galleryButtons.forEach(function (button, index) {
    button.addEventListener('click', function () {
      openLightbox(index);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', function () { stepLightbox(-1); });
  if (lightboxNext) lightboxNext.addEventListener('click', function () { stepLightbox(1); });

  if (lightbox) {
    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) closeLightbox();
    });
    lightbox.addEventListener('touchstart', function (event) {
      touchStartX = event.changedTouches[0].clientX;
    }, { passive: true });
    lightbox.addEventListener('touchend', function (event) {
      var dx = event.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 48) stepLightbox(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenu(false);
      return;
    }
    if (!lightbox || lightbox.hidden) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') stepLightbox(-1);
    if (event.key === 'ArrowRight') stepLightbox(1);
  });

  /* ------------------------------------------------------------
     Booking
     ------------------------------------------------------------ */

  var form = document.getElementById('booking-form');
  var packageSelect = document.getElementById('package');
  var checkin = document.getElementById('checkin');
  var checkout = document.getElementById('checkout');
  var guestValue = document.getElementById('guest-value');
  var guestMinus = document.getElementById('guest-minus');
  var guestPlus = document.getElementById('guest-plus');
  var nameInput = document.getElementById('name');
  var phoneInput = document.getElementById('phone');
  var notesInput = document.getElementById('notes');
  var sumPackage = document.getElementById('sum-package');
  var sumNights = document.getElementById('sum-nights');
  var sumRate = document.getElementById('sum-rate');
  var sumGuests = document.getElementById('sum-guests');
  var sumTotal = document.getElementById('sum-total');
  var formError = document.getElementById('form-error');
  var formErrorText = document.getElementById('form-error-text');
  var submitButton = document.getElementById('submit-button');
  var whatsappBooking = document.getElementById('whatsapp-booking');
  var confirmation = document.getElementById('confirmation');
  var confirmationCopy = document.getElementById('confirmation-copy');
  var confirmationRef = document.getElementById('confirmation-ref');
  var confirmationWhatsApp = document.getElementById('confirmation-whatsapp');
  var confirmationReset = document.getElementById('confirmation-reset');
  var activePackageKey = DEFAULT_PACKAGE;
  var members = DEFAULT_MEMBERS;

  if (packageSelect) {
    if (!PACKAGES[packageSelect.value]) packageSelect.value = DEFAULT_PACKAGE;
    activePackageKey = packageSelect.value;
  }

  function activePackage() {
    return packageFor(activePackageKey);
  }

  if (checkin && checkout) {
    var today = new Date();
    checkin.min = toISODate(today);
    checkin.value = toISODate(addDays(today, 2));
    checkout.min = toISODate(addDays(today, 3));
    checkout.value = toISODate(addDays(today, 5));
  }

  function currentNights() {
    return nightsBetween(checkin ? checkin.value : '', checkout ? checkout.value : '');
  }

  function updateSummary() {
    var pkg = activePackage();
    var nights = currentNights();

    if (sumPackage) sumPackage.textContent = pkg.name;
    if (sumRate) sumRate.textContent = formatINR(pkg.price);
    if (sumNights) {
      sumNights.textContent = nights > 0 ? nightLabel(nights) : 'Select your dates';
    }
    if (sumGuests) sumGuests.textContent = memberLabel(members);
    if (sumTotal) sumTotal.textContent = formatINR(pkg.price);
  }

  function updateGuests(next) {
    var pkg = activePackage();
    members = Math.min(pkg.maxMembers, Math.max(1, next));
    if (guestValue) guestValue.textContent = memberLabel(members);
    if (guestMinus) guestMinus.disabled = members <= 1;
    if (guestPlus) guestPlus.disabled = members >= pkg.maxMembers;
    updateSummary();
  }

  if (packageSelect) {
    packageSelect.addEventListener('change', function () {
      activePackageKey = PACKAGES[packageSelect.value] ? packageSelect.value : DEFAULT_PACKAGE;
      updateGuests(members);
    });
  }
  if (guestMinus) guestMinus.addEventListener('click', function () { updateGuests(members - 1); });
  if (guestPlus) guestPlus.addEventListener('click', function () { updateGuests(members + 1); });

  if (checkin) {
    checkin.addEventListener('change', function () {
      var start = parseDate(checkin.value);
      if (!start) return;
      if (checkout) {
        checkout.min = toISODate(addDays(start, 1));
        var end = parseDate(checkout.value);
        if (!end || end <= start) {
          checkout.value = toISODate(addDays(start, 2));
        }
      }
      updateSummary();
    });
  }

  if (checkout) {
    checkout.addEventListener('change', function () {
      var start = parseDate(checkin ? checkin.value : '');
      var end = parseDate(checkout.value);
      if (start && end && end <= start) {
        checkout.value = toISODate(addDays(start, 1));
      }
      updateSummary();
    });
  }

  function hideError() {
    if (formError) formError.hidden = true;
  }

  function showError(message, field) {
    if (formError && formErrorText) {
      formErrorText.textContent = message;
      formError.hidden = false;
    }
    if (field) field.focus();
  }

  [nameInput, phoneInput, notesInput].forEach(function (input) {
    if (input) input.addEventListener('input', hideError);
  });

  function validateForm() {
    var name = nameInput ? nameInput.value.trim() : '';
    var phone = phoneInput ? phoneInput.value.trim() : '';
    var nights = currentNights();

    if (name.length < 2) return { message: 'Please tell us your name.', field: nameInput };
    if (phone.replace(/\D/g, '').length < 8) {
      return { message: 'Please enter a valid phone or WhatsApp number.', field: phoneInput };
    }
    if (!checkin || !checkin.value) return { message: 'Please choose a check-in date.', field: checkin };
    if (!checkout || !checkout.value) return { message: 'Please choose a check-out date.', field: checkout };
    if (nights <= 0) return { message: 'Check-out must be after check-in.', field: checkout };

    return null;
  }

  function buildMessage(enquiry) {
    var lines = [
      'Hello Grace Wood Service Villa, I would like to request a booking.',
      '',
      'Name: ' + enquiry.name,
      'Phone: ' + enquiry.phone,
      'Package: ' + enquiry.packageName + ' (' + formatINR(enquiry.packagePrice) + ')',
      'Check-in: ' + prettyDate(enquiry.checkin),
      'Check-out: ' + prettyDate(enquiry.checkout),
      'Members: ' + enquiry.members,
      'Nights: ' + enquiry.nights,
      'Estimated total: ' + formatINR(enquiry.total),
    ];
    if (enquiry.notes) lines.push('Notes: ' + enquiry.notes);
    lines.push('', 'Could you please confirm availability?');
    return lines.join('\n');
  }

  function whatsappLink(message) {
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
  }

  function collectEnquiry() {
    var pkg = activePackage();
    var nights = currentNights();
    return {
      name: nameInput ? nameInput.value.trim() : '',
      phone: phoneInput ? phoneInput.value.trim() : '',
      checkin: checkin ? checkin.value : '',
      checkout: checkout ? checkout.value : '',
      packageKey: activePackageKey,
      packageName: pkg.name,
      packagePrice: pkg.price,
      members: members,
      nights: nights,
      total: pkg.price,
      notes: notesInput ? notesInput.value.trim() : '',
    };
  }

  if (whatsappBooking) {
    whatsappBooking.addEventListener('click', function () {
      var enquiry = collectEnquiry();
      window.open(whatsappLink(buildMessage(enquiry)), '_blank', 'noopener');
    });
  }

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      hideError();

      var problem = validateForm();
      if (problem) {
        showError(problem.message, problem.field);
        return;
      }

      var enquiry = collectEnquiry();
      var ref = 'GW-' + Date.now().toString(36).slice(-6).toUpperCase();

      try {
        var saved = JSON.parse(localStorage.getItem('gracewood_enquiries') || '[]');
        saved.unshift({ ref: ref, createdAt: new Date().toISOString(), data: enquiry });
        localStorage.setItem('gracewood_enquiries', JSON.stringify(saved.slice(0, 25)));
      } catch (error) {
        /* localStorage can be unavailable in private mode; the request still works. */
      }

      if (confirmationCopy) {
        confirmationCopy.textContent =
          'Thank you, ' + enquiry.name + '. Your ' + enquiry.packageName + ' request for ' +
          memberLabel(enquiry.members) + ' from ' + prettyDate(enquiry.checkin) +
          ' to ' + prettyDate(enquiry.checkout) + ' is ready. Send it to the host on WhatsApp and we will confirm availability.';
      }
      if (confirmationRef) confirmationRef.textContent = 'Reference: ' + ref;
      if (confirmationWhatsApp) {
        confirmationWhatsApp.href = whatsappLink(buildMessage(enquiry));
      }

      if (submitButton) submitButton.disabled = false;
      form.hidden = true;
      if (confirmation) {
        confirmation.hidden = false;
        confirmation.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  if (confirmationReset) {
    confirmationReset.addEventListener('click', function () {
      if (confirmation) confirmation.hidden = true;
      if (form) {
        form.hidden = false;
        form.reset();
        activePackageKey = DEFAULT_PACKAGE;
        if (packageSelect) packageSelect.value = DEFAULT_PACKAGE;
        var today = new Date();
        if (checkin) checkin.value = toISODate(addDays(today, 2));
        if (checkout) {
          checkout.min = toISODate(addDays(today, 3));
          checkout.value = toISODate(addDays(today, 5));
        }
        updateGuests(DEFAULT_MEMBERS);
        if (nameInput) nameInput.focus();
      }
    });
  }

  updateGuests(DEFAULT_MEMBERS);

  /* ------------------------------------------------------------
     Availability dialog
     A short dates-and-guests check that opens in place instead of
     sending people to the bottom of the page.
     ------------------------------------------------------------ */

  var availDialog = document.getElementById('avail-dialog');
  var availPanel = availDialog ? availDialog.querySelector('.avail-panel') : null;
  var availClose = document.getElementById('avail-close');
  var availFull = document.getElementById('avail-full');
  var availWa = document.getElementById('avail-wa');
  var availPackageSelect = document.getElementById('avail-package');
  var availPackageName = document.getElementById('avail-package-name');
  var availCheckin = document.getElementById('avail-checkin');
  var availCheckout = document.getElementById('avail-checkout');
  var availGuestValue = document.getElementById('avail-guest-value');
  var availGuestMinus = document.getElementById('avail-guest-minus');
  var availGuestPlus = document.getElementById('avail-guest-plus');
  var availNights = document.getElementById('avail-nights');
  var availGuestsEl = document.getElementById('avail-guests');
  var availRate = document.getElementById('avail-rate');
  var availTotal = document.getElementById('avail-total');
  var availReduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var availPackageKey = DEFAULT_PACKAGE;
  var availGuests = DEFAULT_MEMBERS;
  var availOpener = null;
  var availHideTimer = null;

  if (availPackageSelect) {
    if (!PACKAGES[availPackageSelect.value]) availPackageSelect.value = DEFAULT_PACKAGE;
    availPackageKey = availPackageSelect.value;
  }

  function availPackage() {
    return packageFor(availPackageKey);
  }

  if (availCheckin && availCheckout) {
    var availToday = new Date();
    availCheckin.min = toISODate(availToday);
    availCheckin.value = toISODate(addDays(availToday, 2));
    availCheckout.min = toISODate(addDays(availToday, 3));
    availCheckout.value = toISODate(addDays(availToday, 5));
  }

  function availNightsValue() {
    return nightsBetween(
      availCheckin ? availCheckin.value : '',
      availCheckout ? availCheckout.value : ''
    );
  }

  function availMessage(nights) {
    var pkg = availPackage();
    return [
      'Hello Grace Wood Service Villa, I would like to check availability.',
      '',
      'Package: ' + pkg.name + ' (' + formatINR(pkg.price) + ')',
      'Check-in: ' + prettyDate(availCheckin ? availCheckin.value : ''),
      'Check-out: ' + prettyDate(availCheckout ? availCheckout.value : ''),
      'Members: ' + availGuests,
      'Nights: ' + nights,
      'Estimated total: ' + formatINR(pkg.price),
      '',
      'Could you please confirm availability?',
    ].join('\n');
  }

  function updateAvail() {
    var pkg = availPackage();
    var nights = availNightsValue();

    if (availGuestValue) availGuestValue.textContent = memberLabel(availGuests);
    if (availGuestMinus) availGuestMinus.disabled = availGuests <= 1;
    if (availGuestPlus) availGuestPlus.disabled = availGuests >= pkg.maxMembers;
    if (availPackageName) availPackageName.textContent = pkg.name;
    if (availRate) availRate.textContent = formatINR(pkg.price);
    if (availNights) {
      availNights.textContent = nights > 0 ? nightLabel(nights) : 'Select your dates';
    }
    if (availGuestsEl) availGuestsEl.textContent = memberLabel(availGuests);
    if (availTotal) availTotal.textContent = formatINR(pkg.price);
    if (availWa) {
      availWa.href = nights > 0
        ? whatsappLink(availMessage(nights))
        : 'https://wa.me/' + WHATSAPP_NUMBER +
          '?text=' + encodeURIComponent('Hello Grace Wood Service Villa, I would like to check availability.');
    }
  }

  function updateAvailGuests(next) {
    availGuests = Math.min(availPackage().maxMembers, Math.max(1, next));
    updateAvail();
  }

  function openAvail() {
    if (!availDialog) return;
    if (availHideTimer) {
      clearTimeout(availHideTimer);
      availHideTimer = null;
    }
    availOpener = document.activeElement;
    availDialog.hidden = false;
    document.documentElement.classList.add('has-avail');
    updateAvail();
    requestAnimationFrame(function () {
      availDialog.classList.add('is-open');
    });
    window.setTimeout(function () {
      if (availPanel && availDialog.classList.contains('is-open')) {
        availPanel.focus({ preventScroll: true });
      }
    }, 80);
  }

  function closeAvail() {
    if (!availDialog || availDialog.hidden) return;
    availDialog.classList.remove('is-open');
    document.documentElement.classList.remove('has-avail');
    availHideTimer = window.setTimeout(function () {
      availDialog.hidden = true;
      availHideTimer = null;
    }, availReduceMotion ? 0 : 240);
    if (availOpener && availOpener.focus) {
      availOpener.focus({ preventScroll: true });
      availOpener = null;
    }
  }

  if (availDialog) {
    Array.prototype.slice
      .call(document.querySelectorAll('[data-avail]'))
      .forEach(function (trigger) {
        trigger.addEventListener('click', function (event) {
          event.preventDefault();
          openAvail();
        });
      });

    if (availClose) availClose.addEventListener('click', closeAvail);

    availDialog.addEventListener('click', function (event) {
      if (event.target.hasAttribute('data-avail-close')) closeAvail();
    });

    document.addEventListener('keydown', function (event) {
      if (availDialog.hidden) return;

      if (event.key === 'Escape') {
        closeAvail();
        return;
      }

      if (event.key === 'Tab' && availPanel) {
        var focusables = Array.prototype.slice
          .call(availPanel.querySelectorAll('a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])'))
          .filter(function (el) {
            return !el.disabled && el.offsetParent !== null;
          });
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    if (availPackageSelect) {
      availPackageSelect.addEventListener('change', function () {
        availPackageKey = PACKAGES[availPackageSelect.value] ? availPackageSelect.value : DEFAULT_PACKAGE;
        updateAvailGuests(availGuests);
      });
    }
    if (availGuestMinus) availGuestMinus.addEventListener('click', function () {
      updateAvailGuests(availGuests - 1);
    });
    if (availGuestPlus) availGuestPlus.addEventListener('click', function () {
      updateAvailGuests(availGuests + 1);
    });

    if (availCheckin) {
      availCheckin.addEventListener('change', function () {
        var start = parseDate(availCheckin.value);
        if (!start) return;
        if (availCheckout) {
          availCheckout.min = toISODate(addDays(start, 1));
          var end = parseDate(availCheckout.value);
          if (!end || end <= start) {
            availCheckout.value = toISODate(addDays(start, 2));
          }
        }
        updateAvail();
      });
    }

    if (availCheckout) {
      availCheckout.addEventListener('change', function () {
        var start = parseDate(availCheckin ? availCheckin.value : '');
        var end = parseDate(availCheckout.value);
        if (start && end && end <= start) {
          availCheckout.value = toISODate(addDays(start, 1));
        }
        updateAvail();
      });
    }

    if (availFull) {
      availFull.addEventListener('click', function () {
        if (packageSelect) {
          activePackageKey = availPackageKey;
          packageSelect.value = availPackageKey;
        }
        updateGuests(availGuests);
        closeAvail();
        var booking = document.getElementById('booking');
        if (!booking) return;
        window.setTimeout(function () {
          booking.scrollIntoView({
            behavior: availReduceMotion ? 'auto' : 'smooth',
            block: 'start',
          });
          if (checkin) checkin.focus({ preventScroll: true });
        }, availReduceMotion ? 0 : 180);
      });
    }

    updateAvail();
  }

  /* ------------------------------------------------------------
     Small niceties
     ------------------------------------------------------------ */

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  var toTop = document.getElementById('to-top');
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

})();
