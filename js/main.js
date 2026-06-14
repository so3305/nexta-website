/* ===================================================
   NEXTA Inc. — main.js
   =================================================== */

const header    = document.getElementById('header');
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('nav-menu');

/* ---- Header scroll behavior ---- */
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ---- Mobile menu toggle ---- */
hamburger.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  hamburger.classList.toggle('active', isOpen);
  hamburger.setAttribute('aria-label', isOpen ? 'メニューを閉じる' : 'メニューを開く');
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-label', 'メニューを開く');
  });
});

/* ---- Scroll-reveal animations ---- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' });

document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right')
  .forEach(el => revealObserver.observe(el));

/* ---- Counter animation ---- */
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el     = entry.target;
    const target = parseInt(el.dataset.target, 10);
    const duration = 1600;
    const frameMs  = 16;
    const steps    = duration / frameMs;
    let current = 0;

    const tick = setInterval(() => {
      current += target / steps;
      if (current >= target) {
        current = target;
        clearInterval(tick);
      }
      el.textContent = Math.floor(current).toLocaleString();
    }, frameMs);

    countObserver.unobserve(el);
  });
}, { threshold: 0.6 });

document.querySelectorAll('.count')
  .forEach(el => countObserver.observe(el));

/* ---- Active nav link on scroll ---- */
const sections = document.querySelectorAll('section[id]');

const activeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const id   = entry.target.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    if (link) link.classList.add('active');
  });
}, { threshold: 0.4 });

sections.forEach(s => activeObserver.observe(s));
