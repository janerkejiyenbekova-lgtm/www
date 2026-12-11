const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

menuToggle.addEventListener('click', () => {
  nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', nav.classList.contains('open'));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

// Smooth reveal for content blocks
const revealItems = document.querySelectorAll('.service-card, .project, .about-copy, .contact-form');
revealItems.forEach(item => {
  item.style.opacity = '0';
  item.style.transform = 'translateY(22px)';
  item.style.transition = 'opacity .7s ease, transform .7s ease';
});
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealItems.forEach(item => revealObserver.observe(item));

// Animate statistics once they enter the screen
const counters = document.querySelectorAll('[data-count]');
let countersStarted = false;
const counterObserver = new IntersectionObserver(entries => {
  if (entries.some(entry => entry.isIntersecting) && !countersStarted) {
    countersStarted = true;
    counters.forEach(counter => {
      const target = Number(counter.dataset.count);
      const start = performance.now();
      const duration = 1300;
      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        counter.textContent = Math.round(target * eased) + '+';
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
    counterObserver.disconnect();
  }
}, { threshold: 0.5 });
const stats = document.querySelector('.stats');
if (stats) counterObserver.observe(stats);

// Demo contact form interaction
const form = document.getElementById('contactForm');
const toast = document.getElementById('toast');
const formNote = document.getElementById('formNote');
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const name = String(data.get('name')).trim();
  formNote.textContent = `Rahmat, ${name}! Demo xabaringiz qabul qilindi. Haqiqiy yuborish uchun formani backend yoki Telegram botga ulang.`;
  toast.classList.add('show');
  form.reset();
  window.setTimeout(() => toast.classList.remove('show'), 3200);
});

// Small pointer parallax on the hero orb (desktop only)
const art = document.querySelector('.hero-art');
const orb = document.querySelector('.orb-main');
if (art && orb && window.matchMedia('(pointer:fine)').matches) {
  art.addEventListener('mousemove', event => {
    const rect = art.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    orb.style.marginLeft = `${x * 18}px`;
    orb.style.marginTop = `${y * 18}px`;
  });
  art.addEventListener('mouseleave', () => {
    orb.style.marginLeft = '0';
    orb.style.marginTop = '0';
  });
}
