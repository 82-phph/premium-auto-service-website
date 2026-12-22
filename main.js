/* =========================================================
   STO.Simf — main.js  (ES6+, Supabase DB connected)
   ========================================================= */

// >>> ВСТАВЬ СЮДА СВОИ ДАННЫЕ ИЗ SUPABASE <<<
const SUPABASE_URL = 'https://yutxlwrnpkrrqncjsttw.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_YT8K0fKTJGQCHKE5vJ8v_g_EZjfuhnF';

let supabaseClient = null;
if (typeof supabase !== 'undefined' && SUPABASE_URL.indexOf('http') === 0) {
  try {
    supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  } catch (e) {
    console.error('Ошибка инициализации Supabase:', e);
  }
}

(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------
     0. Общие модалки (запись + политика)
     --------------------------------------------------------- */
  var SERVICE_OPTIONS = [
    'Диагностика', 'Замена масла и фильтров', 'Ремонт двигателя',
    'Ходовая и подвеска', 'Тормозная система', 'Шиномонтаж',
    'Плановое ТО', 'Автоэлектрика', 'Кондиционер', 'Другое'
  ];

  function buildModals() {
    if (document.getElementById('booking')) return;
    var opts = SERVICE_OPTIONS.map(function (s) {
      return '<option value="' + s + '">' + s + '</option>';
    }).join('');

    var booking =
      '<div class="modal" id="booking" hidden role="dialog" aria-modal="true" aria-labelledby="bookingTitle">' +
        '<div class="modal-ov" data-modal-close></div>' +
        '<div class="modal-card">' +
          '<button class="modal-x" type="button" data-modal-close aria-label="Закрыть окно"><i data-lucide="x"></i></button>' +
          '<span class="tag">Онлайн-запись</span>' +
          '<h3 id="bookingTitle" data-modal-title style="margin-top:14px">Записаться в STO.Simf</h3>' +
          '<p class="lead">Оставьте номер — перезвоним за 10 минут, подтвердим время и назовём точную стоимость до начала работ.</p>' +
          '<div class="form-wrap" style="margin-top:22px">' +
            '<form data-form>' +
              '<div class="form-grid two">' +
                '<div class="field"><label for="bk-name">Имя</label>' +
                  '<input id="bk-name" name="name" type="text" autocomplete="name" placeholder="Как к вам обращаться" data-required data-type="name" data-err-empty="Напишите, как к вам обращаться">' +
                  '<span class="err"></span></div>' +
                '<div class="field"><label for="bk-phone">Телефон</label>' +
                  '<input id="bk-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+7 (___) ___-__-__" data-required data-type="phone" data-err-empty="Укажите номер телефона">' +
                  '<span class="err"></span></div>' +
              '</div>' +
              '<div class="form-grid two" style="margin-top:16px">' +
                '<div class="field"><label for="bk-service">Услуга</label>' +
                  '<select id="bk-service" name="service" data-required data-err-empty="Выберите услугу">' +
                    '<option value="">Выберите услугу</option>' + opts +
                  '</select><span class="err"></span></div>' +
                '<div class="field"><label for="bk-date">Удобная дата</label>' +
                  '<input id="bk-date" name="date" type="date" data-required data-err-empty="Выберите удобную дату">' +
                  '<span class="err"></span></div>' +
              '</div>' +
              '<div class="field" style="margin-top:16px"><label for="bk-comment">Комментарий</label>' +
                '<textarea id="bk-comment" name="comment" placeholder="Марка и модель авто, что беспокоит"></textarea><span class="err"></span></div>' +
              '<label class="cbx" style="margin-top:16px"><input type="checkbox" name="agree" data-required>' +
                '<span>Согласен на <a href="#policy" data-modal-open="policy">обработку персональных данных</a></span></label>' +
              '<button class="btn btn-accent btn-block btn-lg" type="submit" style="margin-top:18px">Отправить заявку</button>' +
            '</form>' +
            '<div class="form-ok">' +
              '<div class="ok-ic"><i data-lucide="check"></i></div>' +
              '<h3>Заявка отправлена!</h3>' +
              '<p>Перезвоним за 10 минут и подтвердим запись.</p>' +
              '<button class="btn btn-ghost" type="button" data-form-again>Отправить ещё раз</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    var policy =
      '<div class="modal" id="policy" hidden role="dialog" aria-modal="true" aria-labelledby="policyTitle">' +
        '<div class="modal-ov" data-modal-close></div>' +
        '<div class="modal-card">' +
          '<button class="modal-x" type="button" data-modal-close aria-label="Закрыть окно"><i data-lucide="x"></i></button>' +
          '<span class="tag tag-cool">Документ</span>' +
          '<h3 id="policyTitle" style="margin-top:14px">Политика конфиденциальности</h3>' +
          '<div class="lead" style="margin-top:16px">' +
            '<p style="margin-bottom:12px">1. Мы собираем только те данные, которые вы сами указываете в форме записи: имя, номер телефона, удобную дату и комментарий о вашем автомобиле.</p>' +
            '<p style="margin-bottom:12px">2. Данные используются исключительно для того, чтобы перезвонить вам и организовать запись в автосервис STO.Simf. Третьим лицам они не передаются.</p>' +
            '<p style="margin-bottom:12px">3. Хранение — до 12 месяцев с момента последнего обращения. Вы можете отозвать согласие в любой момент: позвоните по номеру +7 (978) 555-55-55 или напишите в Telegram.</p>' +
            '<p>4. Сайт использует только технические cookie, необходимые для его работы, и не отслеживает вас через сторонние рекламные сети.</p>' +
          '</div>' +
          '<button class="btn btn-accent btn-block" type="button" data-modal-close style="margin-top:22px">Понятно</button>' +
        '</div>' +
      '</div>';

    var host = document.createElement('div');
    host.innerHTML = booking + policy;
    document.body.appendChild(host);

    var d = new Date();
    var iso = new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    var dateInput = document.getElementById('bk-date');
    if (dateInput) dateInput.min = iso;
  }
  buildModals();

  /* ---------------------------------------------------------
     1. Заглушка для битых изображений
     --------------------------------------------------------- */
  function placeholderSVG(label) {
    var txt = (label || 'STO.Simf').replace(/[<>&]/g, '');
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#1B1B24"/><stop offset="0.6" stop-color="#0E0E13"/>' +
      '<stop offset="1" stop-color="#1A1210"/></linearGradient>' +
      '<pattern id="p" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">' +
      '<rect width="20" height="40" fill="#FF7A00" opacity="0.07"/></pattern></defs>' +
      '<rect width="800" height="600" fill="url(#g)"/><rect width="800" height="600" fill="url(#p)"/>' +
      '<text x="50%" y="50%" fill="#FF7A00" font-family="Arial,Helvetica,sans-serif" font-size="34" ' +
      'font-weight="bold" text-anchor="middle" dominant-baseline="middle">' + txt + '</text></svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }
  document.addEventListener('error', function (e) {
    var el = e.target;
    if (el && el.tagName === 'IMG' && !el.dataset.fbDone) {
      el.dataset.fbDone = '1';
      el.classList.add('img-broken');
      el.src = placeholderSVG(el.dataset.fbLabel || 'STO.Simf');
    }
  }, true);

  /* ---------------------------------------------------------
     2. Lucide icons
     --------------------------------------------------------- */
  function paintIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      try { window.lucide.createIcons(); } catch (err) { /* no-op */ }
    }
  }
  paintIcons();
  window.addEventListener('load', paintIcons);
  [400, 1200, 2500].forEach(function (t) { setTimeout(paintIcons, t); });

  /* ---------------------------------------------------------
     3. Header: blur при скролле + активный пункт меню
     --------------------------------------------------------- */
  var hdr = $('.hdr');
  var totop = $('.totop');
  var mobar = $('.mobar');
  var lastY = -1;

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (y === lastY) return;
    lastY = y;
    if (hdr) hdr.classList.toggle('is-stuck', y > 10);
    if (totop) totop.classList.toggle('is-on', y > 600);
    if (mobar) mobar.classList.toggle('is-on', y > 320 || window.innerWidth < 1024);
    spy(y);
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  function currentFile() {
    var p = window.location.pathname.split('/').pop();
    return p === '' || p === undefined ? 'index.html' : p;
  }
  var file = currentFile();

  $$('.nav a, .mob-nav a, .ftr-list[data-nav-list] a').forEach(function (a) {
    var href = (a.getAttribute('href') || '').split('#')[0];
    if (href === file || (file === '' && href === 'index.html')) a.classList.add('is-active');
  });

  var spySections = $$('section[id]');
  function spy(y) {
    if (!spySections.length || file !== 'index.html') return;
    var pos = y + 140, cur = '';
    spySections.forEach(function (s) { if (s.offsetTop <= pos) cur = s.id; });
    $$('.nav a[href^="#"]').forEach(function (a) {
      a.classList.toggle('is-active', a.getAttribute('href') === '#' + cur);
    });
  }

  /* ---------------------------------------------------------
     4. Плавный скролл по якорям
     --------------------------------------------------------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href*="#"]');
    if (!a) return;
    var href = a.getAttribute('href');
    var hash = href.indexOf('#') > -1 ? href.slice(href.indexOf('#')) : '';
    if (!hash || hash === '#') return;
    var id = hash.slice(1);
    var target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    closeMob();
    var top = target.getBoundingClientRect().top + window.pageYOffset - (hdr ? hdr.offsetHeight - 2 : 0);
    window.scrollTo({ top: top, behavior: reduceMotion ? 'auto' : 'smooth' });
    try { history.replaceState(null, '', hash); } catch (err) {}
  });

  /* ---------------------------------------------------------
     5. Мобильное меню
     --------------------------------------------------------- */
  var mob = $('#mobmenu');
  var burger = $('.burger');
  function openMob() {
    if (!mob) return;
    mob.hidden = false;
    requestAnimationFrame(function () { mob.classList.add('is-open'); });
    document.body.style.overflow = 'hidden';
    if (burger) burger.setAttribute('aria-expanded', 'true');
    $$('.mob-nav a', mob).forEach(function (a, i) { a.style.transitionDelay = (0.05 + i * 0.045) + 's'; });
  }
  function closeMob() {
    if (!mob || !mob.classList.contains('is-open')) return;
    mob.classList.remove('is-open');
    document.body.style.overflow = '';
    if (burger) burger.setAttribute('aria-expanded', 'false');
    $$('.mob-nav a', mob).forEach(function (a) { a.style.transitionDelay = '0s'; });
    setTimeout(function () { if (!mob.classList.contains('is-open')) mob.hidden = true; }, 400);
  }
  if (burger) {
    burger.addEventListener('click', function () {
      mob.classList.contains('is-open') ? closeMob() : openMob();
    });
  }
  if (mob) {
    var mClose = $('[data-mob-close]', mob);
    if (mClose) mClose.addEventListener('click', closeMob);
  }

  /* ---------------------------------------------------------
     6. Появление секций (Intersection Observer)
     --------------------------------------------------------- */
  var revealEls = $$('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
    $$('[data-stagger]').forEach(function (group) {
      Array.prototype.forEach.call(group.children, function (child, i) {
        if (child.classList.contains('reveal')) child.style.setProperty('--d', (i * 0.07) + 's');
      });
    });
  }

  /* ---------------------------------------------------------
     7. Счётчики
     --------------------------------------------------------- */
  function animateCount(el) {
    var end = parseFloat(el.dataset.count);
    var dec = (el.dataset.dec || '').length ? parseInt(el.dataset.dec, 10) : 0;
    var dur = 1500, start = performance.now();
    if (reduceMotion) { el.textContent = format(end, dec); return; }
    function format(v, d) {
      var s = d ? v.toFixed(d) : Math.round(v).toString();
      return s.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
    }
    function step(now) {
      var p = Math.min((now - start) / dur, 1);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = format(end * e, dec);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = $$('[data-count]');
  if (counters.length) {
    if (!('IntersectionObserver' in window)) {
      counters.forEach(animateCount);
    } else {
      var cio = new IntersectionObserver(function (ents) {
        ents.forEach(function (en) {
          if (en.isIntersecting) { animateCount(en.target); cio.unobserve(en.target); }
        });
      }, { threshold: 0.5 });
      counters.forEach(function (c) { cio.observe(c); });
    }
  }

  /* ---------------------------------------------------------
     8. Модалки
     --------------------------------------------------------- */
  var openModalEl = null, lastFocused = null, scrollLock = 0;

  function lockScroll() {
    scrollLock = window.pageYOffset;
    document.body.style.position = 'fixed';
    document.body.style.top = (-scrollLock) + 'px';
    document.body.style.width = '100%';
    document.body.style.overflow = 'hidden';
  }
  function unlockScroll() {
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.width = '';
    document.body.style.overflow = '';
    window.scrollTo(0, scrollLock);
  }

  function openModal(id, prefill) {
    var m = document.getElementById(id);
    if (!m) return;
    if (openModalEl && openModalEl !== m) {
      var prev = openModalEl;
      prev.classList.remove('is-open');
      setTimeout(function () { if (!prev.classList.contains('is-open')) prev.hidden = true; }, 380);
      openModalEl = null;
    } else if (!openModalEl) {
      lastFocused = document.activeElement;
    }
    m.hidden = false;
    requestAnimationFrame(function () { m.classList.add('is-open'); });
    lockScroll();
    openModalEl = m;
    if (prefill) applyPrefill(m, prefill);
    setTimeout(function () {
      var f = m.querySelector('input:not([type=hidden]), select, textarea') || m.querySelector('button');
      if (f) f.focus({ preventScroll: true });
    }, 260);
  }
  function closeModal(m) {
    m = m || openModalEl;
    if (!m) return;
    m.classList.remove('is-open');
    unlockScroll();
    openModalEl = null;
    setTimeout(function () { if (!m.classList.contains('is-open')) m.hidden = true; }, 380);
    if (lastFocused && lastFocused.focus) lastFocused.focus({ preventScroll: true });
  }
  function applyPrefill(m, data) {
    if (data.service) {
      var sel = m.querySelector('select[name="service"]');
      if (sel) {
        var found = false;
        Array.prototype.forEach.call(sel.options, function (o) {
          if (o.value.toLowerCase() === String(data.service).toLowerCase()) { sel.value = o.value; found = true; }
        });
        if (!found) {
          var opt = document.createElement('option');
          opt.value = data.service; opt.textContent = data.service;
          sel.appendChild(opt); sel.value = data.service;
        }
      }
    }
    if (data.comment) {
      var ta = m.querySelector('textarea[name="comment"]');
      if (ta && ta.value.indexOf(data.comment) === -1) ta.value = (ta.value ? ta.value + ' ' : '') + data.comment;
    }
    if (data.title) {
      var t = m.querySelector('[data-modal-title]');
      if (t) t.textContent = data.title;
    }
  }

  document.addEventListener('click', function (e) {
    var opener = e.target.closest('[data-modal-open]');
    if (opener) {
      e.preventDefault();
      openModal(opener.dataset.modalOpen, {
        service: opener.dataset.service || '',
        comment: opener.dataset.comment || '',
        title: opener.dataset.title || ''
      });
      return;
    }
    var closer = e.target.closest('[data-modal-close]');
    if (closer) { e.preventDefault(); closeModal(closer.closest('.modal')); return; }
    if (e.target.classList && e.target.classList.contains('modal-ov')) closeModal(e.target.closest('.modal'));
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (openModalEl) { closeModal(openModalEl); return; }
      closeMob();
    }
    if (e.key === 'Tab' && openModalEl) {
      var f = $$('a[href], button:not([disabled]), input:not([type=hidden]), select, textarea, [tabindex]:not([tabindex="-1"])', openModalEl)
        .filter(function (el) { return el.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement 