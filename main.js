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

// ---------- Phone accordion for "The Tails of Ms. Rez Beard" ----------
// Built from the .card posts above so there is only one place to edit. Shown on phones only (CSS).
(function () {
  const stack = document.getElementById('stack');
  const cards = document.querySelectorAll('.logs__scroller .card');
  if (!stack || !cards.length) return;
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
  const items = [];

  function setOpen(target) {
    items.forEach((it) => {
      const open = it === target;
      it.classList.toggle('is-open', open);
      it.head.setAttribute('aria-expanded', String(open));
    });
  }

  cards.forEach((card, i) => {
    const src = card.querySelector('img');
    const link = card.querySelector('a');
    const item = el('article', 'stack__item stack__item--' + (i % 3));
    item.style.setProperty('--far', cards.length - 1 - i);
    item.style.zIndex = i + 1;

    const head = el('button', 'stack__head');
    head.type = 'button';
    head.id = 'stackHead' + i;
    head.setAttribute('aria-controls', 'stackPanel' + i);
    head.setAttribute('aria-expanded', 'false');
    head.appendChild(el('span', 'stack__title', card.querySelector('h3').textContent));
    head.appendChild(el('span', 'stack__chev'));

    const panel = el('div', 'stack__panel');
    panel.id = 'stackPanel' + i;
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-labelledby', head.id);
    const inner = el('a', 'stack__inner');
    inner.href = link.getAttribute('href');
    inner.setAttribute('aria-label', 'Read the post: ' + card.querySelector('h3').textContent);
    const img = el('img');
    img.src = src.getAttribute('src'); img.alt = src.alt; img.loading = 'lazy';
    img.style.objectPosition = src.style.objectPosition;
    inner.appendChild(img);
    inner.appendChild(el('p', 'stack__text', card.querySelector('p').textContent));
    const foot = el('div', 'stack__foot');
    foot.appendChild(el('time', '', card.querySelector('time').textContent));
    inner.appendChild(foot);
    panel.appendChild(inner);

    item.appendChild(head); item.appendChild(panel);
    item.head = head;
    // closed card: open it. Already-open card: go to that post.
    head.addEventListener('click', () => {
      if (item.classList.contains('is-open')) window.location.href = link.getAttribute('href');
      else setOpen(item);
    });
    stack.appendChild(item);
    items.push(item);
  });

  setOpen(items[0]);
  document.querySelector('.logs').classList.add('has-stack');
})();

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
