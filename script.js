// Robinsons Garage Ltd — interactions

// Intro overlay
window.addEventListener('load', () => {
  const intro = document.querySelector('.intro');
  if (intro) setTimeout(() => intro.classList.add('hide'), 1300);
});

// Nav scroll state
const nav = document.querySelector('.nav');
if (nav) {
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// Mobile menu
const toggle = document.querySelector('.nav-toggle');
if (toggle) {
  toggle.addEventListener('click', () => {
    const links = document.querySelector('.nav-links');
    if (!links) return;
    const open = links.style.display === 'flex';
    links.style.display = open ? 'none' : 'flex';
    links.style.flexDirection = 'column';
    links.style.position = 'absolute';
    links.style.top = '100%';
    links.style.right = '24px';
    links.style.background = 'rgba(20,22,26,0.97)';
    links.style.padding = '18px 26px';
    links.style.borderRadius = '4px';
    links.style.gap = '16px';
  });
}

// Hero rotation
const slides = document.querySelectorAll('.hero-slide');
if (slides.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let i = 0;
  setInterval(() => {
    slides[i].classList.remove('active');
    i = (i + 1) % slides.length;
    slides[i].classList.add('active');
  }, 6000);
}

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Footer year
document.querySelectorAll('.js-year').forEach(el => el.textContent = new Date().getFullYear());
