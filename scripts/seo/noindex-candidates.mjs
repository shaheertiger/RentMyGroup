// Phase 3: list template family/niche pages with ZERO impressions on BOTH Google and
// Bing, from the latest exports. Writes research/noindex-candidates.json. It never
// edits pseo/indexing.ts; review the list and copy paths there by hand.
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '../..');
const latest = (dir) => { const d = join(ROOT, dir); if (!existsSync(d)) return null; const xs = readdirSync(d).filter((x) => /^\d{4}-/.test(x)).sort(); return xs.length ? join(d, xs.at(-1)) : null; };
const gsc = latest('research/gsc');
const bing = latest('research/bing');
if (!gsc || !bing || !existsSync(join(gsc, 'page.csv')) || !existsSync(join(bing, 'page.csv'))) {
  console.error('Need research/gsc/<date>/page.csv and research/bing/<date>/page.csv. Run export-gsc.mjs and export-bing.mjs first.');
  process.exit(2);
}
const parse = (f) => readFileSync(f, 'utf8').trim().split('\n').slice(1).map((l) => l.match(/("([^"]|"")*"|[^,]*)(,|$)/g).map((c) => c.replace(/,$/, '').replace(/^"|"$/g, '').replace(/""/g, '"')));
const pathOf = (u) => { try { return new URL(u).pathname.replace(/\/+$/, '') || '/'; } catch { return u; } };
const imp = new Map();
const add = (src, path, n) => { const e = imp.get(path) ?? { google: 0, bing: 0 }; e[src] += n; imp.set(path, e); };
for (const r of parse(join(gsc, 'page.csv'))) add('google', pathOf(r[0]), Number(r[2]));
for (const r of parse(join(bing, 'page.csv'))) add('bing', pathOf(r[0]), Number(r[3]));
const urls = JSON.parse(readFileSync(join(ROOT, 'dist/sitemap-urls.json'), 'utf8')).map((u) => new URL(u.loc).pathname);
const RE = /^\/templates\/(facebook|whatsapp)-group-(description|rules|welcome-message)\/[a-z0-9-]+$/;
const zero = urls.filter((p) => RE.test(p)).filter((p) => { const e = imp.get(p); return !e || (e.google === 0 && e.bing === 0); });
writeFileSync(join(ROOT, 'research/noindex-candidates.json'), JSON.stringify({ gsc, bing, generated: new Date().toISOString(), count: zero.length, paths: zero }, null, 2));
console.log(`${zero.length} niche pages with 0 impressions on Google and Bing (family pages are never candidates).`);
