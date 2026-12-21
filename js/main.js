/* Motion for the plain site: the name arrives letter by letter, everything else rises in a cascade as it scrolls in, and the theme switch spreads in a circle. */
(function () {
  'use strict';

  var doc = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // split the name into letters (the heading keeps its text for screen readers)
  document.querySelectorAll('[data-split]').forEach(function (el) {
    var text = el.textContent;
    el.setAttribute('aria-label', text);
    el.textContent = '';
    Array.prototype.forEach.call(text, function (ch, i) {
      var s = document.createElement('span');
      s.className = 'char';
      s.setAttribute('aria-hidden', 'true');
      s.style.setProperty('--i', i);
      s.textContent = ch === ' ' ? '\u00a0' : ch;
      el.appendChild(s);
    });
  });

  // cascade: siblings that enter together are staggered
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('in'); });
  } else {
    var nameDelay = document.querySelector('[data-split]') ? 450 : 0;
    var io = new IntersectionObserver(function (entries) {
      var batch = entries.filter(function (e) { return e.isIntersecting; }).map(function (e) { return e.target; });
      batch.sort(function (a, b) { return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1; });
      batch.forEach(function (el, i) {
        var base = el.closest('.about') ? nameDelay : 0;
        el.style.setProperty('--d', (base + i * 80) + 'ms');
        el.classList.add('in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  }

  // theme: the new colours spread in a circle from the button
  var btn = document.querySelector('.theme');
  if (btn) {
    var label = function () { btn.setAttribute('aria-label', doc.dataset.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'); };
    label();
    btn.addEventListener('click', function () {
      var next = doc.dataset.theme === 'dark' ? 'light' : 'dark';
      var apply = function () { doc.dataset.theme = next; localStorage.setItem('theme', next); label(); };
      if (!document.startViewTransition || reduce) { apply(); return; }
      var r = btn.getBoundingClientRect();
      var x = r.left + r.width / 2, y = r.top + r.height / 2;
      var rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      doc.classList.add('theme-switch');
      var vt = document.startViewTransition(apply);
      vt.ready.then(function () {
        doc.animate({ clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + rad + 'px at ' + x + 'px ' + y + 'px)'] },
          { duration: 700, easing: 'cubic-bezier(.2,.8,.2,1)', pseudoElement: '::view-transition-new(root)' });
      });
      vt.finished.then(function () { doc.classList.remove('theme-switch'); });
    });
  }
})();
