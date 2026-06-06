/* =========================================================
   PORTFOLIO — SCRIPT.JS
   All interactivity for Vipinchandra's portfolio
   Vanilla JS — zero dependencies
   ========================================================= */

;(function () {
  'use strict';

  /* ===========================================
     1. DOM READY
     =========================================== */
  document.addEventListener('DOMContentLoaded', init);

  function init() {
    initTypingAnimation();
    initParticleCanvas();
    initNavbar();
    initMobileMenu();
    initScrollReveal();
    initCounterAnimation();
    initSmoothScroll();
    initActiveNavTracking();
    initContactForm();
  }

  /* ===========================================
     2. TYPING ANIMATION
     =========================================== */
  function initTypingAnimation() {
    const el = document.getElementById('typed-name');
    if (!el) return;

    const words = ['Vipinchandra', 'an ML Developer', 'a Data Scientist', 'Vipinchandra'];
    let wordIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let isPaused = false;

    function type() {
      const currentWord = words[wordIdx];

      if (isPaused) {
        isPaused = false;
        isDeleting = true;
        setTimeout(type, 50);
        return;
      }

      if (!isDeleting) {
        el.textContent = currentWord.slice(0, charIdx + 1);
        charIdx++;

        if (charIdx === currentWord.length) {
          // Pause at the end of a fully typed word
          if (wordIdx === words.length - 1) {
            // Last word — stop and keep cursor blinking
            return;
          }
          isPaused = true;
          setTimeout(type, 2000);
          return;
        }
        setTimeout(type, 80 + Math.random() * 40);
      } else {
        el.textContent = currentWord.slice(0, charIdx);
        charIdx--;

        if (charIdx < 0) {
          isDeleting = false;
          charIdx = 0;
          wordIdx++;
          setTimeout(type, 400);
          return;
        }
        setTimeout(type, 40);
      }
    }

    // Start after a brief delay
    setTimeout(type, 600);
  }

  /* ===========================================
     3. PARTICLE CANVAS
     =========================================== */
  function initParticleCanvas() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animId;
    let w, h;

    function resize() {
      w = canvas.width = canvas.parentElement.offsetWidth;
      h = canvas.height = canvas.parentElement.offsetHeight;
    }

    window.addEventListener('resize', debounce(resize, 200));
    resize();

    const PARTICLE_COUNT = Math.min(Math.floor((w * h) / 12000), 100);
    const COLORS = [
      'rgba(124, 58, 237, 0.5)',
      'rgba(6, 182, 212, 0.4)',
      'rgba(59, 130, 246, 0.4)',
      'rgba(124, 58, 237, 0.3)',
      'rgba(6, 182, 212, 0.3)'
    ];

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.radius = Math.random() * 2.5 + 0.8;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < -10 || this.x > w + 10) this.vx *= -1;
        if (this.y < -10 || this.y > h + 10) this.vy *= -1;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
    }

    // Create particles
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push(new Particle());
    }

    const CONNECTION_DIST = 140;

    function animate() {
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        // Draw connections
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < CONNECTION_DIST) {
            const alpha = (1 - dist / CONNECTION_DIST) * 0.15;
            ctx.strokeStyle = `rgba(124, 58, 237, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(animate);
    }

    // Use Intersection Observer to only animate when hero is visible
    const heroSection = document.getElementById('hero');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!animId) animate();
          } else {
            cancelAnimationFrame(animId);
            animId = null;
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(heroSection);
    animate();
  }

  /* ===========================================
     4. NAVBAR SCROLL EFFECT
     =========================================== */
  function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    let ticking = false;

    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
          } else {
            navbar.classList.remove('scrolled');
          }
          ticking = false;
        });
        ticking = true;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ===========================================
     5. MOBILE MENU
     =========================================== */
  function initMobileMenu() {
    const toggle = document.getElementById('nav-toggle');
    const menu = document.getElementById('nav-menu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('open');
      toggle.classList.toggle('active');
      toggle.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close menu when a nav link is clicked
    menu.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        menu.classList.remove('open');
        toggle.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ===========================================
     6. SCROLL REVEAL (Intersection Observer)
     =========================================== */
  function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    if (!reveals.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            // Stagger the animation for sibling elements
            const siblings = entry.target.parentElement
              ? Array.from(entry.target.parentElement.children).filter((c) =>
                  c.classList.contains('reveal')
                )
              : [];
            const idx = siblings.indexOf(entry.target);
            const delay = idx >= 0 ? idx * 100 : 0;

            setTimeout(() => {
              entry.target.classList.add('active');
            }, delay);

            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    reveals.forEach((el) => observer.observe(el));
  }

  /* ===========================================
     7. COUNTER ANIMATION
     =========================================== */
  function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    if (!counters.length) return;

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

    counters.forEach((el) => observer.observe(el));
  }

  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1500;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  /* ===========================================
     8. SMOOTH SCROLL
     =========================================== */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (!target) return;

        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  /* ===========================================
     9. ACTIVE NAV LINK TRACKING
     =========================================== */
  function initActiveNavTracking() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { threshold: 0.3, rootMargin: '-80px 0px -50% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ===========================================
     10. CONTACT FORM
     =========================================== */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const message = document.getElementById('form-message').value.trim();

      if (!name || !email || !message) return;

      // Fall back to mailto since no Formspree endpoint is configured
      const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
      );
      window.location.href = `mailto:vipin.arramsetty@gmail.com?subject=${subject}&body=${body}`;

      // Show a quick visual feedback
      const btn = document.getElementById('form-submit');
      const originalHTML = btn.innerHTML;
      btn.innerHTML = '<i class="fa-solid fa-check"></i> Opening Mail Client...';
      btn.disabled = true;

      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.disabled = false;
        form.reset();
      }, 3000);
    });
  }

  /* ===========================================
     UTILITY: Debounce
     =========================================== */
  function debounce(fn, delay) {
    let timer;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  }
})();
