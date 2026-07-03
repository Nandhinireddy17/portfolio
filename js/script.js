/**
 * Nandhini S Portfolio — Main JavaScript
 * Handles: Loader, Theme, Navigation, Typing, Particles, AOS, Skills, Contact
 */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
     Configuration
     -------------------------------------------------------------------------- */
  const CONFIG = {
    typingTitles: [
      'Python Developer',
      'Full Stack Developer',
      'Data Analytics Enthusiast',
      'Aspiring Software Engineer'
    ],
    typingSpeed: 80,
    deletingSpeed: 40,
    pauseDuration: 2000,
    // EmailJS — Replace with your credentials from https://www.emailjs.com/
    emailjs: {
      publicKey: 'YOUR_PUBLIC_KEY',
      serviceId: 'YOUR_SERVICE_ID',
      templateId: 'YOUR_TEMPLATE_ID'
    },
    particles: {
      particles: {
        number: { value: 60, density: { enable: true, value_area: 800 } },
        color: { value: ['#4F46E5', '#06B6D4', '#8B5CF6'] },
        shape: { type: 'circle' },
        opacity: { value: 0.35, random: true },
        size: { value: 3, random: true },
        line_linked: {
          enable: true,
          distance: 150,
          color: '#4F46E5',
          opacity: 0.15,
          width: 1
        },
        move: {
          enable: true,
          speed: 1.2,
          direction: 'none',
          random: true,
          out_mode: 'out'
        }
      },
      interactivity: {
        detect_on: 'canvas',
        events: {
          onhover: { enable: true, mode: 'grab' },
          onclick: { enable: true, mode: 'push' },
          resize: true
        },
        modes: {
          grab: { distance: 140, line_linked: { opacity: 0.4 } },
          push: { particles_nb: 3 }
        }
      },
      retina_detect: true
    }
  };

  /* --------------------------------------------------------------------------
     DOM Elements
     -------------------------------------------------------------------------- */
  const DOM = {
    loader: document.getElementById('loader'),
    pageTransition: document.getElementById('page-transition'),
    scrollProgress: document.getElementById('scroll-progress'),
    navbar: document.getElementById('navbar'),
    themeToggle: document.getElementById('theme-toggle'),
    backToTop: document.getElementById('back-to-top'),
    typingText: document.getElementById('typing-text'),
    contactForm: document.getElementById('contact-form'),
    formStatus: document.getElementById('form-status'),
    formSubmit: document.getElementById('form-submit'),
    navLinks: document.querySelectorAll('.navbar-nav .nav-link'),
    sections: document.querySelectorAll('section[id]'),
    statNumbers: document.querySelectorAll('.stat-number'),
    skillBars: document.querySelectorAll('.skill-progress')
  };

  /* --------------------------------------------------------------------------
     Loading Screen
     -------------------------------------------------------------------------- */
  function initLoader() {
    window.addEventListener('load', () => {
      setTimeout(() => {
        DOM.loader.classList.add('hidden');
        document.body.classList.add('loaded');
        triggerPageReveal();
      }, 800);
    });
  }

  function triggerPageReveal() {
    if (DOM.pageTransition) {
      DOM.pageTransition.classList.add('active');
      setTimeout(() => {
        DOM.pageTransition.classList.remove('active');
      }, 600);
    }
  }

  /* --------------------------------------------------------------------------
     Theme Toggle (Dark / Light Mode)
     -------------------------------------------------------------------------- */
  function initTheme() {
    const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
    setTheme(savedTheme);

    DOM.themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      setTheme(next);
      localStorage.setItem('portfolio-theme', next);
      updateParticlesColor();
    });
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const darkIcon = DOM.themeToggle.querySelector('.theme-icon-dark');
    const lightIcon = DOM.themeToggle.querySelector('.theme-icon-light');

    if (theme === 'dark') {
      darkIcon.classList.add('d-none');
      lightIcon.classList.remove('d-none');
    } else {
      darkIcon.classList.remove('d-none');
      lightIcon.classList.add('d-none');
    }
  }

  /* --------------------------------------------------------------------------
     Scroll Progress Bar & Navbar
     -------------------------------------------------------------------------- */
  function initScrollHandlers() {
    let ticking = false;

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          updateScrollProgress();
          updateNavbar();
          updateBackToTop();
          ticking = false;
        });
        ticking = true;
      }
    });
  }

  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    DOM.scrollProgress.style.width = progress + '%';
    DOM.scrollProgress.setAttribute('aria-valuenow', Math.round(progress));
  }

  function updateNavbar() {
    if (window.scrollY > 50) {
      DOM.navbar.classList.add('scrolled');
    } else {
      DOM.navbar.classList.remove('scrolled');
    }
  }

  function updateBackToTop() {
    if (window.scrollY > 400) {
      DOM.backToTop.classList.add('visible');
    } else {
      DOM.backToTop.classList.remove('visible');
    }
  }

  /* --------------------------------------------------------------------------
     Active Navigation Link
     -------------------------------------------------------------------------- */
  function initActiveNav() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            DOM.navLinks.forEach((link) => {
              link.classList.remove('active');
              if (link.getAttribute('href') === '#' + id) {
                link.classList.add('active');
              }
            });
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );

    DOM.sections.forEach((section) => observer.observe(section));
  }

  /* --------------------------------------------------------------------------
     Smooth Scroll for Nav Links
     -------------------------------------------------------------------------- */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });

          // Close mobile nav
          const navCollapse = document.getElementById('navMenu');
          if (navCollapse.classList.contains('show')) {
            bootstrap.Collapse.getInstance(navCollapse)?.hide();
          }
        }
      });
    });

    DOM.backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* --------------------------------------------------------------------------
     Typing Animation
     -------------------------------------------------------------------------- */
  function initTypingEffect() {
    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
      const currentTitle = CONFIG.typingTitles[titleIndex];

      if (isDeleting) {
        DOM.typingText.textContent = currentTitle.substring(0, charIndex - 1);
        charIndex--;
      } else {
        DOM.typingText.textContent = currentTitle.substring(0, charIndex + 1);
        charIndex++;
      }

      let delay = isDeleting ? CONFIG.deletingSpeed : CONFIG.typingSpeed;

      if (!isDeleting && charIndex === currentTitle.length) {
        delay = CONFIG.pauseDuration;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % CONFIG.typingTitles.length;
        delay = 400;
      }

      setTimeout(type, delay);
    }

    type();
  }

  /* --------------------------------------------------------------------------
     Particles.js Background
     -------------------------------------------------------------------------- */
  function initParticles() {
    if (typeof particlesJS !== 'undefined' && document.getElementById('particles-js')) {
      particlesJS('particles-js', CONFIG.particles);
    }
  }

  function updateParticlesColor() {
    // Reinitialize particles on theme change for visual consistency
    const canvas = document.querySelector('#particles-js canvas');
    if (canvas) {
      canvas.remove();
      initParticles();
    }
  }

  /* --------------------------------------------------------------------------
     AOS (Animate On Scroll)
     -------------------------------------------------------------------------- */
  function initAOS() {
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 700,
        easing: 'ease-out-cubic',
        once: true,
        offset: 80,
        disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches
      });
    }
  }

  /* --------------------------------------------------------------------------
     Animated Counter (Statistics)
     -------------------------------------------------------------------------- */
  function initCounters() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    DOM.statNumbers.forEach((el) => observer.observe(el));
  }

  function animateCounter(el) {
    const target = parseFloat(el.dataset.count);
    const isDecimal = el.dataset.decimal === 'true';
    const duration = 1500;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;

      el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = isDecimal ? target.toFixed(1) : target;
      }
    }

    requestAnimationFrame(update);
  }

  /* --------------------------------------------------------------------------
     Skill Progress Bars
     -------------------------------------------------------------------------- */
  function initSkillBars() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const bar = entry.target;
            const width = bar.dataset.width;
            bar.style.width = width + '%';
            observer.unobserve(bar);
          }
        });
      },
      { threshold: 0.3 }
    );

    DOM.skillBars.forEach((bar) => observer.observe(bar));
  }

  /* --------------------------------------------------------------------------
     Contact Form (EmailJS)
     -------------------------------------------------------------------------- */
  function initContactForm() {
    // Initialize EmailJS if credentials are configured
    const { publicKey, serviceId, templateId } = CONFIG.emailjs;
    const isConfigured =
      publicKey !== 'YOUR_PUBLIC_KEY' &&
      serviceId !== 'YOUR_SERVICE_ID' &&
      templateId !== 'YOUR_TEMPLATE_ID';

    if (isConfigured && typeof emailjs !== 'undefined') {
      emailjs.init(publicKey);
    }

    DOM.contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const submitText = DOM.formSubmit.querySelector('.submit-text');
      const submitLoading = DOM.formSubmit.querySelector('.submit-loading');

      submitText.classList.add('d-none');
      submitLoading.classList.remove('d-none');
      DOM.formSubmit.disabled = true;
      hideFormStatus();

      if (!isConfigured) {
        showFormStatus(
          'EmailJS is not configured yet. Please add your credentials in js/script.js or email directly at nr5811508@gmail.com.',
          'error'
        );
        resetSubmitButton(submitText, submitLoading);
        return;
      }

      try {
        await emailjs.sendForm(serviceId, templateId, DOM.contactForm);
        showFormStatus('Message sent successfully! I\'ll get back to you soon.', 'success');
        DOM.contactForm.reset();
      } catch (error) {
        console.error('EmailJS Error:', error);
        showFormStatus('Failed to send message. Please try again or email directly.', 'error');
      }

      resetSubmitButton(submitText, submitLoading);
    });
  }

  function showFormStatus(message, type) {
    DOM.formStatus.textContent = message;
    DOM.formStatus.className = 'form-status show ' + type;
  }

  function hideFormStatus() {
    DOM.formStatus.className = 'form-status';
    DOM.formStatus.textContent = '';
  }

  function resetSubmitButton(submitText, submitLoading) {
    submitText.classList.remove('d-none');
    submitLoading.classList.add('d-none');
    DOM.formSubmit.disabled = false;
  }

  /* --------------------------------------------------------------------------
     Lazy Loading Enhancement
     -------------------------------------------------------------------------- */
  function initLazyLoad() {
    if ('loading' in HTMLImageElement.prototype) return;

    const images = document.querySelectorAll('img[loading="lazy"]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
          }
          observer.unobserve(img);
        }
      });
    });

    images.forEach((img) => observer.observe(img));
  }

  /* --------------------------------------------------------------------------
     Initialize All Modules
     -------------------------------------------------------------------------- */
  function init() {
    initLoader();
    initTheme();
    initScrollHandlers();
    initActiveNav();
    initSmoothScroll();
    initTypingEffect();
    initParticles();
    initAOS();
    initCounters();
    initSkillBars();
    initContactForm();
    initLazyLoad();
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
