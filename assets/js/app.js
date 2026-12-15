/* ИП Ермолаев — кровельные работы под ключ, Пинск */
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

  /* ---------- конструктор кровли ---------- */
  var cfg = document.getElementById('cfg');
  if (cfg) {
    var st = { type: '', cover: '', need: [] };
    var area = 120;
    var oType = document.getElementById('cfgType');
    var oCover = document.getElementById('cfgCover');
    var oArea = document.getElementById('cfgAreaOut');
    var oNeed = document.getElementById('cfgNeed');
    var range = document.getElementById('cfgArea');
    var rangeV = document.getElementById('cfgAreaV');

    function fmtArea(v) { return String(v).replace('.', ',') + ' м²'; }

    function render() {
      if (oType) oType.textContent = st.type || 'не выбрана';
      if (oCover) oCover.textContent = st.cover || 'не выбрано';
      if (oArea) oArea.textContent = fmtArea(area);
      if (rangeV) rangeV.textContent = fmtArea(area);
      if (oNeed) oNeed.textContent = st.need.length ? st.need.join(', ') : 'не выбрано';
    }

    Array.prototype.forEach.call(cfg.querySelectorAll('.chip'), function (b) {
      b.addEventListener('click', function () {
        var g = b.getAttribute('data-g');
        var v = b.getAttribute('data-v');
        if (g === 'need') {
          var i = st.need.indexOf(v);
          if (i === -1) { st.need.push(v); b.classList.add('on'); }
          else { st.need.splice(i, 1); b.classList.remove('on'); }
        } else {
          st[g] = (st[g] === v) ? '' : v;
          Array.prototype.forEach.call(cfg.querySelectorAll('[data-g="' + g + '"]'), function (x) {
            x.classList.toggle('on', x.getAttribute('data-v') === st[g]);
          });
        }
        render();
      });
    });

    if (range) {
      range.addEventListener('input', function () {
        area = parseFloat(range.value);
        render();
      });
    }
    render();

    var go = document.getElementById('cfgGo');
    if (go) {
      go.addEventListener('click', function () {
        var lines = ['Заявка с сайта: кровля под ключ'];
        lines.push('Тип крыши: ' + (st.type || 'уточним'));
        lines.push('Покрытие: ' + (st.cover || 'уточним'));
        lines.push('Площадь скатов: ' + fmtArea(area));
        lines.push('Работы: ' + (st.need.length ? st.need.join(', ') : 'уточним'));
        window.open('https://wa.me/375291576243?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
      });
    }
  }

  /* ---------- формы ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('form[data-wa]'), function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      function g(n) { var el = form.querySelector('[name="' + n + '"]'); return el && el.value ? el.value.trim() : ''; }
      var lines = ['Заявка с сайта: кровельные работы, Пинск'];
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
