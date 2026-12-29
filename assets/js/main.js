/* Minimal behaviour: language switch (EN/DE) and mobile menu. */
(function () {
  'use strict';

  var root = document.documentElement;
  var strings = {
    en: {
      title: 'Umesh Joshi – Electrical Engineer (M.Eng.) | Energy Systems, E-Mobility, Testing & Validation',
      description: 'Portfolio of Umesh Joshi, electrical engineer (M.Eng.): energy systems, e-mobility, testing and validation, modeling and simulation. Experience at Mercedes-Benz and ElringKlinger.',
      nav: 'Main navigation',
      locale: 'en_US'
    },
    de: {
      title: 'Umesh Joshi – Elektroingenieur (M.Eng.) | Energiesysteme, E-Mobilität, Test & Validierung',
      description: 'Portfolio von Umesh Joshi, Elektroingenieur (M.Eng.): Energiesysteme, E-Mobilität, Test und Validierung, Modellierung und Simulation. Erfahrung bei Mercedes-Benz und ElringKlinger.',
      nav: 'Hauptnavigation',
      locale: 'de_DE'
    }
  };

  function setMeta(selector, value) {
    var el = document.querySelector(selector);
    if (el) { el.setAttribute('content', value); }
  }

  function setLang(lang, updateUrl) {
    if (!strings[lang]) { lang = 'en'; }
    root.setAttribute('lang', lang);
    document.title = strings[lang].title;
    setMeta('meta[name="description"]', strings[lang].description);
    setMeta('meta[property="og:title"]', strings[lang].title);
    setMeta('meta[property="og:description"]', strings[lang].description);
    setMeta('meta[property="og:locale"]', strings[lang].locale);

    var nav = document.getElementById('main-nav');
    if (nav) { nav.setAttribute('aria-label', strings[lang].nav); }

    var buttons = document.querySelectorAll('.lang-switch button');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-pressed', buttons[i].getAttribute('data-lang') === lang ? 'true' : 'false');
    }

    if (updateUrl && window.history && history.replaceState) {
      var url = new URL(window.location.href);
      if (lang === 'en') { url.searchParams.delete('lang'); } else { url.searchParams.set('lang', lang); }
      history.replaceState(null, '', url.pathname + url.search + url.hash);
    }
  }

  // Initial language: English by default, German only via ?lang=de
  var initial = new URLSearchParams(window.location.search).get('lang');
  setLang(initial === 'de' ? 'de' : 'en', false);

  var switchEl = document.querySelector('.lang-switch');
  if (switchEl) {
    switchEl.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-lang]');
      if (btn) { setLang(btn.getAttribute('data-lang'), true); }
    });
  }

  // Mobile menu
  var toggle = document.querySelector('.menu-toggle');
  var menu = document.getElementById('main-nav');

  function closeMenu(returnFocus) {
    if (!menu || !toggle) { return; }
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    if (returnFocus) { toggle.focus(); }
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) { closeMenu(false); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) { closeMenu(true); }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 820) { closeMenu(false); }
    });
  }
})();
