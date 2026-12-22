(function () {
  'use strict';

  /* Google Analytics: only on the real site, so local previews aren't counted. */
  if (/(^|\.)dr4cun0\.com$/.test(location.hostname)) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', 'G-33RHJGERP7');
    var ga = document.createElement('script');
    ga.async = true;
    ga.src = 'https://www.googletagmanager.com/gtag/js?id=G-33RHJGERP7';
    document.head.appendChild(ga);
  }

  /* Pointing at a layer of the device, or at its name, highlights both. */
  var parts = Array.prototype.slice.call(document.querySelectorAll('.teardown [data-layer]'));

  function light(layer) {
    parts.forEach(function (el) { el.classList.toggle('is-active', el.getAttribute('data-layer') === layer); });
  }

  parts.forEach(function (el) {
    el.addEventListener('mouseenter', function () { light(el.getAttribute('data-layer')); });
    el.addEventListener('mouseleave', function () { light(null); });
  });
})();
