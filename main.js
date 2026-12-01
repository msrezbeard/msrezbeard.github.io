// Ms. Rez Beard — small bits of behavior. No libraries needed.

// ---------- Mobile treasure-chest menu ----------
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('siteNav');

function setMenu(open) {
  nav.classList.toggle('is-open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
document.addEventListener('click', (e) => {
  if (!nav.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false);
});

// ---------- Pig pops up when the social section scrolls into view ----------
const social = document.querySelector('.social');
if ('IntersectionObserver' in window) {
  new IntersectionObserver((entries, obs) => {
    entries.forEach((en) => { if (en.isIntersecting) { social.classList.add('is-in'); obs.disconnect(); } });
  }, { threshold: 0.35 }).observe(social);
} else {
  social.classList.add('is-in');
}

// ---------- Contact form (Formspree) ----------
const form = document.getElementById('contactForm');
const statusEl = document.getElementById('formStatus');
const sendBtn = form.querySelector('.send');

form.addEventListener('submit', async (e) => {
  // If the form ID hasn't been filled in yet, say so instead of failing silently.
  if (form.action.includes('YOUR_FORM_ID')) {
    e.preventDefault();
    statusEl.className = 'form__status is-error';
    statusEl.textContent = 'Form not connected yet. Add your Formspree ID in index.html.';
    return;
  }
  e.preventDefault();
  sendBtn.disabled = true;
  statusEl.className = 'form__status';
  statusEl.textContent = 'Sending your bottle…';
  try {
    const res = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });
    if (res.ok) {
      form.reset();
      statusEl.textContent = 'Message received! Rez will be in touch soon.';
    } else {
      throw new Error('bad response');
    }
  } catch (err) {
    statusEl.className = 'form__status is-error';
    statusEl.textContent = 'Something went wrong. Please try again in a moment.';
  } finally {
    sendBtn.disabled = false;
  }
});
