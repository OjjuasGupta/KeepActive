// Google tag (GTM-TK5XNZHH) loader for the KeepActive website only.
//
// This file is never included in the Chrome extension package. The extension
// remains local-only: no analytics, tracking, remote code or network calls.
//
// This mirrors the "Install manually" snippet from Google Analytics
// (gtm.js + dataLayer + gtag('js')) but lives in an external file so the
// site's strict Content-Security-Policy (no inline scripts) stays intact.
// Each page CSP permits only the Google Tag Manager / Google Analytics hosts.

(function () {
  'use strict';

  var CONTAINER_ID = 'GTM-TK5XNZHH';
  var STORE_HOST = 'chromewebstore.google.com';

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  // Official Google tag bootstrap.
  if (!document.getElementById('google-tag')) {
    var script = document.createElement('script');
    script.id = 'google-tag';
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(CONTAINER_ID);
    document.head.appendChild(script);
    gtag('js', new Date());
  }

  // Count clicks on "Add to Chrome" / Chrome Web Store links so install intent
  // can be compared with the Chrome Web Store dashboard's install numbers.
  document.addEventListener('click', function (event) {
    var link = event.target && event.target.closest ? event.target.closest('a[href]') : null;
    if (!link) return;
    var href = link.getAttribute('href') || '';
    if (href.indexOf(STORE_HOST) === -1) return;
    gtag('event', 'install_click', {
      link_url: href,
      link_text: (link.textContent || '').trim().slice(0, 80),
      page_path: location.pathname
    });
  }, { passive: true });
}());
