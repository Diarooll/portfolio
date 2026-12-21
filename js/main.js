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

  // intro: plays on every load, but not when coming back from a project page
  var intro = document.querySelector('.intro');
  var fromInside = document.referrer && document.referrer.indexOf(location.host) !== -1;
  function go() { doc.classList.add('go'); startReveals(); }
  if (intro && !reduce && !fromInside) {
    intro.classList.add('on');
    doc.style.overflow = 'hidden';
    var done = false;
    // the intro words travel to where the same words sit on the home page
    var finish = function () {
      if (done) return;
      done = true;
      var nI = intro.querySelector('.intro-name'), rI = intro.querySelector('.intro-role');
      var nH = document.querySelector('.stage .name'), pH = document.querySelector('.stage .place');
      var roleH = pH.querySelector('.place-role'), city = pH.querySelector('.place-city');
      var ease = 'cubic-bezier(.76, 0, .24, 1)', dur = 1100;
      // the home line is measured where it will rest, hidden, so the words can land on it exactly
      pH.classList.remove('reveal');
      pH.style.opacity = '0';
      function to(a, b, scale) {
        var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
        return 'translate(' + ((rb.left + rb.width / 2) - (ra.left + ra.width / 2)) + 'px,' + ((rb.top + rb.height / 2) - (ra.top + ra.height / 2)) + 'px) scale(' + scale + ')';
      }
      var fs = function (el) { return parseFloat(getComputedStyle(el).fontSize); };
      var muted = getComputedStyle(pH).color;
      nI.animate([{ transform: 'none' }, { transform: to(nI, nH, fs(nH) / fs(nI)) }], { duration: dur, easing: ease, fill: 'forwards' });
      rI.style.animation = 'none'; rI.style.transform = 'none'; rI.style.opacity = '1'; rI.style.filter = 'none';
      rI.animate([
        { transform: 'none', color: getComputedStyle(rI).color },
        { transform: to(rI, roleH, fs(roleH) / fs(rI)), color: muted }
      ], { duration: dur, easing: ease, fill: 'forwards' });
      intro.animate([{ backgroundColor: getComputedStyle(intro).backgroundColor }, { backgroundColor: 'transparent' }], { duration: dur * 0.8, delay: dur * 0.2, easing: 'ease-out', fill: 'forwards' });
      // the rest of the line arrives after the words have landed
      city.style.opacity = '0';
      setTimeout(function () {
        pH.style.opacity = '';
        city.animate([{ opacity: 0, transform: 'translateX(-8px)', filter: 'blur(4px)' }, { opacity: 1, transform: 'none', filter: 'none' }], { duration: 600, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' });
        city.style.opacity = '';
      }, dur);
      setTimeout(function () {
        nH.classList.add('landed');
        intro.remove();
        doc.style.overflow = '';
        go();
      }, dur);
    };
    setTimeout(finish, 2600);
    intro.addEventListener('click', finish);
    addEventListener('keydown', finish, { once: true });
  } else {
    if (intro) intro.remove();
    setTimeout(go, 0);
  }

  // cascade: siblings that enter together are staggered
  function startReveals() {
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
      }).catch(function () {});
      vt.finished.catch(function () {}).then(function () { doc.classList.remove('theme-switch'); });
    });
  }
})();
