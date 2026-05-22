// Fette Henne – script.js

// ── NAV ─────────────────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ── MOBILE NAV ───────────────────────────────
const toggle = document.getElementById('navToggle');
const links  = document.getElementById('navLinks');

function closeNav() {
  links.classList.remove('open');
  const s = toggle.querySelectorAll('span');
  s[0].style.transform = '';
  s[1].style.opacity = '1';
  s[2].style.transform = '';
  document.body.style.overflow = '';
}

toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  const s = toggle.querySelectorAll('span');
  if (open) {
    s[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    s[1].style.opacity = '0';
    s[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    document.body.style.overflow = 'hidden';
  } else { closeNav(); }
});

links.querySelectorAll('a').forEach(a => a.addEventListener('click', closeNav));

// ── SCROLL REVEAL ────────────────────────────
const obs = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 65);
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

// ── KARTE TABS ───────────────────────────────
document.querySelectorAll('.ktab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.ktab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.karte-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    const panel = document.getElementById('tab-' + tab.dataset.tab);
    if (panel) {
      panel.classList.add('active');
      panel.querySelectorAll('.reveal:not(.visible)').forEach((el, i) => {
        setTimeout(() => el.classList.add('visible'), i * 55);
      });
    }
  });
});