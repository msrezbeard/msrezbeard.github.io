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

// ---------- Shared bits for the blog ----------
function fmtDate(iso) {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00Z');
  return isNaN(d) ? '' : d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}
function makeEl(tag, cls, text) { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }

// ---------- Pig pops up when the social section scrolls into view ----------
const social = document.querySelector('.social');
if (!social) {
  /* not the homepage */
} else if ('IntersectionObserver' in window) {
  new IntersectionObserver((entries, obs) => {
    entries.forEach((en) => { if (en.isIntersecting) { social.classList.add('is-in'); obs.disconnect(); } });
  }, { threshold: 0.35 }).observe(social);
} else {
  social.classList.add('is-in');
}

// Builds the stacked, tappable cards (used on the home page and under each post).
function buildStack(stack, posts, prefix) {
  const el = makeEl;
  const items = [];

  function setOpen(target) {
    items.forEach((it) => {
      const open = it === target;
      it.classList.toggle('is-open', open);
      it.head.setAttribute('aria-expanded', String(open));
    });
  }

  posts.forEach((p, i) => {
    const item = el('article', 'stack__item stack__item--' + (i % 3) + (p.href ? '' : ' no-link'));
    item.style.setProperty('--far', posts.length - 1 - i);
    item.style.zIndex = i + 1;

    const head = el('button', 'stack__head');
    head.type = 'button';
    head.id = prefix + 'Head' + i;
    head.setAttribute('aria-controls', prefix + 'Panel' + i);
    head.setAttribute('aria-expanded', 'false');
    head.appendChild(el('span', 'stack__title', p.title));
    head.appendChild(el('span', 'stack__chev'));

    const panel = el('div', 'stack__panel');
    panel.id = prefix + 'Panel' + i;
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-labelledby', head.id);
    const inner = el(p.href ? 'a' : 'div', 'stack__inner');
    if (p.href) {
      inner.href = p.href;
      inner.setAttribute('aria-label', 'Read the post: ' + p.title);
    }
    const img = el('img');
    img.src = p.img; img.alt = p.alt; img.loading = 'lazy'; img.style.objectPosition = p.pos;
    inner.appendChild(img);
    inner.appendChild(el('p', 'stack__text', p.text));
    if (p.date) {
      const foot = el('div', 'stack__foot');
      foot.appendChild(el('time', '', p.date));
      inner.appendChild(foot);
    }
    panel.appendChild(inner);

    item.appendChild(head); item.appendChild(panel);
    item.head = head;
    // closed card: open it. Already-open card: go to that post (once it has a page).
    head.addEventListener('click', () => {
      if (!item.classList.contains('is-open')) setOpen(item);
      else if (p.href) window.location.href = p.href;
    });
    stack.appendChild(item);
    items.push(item);
  });

  setOpen(items[0]);
  return items;
}

// ---------- "The Tails of Ms. Rez Beard" accordion ----------
// Reads posts.js (falls back to the static .card posts if that file is missing).
(function () {
  const stack = document.getElementById('stack');
  if (!stack) return;
  const el = makeEl;
  let posts = [];
  if (Array.isArray(window.POSTS) && window.POSTS.length) {
    posts = window.POSTS.slice().sort((x, y) => y.n - x.n).map((p) => ({
      title: p.title, text: p.blurb, img: p.img, alt: p.alt || '', pos: p.pos || '50% 50%',
      date: fmtDate(p.date), href: p.url || ''
    }));
  } else {
    document.querySelectorAll('.logs__scroller .card').forEach((card) => {
      const src = card.querySelector('img'), href = card.querySelector('a').getAttribute('href');
      posts.push({
        title: card.querySelector('h3').textContent, text: card.querySelector('p').textContent,
        img: src.getAttribute('src'), alt: src.alt, pos: src.style.objectPosition,
        date: card.querySelector('time').textContent, href: href === '#' ? '' : href
      });
    });
  }
  if (!posts.length) return;
  buildStack(stack, posts, 'stack');
  document.querySelector('.logs').classList.add('has-stack');
})();
// ---------- "Keep Sniffing Around" on each post page ----------
// Phone: the same tappable stack as the home page. Desktop: the same cards, lined up side by side.
(function () {
  const box = document.getElementById('related');
  if (!box || !Array.isArray(window.POSTS)) return;
  const here = Number(document.body.dataset.log);
  const live = window.POSTS.filter((p) => p.url && p.n !== here);
  const before = live.filter((p) => p.n < here).sort((x, y) => y.n - x.n);   // the posts that came before, newest first
  const after = live.filter((p) => p.n > here).sort((x, y) => x.n - y.n);    // then fill any gap with later posts
  const list = before.concat(after).slice(0, 3);
  if (!list.length) { box.hidden = true; return; }

  const posts = list.map((p) => ({
    title: p.title, text: p.blurb, img: p.img, alt: p.alt || '', pos: p.pos || '50% 50%',
    date: fmtDate(p.date), href: p.url
  }));
  buildStack(box.querySelector('.more__stack'), posts, 'more');

  const row = box.querySelector('.more__row');
  posts.forEach((p, i) => {
    const a = makeEl('a', 'rcard rcard--' + (i % 3)); a.href = p.href;
    const img = makeEl('img'); img.src = p.img; img.alt = p.alt; img.loading = 'lazy'; img.style.objectPosition = p.pos;
    a.appendChild(img);
    a.appendChild(makeEl('h3', 'rcard__title', p.title));
    a.appendChild(makeEl('p', 'rcard__text', p.text));
    if (p.date) a.appendChild(makeEl('time', '', p.date));
    row.appendChild(a);
  });
})();

// ---------- Contact form (Formspree) ----------
const form = document.getElementById('contactForm');
const statusEl = document.getElementById('formStatus');
const sendBtn = form && form.querySelector('.send');

if (form) form.addEventListener('submit', async (e) => {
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
