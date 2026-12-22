/* ==========================================================================
   Momin School & Academy — site behaviour
   Vanilla JS, no dependencies. Everything degrades gracefully.
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ------------------------------------------------------------------ *
   * 1. Language toggle (English ⇄ Urdu), remembered on the device
   * ------------------------------------------------------------------ */
  var LANG_KEY = 'momin-lang';

  function applyLang(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang === 'ur' ? 'ur' : 'en');

    var meta = $('meta[name="title-' + lang + '"]');
    if (meta) { document.title = meta.getAttribute('content'); }

    $$('[data-lang-label]').forEach(function (btn) {
      var label = btn.querySelector('span') || btn;
      label.textContent = lang === 'ur' ? 'English' : 'اردو';
    });
    $$('[data-lang-aria]').forEach(function (btn) {
      btn.setAttribute('aria-label', lang === 'ur' ? 'Switch to English' : 'اردو میں دیکھیں');
    });

    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
  }

  try {
    var saved = localStorage.getItem(LANG_KEY);
    if (saved === 'ur' || saved === 'en') { applyLang(saved); }
  } catch (e) {}

  $$('[data-lang-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLang(root.getAttribute('data-lang') === 'ur' ? 'en' : 'ur');
    });
  });

  /* ------------------------------------------------------------------ *
   * 2. Mobile navigation
   * ------------------------------------------------------------------ */
  var burger = $('.burger');
  var menu = $('#mobilemenu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    $$('a', menu).forEach(function (a) {
      a.addEventListener('click', function () {
        menu.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) {
        menu.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
        burger.focus();
      }
    });
  }

  /* ------------------------------------------------------------------ *
   * 3. Header shadow + back-to-top button
   * ------------------------------------------------------------------ */
  var header = $('.header');
  var topBtn = $('.float--top');
  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (header) { header.classList.toggle('is-stuck', y > 8); }
    if (topBtn) { topBtn.classList.toggle('is-on', y > 600); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (topBtn) {
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------ *
   * 4. Announcement ticker (duplicate the track so the loop is seamless)
   * ------------------------------------------------------------------ */
  var track = $('.ticker__inner');
  if (track) {
    track.innerHTML += track.innerHTML;
    track.style.animationDuration = Math.max(24, track.children.length * 5) + 's';
  }

  /* ------------------------------------------------------------------ *
   * 5. Reveal on scroll
   * ------------------------------------------------------------------ */
  var revealables = $$('.reveal');
  if ('IntersectionObserver' in window && revealables.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revealables.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ------------------------------------------------------------------ *
   * 6. Photo lightbox (gallery page)
   * ------------------------------------------------------------------ */
  var shots = $$('.shot');
  var box = $('#lightbox');
  if (shots.length && box) {
    var img = $('img', box);
    var cap = $('figcaption', box);
    var index = 0;

    function show(i) {
      index = (i + shots.length) % shots.length;
      var btn = shots[index];
      var source = $('img', btn);
      var caption = $('.shot__cap', btn);
      img.setAttribute('src', source.getAttribute('src'));
      img.setAttribute('alt', source.getAttribute('alt') || '');
      cap.innerHTML = caption ? caption.innerHTML : '';
    }
    function open(i) {
      show(i);
      box.classList.add('is-open');
      box.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      var close = $('.lightbox__close', box);
      if (close) { close.focus(); }
    }
    function close() {
      box.classList.remove('is-open');
      box.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (shots[index]) { shots[index].focus(); }
    }

    shots.forEach(function (btn, i) {
      btn.addEventListener('click', function () { open(i); });
    });
    $('.lightbox__close', box).addEventListener('click', close);
    var prev = $('[data-lb="prev"]', box), next = $('[data-lb="next"]', box);
    if (prev) { prev.addEventListener('click', function () { show(index - 1); }); }
    if (next) { next.addEventListener('click', function () { show(index + 1); }); }
    box.addEventListener('click', function (e) { if (e.target === box) { close(); } });
    document.addEventListener('keydown', function (e) {
      if (!box.classList.contains('is-open')) { return; }
      if (e.key === 'Escape') { close(); }
      if (e.key === 'ArrowRight') { show(index + 1); }
      if (e.key === 'ArrowLeft') { show(index - 1); }
    });
  }

  /* ------------------------------------------------------------------ *
   * 7. Enquiry form — composes the message and opens WhatsApp
   *    (no server, no email account needed, nothing to configure)
   * ------------------------------------------------------------------ */
  var form = $('#enquiry');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var wa = form.getAttribute('data-wa') || '';
      var data = {};
      new FormData(form).forEach(function (v, k) { data[k] = v; });

      var lines = [
        'Assalam-o-Alaikum,',
        '',
        'Name: ' + (data.name || ''),
        'Contact number: ' + (data.phone || ''),
        'Asking about: ' + (data.cls || ''),
        '',
        (data.message || '')
      ];
      var url = 'https://wa.me/' + wa + '?text=' + encodeURIComponent(lines.join('\n'));

      var msg = $('#formmsg');
      if (msg) { msg.classList.add('is-on'); }
      window.open(url, '_blank', 'noopener');
    });
  }

  /* ------------------------------------------------------------------ *
   * 8. Current year in the footer
   * ------------------------------------------------------------------ */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
}());
