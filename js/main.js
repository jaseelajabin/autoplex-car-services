/**
 * Autoplex Car Services — Multi-Page Navigation, Filters, Lightbox & Enquiry JS
 */
(function () {
  'use strict';

  /* Official Autoplex Car Services WhatsApp (Qatar +974 33138490) */
  const WHATSAPP_URL = 'https://wa.me/97433138490';

  /* Current Year in Footer */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ========================================================================
     Scroll Reveal
     ======================================================================== */
  const revealTargets = document.querySelectorAll([
    '.hero__title',
    '.page-hero__title',
    '.section-title',
    '.cta-strip__title',
    '.service-card',
    '.value-card',
    '.gallery-item',
    '.contact-card',
    '.fact-box',
    '.workshop-details-panel',
    '.workshop-card',
    '.about-overview',
    '.booking-form',
    '.whatsapp-box',
    '.map-location'
  ].join(','));

  if (
    revealTargets.length &&
    'IntersectionObserver' in window &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -48px 0px',
      threshold: 0.08
    });

    revealTargets.forEach((target) => {
      target.classList.add('motion-reveal');
      revealObserver.observe(target);
    });
  }

  /* ========================================================================
     Mobile Navigation Drawer
     ======================================================================== */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileNavClose = document.getElementById('mobile-nav-close');
  const backdrop = document.getElementById('mobile-nav-backdrop');
  const mobileLinks = document.querySelectorAll('.mobile-nav__link');

  function openMobileNav() {
    if (!mobileNav || !backdrop || !menuToggle) return;
    backdrop.hidden = false;
    requestAnimationFrame(() => {
      backdrop.classList.add('is-visible');
      mobileNav.classList.add('is-open');
    });
    mobileNav.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('nav-open');
    if (mobileNavClose) mobileNavClose.focus();
  }

  function closeMobileNav(restoreFocus = true) {
    if (!mobileNav || !backdrop || !menuToggle) return;
    mobileNav.classList.remove('is-open');
    backdrop.classList.remove('is-visible');
    mobileNav.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-open');

    window.setTimeout(() => {
      if (!mobileNav.classList.contains('is-open')) {
        backdrop.hidden = true;
      }
    }, 280);

    if (restoreFocus) menuToggle.focus();
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      if (expanded) closeMobileNav();
      else openMobileNav();
    });
  }

  if (mobileNavClose) {
    mobileNavClose.addEventListener('click', () => closeMobileNav());
  }

  if (backdrop) {
    backdrop.addEventListener('click', () => closeMobileNav());
  }

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => closeMobileNav(false));
  });

  const desktopMedia = window.matchMedia('(min-width: 960px)');
  desktopMedia.addEventListener('change', (event) => {
    if (event.matches && mobileNav && mobileNav.classList.contains('is-open')) {
      closeMobileNav(false);
    }
  });

  /* ========================================================================
     Services Category Filter (services.html)
     ======================================================================== */
  const serviceFilterBtns = document.querySelectorAll('[data-service-filter]');
  const serviceCards = document.querySelectorAll('.service-card[data-category]');

  if (serviceFilterBtns.length && serviceCards.length) {
    serviceFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-service-filter');
        serviceFilterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));

        serviceCards.forEach((card) => {
          const cats = (card.getAttribute('data-category') || '').split(' ');
          const show = filter === 'all' || cats.includes(filter);
          card.classList.toggle('is-hidden', !show);
        });
      });
    });
  }

  /* ========================================================================
     Gallery Filter & Lightbox (gallery.html)
     ======================================================================== */
  const galleryFilterBtns = document.querySelectorAll('[data-gallery-filter]');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  let lastFocusedGalleryItem = null;

  if (galleryFilterBtns.length && galleryItems.length) {
    galleryFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-gallery-filter');
        galleryFilterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));

        galleryItems.forEach((item) => {
          const cats = (item.getAttribute('data-category') || '').split(' ');
          const show = filter === 'all' || cats.includes(filter);
          item.classList.toggle('is-hidden', !show);
        });
      });
    });
  }

  function openLightbox(item) {
    if (!lightbox || !lightboxImg || !lightboxCaption) return;
    const img = item.querySelector('img');
    const title = item.getAttribute('data-title') || (img ? img.alt : '');
    const note = item.getAttribute('data-note') || '';
    if (!img) return;

    lastFocusedGalleryItem = item;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = note ? `${title} — ${note}` : title;
    lightbox.hidden = false;
    document.body.classList.add('modal-open');
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocusedGalleryItem) lastFocusedGalleryItem.focus();
  }

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => openLightbox(item));
    item.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox(item);
      }
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (lightbox && !lightbox.hidden) closeLightbox();
      else if (mobileNav && mobileNav.classList.contains('is-open')) closeMobileNav();
    }
  });

  /* ========================================================================
     Contact Form & WhatsApp Links
     ======================================================================== */
  const enquiryForm = document.getElementById('enquiry-form');
  const formStatus = document.getElementById('form-status');
  const whatsappLinks = document.querySelectorAll('[data-whatsapp-link]');

  whatsappLinks.forEach((link) => {
    link.setAttribute('href', WHATSAPP_URL);
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
  });

  if (enquiryForm && formStatus) {
    const submitButton = enquiryForm.querySelector('button[type="submit"]');
    let isSubmitting = false;

    enquiryForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (isSubmitting) return;

      const name = enquiryForm.elements.name.value.trim();
      const phone = enquiryForm.elements.phone.value.trim();
      const service = enquiryForm.elements.service.value;

      formStatus.className = 'form-status';

      if (!name || !phone || !service) {
        formStatus.classList.add('form-status--error');
        formStatus.textContent = 'Please enter your name, phone number, and select a service.';
        return;
      }

      const formData = new FormData(enquiryForm);
      formData.set('name', name);
      formData.set('phone', phone);

      isSubmitting = true;
      submitButton.disabled = true;
      submitButton.setAttribute('aria-busy', 'true');
      enquiryForm.setAttribute('aria-busy', 'true');
      formStatus.textContent = 'Sending your enquiry...';

      try {
        const response = await fetch(enquiryForm.action, {
          method: 'POST',
          body: formData,
          headers: {
            Accept: 'application/json'
          }
        });
        const result = await response.json();

        if (!response.ok || result.success !== true) {
          throw new Error(result.message || 'The form service could not accept your enquiry.');
        }

        formStatus.classList.add('form-status--success');
        formStatus.textContent = `Thank you, ${name}. Your ${service} enquiry was sent successfully.`;
        enquiryForm.reset();
      } catch (error) {
        console.error('Contact form submission failed:', error);
        formStatus.classList.add('form-status--error');
        formStatus.textContent = 'We could not send your enquiry. Please try again or call 33138490.';
      } finally {
        isSubmitting = false;
        submitButton.disabled = false;
        submitButton.removeAttribute('aria-busy');
        enquiryForm.removeAttribute('aria-busy');
      }
    });
  }
})();
