/* Jacqueline A. Williams — Author Website JS */

// ---------- Sticky nav ----------
const header = document.getElementById('site-header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 20);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ---------- Mobile nav toggle ----------
const navToggle = document.getElementById('nav-toggle');
const navLinks  = document.getElementById('nav-links');

navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.classList.toggle('open', open);
  navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});

// Close mobile nav on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-label', 'Open menu');
  });
});

// ---------- Scroll-reveal animations ----------
if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const observer = new IntersectionObserver(
    (entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } }),
    { threshold: 0.12 }
  );

  document.querySelectorAll(
    '.book-card, .blog-card, .about-content, .about-image-wrap, .contact-info, .newsletter-card, .section-header'
  ).forEach((el, i) => {
    el.classList.add('fade-in');
    el.style.transitionDelay = `${(i % 4) * 0.08}s`;
    observer.observe(el);
  });
}

// ---------- Newsletter form ----------
const form    = document.getElementById('newsletter-form');
const success = document.getElementById('form-success');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name  = form.querySelector('#nl-name').value.trim();
  const email = form.querySelector('#nl-email').value.trim();

  if (!name || !email) return;

  // Simulate submission (replace with real API call)
  form.style.display = 'none';
  success.hidden = false;
  success.querySelector('p').textContent = `Thank you, ${name}! You're now part of the circle. ✨`;
});

// ---------- Singing avatar ----------
const avatarToggle = document.getElementById('avatar-toggle');
const avatarStage  = document.getElementById('avatar-stage');

if (avatarToggle && avatarStage) {
  avatarToggle.addEventListener('click', () => {
    const singing = avatarStage.classList.toggle('singing');
    avatarToggle.setAttribute('aria-pressed', String(singing));
    avatarToggle.querySelector('.avatar-btn-icon').innerHTML = singing ? '&#9646;&#9646;' : '&#9654;';
    avatarToggle.querySelector('.avatar-btn-text').textContent = singing ? 'Pause' : 'Play Welcome';
  });
}

// ---------- Footer year ----------
const yearEl = document.getElementById('footer-year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
