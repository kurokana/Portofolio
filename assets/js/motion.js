(function () {
  var d = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var wide = matchMedia('(min-width: 960px)');
  var bar = document.querySelector('.bar'), prog = document.querySelector('.progress'), desk = document.querySelector('.desk');
  var links = [].slice.call(document.querySelectorAll('.bar nav a')), map = {};
  var queued = false, last = -1, lastY = window.scrollY, up = false;
  links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
  function frame() {
    queued = false;
    var y = window.scrollY, max = d.scrollHeight - innerHeight, c = Math.min(y, 900);
    if (prog) prog.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
    if (bar) bar.classList.toggle('stuck', y > 24);
    if (y < innerHeight * 0.4) links.forEach(function (a) { a.classList.remove('on'); });
    if (desk && !calm && wide.matches && c !== last) { desk.style.setProperty('--sy', c); last = c; }
  }
  addEventListener('scroll', function () {
    var y = window.scrollY;
    if (Math.abs(y - lastY) > 2) { up = y < lastY; lastY = y; }
    if (!queued) { queued = true; requestAnimationFrame(frame); }
  }, { passive: true });
  frame();
  if (!('IntersectionObserver' in window)) return;
  var spy = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      links.forEach(function (a) { a.classList.remove('on'); });
      if (map[e.target.id]) map[e.target.id].classList.add('on');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  var els = [].slice.call(document.querySelectorAll('[data-r]'));
  if (calm) { els.forEach(function (el) { el.removeAttribute('data-r'); }); return; }
  d.classList.add('motion');
  els.forEach(function (el) {
    var i = [].indexOf.call(el.parentNode.children, el), stick = el.dataset.r === 'stick';
    el.style.setProperty('--d', (stick ? i * 110 : (i % 3) * 90) + 'ms');
  });
  // masuk layar: animasi main (arah mengikuti scroll). keluar layar penuh: reset, siap main lagi.
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var el = e.target;
      if (e.intersectionRatio >= 0.15) {
        if (el.classList.contains('in')) return;
        el.style.transition = 'none';
        el.style.setProperty('--s', up ? -1 : 1);
        void el.offsetWidth;
        el.style.transition = '';
        el.classList.add('in');
      } else if (!e.isIntersecting) el.classList.remove('in');
    });
  }, { threshold: [0, 0.15], rootMargin: '0px 0px -6% 0px' });
  els.forEach(function (el) { io.observe(el); });
  // hero: animasi pembuka diputar ulang setiap kembali ke atas
  var hio = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.intersectionRatio >= 0.2) e.target.classList.remove('re');
      else if (!e.isIntersecting) e.target.classList.add('re');
    });
  }, { threshold: [0, 0.2] });
  document.querySelectorAll('.intro h1,.intro .lead,.intro .actions,.laptop,.badge,.book,.mug,.esp').forEach(function (el) { hio.observe(el); });
})();
