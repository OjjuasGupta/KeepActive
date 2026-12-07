// Google Tag Manager loader for the KeepActive website only.
//
// This file is never included in the Chrome extension package. The extension
// remains local-only: no analytics, tracking, remote code or network calls.
//
// The site loads GTM after the window load event so analytics does not compete
// with the page's critical rendering work. The matching page CSP permits only
// the Google Tag Manager and Google Analytics endpoints needed by the container.

(function () {
  'use strict';

  var CONTAINER_ID = 'GTM-TK5XNZHH';

  window.dataLayer = window.dataLayer || [];

  function load() {
    if (document.getElementById('gtm-container')) return;

    window.dataLayer.push({
      'gtm.start': new Date().getTime(),
      event: 'gtm.js'
    });

    var script = document.createElement('script');
    script.id = 'gtm-container';
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(CONTAINER_ID);
    document.head.appendChild(script);
  }

  if (document.readyState === 'complete') {
    load();
  } else {
    window.addEventListener('load', load, { once: true });
  }
}());
