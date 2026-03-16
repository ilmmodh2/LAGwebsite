/* ============================================================
   LAG CONSTRUCTION — script.js
   Premium Dark Construction Website — Full Rebuild
   ============================================================ */

'use strict';

/* ─── Reduced Motion Check ───────────────────────────────── */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ─── DOM References ─────────────────────────────────────── */
const navbar        = document.getElementById('navbar');
const hamburger     = document.getElementById('hamburger');
const navLinks      = document.getElementById('nav-links');
const mobileOverlay = document.getElementById('mobile-overlay');
const scrollProgress = document.getElementById('scroll-progress');
const floatBtn      = document.getElementById('float-btn');
const inquiryForm   = document.getElementById('inquiry-form');
const formSuccess   = document.getElementById('form-success');

/* ─── Scroll Progress Bar ────────────────────────────────── */
function updateScrollProgress() {
  const scrollTop  = window.scrollY;
  const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
  const progress   = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = progress + '%';
}

/* ─── Navbar Scroll Behaviour ────────────────────────────── */
function updateNavbar() {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}

/* ─── Floating CTA Button ────────────────────────────────── */
function updateFloatBtn() {
  floatBtn.classList.toggle('visible', window.scrollY > 500);
}

/* ─── Combined Scroll Handler ────────────────────────────── */
function onScroll() {
  updateScrollProgress();
  updateNavbar();
  updateFloatBtn();
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll(); // run once on load

/* ─── Mobile Menu ────────────────────────────────────────── */
function openMenu() {
  navLinks.classList.add('open');
  hamburger.classList.add('open');
  mobileOverlay.classList.add('active');
  mobileOverlay.removeAttribute('aria-hidden');
  hamburger.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  navLinks.classList.remove('open');
  hamburger.classList.remove('open');
  mobileOverlay.classList.remove('active');
  mobileOverlay.setAttribute('aria-hidden', 'true');
  hamburger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
  navLinks.classList.contains('open') ? closeMenu() : openMenu();
});
mobileOverlay.addEventListener('click', closeMenu);
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', closeMenu);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && navLinks.classList.contains('open')) closeMenu();
});

/* ─── Smooth Scroll for Anchor Links ────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const navHeight = parseInt(
      getComputedStyle(document.documentElement).getPropertyValue('--nav-height')
    ) || 80;
    const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
    window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
});

/* ─── Scroll Reveal (IntersectionObserver) ───────────────── */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));

/* Stagger cards */
document.querySelectorAll('.stat-item[data-reveal]').forEach((el, i) => {
  el.style.transitionDelay = (0.08 * i) + 's';
});
document.querySelectorAll('.service-card[data-reveal]').forEach((el, i) => {
  el.style.transitionDelay = (0.14 * i) + 's';
});
document.querySelectorAll('.testimonial-card[data-reveal]').forEach((el, i) => {
  el.style.transitionDelay = (0.10 * i) + 's';
});
document.querySelectorAll('.gallery-item[data-reveal]').forEach((el, i) => {
  el.style.transitionDelay = (0.06 * i) + 's';
});

/* ─── Stats Count-Up ─────────────────────────────────────── */
function countUp(el, target, suffix, duration) {
  const start = performance.now();

  function tick(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target) + (suffix || '');
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || '';
      if (!isNaN(target)) countUp(el, target, suffix, prefersReducedMotion ? 1 : 1600);
      statsObserver.unobserve(el);
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll('.stat-number[data-target]').forEach(el => statsObserver.observe(el));

/* ─── Hero Text "Construction Build" Animation ──────────── */
(function initHeroTextAnimation() {
  const headline = document.querySelector('.hero-headline');
  if (!headline) return;

  // Make full text accessible to screen readers before we split it
  headline.setAttribute('aria-label', headline.textContent.replace(/\s+/g, ' ').trim());

  // If reduced motion: just show text and bail
  if (prefersReducedMotion) {
    headline.querySelectorAll('.hl').forEach(line => {
      line.style.opacity = '1';
    });
    return;
  }

  /**
   * Splits a .hl line's text content into individual .letter spans,
   * preserving child elements (e.g. <em class="gold-em">).
   * Returns the array of letter spans created.
   */
  function splitLine(lineEl) {
    const nodes = Array.from(lineEl.childNodes);
    lineEl.innerHTML = '';
    const letters = [];

    nodes.forEach(node => {
      if (node.nodeType === Node.TEXT_NODE) {
        [...node.textContent].forEach(char => {
          if (char === ' ') {
            lineEl.appendChild(document.createTextNode('\u00A0'));
          } else {
            const span = document.createElement('span');
            span.className = 'letter';
            span.setAttribute('aria-hidden', 'true');
            span.textContent = char;
            lineEl.appendChild(span);
            letters.push(span);
          }
        });
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        // Preserve wrapper element (e.g. <em>) and split its text inside
        const wrapper = node.cloneNode(false);
        [...node.textContent].forEach(char => {
          if (char === ' ') {
            wrapper.appendChild(document.createTextNode('\u00A0'));
          } else {
            const span = document.createElement('span');
            span.className = 'letter';
            span.setAttribute('aria-hidden', 'true');
            span.textContent = char;
            wrapper.appendChild(span);
            letters.push(span);
          }
        });
        lineEl.appendChild(wrapper);
      }
    });

    return letters;
  }

  // Split all lines and collect letters with their line index
  const lines = headline.querySelectorAll('.hl');
  const allLetters = [];
  const lineLengths = [];

  lines.forEach(line => {
    const letters = splitLine(line);
    lineLengths.push(letters.length);
    allLetters.push(...letters);
  });

  // Assign staggered animation delays
  const STAGGER       = 44;   // ms between each letter
  const LINE_PAUSE    = 100;  // extra pause at start of each new line
  const INITIAL_DELAY = 360;  // ms before the first letter drops

  let delay = INITIAL_DELAY;
  let idx = 0;

  lineLengths.forEach((count, lineIdx) => {
    if (lineIdx > 0) delay += LINE_PAUSE; // breathe between lines
    for (let i = 0; i < count; i++) {
      allLetters[idx].style.animationDelay = delay + 'ms';
      delay += STAGGER;
      idx++;
    }
  });

  // Kick off — add .play on next paint
  requestAnimationFrame(() => {
    allLetters.forEach(letter => letter.classList.add('play'));
  });
})();

/* ─── Hero Cursor Parallax & Glow ───────────────────────── */
(function initHeroCursor() {
  if (prefersReducedMotion) return;

  const hero         = document.querySelector('.hero');
  const heroGlow     = document.getElementById('hero-glow');
  const parallaxEls  = hero.querySelectorAll('[data-parallax]');

  if (!hero || !heroGlow) return;

  // Lerp glow position for smooth trailing effect
  let targetX = window.innerWidth  / 2;
  let targetY = window.innerHeight / 2;
  let currentX = targetX;
  let currentY = targetY;
  let isHovering = false;

  function lerp(a, b, t) { return a + (b - a) * t; }

  function animateGlow() {
    currentX = lerp(currentX, targetX, 0.08);
    currentY = lerp(currentY, targetY, 0.08);
    heroGlow.style.left = currentX + 'px';
    heroGlow.style.top  = currentY + 'px';
    requestAnimationFrame(animateGlow);
  }
  requestAnimationFrame(animateGlow);

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const cx = rect.width  / 2;
    const cy = rect.height / 2;

    // Normalised offset from center (-1 to +1)
    const dx = (e.clientX - rect.left - cx) / cx;
    const dy = (e.clientY - rect.top  - cy) / cy;

    // Update glow target position
    targetX = e.clientX - rect.left;
    targetY = e.clientY - rect.top;

    // Parallax each element at its own depth
    parallaxEls.forEach(el => {
      const depth  = parseFloat(el.dataset.parallax || 0);
      const moveX  = dx * depth * 28;
      const moveY  = dy * depth * 18;
      el.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
  });

  // Smoothly return to origin on mouse leave
  hero.addEventListener('mouseleave', () => {
    parallaxEls.forEach(el => {
      el.style.transition = 'transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
      el.style.transform  = 'translate(0, 0)';
    });
    // Reset glow to center
    targetX = hero.getBoundingClientRect().width  / 2;
    targetY = hero.getBoundingClientRect().height / 2;
  });

  hero.addEventListener('mouseenter', () => {
    parallaxEls.forEach(el => {
      el.style.transition = 'transform 0.12s linear';
    });
  });
})();

/* ─── Nav Active Section (aria-current) ─────────────────── */
(function initNavActive() {
  const sections    = document.querySelectorAll('section[id]');
  const navLinkEls  = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinkEls.forEach(link => {
          const isActive = link.getAttribute('href') === '#' + id;
          link.setAttribute('aria-current', isActive ? 'page' : 'false');
        });
      });
    },
    { threshold: 0.35, rootMargin: '-70px 0px 0px 0px' }
  );

  sections.forEach(s => observer.observe(s));
})();

/* ─── Blueprint Art Glow on Scroll ──────────────────────── */
(function initBlueprintGlow() {
  const about = document.querySelector('.about');
  const art   = document.querySelector('.blueprint-art');
  if (!about || !art) return;

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          art.style.boxShadow =
            '0 0 0 1px rgba(100,160,255,0.12), ' +
            '0 0 80px rgba(100,160,255,0.10), ' +
            'inset 0 0 60px rgba(0,0,30,0.5)';
          obs.unobserve(about);
        }
      });
    },
    { threshold: 0.3 }
  );
  obs.observe(about);
})();

/* ─── Form Validation & Submission ──────────────────────── */
if (inquiryForm) {
  const fields = {
    'full-name': {
      errorId: 'err-name',
      validate(v) {
        if (!v)          return 'Full name is required.';
        if (v.length < 2) return 'Please enter your full name.';
        return null;
      }
    },
    phone: {
      errorId: 'err-phone',
      validate(v) {
        if (!v) return 'Phone number is required.';
        const stripped = v.replace(/[\s\-().+]/g, '');
        if (!/^\d{7,15}$/.test(stripped)) return 'Please enter a valid phone number.';
        return null;
      }
    },
    email: {
      errorId: 'err-email',
      validate(v) {
        if (!v) return 'Email address is required.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Please enter a valid email address.';
        return null;
      }
    },
    'project-type': {
      errorId: 'err-type',
      validate(v) {
        if (!v) return 'Please select a project type.';
        return null;
      }
    },
    timeline: {
      errorId: 'err-timeline',
      validate(v) {
        if (!v) return 'Please select a project timeline.';
        return null;
      }
    },
    description: {
      errorId: 'err-desc',
      validate(v) {
        if (!v)           return 'Please describe your project.';
        if (v.length < 10) return 'Please provide at least 10 characters.';
        return null;
      }
    }
  };

  function showError(id, msg) {
    const input = document.getElementById(id);
    const errEl = document.getElementById(fields[id].errorId);
    if (input) input.classList.add('error');
    if (errEl) errEl.textContent = msg;
  }

  function clearError(id) {
    const input = document.getElementById(id);
    const errEl = document.getElementById(fields[id].errorId);
    if (input) input.classList.remove('error');
    if (errEl) errEl.textContent = '';
  }

  // Blur + live clear
  Object.keys(fields).forEach(id => {
    const input = document.getElementById(id);
    if (!input) return;

    input.addEventListener('blur', () => {
      const err = fields[id].validate(input.value.trim());
      err ? showError(id, err) : clearError(id);
    });

    input.addEventListener('input', () => {
      if (input.classList.contains('error')) {
        const err = fields[id].validate(input.value.trim());
        if (!err) clearError(id);
      }
    });
  });

  inquiryForm.addEventListener('submit', function (e) {
    e.preventDefault();

    let hasErrors = false;
    Object.keys(fields).forEach(id => {
      const input = document.getElementById(id);
      if (!input) return;
      const err = fields[id].validate(input.value.trim());
      err ? (showError(id, err), hasErrors = true) : clearError(id);
    });

    if (hasErrors) {
      const firstErr = inquiryForm.querySelector('.error');
      if (firstErr) {
        const navH = parseInt(
          getComputedStyle(document.documentElement).getPropertyValue('--nav-height')
        ) || 80;
        window.scrollTo({
          top: firstErr.getBoundingClientRect().top + window.scrollY - navH - 24,
          behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });
        firstErr.focus();
      }
      return;
    }

    // Show loading state
    const submitBtn = inquiryForm.querySelector('.btn-submit');
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    // Simulate async — replace setTimeout with a real fetch() call
    setTimeout(() => {
      inquiryForm.setAttribute('hidden', '');
      formSuccess.removeAttribute('hidden');
      formSuccess.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'center'
      });
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
    }, 1200);
  });
}

/* ─── Init on Load ───────────────────────────────────────── */
window.addEventListener('load', () => {
  onScroll();
});
