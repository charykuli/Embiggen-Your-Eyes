/* ═══════════════════════════════════════════
   SPACE EXPLORER — main.js
   Shared across all pages
═══════════════════════════════════════════ */

// ── Stars Generator ──────────────────────
function generateStars(containerId, count = 150) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const fragment = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    const size = Math.random() * 2.5 + 0.5;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const opacity = Math.random() * 0.8 + 0.2;
    const delay = Math.random() * 4;
    const duration = Math.random() * 3 + 2;

    star.style.cssText = `
      position: absolute;
      left: ${x}%;
      top: ${y}%;
      width: ${size}px;
      height: ${size}px;
      border-radius: 50%;
      background: white;
      opacity: ${opacity};
      animation: twinkle ${duration}s ${delay}s ease-in-out infinite alternate;
    `;
    fragment.appendChild(star);
  }
  container.appendChild(fragment);
}

// Twinkle keyframes
const styleEl = document.createElement('style');
styleEl.textContent = `
  @keyframes twinkle {
    from { opacity: var(--op, .2); transform: scale(1); }
    to   { opacity: 1; transform: scale(1.4); }
  }
`;
document.head.appendChild(styleEl);

// Init stars on all layers
generateStars('starsLayer', 180);
generateStars('starsLayer2', 120);

// ── Navbar scroll effect ─────────────────
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}

// ── Burger menu ──────────────────────────
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
if (burger && navLinks) {
  burger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  // Close on link click
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// ── Intersection Observer animations ─────
const observerOpts = { threshold: 0.1, rootMargin: '0px 0px -40px 0px' };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOpts);

// Animate cards on scroll
document.querySelectorAll('.feat-card, .mission-card, .disc-card, .goal-card, .mission-mini-card').forEach((el, i) => {
  el.style.cssText += `
    opacity: 0;
    transform: translateY(30px);
    transition: opacity .6s ${i * 0.08}s ease, transform .6s ${i * 0.08}s ease;
  `;
  observer.observe(el);
});
