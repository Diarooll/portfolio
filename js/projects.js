/* Projects: rows that open with a transition, and the vertical dock of screenshots. */
(function () {
  'use strict';

  document.querySelectorAll('.project').forEach(function (project) {
    var head = project.querySelector('.project-head');
    var dock = project.querySelector('.dock');
    var liveTimer;
    head.addEventListener('click', function () {
      var open = project.classList.toggle('open');
      head.setAttribute('aria-expanded', open ? 'true' : 'false');
      clearTimeout(liveTimer);
      if (dock) {
        dock.classList.remove('live');
        // after the screenshots have slid in one by one, hovering reacts at once
        if (open) liveTimer = setTimeout(function () { dock.classList.add('live'); }, 900);
      }
    });

    var caption = project.querySelector('.dock-caption');
    if (!dock) return;
    var items = Array.prototype.slice.call(dock.querySelectorAll('.dock-item'));
    items.forEach(function (it, i) { it.style.setProperty('--i', i); });
    var base = { w: 104, h: 65 };
    var grow = { w: 192, h: 120 };

    function show(i) { if (caption && items[i]) caption.textContent = items[i].dataset.cap; }

    dock.addEventListener('mousemove', function (e) {
      if (matchMedia('(max-width: 760px)').matches) return;
      var best = 0, bestD = Infinity;
      items.forEach(function (it, i) {
        var r = it.getBoundingClientRect();
        var d = Math.abs(e.clientY - (r.top + r.height / 2));
        if (d < bestD) { bestD = d; best = i; }
        var s = Math.max(0, 1 - d / 170);
        s = s * s * (3 - 2 * s);
        it.style.width = Math.round(base.w + s * grow.w) + 'px';
        it.style.height = Math.round(base.h + s * grow.h) + 'px';
      });
      show(best);
    });
    dock.addEventListener('mouseleave', function () {
      items.forEach(function (it) { it.style.width = ''; it.style.height = ''; });
    });
    items.forEach(function (it, i) {
      it.addEventListener('focus', function () { show(i); });
      it.addEventListener('click', function () {
        var viewer = document.getElementById('viewer');
        var img = it.querySelector('img');
        viewer.querySelector('img').src = img.src;
        viewer.querySelector('img').alt = img.alt;
        viewer.showModal();
      });
    });
  });

  var viewer = document.getElementById('viewer');
  if (viewer) viewer.addEventListener('click', function () { viewer.close(); });
  document.querySelectorAll('.shot').forEach(function (b) {
    b.addEventListener('click', function () {
      var img = b.querySelector('img');
      viewer.querySelector('img').src = img.src;
      viewer.querySelector('img').alt = img.alt;
      viewer.showModal();
    });
  });
})();
