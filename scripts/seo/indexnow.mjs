// IndexNow: submit ONLY URLs whose lastmod changed since the live sitemap.
// Run after a deploy:  node scripts/seo/indexnow.mjs            (dry run, prints the list)
//                      node scripts/seo/indexnow.mjs --submit   (sends it)
import { readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '../..');
const HOST = 'rentmygroup.com';
const keyFile = readdirSync(join(ROOT, 'public')).find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
const key = readFileSync(join(ROOT, 'public', keyFile), 'utf8').trim();
const built = JSON.parse(readFileSync(join(ROOT, 'dist/sitemap-urls.json'), 'utf8'));
const baseline = process.env.BASELINE_SITEMAP; // optional: path to the pre-deploy sitemap.xml
const prev = new Map();
if (baseline) for (const m of readFileSync(baseline, 'utf8').matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g)) prev.set(m[1], m[2]);
// Changed = new URL, or lastmod moved forward (a lastmod corrected to an older real date is not a change).
const changed = built.filter((u) => !prev.has(u.loc) || u.lastmod > prev.get(u.loc)).map((u) => u.loc);
console.log(`${changed.length} changed URLs${baseline ? '' : ' (no BASELINE_SITEMAP given: every URL counts as changed; pass the pre-deploy sitemap)'}`);
if (!process.argv.includes('--submit')) { console.log(changed.slice(0, 20).join('\n')); process.exit(0); }
if (!baseline) { console.error('Refusing to submit without BASELINE_SITEMAP (no bulk resubmits).'); process.exit(2); }
const r = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${keyFile}`, urlList: changed }) });
console.log(`IndexNow: HTTP ${r.status}`);
