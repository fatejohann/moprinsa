/* ============================================================
   MOPRINSA — JavaScript Principal
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* --- Hamburger / Mobile Nav --- */
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      const isOpen = !mobileNav.classList.contains('open');
      hamburger.classList.toggle('open', isOpen);
      mobileNav.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      mobileNav.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        mobileNav.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      });
    });
  }

  /* --- Dropdown — desktop click + keyboard --- */
  document.querySelectorAll('.nav-dropdown').forEach(drop => {
    const toggle = drop.querySelector('.dropdown-toggle');
    const menu   = drop.querySelector('.dropdown-menu');

    function openDrop() {
      drop.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
    }

    function closeDrop() {
      drop.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }

    drop.addEventListener('mouseenter', () => {
      if (window.innerWidth <= 768) return;
      toggle.setAttribute('aria-expanded', 'true');
    });

    drop.addEventListener('mouseleave', () => {
      if (window.innerWidth <= 768) return;
      if (!drop.classList.contains('open')) {
        toggle.setAttribute('aria-expanded', 'false');
      }
    });

    drop.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) return;
      if (e.target === toggle || toggle.contains(e.target)) {
        drop.classList.contains('open') ? closeDrop() : openDrop();
      }
    });

    toggle.addEventListener('keydown', (e) => {
      if (window.innerWidth <= 768) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        drop.classList.contains('open') ? closeDrop() : openDrop();
        if (drop.classList.contains('open')) {
          menu?.querySelector('a')?.focus();
        }
      }
      if (e.key === 'Escape') { closeDrop(); toggle.focus(); }
    });

    menu?.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { closeDrop(); toggle.focus(); }
    });

    document.addEventListener('click', (e) => {
      if (!drop.contains(e.target)) closeDrop();
    });
  });

  /* --- Active nav link --- */
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav a, .mobile-nav a').forEach(link => {
    const linkPath = link.getAttribute('href')?.split('/').pop();
    if (linkPath === currentPath) link.classList.add('active');
  });

  /* --- Scroll-based fade-in --- */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  /* --- Staggered children --- */
  document.querySelectorAll('[data-stagger]').forEach(container => {
    Array.from(container.children).forEach((child, i) => {
      child.classList.add('fade-in');
      child.style.transitionDelay = `${i * 0.1}s`;
      observer.observe(child);
    });
  });

  /* --- Lightbox --- */
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    const lightboxImg     = lightbox.querySelector('.lightbox-img');
    const lightboxCaption = lightbox.querySelector('.lightbox-caption');
    const galleryItems    = Array.from(document.querySelectorAll('.gallery-item[data-img]'));
    let currentIndex = 0;
    let lastFocusedItem = null;

    function openLightbox(index) {
      currentIndex = index;
      const item = galleryItems[index];
      lightboxImg.src = item.dataset.img;
      lightboxImg.alt = item.dataset.title || '';
      if (lightboxCaption) lightboxCaption.textContent = item.dataset.title || '';
      const wasOpen = lightbox.classList.contains('open');
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
      if (!wasOpen) {
        lastFocusedItem = document.activeElement;
        lightbox.querySelector('.lightbox-close')?.focus();
      }
    }

    function closeLightbox() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
      lightboxImg.src = '';
      lastFocusedItem?.focus();
      lastFocusedItem = null;
    }

    galleryItems.forEach((item, i) => {
      item.addEventListener('click', () => openLightbox(i));
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(i);
        }
      });
    });

    lightbox.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape')     closeLightbox();
      if (e.key === 'ArrowRight') openLightbox((currentIndex + 1) % galleryItems.length);
      if (e.key === 'ArrowLeft')  openLightbox((currentIndex - 1 + galleryItems.length) % galleryItems.length);
      if (e.key === 'Tab') {
        // Mantener el foco dentro del visor mientras está abierto
        const focusables = lightbox.querySelectorAll('button');
        const first = focusables[0];
        const last  = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    lightbox.querySelector('.lightbox-prev')?.addEventListener('click', () => {
      openLightbox((currentIndex - 1 + galleryItems.length) % galleryItems.length);
    });
    lightbox.querySelector('.lightbox-next')?.addEventListener('click', () => {
      openLightbox((currentIndex + 1) % galleryItems.length);
    });
  }

  /* --- Gallery filter --- */
  const filterBtns  = document.querySelectorAll('.filter-btn');
  const galleryGrid = document.querySelector('.gallery-grid');

  if (filterBtns.length && galleryGrid) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        const filter = btn.dataset.filter;
        galleryGrid.querySelectorAll('.gallery-item').forEach(item => {
          const match = filter === 'all' || item.dataset.cat === filter;
          item.style.display = match ? '' : 'none';
        });
      });
    });
  }

  /* --- WhatsApp flotante: aparece tras pasar el hero --- */
  const waFloat = document.querySelector('.whatsapp-float');
  if (waFloat) {
    let ticking = false;
    const updateFloat = () => {
      // Umbral relativo al viewport: ~el alto del hero en la home,
      // y un poco de scroll en páginas internas más cortas.
      const threshold = Math.min(window.innerHeight * 0.7, 600);
      waFloat.classList.toggle('is-visible', window.scrollY > threshold);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateFloat);
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    updateFloat(); // estado inicial (por si la página carga ya scrolleada)
  }

  /* --- Contact form --- */
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const formData = new FormData(contactForm);
      const subject  = encodeURIComponent('Solicitud de presupuesto — Moprinsa');
      const body     = encodeURIComponent(
        `Nombre: ${formData.get('name')}\n` +
        `Correo: ${formData.get('email')}\n` +
        `Teléfono: ${formData.get('phone')}\n` +
        `Servicio: ${formData.get('service')}\n\n` +
        `Mensaje:\n${formData.get('message')}`
      );

      // El mailto depende de que el usuario tenga un cliente de correo
      // configurado; siempre se muestra la alternativa de WhatsApp.
      window.location.href = `mailto:ventas@moprinsa.com?subject=${subject}&body=${body}`;

      let status = contactForm.querySelector('.form-status');
      if (!status) {
        status = document.createElement('div');
        status.className = 'form-status';
        status.setAttribute('role', 'status');
        contactForm.appendChild(status);
      }
      const waText = encodeURIComponent(
        `Hola, soy ${formData.get('name')}. Servicio de interés: ${formData.get('service') || 'por definir'}. ${formData.get('message')}`
      );
      status.innerHTML =
        '<p><i class="fas fa-check-circle"></i> Se abrió su aplicación de correo con el mensaje listo para enviar.</p>' +
        '<p>¿No se abrió nada? Escríbanos directo por WhatsApp:</p>' +
        `<a href="https://wa.me/50377481970?text=${waText}" class="btn btn-whatsapp" target="_blank" rel="noopener">` +
        '<i class="fab fa-whatsapp"></i> Enviar por WhatsApp</a>';
    });
  }

});
