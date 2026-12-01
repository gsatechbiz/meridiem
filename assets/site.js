/* Meridiem Inc. · site · comportamento compartilhado */
(function () {
  var doc = document.documentElement;

  /* menu sólido depois do topo */
  var nav = document.querySelector('.nav');
  function solid() { if (nav) nav.classList.toggle('solid', window.scrollY > 24); }
  solid();
  window.addEventListener('scroll', solid, { passive: true });

  /* menu indica a seção visível (âncoras da mesma página) */
  var links = {};
  document.querySelectorAll('.nav ul a[href^="#"]').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  var sections = Object.keys(links).map(function (id) { return document.getElementById(id); }).filter(Boolean);
  function current() {
    var mid = window.innerHeight * 0.45, hit = null;
    sections.forEach(function (s) { var r = s.getBoundingClientRect(); if (r.top <= mid && r.bottom > mid) hit = s.id; });
    Object.keys(links).forEach(function (k) { if (k === hit) links[k].setAttribute('aria-current', 'true'); else links[k].removeAttribute('aria-current'); });
  }
  if (sections.length) { window.addEventListener('scroll', function () { requestAnimationFrame(current); }, { passive: true }); current(); }

  /* troca de lado da prateleira digital */
  document.querySelectorAll('.switch').forEach(function (sw) {
    var tabs = sw.querySelectorAll('[role=tab]');
    var panel = document.getElementById(tabs[0].getAttribute('aria-controls'));
    function set(i) {
      sw.dataset.side = i;
      tabs.forEach(function (t, k) { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; });
      panel.setAttribute('aria-labelledby', tabs[i].id);
      panel.querySelectorAll('.q').forEach(function (q) { var ps = q.querySelectorAll('p'); ps[0].hidden = i !== 0; ps[1].hidden = i !== 1; });
    }
    tabs.forEach(function (t, k) {
      t.addEventListener('click', function () { set(k); });
      t.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { var n = (k + 1) % tabs.length; set(n); tabs[n].focus(); e.preventDefault(); }
      });
    });
  });

  /* frases que o visitante reconhece */
  document.querySelectorAll('.recog').forEach(function (list) {
    var count = list.parentElement.querySelector('.count'), total = count ? count.dataset.total : 0;
    list.querySelectorAll('.phrase').forEach(function (b) {
      b.addEventListener('click', function () {
        b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
        var n = list.querySelectorAll('.phrase[aria-pressed="true"]').length;
        if (count) count.textContent = n === 0 ? 'marque as que você já disse' : 'você marcou ' + n + ' de ' + total + '. todas têm causa.';
      });
    });
  });

  /* entrada pela posição na rolagem. Sem JS ou com movimento reduzido, tudo aparece pronto */
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var els = [].slice.call(document.querySelectorAll('.rise, .board, .js-draw'));
  function check() {
    var lim = window.innerHeight * 0.9;
    els = els.filter(function (el) { if (el.getBoundingClientRect().top < lim) { el.classList.add('in'); return false; } return true; });
  }
  window.addEventListener('scroll', function () { requestAnimationFrame(check); }, { passive: true });
  window.addEventListener('resize', check);
  requestAnimationFrame(check);
})();
