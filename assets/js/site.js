
(() => {
  const q = s => document.querySelector(s);
  const all = s => document.querySelectorAll(s);
  const language = q('#language'), menu = q('#menu'), nav = q('#navlinks');
  const params = new URLSearchParams(location.search);
  let lang = 'es';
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
