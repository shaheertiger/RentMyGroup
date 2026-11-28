// Fetches URLs the way a crawler does (no JavaScript) with a normal mobile
// browser user agent and with Googlebot's, and prints a markdown table:
// URL | UA | status | title | canonical | template text in raw HTML | BreadcrumbList.
//
//   node scripts/seo/verify-live.mjs /templates/whatsapp-group-description /how-to/discord/link …
//   ORIGIN=http://localhost:4173 node scripts/seo/verify-live.mjs …   # against `vite preview`
import { inspect } from './html.mjs';

const ORIGIN = process.env.ORIGIN ?? 'https://rentmygroup.com';
const UAS = {
  browser: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36',
  googlebot: 'Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
};
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

/** First template text in a copy box (<pre>), or for pages without templates, the first numbered step list. */
function templateText(html) {
  const pre = html.match(/data-copy-box="[^"]+"[\s\S]*?<pre[^>]*>([\s\S]*?)<\/pre>/);
  if (pre) return { kind: 'template', text: decode(pre[1].replace(/<[^>]+>/g, '')).trim() };
  const ol = html.replace(/<nav[\s\S]*?<\/nav>/gi, "").match(/<main[\s\S]*?<ol[^>]*>([\s\S]*?)<\/ol>/);
  if (ol) return { kind: 'steps', text: decode(ol[1].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim() };
  return { kind: 'none', text: '' };
}

const rows = [];
let bad = 0;
for (const path of process.argv.slice(2)) {
  for (const [name, ua] of Object.entries(UAS)) {
    const res = await fetch(`${ORIGIN}${path}`, { headers: { 'user-agent': ua }, redirect: 'manual' });
    const html = await res.text();
    const r = inspect(html);
    const t = templateText(html);
    const okCanon = r.canonical === `https://rentmygroup.com${path === '/' ? '/' : path}`;
    const okText = t.text.length >= 40 && !/<div id="root"><\/div>/.test(html);
    const crumbs = r.jsonLdTypes.includes('BreadcrumbList');
    if (res.status !== 200 || !okCanon || !okText) bad++;
    rows.push(`| ${path} | ${name} | ${res.status} | ${(r.title ?? '').replace(/\|/g, '\\|')} | ${okCanon ? 'self ✓' : r.canonical} | ${okText ? `✓ ${t.kind}, ${t.text.length} chars: "${t.text.slice(0, 50).replace(/\n/g, ' ').replace(/\|/g, '\\|')}…"` : '✗'} | ${crumbs ? '✓' : '✗'} |`);
  }
}
console.log('| URL | UA | Status | Title | Canonical | Template text in raw HTML | BreadcrumbList |');
console.log('| --- | --- | --- | --- | --- | --- | --- |');
console.log(rows.join('\n'));
if (bad) { console.error(`${bad} row(s) failed`); process.exitCode = 1; }
