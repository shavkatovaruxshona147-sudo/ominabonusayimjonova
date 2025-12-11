const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
const topbar = document.querySelector('.topbar');
const form = document.getElementById('contact-form');
const BOT_TOKEN = '8412833300:AAFnnCtcpsk8iFI-Daf2LmPyGw-Hjw-HR0A';
const CHAT_ID = '7015752142';

navToggle.addEventListener('click', () => {
  nav.classList.toggle('is-open');
  const isOpen = nav.classList.contains('is-open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

// Close menu on link click (mobile)
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Form -> Telegram bot
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    if (!name || !email || !message) return;

    const text = [
      'Yangi xabar (portfolio):',
      `Ism: ${name}`,
      `Email: ${email}`,
      `Xabar: ${message}`
    ].join('\n');

    btn.disabled = true;
    btn.textContent = 'Yuborilmoqda...';

    try {
      const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: CHAT_ID, text })
      });
      if (!res.ok) throw new Error('Telegram xatosi');
      btn.textContent = 'Yuborildi ✅';
      form.reset();
    } catch (err) {
      btn.textContent = 'Qayta urinib ko‘ring';
      alert('Xabar yuborilmadi. Internetni tekshiring yoki keyinroq urinib ko‘ring.');
    } finally {
      setTimeout(() => {
        btn.disabled = false;
        btn.textContent = 'Xabar yuborish';
      }, 1800);
    }
  });
}

// Sticky topbar
const handleSticky = () => {
  if (window.scrollY > 40) {
    topbar.classList.add('is-sticky');
  } else {
    topbar.classList.remove('is-sticky');
  }
};
window.addEventListener('scroll', handleSticky);
handleSticky();

// Scroll reveal animations
const revealEls = document.querySelectorAll('.section, .project-card, .skill-card, .contact-form, .glass-card');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

revealEls.forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

// Button hover ripple effect
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('pointermove', e => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    btn.style.setProperty('--x', `${x}px`);
    btn.style.setProperty('--y', `${y}px`);
  });
});

