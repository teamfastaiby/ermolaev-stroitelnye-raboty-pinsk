/* ИП Ермолаев — строительные работы, Пинск */
(function () {
  'use strict';

  /* ---------- меню ---------- */
  var burger = document.querySelector('.bg');
  var mnav = document.querySelector('.mnav');
  var mask = document.querySelector('.mnav__mask');
  var mx = document.querySelector('.mnav__x');
  function closeMenu() {
    if (!mnav) return;
    mnav.classList.remove('open');
    if (mask) mask.classList.remove('on');
    document.body.style.overflow = '';
  }
  if (burger && mnav) {
    burger.addEventListener('click', function () {
      mnav.classList.add('open');
      if (mask) mask.classList.add('on');
      document.body.style.overflow = 'hidden';
    });
  }
  if (mx) mx.addEventListener('click', closeMenu);
  if (mask) mask.addEventListener('click', closeMenu);
  Array.prototype.forEach.call(document.querySelectorAll('.mnav a'), function (a) {
    a.addEventListener('click', closeMenu);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  /* ---------- reveal ---------- */
  var rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    Array.prototype.forEach.call(rv, function (el) { io.observe(el); });
  } else {
    Array.prototype.forEach.call(rv, function (el) { el.classList.add('in'); });
  }

  /* ---------- параллакс ---------- */
  var hImg = document.querySelector('[data-parallax]');
  if (hImg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var tick = false;
    window.addEventListener('scroll', function () {
      if (tick) return;
      tick = true;
      window.requestAnimationFrame(function () {
        var y = window.pageYOffset;
        if (y < 1000) hImg.style.transform = 'scale(1.04) translateY(' + (y * 0.04) + 'px)';
        tick = false;
      });
    }, { passive: true });
  }

  /* ---------- калькулятор блоков ---------- */
  var areaEl = document.getElementById('bArea');
  if (areaEl) {
    var SIZES = {
      '600×200×300': { l: 0.6, h: 0.2, t: 0.3 },
      '600×250×300': { l: 0.6, h: 0.25, t: 0.3 },
      '600×200×375': { l: 0.6, h: 0.2, t: 0.375 },
      '600×250×400': { l: 0.6, h: 0.25, t: 0.4 }
    };
    var cur = '600×200×300';

    function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
    function plural(n, a, b, c) {
      var m = n % 100;
      if (m >= 11 && m <= 14) return c;
      var d = n % 10;
      if (d === 1) return a;
      if (d >= 2 && d <= 4) return b;
      return c;
    }

    function recalc() {
      var area = parseFloat(areaEl.value);
      var s = SIZES[cur];
      var perM2 = 1 / (s.l * s.h);
      var blocks = Math.ceil(area * perM2);
      var withStock = Math.ceil(blocks * 1.05);
      var vol = area * s.t;

      var aLbl = document.getElementById('bAreaV');
      if (aLbl) aLbl.textContent = String(area).replace('.', ',') + ' м²';
      var big = document.getElementById('bBlocks');
      if (big) big.innerHTML = fmt(blocks) + ' <span>' + plural(blocks, 'блок', 'блока', 'блоков') + '</span>';
      var st = document.getElementById('bStock');
      if (st) st.textContent = fmt(withStock) + ' шт (+5% на подрезку)';
      var vl = document.getElementById('bVol');
      if (vl) vl.textContent = String(Math.round(vol * 10) / 10).replace('.', ',') + ' м³';
      var sz = document.getElementById('bSize');
      if (sz) sz.textContent = cur.replace(/×/g, ' × ') + ' мм (длина × высота × толщина)';
      var pm = document.getElementById('bPer');
      if (pm) pm.textContent = String(Math.round(perM2 * 10) / 10).replace('.', ',') + ' шт на м²';
    }

    areaEl.addEventListener('input', recalc);
    Array.prototype.forEach.call(document.querySelectorAll('[data-bs]'), function (b) {
      b.addEventListener('click', function () {
        cur = b.getAttribute('data-bs');
        Array.prototype.forEach.call(document.querySelectorAll('[data-bs]'), function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        recalc();
      });
    });

    var goB = document.getElementById('bGo');
    if (goB) {
      goB.addEventListener('click', function () {
        var msg = ['Заявка с сайта: кладка блоков',
          'Площадь стен: ' + String(areaEl.value).replace('.', ',') + ' м²',
          'Блок: ' + cur + ' мм',
          'Нужно примерно: ' + document.getElementById('bBlocks').textContent.trim(),
          'Объём кладки: ' + document.getElementById('bVol').textContent].join('\n');
        window.open('https://wa.me/375291576243?text=' + encodeURIComponent(msg), '_blank', 'noopener');
      });
    }
    recalc();
  }

  /* ---------- формы ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('form[data-wa]'), function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      function g(n) { var el = form.querySelector('[name="' + n + '"]'); return el && el.value ? el.value.trim() : ''; }
      var lines = ['Заявка с сайта: строительные работы, Пинск'];
      if (g('name')) lines.push('Имя: ' + g('name'));
      if (g('tel')) lines.push('Телефон: ' + g('tel'));
      if (g('type')) lines.push('Что нужно: ' + g('type'));
      if (g('obj')) lines.push('Объект: ' + g('obj'));
      if (g('msg')) lines.push('Комментарий: ' + g('msg'));
      var ok = form.querySelector('.form__ok');
      if (ok) { ok.textContent = 'Открываем WhatsApp с готовым сообщением. Если не открылось — позвоните: +375 (29) 157-62-43'; ok.classList.add('on'); }
      window.open('https://wa.me/375291576243?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
    });
  });
})();
