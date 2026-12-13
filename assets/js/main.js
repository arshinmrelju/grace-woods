/* ============================================================
   Grace Wood — site interactions
   Plain JavaScript. No frameworks, no build step.
   ============================================================ */

(function () {
  'use strict';

  document.documentElement.classList.add('has-js');

  /* ------------------------------------------------------------
     Splash screen
     ------------------------------------------------------------ */

  var splash = document.getElementById('splash');
  var splashTimer = null;
  var splashRemoved = false;

  function dismissSplash() {
    if (splashRemoved) return;
    splashRemoved = true;
    if (splashTimer) clearTimeout(splashTimer);
    document.documentElement.classList.add('is-splash-done');
    if (splash) {
      splash.classList.add('is-leaving');
      setTimeout(function () {
        if (splash && splash.parentNode) splash.parentNode.removeChild(splash);
      }, 580);
    }
  }

  if (splash) {
    var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      dismissSplash();
    } else {
      splashTimer = setTimeout(dismissSplash, 1250);
      splash.addEventListener('click', dismissSplash);
      document.addEventListener(
        'keydown',
        function onSplashKey(event) {
          if (event.key === 'Escape' && !splashRemoved) {
            dismissSplash();
            document.removeEventListener('keydown', onSplashKey);
          }
        }
      );
    }
  } else {
    document.documentElement.classList.add('is-splash-done');
  }

  var WHATSAPP_NUMBER = '919847012345';
  var BASE_RATE = 12000;
  var BASE_GUESTS = 8;
  var EXTRA_GUEST_RATE = 1000;
  var MAX_GUESTS = 15;

  var money = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });

  function formatINR(value) {
    return '₹' + money.format(Math.max(0, Math.round(value)));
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
  var menuIcon = menuToggle ? menuToggle.querySelector('use') : null;
  var menuOpen = false;
  var footerInView = false;
  var bookingInView = false;
  var scrollTicking = false;
  var prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function updateHeaderState() {
    var heroBottom = hero ? hero.getBoundingClientRect().bottom : 0;
    var pastHero = heroBottom <= 96;
    if (header) {
      header.classList.toggle('is-over-hero', !pastHero && !menuOpen);
    }
    if (whatsappFloat) {
      var showFloat = hero ? heroBottom < window.innerHeight * 0.45 : window.scrollY > 360;
      whatsappFloat.classList.toggle(
        'is-visible',
        showFloat && !menuOpen && !footerInView && !bookingInView
      );
    }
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

  window.addEventListener('resize', function () {
    if (window.innerWidth > 960 && menuOpen) setMenu(false);
    updateHeaderState();
    updateScrollMotion();
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  updateHeaderState();
  updateScrollMotion();

  /* ------------------------------------------------------------
     Hero Video Viewport Playback
     ------------------------------------------------------------ */

  var heroVideo = document.getElementById('hero-video');
  if (heroVideo) {
    heroVideo.muted = true;
    var playPromise = heroVideo.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(function () { /* Autoplay fallback handled by poster */ });
    }

    if ('IntersectionObserver' in window && hero) {
      var videoObserver = new IntersectionObserver(
        function (entries) {
          if (entries[0].isIntersecting) {
            var p = heroVideo.play();
            if (p && typeof p.catch === 'function') p.catch(function () {});
          } else {
            heroVideo.pause();
          }
        },
        { threshold: 0.05 }
      );
      videoObserver.observe(hero);
    }
  }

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
      category: 'Interior · Dining',
      image: 'assets/img/space-living.jpg',
      gradeClass: '',
      alt: 'The open family living hall at Grace Wood',
      tagline: 'An open room for long conversations and slow breakfasts',
      description:
        'The heart of the house: a generous living and dining hall with large windows on both sides. Cross ventilation keeps it cool through the day, and the teakwood sofa, dining table and smart TV make it easy to settle in.',
      specs: ['650 sq ft', 'Sofa seating', 'Smart TV', '6-seater dining'],
      highlights: [
        'High-speed Wi-Fi throughout the villa',
        'Solid wooden furniture and board games',
        'Direct access to the front garden and veranda',
      ],
    },
    master: {
      index: '02',
      name: 'Master bedroom',
      category: 'Bedroom · Attached bath',
      image: 'assets/img/space-master.jpg',
      gradeClass: '',
      alt: 'Master bedroom with a king bed and shuttered window overlooking greenery',
      tagline: 'A king bed, a private bath, and quiet Wayanad mornings',
      description:
        'The main bedroom opens onto the quiet garden side of the house. Teakwood furniture, crisp cotton linen and an attached bathroom with hot water make it an easy place to rest.',
      specs: ['King bed', 'Attached bath', 'Hot water', 'Garden view'],
      highlights: [
        'Fresh linen, blankets and towels provided',
        'Shuttered wooden windows with natural airflow',
        'Quiet corner away from the living hall',
      ],
    },
    guest: {
      index: '03',
      name: 'Garden & veranda',
      category: 'Outdoor · 2 guest rooms',
      image: 'assets/img/villa-exterior.jpg',
      gradeClass: '',
      alt: 'Shaded wooden veranda, guest bedroom wing and green lawn at Grace Wood Service Villa',
      tagline: 'Two calm guest bedrooms off the veranda and a private green lawn',
      description:
        'The second and third bedrooms sit along the shaded veranda, each with a king bed and garden-facing windows sharing the common bath. Outside, the tiled veranda and open lawn give children and groups plenty of room.',
      specs: ['2 king beds', 'Common bath', 'Shaded veranda', 'Private lawn'],
      highlights: [
        'Extra mattresses available for groups up to 15 guests',
        'Mosquito-mesh windows and cross ventilation',
        'Open lawn for morning coffee and outdoor games',
      ],
    },
    kitchen: {
      index: '04',
      name: 'Kitchen & Kerala dining',
      category: 'Self-catering · Cook',
      image: 'assets/img/kerala-dining.jpg',
      gradeClass: '',
      alt: 'Fresh appam, vegetable stew and black coffee served on a teak table',
      tagline: 'Cook for yourself, or ask the local cook to prepare Kerala meals',
      description:
        'A full working kitchen with a gas stove, refrigerator, cookware and filtered drinking water sits beside the dining hall. Brew morning coffee at your own pace, or request fresh appam, stew and home-cooked dinners.',
      specs: ['Gas stove', 'Refrigerator', 'Cookware', 'Cook on request'],
      highlights: [
        'Everything needed for self-cooking anytime',
        'Traditional Kerala breakfast, lunch and dinner on request',
        'Filtered drinking water supplied throughout your stay',
      ],
    },
    campfire: {
      index: '05',
      name: 'Campfire & barbecue',
      category: 'Outdoor hearth',
      image: 'assets/img/space-campfire.jpg',
      gradeClass: 'grade-campfire',
      alt: 'Stone campfire hearth burning warmly on the lawn at twilight',
      tagline: 'A stone hearth, clear skies, and nowhere else to be',
      description:
        'Evenings wind down around the fire. The caretaker lays out firewood and lights the stone hearth; there is a barbecue grill for your group, outdoor seating, and quiet night air.',
      specs: ['Stone hearth', 'BBQ grill', 'Firewood', 'Outdoor seating'],
      highlights: [
        'Campfire firewood included with your stay',
        'Barbecue grill and skewers available',
        'Warm outdoor lighting for relaxed evenings',
      ],
    },
    surroundings: {
      index: '06',
      name: 'Kabini & nearby Wayanad',
      category: '10 min away',
      image: 'assets/img/kabini-river.jpg',
      gradeClass: '',
      alt: 'Calm morning view of the bamboo-lined Kabini river near Pulpally, Wayanad',
      tagline: 'Riverbanks, bamboo islands and forest trails a short drive away',
      description:
        'Pulpally puts you close to the quieter eastern highlights of Wayanad: the Kabini riverbank is ten minutes away, Kuruva Island fifteen minutes, and Muthanga Wildlife Sanctuary twenty-five minutes.',
      specs: ['Kabini 10 min', 'Kuruva 15 min', 'Muthanga 25 min', 'Pulpally 5 min'],
      highlights: [
        'Easy morning drives to Kuruva Island and Kabini',
        'Close to Pulpally town for shops and supplies',
        'Return each evening to a completely private villa',
      ],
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
  var spaceHighlights = document.getElementById('space-highlights');
  var spaceTabs = Array.prototype.slice.call(document.querySelectorAll('.space-tab'));
  var currentSpaceId = 'hall';
  var spaceTimer = null;

  // Preload space photos so switching is crisp
  Object.keys(SPACES).forEach(function (key) {
    var preload = new Image();
    preload.src = SPACES[key].image;
  });

  function checkIcon() {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('aria-hidden', 'true');
    var use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', '#i-check');
    svg.appendChild(use);
    return svg;
  }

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

    if (spaceHighlights) {
      spaceHighlights.innerHTML = '';
      space.highlights.forEach(function (highlight) {
        var item = document.createElement('li');
        item.appendChild(checkIcon());
        var text = document.createElement('span');
        text.textContent = highlight;
        item.appendChild(text);
        spaceHighlights.appendChild(item);
      });
    }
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
  var checkin = document.getElementById('checkin');
  var checkout = document.getElementById('checkout');
  var guestValue = document.getElementById('guest-value');
  var guestMinus = document.getElementById('guest-minus');
  var guestPlus = document.getElementById('guest-plus');
  var nameInput = document.getElementById('name');
  var phoneInput = document.getElementById('phone');
  var notesInput = document.getElementById('notes');
  var sumNights = document.getElementById('sum-nights');
  var sumRate = document.getElementById('sum-rate');
  var sumExtraRow = document.getElementById('sum-extra-row');
  var sumExtra = document.getElementById('sum-extra');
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
  var guests = BASE_GUESTS;

  if (checkin && checkout) {
    var today = new Date();
    checkin.min = toISODate(today);
    checkin.value = toISODate(addDays(today, 2));
    checkout.min = toISODate(addDays(today, 3));
    checkout.value = toISODate(addDays(today, 5));
  }

  function currentRate() {
    return BASE_RATE + Math.max(0, guests - BASE_GUESTS) * EXTRA_GUEST_RATE;
  }

  function currentNights() {
    return nightsBetween(checkin ? checkin.value : '', checkout ? checkout.value : '');
  }

  function updateSummary() {
    var nights = currentNights();
    var rate = currentRate();
    var extraGuests = Math.max(0, guests - BASE_GUESTS);
    var total = nights * rate;

    if (sumNights) {
      sumNights.textContent = nights > 0 ? nights + (nights === 1 ? ' night' : ' nights') : 'Select your dates';
    }
    if (sumRate) sumRate.textContent = formatINR(rate) + ' / night';

    if (sumExtraRow) sumExtraRow.hidden = extraGuests === 0;
    if (sumExtra) sumExtra.textContent = formatINR(extraGuests * EXTRA_GUEST_RATE * nights);

    if (sumTotal) sumTotal.textContent = formatINR(total);
  }

  function updateGuests(next) {
    guests = Math.min(MAX_GUESTS, Math.max(1, next));
    if (guestValue) {
      guestValue.textContent = guests + (guests === 1 ? ' guest' : ' guests');
    }
    updateSummary();
  }

  if (guestMinus) guestMinus.addEventListener('click', function () { updateGuests(guests - 1); });
  if (guestPlus) guestPlus.addEventListener('click', function () { updateGuests(guests + 1); });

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
      'Hello Grace Wood Service Villa, I would like to request a stay.',
      '',
      'Name: ' + enquiry.name,
      'Phone: ' + enquiry.phone,
      'Check-in: ' + prettyDate(enquiry.checkin),
      'Check-out: ' + prettyDate(enquiry.checkout),
      'Guests: ' + enquiry.guests,
      'Nights: ' + enquiry.nights,
      'Estimated villa rent: ' + formatINR(enquiry.total),
    ];
    if (enquiry.notes) lines.push('Notes: ' + enquiry.notes);
    lines.push('', 'Could you please confirm availability?');
    return lines.join('\n');
  }

  function whatsappLink(message) {
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
  }

  function collectEnquiry() {
    var nights = currentNights();
    return {
      name: nameInput ? nameInput.value.trim() : '',
      phone: phoneInput ? phoneInput.value.trim() : '',
      checkin: checkin ? checkin.value : '',
      checkout: checkout ? checkout.value : '',
      guests: guests,
      nights: nights,
      rate: currentRate(),
      total: nights * currentRate(),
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
          'Thank you, ' + enquiry.name + '. Your request for ' + enquiry.nights +
          (enquiry.nights === 1 ? ' night' : ' nights') + ' from ' + prettyDate(enquiry.checkin) +
          ' to ' + prettyDate(enquiry.checkout) + ' for ' + enquiry.guests +
          ' guests is ready. Send it to the host on WhatsApp and we will confirm availability.';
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
        guests = BASE_GUESTS;
        updateGuests(guests);
        var today = new Date();
        if (checkin) checkin.value = toISODate(addDays(today, 2));
        if (checkout) {
          checkout.min = toISODate(addDays(today, 3));
          checkout.value = toISODate(addDays(today, 5));
        }
        updateSummary();
        if (nameInput) nameInput.focus();
      }
    });
  }

  updateGuests(guests);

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
