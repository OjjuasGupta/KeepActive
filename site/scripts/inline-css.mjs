// Inlines docs/assets/site.css into docs/index.html so the first paint doesn't wait on a
// stylesheet request, and allows that exact block in the Content-Security-Policy by hash.
// Safe to run repeatedly: it replaces what it wrote last time.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const docs = new URL('../../docs/', import.meta.url);
const htmlUrl = new URL('index.html', docs);

// Font paths in site.css are relative to assets/; the page lives one level up.
const css = readFileSync(new URL('assets/site.css', docs), 'utf8')
  .replace(/url\((["']?)fonts\//g, 'url($1assets/fonts/')
  .trim();
const hash = createHash('sha256').update(css).digest('base64');
const block = `<!--inline-css--><style>${css}</style><!--/inline-css-->`;

let html = readFileSync(htmlUrl, 'utf8');
const link = '<link rel="stylesheet" href="assets/site.css">';
if (html.includes(link)) {
  html = html.replace(link, () => block);
} else if (/<!--inline-css-->[\s\S]*?<!--\/inline-css-->/.test(html)) {
  html = html.replace(/<!--inline-css-->[\s\S]*?<!--\/inline-css-->/, () => block);
} else {
  throw new Error('index.html has neither the stylesheet link nor an inline-css block');
}

const csp = /style-src 'self'[^;"]*/;
if (!csp.test(html)) throw new Error('style-src not found in the CSP');
html = html.replace(csp, `style-src 'self' 'sha256-${hash}'`);

writeFileSync(htmlUrl, html);
console.log(`inlined site.css (${css.length} bytes), CSP hash sha256-${hash}`);
