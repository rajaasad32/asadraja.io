/**
 * Assad Raja Portfolio — Main JavaScript
 * Handles navigation, scroll effects, particles, slider, FAQ, and form
 */

(function () {
  'use strict';

  // ─── Navbar ───────────────────────────────────────────────
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  function handleNavScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  function setActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  navToggle?.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navToggle?.classList.remove('active');
      navToggle?.setAttribute('aria-expanded', 'false');
      navMenu?.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  window.addEventListener('scroll', () => {
    handleNavScroll();
    setActiveNavLink();
  }, { passive: true });

  handleNavScroll();

  // ─── Scroll Reveal ────────────────────────────────────────
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // ─── Skill Bars ───────────────────────────────────────────
  const skillCards = document.querySelectorAll('.skill-card');

  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          skillObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  skillCards.forEach((card) => skillObserver.observe(card));

  // ─── Particles Background ─────────────────────────────────
  const canvas = document.getElementById('particles-canvas');

  if (canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;
    let mouseX = 0;
    let mouseY = 0;

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function createParticles() {
      const count = Math.min(Math.floor((canvas.width * canvas.height) / 15000), 80);
      particles = [];

      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 1.5 + 0.5,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          opacity: Math.random() * 0.4 + 0.1,
        });
      }
    }

    function drawParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(59, 130, 246, ${p.opacity})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(59, 130, 246, ${0.06 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      animationId = requestAnimationFrame(drawParticles);
    }

    resizeCanvas();
    createParticles();
    drawParticles();

    window.addEventListener('resize', () => {
      resizeCanvas();
      createParticles();
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        cancelAnimationFrame(animationId);
      } else {
        drawParticles();
      }
    });
  }

  // ─── Testimonial Slider ───────────────────────────────────
  const track = document.getElementById('testimonial-track');
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.getElementById('testimonial-prev');
  const nextBtn = document.getElementById('testimonial-next');
  const dotsContainer = document.getElementById('testimonial-dots');

  if (track && slides.length) {
    let currentSlide = 0;
    let autoplayInterval;

    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = `testimonial-dot${i === 0 ? ' active' : ''}`;
      dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer?.appendChild(dot);
    });

    const dots = dotsContainer?.querySelectorAll('.testimonial-dot');

    function goToSlide(index) {
      currentSlide = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${currentSlide * 100}%)`;

      dots?.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
      });
    }

    function startAutoplay() {
      autoplayInterval = setInterval(() => {
        goToSlide(currentSlide + 1);
      }, 6000);
    }

    function resetAutoplay() {
      clearInterval(autoplayInterval);
      startAutoplay();
    }

    prevBtn?.addEventListener('click', () => {
      goToSlide(currentSlide - 1);
      resetAutoplay();
    });

    nextBtn?.addEventListener('click', () => {
      goToSlide(currentSlide + 1);
      resetAutoplay();
    });

    startAutoplay();
  }

  // ─── FAQ Accordion ────────────────────────────────────────
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach((item) => {
    const question = item.querySelector('.faq-question');

    question?.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      faqItems.forEach((i) => {
        i.classList.remove('active');
        i.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
      });

      if (!isActive) {
        item.classList.add('active');
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ─── Contact Form ─────────────────────────────────────────
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const FORM_ENDPOINT = 'https://formsubmit.co/ajax/rajaassad32@gmail.com';
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function clearFormErrors() {
    contactForm?.querySelectorAll('.form-group.is-invalid').forEach((group) => {
      group.classList.remove('is-invalid');
    });
  }

  function setFormStatus(message, type) {
    if (!formStatus) return;
    formStatus.textContent = message;
    formStatus.className = `form-status${type ? ` is-${type}` : ''}`;
  }

  function validateContactForm(form) {
    clearFormErrors();
    let isValid = true;

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    if (name.length < 2) {
      form.querySelector('#name')?.closest('.form-group')?.classList.add('is-invalid');
      isValid = false;
    }

    if (!EMAIL_REGEX.test(email)) {
      form.querySelector('#email')?.closest('.form-group')?.classList.add('is-invalid');
      isValid = false;
    }

    if (!subject) {
      form.querySelector('#subject')?.closest('.form-group')?.classList.add('is-invalid');
      isValid = false;
    }

    if (message.length < 10) {
      form.querySelector('#message')?.closest('.form-group')?.classList.add('is-invalid');
      isValid = false;
    }

    if (!isValid) {
      setFormStatus('Please fill in all required fields correctly.', 'error');
    }

    return isValid;
  }

  contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (contactForm.dataset.submitting === 'true') return;

    setFormStatus('', '');

    if (!validateContactForm(contactForm)) return;

    const btn = document.getElementById('contact-submit');
    const originalHTML = btn.innerHTML;

    contactForm.dataset.submitting = 'true';
    btn.disabled = true;
    btn.innerHTML = 'Sending...';

    const budgetSelect = contactForm.budget;
    const budgetLabel = budgetSelect.options[budgetSelect.selectedIndex]?.text || 'Not specified';

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: contactForm.name.value.trim(),
          email: contactForm.email.value.trim(),
          subject: contactForm.subject.value.trim(),
          budget: budgetLabel,
          message: contactForm.message.value.trim(),
          _subject: `Portfolio Contact: ${contactForm.subject.value.trim()}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(data.message || 'Failed to send message');
      }

      setFormStatus('Thank you! Your message has been sent successfully. I\'ll get back to you soon.', 'success');
      contactForm.reset();
    } catch (error) {
      setFormStatus('Something went wrong. Please try again or email me directly at rajaassad32@gmail.com.', 'error');
    } finally {
      contactForm.dataset.submitting = 'false';
      btn.disabled = false;
      btn.innerHTML = originalHTML;
    }
  });

  // ─── Smooth scroll for anchor links ───────────────────────
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

})();
