/**
 * DOÇURA A DOIS — App Principal
 * js/app.js
 */

import { initCart } from './cart.js';
import { initCarousel } from './carousel.js';
import { initCatalog } from './catalog.js';
import { initWhatsApp } from './whatsapp.js';
import { showToast } from './utils.js';

// ── Header Scroll Effect ──────────────────────
function initHeaderScroll() {
  const header = document.getElementById('header');
  if (!header) return;
  const update = () => header.classList.toggle('scrolled', window.scrollY > 60);
  window.addEventListener('scroll', update, { passive: true });
  update();
}

// ── Scroll Spy (nav links ativos) ────────────
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-45% 0px -45% 0px' }
  );

  sections.forEach(s => observer.observe(s));
}

// ── IntersectionObserver Global (reveal) ──────
function initRevealObserver() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
  );

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    observer.observe(el);
  });
}

// ── Menu Mobile ───────────────────────────────
function initMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', isOpen);
  });

  nav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', (e) => {
    if (!toggle.contains(e.target) && !nav.contains(e.target)) {
      nav.classList.remove('open');
      toggle.classList.remove('open');
    }
  });
}

// ── Scroll Parallax ───────────────────────────
function initParallax() {
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        document.querySelectorAll('.bg-shape').forEach((shape, i) => {
          const speed = 0.04 + i * 0.025;
          shape.style.transform = `translateY(${scrollY * speed}px)`;
        });
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

// ── Smooth Scroll para links âncora ──────────
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ── Lucide Icons ──────────────────────────────
function initIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// ── Inicialização Principal ───────────────────
document.addEventListener('DOMContentLoaded', () => {
  initIcons();      // Lucide — deve ser chamado primeiro (HTML estático)
  initCart();
  initCarousel();
  initCatalog();
  initWhatsApp();
  initHeaderScroll();
  initScrollSpy();
  initRevealObserver();
  initMobileMenu();
  initParallax();
  initSmoothScroll();

  console.log('🍰 Doçura a Dois — App iniciado com sucesso!');
});

export { showToast };
