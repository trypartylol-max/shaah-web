// Google Analytics (Google tag GTM-WDX98KZT, propiedad SHAAH).
// Archivo aparte porque la CSP no permite scripts inline.
// Solo en el dominio publicado.
(function () {
  'use strict';
  if (location.hostname !== 'shaah.dafhq.com') return;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-WDX98KZT';
  document.head.appendChild(s);
})();
