/* ============================================================
   Grace Wood — site interactions
   Plain JavaScript. No frameworks, no build step.
   ============================================================ */

(function () {
  'use strict';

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
     Header
     ------------------------------------------------------------ */

  var header = document.getElementById('site-header');
  var menuToggle = document.getElementById('menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');
  var menuIcon = menuToggle ? menuToggle.querySelector('use') : null;
  var menuOpen = false;

  function setMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    menuOpen = open;
    mobileMenu.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (menuIcon) menuIcon.setAttribute('href', open ? '#i-x' : '#i-menu');
    document.body.style.overflow = open ? 'hidden' : '';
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
    if (window.innerWidth > 900 && menuOpen) setMenu(false);
  });

  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 12);
  }

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ------------------------------------------------------------
     Spaces
     ------------------------------------------------------------ */

  var SPACES = {
    hall: {
      name: 'Family living hall',
      category: 'Interior · Dining',
      image:
        'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80',
      alt: 'The open family living hall at Grace Wood',
      tagline: 'An open room for long conversations and slow breakfasts.',
      description:
        'The heart of the house: a generous living and dining hall with large windows on both sides. Cross ventilation keeps it cool through the day, and the sofa, dining table and smart TV make it easy to settle in.',
      specs: ['650 sq ft', 'Sofa seating', 'Smart TV', '6-seater dining'],
      highlights: [
        'High-speed Wi-Fi throughout the villa',
        'Solid wooden furniture and board games',
        'Direct access to the front garden and veranda',
      ],
    },
    master: {
      name: 'Master bedroom',
      category: 'Bedroom',
      image:
        'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80',
      alt: 'Master bedroom with a king bed',
      tagline: 'A king bed, a private bath, and green plantation mornings.',
      description:
        'The main bedroom opens to the garden and catches the first light over the coffee bushes. Teakwood furniture, a firm mattress and an attached bathroom with hot water make it an easy place to wake up.',
      specs: ['King bed', 'Attached bath', 'Hot water', 'Garden view'],
      highlights: [
        'Fresh linen, blankets and towels provided',
        'Private balcony seating',
        'Quiet corner away from the living hall',
      ],
    },
    guest: {
      name: 'Guest bedrooms',
      category: 'Bedroom',
      image:
        'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1600&q=80',
      alt: 'A calm guest bedroom with a king bed',
      tagline: 'Two calm rooms for children, grandparents or friends.',
      description:
        'The second and third bedrooms sit off the main hall, each with a king bed and garden-facing windows. They share the common bathroom and are just as peaceful as the master.',
      specs: ['2 king beds', 'Common bath', 'Hot water', 'Garden view'],
      highlights: [
        'Extra mattresses for larger groups',
        'Mosquito-mesh windows',
        'Away from the campfire, so light sleepers rest easy',
      ],
    },
    kitchen: {
      name: 'Full kitchen',
      category: 'Kitchen · Dining',
      image:
        'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1600&q=80',
      alt: 'The full kitchen at Grace Wood',
      tagline: 'Cook for yourself, or ask the resident cook to take over.',
      description:
        'A complete working kitchen with a gas stove, refrigerator, pressure cooker and all the basics. Brew your own Wayanad coffee in the morning, or arrange authentic Kerala breakfast and dinner with the caretaker.',
      specs: ['Gas stove', 'Refrigerator', 'Cookware', 'Water filter'],
      highlights: [
        'Everything needed for self-cooking',
        'Kerala meals on request',
        'Filtered drinking water',
      ],
    },
    campfire: {
      name: 'Campfire & barbecue',
      category: 'Outdoor',
      image:
        'https://images.unsplash.com/photo-1475483768296-6163e08872a1?auto=format&fit=crop&w=1600&q=80',
      alt: 'The campfire hearth in the garden',
      tagline: 'A stone hearth, clear skies, and nowhere else to be.',
      description:
        'Every evening ends around the fire. The caretaker lays out firewood and lights the stone hearth; there is a barbecue grill for the group, outdoor seating, and a sky with no city glow.',
      specs: ['Stone hearth', 'BBQ grill', 'Firewood', 'Outdoor seating'],
      highlights: [
        'Campfire firewood included with your stay',
        'Barbecue grill and skewers available',
        'Warm outdoor lighting for late evenings',
      ],
    },
    estate: {
      name: 'Coffee & spice trails',
      category: 'The estate',
      image:
        'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1600&q=80',
      alt: 'A walking trail through the coffee estate',
      tagline: 'Step out of the door and into four acres of working plantation.',
      description:
        'Robusta coffee, black pepper vines, cardamom and fruit trees carry on right outside the villa. Walk the trails in the morning, spot Malabar birds, or let the children run on the open lawn.',
      specs: ['4 private acres', 'Coffee & pepper', 'Bird watching', 'Open lawn'],
      highlights: [
        'Grounds exclusively yours for the stay',
        'Lawn for badminton and children',
        'Fresh, unpolluted Western Ghats air',
      ],
    },
  };

  var spaceImage = document.getElementById('space-image');
  var spaceTagline = document.getElementById('space-tagline');
  var spaceCategory = document.getElementById('space-category');
  var spaceName = document.getElementById('space-name');
  var spaceDescription = document.getElementById('space-description');
  var spaceSpecs = document.getElementById('space-specs');
  var spaceHighlights = document.getElementById('space-highlights');
  var spaceTabs = Array.prototype.slice.call(document.querySelectorAll('.space-tab'));

  function checkIcon() {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('aria-hidden', 'true');
    var use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', '#i-check');
    svg.appendChild(use);
    return svg;
  }

  function setSpace(id) {
    var space = SPACES[id];
    if (!space) return;

    spaceTabs.forEach(function (tab) {
      var isActive = tab.getAttribute('data-space') === id;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
      tab.setAttribute('tabindex', isActive ? '0' : '-1');
    });

    if (!spaceImage) return;

    spaceImage.src = space.image;
    spaceImage.alt = space.alt;
    spaceImage.style.animation = 'none';
    void spaceImage.offsetWidth;
    spaceImage.style.animation = '';

    if (spaceTagline) spaceTagline.textContent = space.tagline;
    if (spaceCategory) spaceCategory.textContent = space.category;
    if (spaceName) spaceName.textContent = space.name;
    if (spaceDescription) spaceDescription.textContent = space.description;

    if (spaceSpecs) {
      spaceSpecs.innerHTML = '';
      space.specs.forEach(function (spec) {
        var item = document.createElement('li');
        item.textContent = spec;
        spaceSpecs.appendChild(item);
      });
    }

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
     Gallery lightbox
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
    lastFocused = document.activeElement;
    galleryIndex = (index + photos.length) % photos.length;
    renderPhoto();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  function stepLightbox(direction) {
    if (!lightbox || lightbox.hidden) return;
    galleryIndex = (galleryIndex + direction + photos.length) % photos.length;
    renderPhoto();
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
      'Hello Grace Wood Service Villa! I would like to request a stay.',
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
