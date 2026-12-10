
(() => {
  const q = s => document.querySelector(s);
  const all = s => document.querySelectorAll(s);
  const language = q('#language'), menu = q('#menu'), nav = q('#navlinks');
  const params = new URLSearchParams(location.search);
  let lang = 'es';
  const slides = [...all('[data-category]')];
  let filter = 'all', current = 0;
  function renderGallery() {
    if (!slides.length) return;
    const visible = slides.filter(s => filter === 'all' || s.dataset.category === filter);
    if (!visible.length) return;
    current = ((current % visible.length) + visible.length) % visible.length;
    slides.forEach(s => s.hidden = s !== visible[current]);
    q('#gallery-status').textContent = `${current + 1} ${lang === 'es' ? 'de' : 'of'} ${visible.length}`;
  }
  all('[data-filter]').forEach(button => button.addEventListener('click', () => {
    filter = button.dataset.filter; current = 0;
    all('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    renderGallery();
  }));
  function step(delta) { current += delta; renderGallery(); }
  q('#previous')?.addEventListener('click', () => step(-1));
  q('#next')?.addEventListener('click', () => step(1));
  function galleryKey(e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); step(e.key === 'ArrowLeft' ? -1 : 1); }
  }
  q('#work-gallery')?.addEventListener('keydown', galleryKey);
  q('.gallery-controls')?.addEventListener('keydown', galleryKey);
  try { if (localStorage.getItem('lashmood-language') === 'en') lang = 'en'; } catch {}
  if (['es', 'en'].includes(params.get('lang'))) lang = params.get('lang');

  function setMenu(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? '×' : '☰';
    menu.setAttribute('aria-label', lang === 'es' ? (open ? 'Cerrar menú' : 'Abrir menú') : (open ? 'Close menu' : 'Open menu'));
  }

  function apply() {
    document.documentElement.lang = lang;
    all('[data-en]').forEach(el => {
      if (!el.hasAttribute('data-es')) el.setAttribute('data-es', el.textContent);
      el.textContent = el.dataset[lang];
    });
    all('[data-aria-en]').forEach(el => el.setAttribute('aria-label', el.getAttribute('data-aria-' + lang)));
    all('[data-alt-en]').forEach(el => el.alt = el.getAttribute('data-alt-' + lang));
    renderGallery();
    document.title = document.body.dataset[lang === 'es' ? 'titleEs' : 'titleEn'];
    q('meta[name="description"]').content = document.body.dataset[lang === 'es' ? 'descEs' : 'descEn'];
    language.textContent = lang === 'es' ? 'EN' : 'ES';
    language.setAttribute('aria-label', lang === 'es' ? 'Switch to English' : 'Cambiar a español');
    all('a[data-local]').forEach(a => {
      const url = new URL(a.getAttribute('href'), document.baseURI);
      url.searchParams.set('lang', lang);
      a.setAttribute('href', url.pathname.split('/').pop() + url.search + url.hash);
    });
    try { localStorage.setItem('lashmood-language', lang); } catch {}
    setMenu(false);
  }

  language.addEventListener('click', () => {
    lang = lang === 'es' ? 'en' : 'es';
    try {
      const url = new URL(location.href);
      url.searchParams.set('lang', lang);
      history.replaceState(null, '', url.href);
    } catch {}
    apply();
  });
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
  });
  matchMedia('(max-width: 760px)').addEventListener('change', () => setMenu(false));
  apply();
})();

/* V1.5: transient touch feedback for service cards, without intercepting links. */
document.querySelectorAll('.feature-card, .service-card, .combo').forEach(card => {
  let pointerId = null;
  let releaseTimer;
  const clear = () => {
    pointerId = null;
    clearTimeout(releaseTimer);
    card.classList.remove('is-touch-active');
  };
  card.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'touch') return;
    clear();
    pointerId = event.pointerId;
    card.classList.add('is-touch-active');
  }, {passive:true});
  const release = event => {
    if (event.pointerId !== pointerId) return;
    pointerId = null;
    releaseTimer = setTimeout(clear, 180);
  };
  window.addEventListener('pointerup', release, {passive:true});
  window.addEventListener('pointercancel', event => {
    if (event.pointerId === pointerId) clear();
  }, {passive:true});
});
