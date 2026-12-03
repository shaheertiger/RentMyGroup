// IndexNow: submit ONLY URLs whose lastmod changed since the live sitemap, plus URLs that left it.
// Run after a deploy:  node scripts/seo/indexnow.mjs            (dry run, prints the list)
//                      node scripts/seo/indexnow.mjs --submit   (sends it)
//                      node scripts/seo/indexnow.mjs --urls-file <file> [--submit]   (a one-off list of paths/URLs)
// Removed URLs (Dec 3, 2026): Bing Webmaster asked to "Notify IndexNow of dead links". A URL that was in the
// pre-deploy sitemap (BASELINE_SITEMAP) but is not in the new build is gone or redirected; it is never in the
// sitemap again, so it is submitted too, or Bing keeps recrawling it. docs/indexnow-removed-2026-12-03.txt is the
// one-time list of dead URLs sent that day.
import { readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '../..');
const HOST = 'rentmygroup.com';
const ORIGIN = `https://${HOST}`;
const keyFile = readdirSync(join(ROOT, 'public')).find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
const key = readFileSync(join(ROOT, 'public', keyFile), 'utf8').trim();
const fileIdx = process.argv.indexOf('--urls-file');
const baseline = process.env.BASELINE_SITEMAP; // optional: path to the pre-deploy sitemap.xml
let changed;
if (fileIdx > -1) {
  const lines = readFileSync(process.argv[fileIdx + 1], 'utf8').split('\n').map((l) => l.trim().replace(/^https?:\/\/(www\.)?rentmygroup\.com/, ''));
  changed = [...new Set(lines.filter((p) => p.startsWith('/')).map((p) => ORIGIN + p))];
  console.log(`${changed.length} URLs from ${process.argv[fileIdx + 1]}`);
} else {
  const built = JSON.parse(readFileSync(join(ROOT, 'dist/sitemap-urls.json'), 'utf8'));
  const prev = new Map();
  if (baseline) for (const m of readFileSync(baseline, 'utf8').matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g)) prev.set(m[1], m[2]);
  // Changed = new URL, or lastmod moved forward (a lastmod corrected to an older real date is not a change).
  changed = built.filter((u) => !prev.has(u.loc) || u.lastmod > prev.get(u.loc)).map((u) => u.loc);
  // Removed = in the pre-deploy sitemap, not in this build (now 404/308).
  const now = new Set(built.map((u) => u.loc));
  const removed = [...prev.keys()].filter((u) => !now.has(u));
  changed.push(...removed);
  console.log(`${changed.length - removed.length} changed URLs + ${removed.length} removed${baseline ? '' : ' (no BASELINE_SITEMAP given: every URL counts as changed; pass the pre-deploy sitemap)'}`);
}
if (!process.argv.includes('--submit')) { console.log(changed.slice(0, 20).join('\n')); process.exit(0); }
if (fileIdx < 0 && !baseline) { console.error('Refusing to submit without BASELINE_SITEMAP (no bulk resubmits).'); process.exit(2); }
if (!changed.length) { console.log('Nothing to submit.'); process.exit(0); }
const r = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${keyFile}`, urlList: changed.slice(0, 10000) }) });
console.log(`IndexNow: HTTP ${r.status}`);
if (r.status !== 200 && r.status !== 202) { console.error(await r.text()); process.exit(1); }
