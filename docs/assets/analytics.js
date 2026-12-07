// Google tag loader for the KeepActive site (GitHub Pages only).
//
// Why this file exists instead of the inline snippet Google hands you:
// every page on this site sends "script-src 'self'" in its Content-Security-Policy,
// so an inline <script> block is refused by the browser. Keeping the snippet in a
// same-origin file keeps the policy tight: only 'self' plus googletagmanager.com.
//
// It is loaded after the window load event so the container never competes with
// LCP. The landing page inlines its CSS and self-hosts its fonts on purpose;
// a render-blocking third-party tag would undo that work.
//
// NOTE: this file is part of the website. It is NOT part of the Chrome extension.
// The extension ships no analytics, no remote code and no network calls.

(function () {
  var CONTAINER_ID = 'GTM-TK5XNZHH';

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;
  gtag('js', new Date());

  function load() {
    if (document.getElementById('gtm-container')) return;
    var s = document.createElement('script');
    s.id = 'gtm-container';
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + CONTAINER_ID;
    document.head.appendChild(s);
  }

  if (document.readyState === 'complete') {
    load();
  } else {
    window.addEventListener('load', load, { once: true });
  }
})();
