// SEO build checks (run after scripts/prerender.mjs). Reads dist/ the way a
// crawler that does not run JavaScript would and fails the build on:
//   - any sitemap URL with < 300 words, not exactly one H1, a duplicate title or
//     meta description, or a canonical that is not its own apex URL
//   - any money page with < 500 words, no rendered calculator, or no data table /
//     labelled formula
//   - any $ price on a checked page without a source line (sample size and dates)
//   - any template page without a copy box above the first H2, or without an
//     in-text link to its platform's monetize page
//   - identical lastmod values across the whole sitemap
//   - any indexable page with < 3 in-content links in, or deeper than 2 clicks
//
//   node scripts/seo/check.mjs            # check only
//   node scripts/seo/check.mjs --report   # also write docs/seo/link-report.{md,csv}
import { readFileSync, existsSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { inspect } from './html.mjs';

const ROOT = resolve(import.meta.dirname, '../..');
const DIST = join(ROOT, 'dist');
const ORIGIN = 'https://rentmygroup.com';
const MONEY = ['/', '/monetize-facebook-group', '/monetize-whatsapp-group', '/facebook-group-advertising', '/whatsapp-group-advertising', '/group-advertising-marketplace', '/advertise-in-online-communities', '/how-to-make-money-from-facebook-groups-2026'];
const TEMPLATE_RE = /^\/templates\/(facebook|whatsapp)-group-(description|rules|welcome-message)(\/[a-z0-9-]+)?$/;
// Blog posts predate this rule and quote prices from outside sources without a
// sample note. They are reported (not failed) until they are rewritten; see docs/fix-2026-11.md.
const PRICE_CHECK_EXEMPT = (p) => p === '/blog' || p.startsWith('/blog/');

const fileFor = (path) => join(DIST, path === '/' ? 'index.html' : `${path}.html`);
const urls = JSON.parse(readFileSync(join(DIST, 'sitemap-urls.json'), 'utf8'));
const paths = urls.map((u) => u.loc.slice(ORIGIN.length) || '/');
const errors = [];
const warnings = [];
const fail = (path, msg) => errors.push(`${path}: ${msg}`);

const pages = new Map();
for (const path of paths) {
  const f = fileFor(path);
  if (!existsSync(f)) { fail(path, 'in sitemap but no HTML file (would 404)'); continue; }
  pages.set(path, inspect(readFileSync(f, 'utf8')));
}

// ─── Per-page checks ────────────────────────────────────────────────────────
const titles = new Map();
const descs = new Map();
for (const [path, r] of pages) {
  const expectCanonical = `${ORIGIN}${path === '/' ? '/' : path}`;
  if (r.words < 300) fail(path, `${r.words} words in raw HTML (< 300)`);
  if (r.h1s.length !== 1) fail(path, `${r.h1s.length} H1s`);
  if (r.canonical !== expectCanonical) fail(path, `canonical ${r.canonical} ≠ ${expectCanonical}`);
  if (r.robots && /noindex/.test(r.robots)) fail(path, 'noindex page listed in the sitemap');
  if (!r.title) fail(path, 'no title');
  if (!r.description) fail(path, 'no meta description');
  (titles.get(r.title) ?? titles.set(r.title, []).get(r.title)).push(path);
  (descs.get(r.description) ?? descs.set(r.description, []).get(r.description)).push(path);

  const sourced = /data-source="(calculator|table)"/.test(r.mainHtml);
  if (/\$\s?\d/.test(r.text.replace(/\[[^\]]*\]/g, '')) && !sourced) {
    if (PRICE_CHECK_EXEMPT(path)) warnings.push(`${path}: $ figures without a source line (blog, exempt for now)`);
    else fail(path, 'price/earnings figure without a source line');
  }

  if (MONEY.includes(path)) {
    if (r.words < 500) fail(path, `money page has ${r.words} words (< 500)`);
    if (!r.mainHtml.includes('id="calculator"') || !r.mainHtml.includes('data-source="calculator"')) fail(path, 'calculator not rendered');
    if (!/data-source="table"/.test(r.mainHtml) && !/Formula:/.test(r.mainHtml)) fail(path, 'no real-data table or labelled formula');
    if (!r.jsonLdTypes.includes('WebApplication') || !r.jsonLdTypes.includes('FAQPage')) fail(path, `JSON-LD missing WebApplication/FAQPage (${r.jsonLdTypes})`);
  }

  // No year in titles or headings (it dates the page and has to be edited every January).
  if (/\b20\d\d\b/.test(r.title ?? '')) fail(path, `year in title: ${r.title}`);
  for (const m of r.mainHtml.matchAll(/<h([1-3])[^>]*>([\s\S]*?)<\/h\1>/g)) {
    const t = m[2].replace(/<[^>]+>/g, '');
    if (/\b20\d\d\b/.test(t)) fail(path, `year in H${m[1]}: ${t}`);
  }

  // Step 0: BreadcrumbList on every page.
  if (!r.jsonLdTypes.includes('BreadcrumbList')) fail(path, 'JSON-LD missing BreadcrumbList');
  // Facts we could not verify on the platform's own help pages stay off the site.
  if (/2,048|2048 characters/.test(r.text)) fail(path, 'states a WhatsApp description limit that WhatsApp\'s Help Center does not publish');

  // Step 1: template pages are mobile-first: H1, one-line answer, then 3 templates with Copy + character count before any H2.
  if (path.startsWith('/templates/') && r.mainHtml.includes('data-copy-box="lead"')) {
    const h2 = r.mainHtml.search(/<h2[\s>]/);
    const above = h2 >= 0 ? r.mainHtml.slice(0, h2) : r.mainHtml;
    const answer = above.indexOf('data-answer');
    const h1 = above.search(/<h1[\s>]/);
    if (answer < 0 || answer < h1 || answer > above.indexOf('data-copy-box="lead"')) fail(path, 'no one-line answer between the H1 and the first template');
    const boxes = (above.match(/data-copy-box="/g) || []).length;
    if (boxes < 3) fail(path, `${boxes} templates above the first H2 (< 3)`);
    const all = (r.mainHtml.match(/data-copy-box="/g) || []).length;
    const counts = (r.mainHtml.match(/data-char-count="/g) || []).length;
    if (counts !== all) fail(path, `${all - counts} template card(s) without a character count`);
  }

  const tm = path.match(TEMPLATE_RE);
  if (tm) {
    const lead = r.mainHtml.indexOf('data-copy-box="lead"');
    const h2 = r.mainHtml.search(/<h2[\s>]/);
    if (lead < 0 || (h2 >= 0 && lead > h2)) fail(path, 'no copy box above the first H2');
    const monetize = tm[1] === 'whatsapp' ? '/monetize-whatsapp-group' : '/monetize-facebook-group';
    const body = r.mainHtml.split(/<h2[^>]*>Related<\/h2>/)[0];
    if (!body.includes(`href="${monetize}"`)) fail(path, `no in-text link to ${monetize}`);
    for (const t of ['Article', 'FAQPage', 'BreadcrumbList']) if (!r.jsonLdTypes.includes(t)) fail(path, `JSON-LD missing ${t}`);
  }
}
for (const [t, ps] of titles) if (ps.length > 1) fail(ps.join(', '), `duplicate title "${t}"`);
for (const [d, ps] of descs) if (ps.length > 1) fail(ps.join(', '), `duplicate meta description`);
if (new Set(urls.map((u) => u.lastmod)).size < 2) fail('sitemap', 'every lastmod is identical');
const today = new Date().toISOString().slice(0, 10);
for (const u of urls) if (!/^\d{4}-\d{2}-\d{2}$/.test(u.lastmod) || u.lastmod > today) fail(u.loc, `bad lastmod ${u.lastmod}`);

// ─── Link graph: in-content links in, click depth ───────────────────────────
const norm = (href) => {
  if (!href || href.startsWith('#') || href.startsWith('mailto:')) return null;
  let h = href.startsWith(ORIGIN) ? href.slice(ORIGIN.length) || '/' : href;
  if (!h.startsWith('/')) return null;
  h = h.split(/[?#]/)[0].replace(/\/+$/, '') || '/';
  return h;
};
const inContent = new Map(paths.map((p) => [p, new Set()]));
const outAll = new Map();
for (const [path, r] of pages) {
  const all = new Set(r.links.map((l) => norm(l.href)).filter((h) => h && pages.has(h) && h !== path));
  outAll.set(path, all);
  const content = r.mainHtml.replace(/<nav[\s\S]*?<\/nav>/gi, '');
  for (const m of content.matchAll(/<a\s[^>]*href="([^"]*)"/gi)) {
    const h = norm(m[1]);
    if (h && h !== path && inContent.has(h)) inContent.get(h).add(path);
  }
}
const depth = new Map([['/', 0]]);
const queue = ['/'];
while (queue.length) {
  const p = queue.shift();
  for (const q of outAll.get(p) ?? []) if (!depth.has(q)) { depth.set(q, depth.get(p) + 1); queue.push(q); }
}
const rows = paths.map((p) => ({ path: p, inLinks: inContent.get(p)?.size ?? 0, depth: depth.get(p) ?? Infinity, words: pages.get(p)?.words ?? 0 }));
for (const r of rows) {
  if (r.path !== '/' && r.inLinks < 3) fail(r.path, `${r.inLinks} in-content links in (< 3)`);
  if (r.depth > 2) fail(r.path, `click depth ${r.depth} (> 2)`);
}

if (process.argv.includes('--report')) {
  mkdirSync(join(ROOT, 'docs/seo'), { recursive: true });
  writeFileSync(join(ROOT, 'docs/seo/link-report.csv'), ['path,in_content_links_in,click_depth,raw_html_words', ...rows.map((r) => `${r.path},${r.inLinks},${r.depth},${r.words}`)].join('\n') + '\n');
  const byDepth = [0, 1, 2].map((d) => rows.filter((r) => r.depth === d).length);
  const money = rows.filter((r) => MONEY.includes(r.path));
  const min = Math.min(...rows.filter((r) => r.path !== '/').map((r) => r.inLinks));
  writeFileSync(join(ROOT, 'docs/seo/link-report.md'), [
    '# Link report (generated by `node scripts/seo/check.mjs --report`)',
    '',
    `Indexable pages: ${rows.length}. Click depth from the homepage: ${byDepth[0]} at 0, ${byDepth[1]} at 1, ${byDepth[2]} at 2, ${rows.filter((r) => r.depth > 2).length} deeper.`,
    `In-content links in (distinct linking pages, inside <main>, breadcrumbs excluded): minimum ${min}, median ${rows.map((r) => r.inLinks).sort((a, b) => a - b)[Math.floor(rows.length / 2)]}.`,
    '',
    '## Money pages',
    '',
    '| Page | In-content links in | Click depth | Raw-HTML words |',
    '| --- | --- | --- | --- |',
    ...money.map((r) => `| ${r.path} | ${r.inLinks} | ${r.depth} | ${r.words} |`),
    '',
    'Every indexable page is listed in `link-report.csv`.',
    '',
  ].join('\n'));
}

for (const w of warnings) console.warn(`seo-check warning: ${w}`);
if (errors.length) {
  console.error(`seo-check: ${errors.length} problem(s)`);
  for (const e of errors.slice(0, 80)) console.error(`  ✗ ${e}`);
  process.exit(1);
}
console.log(`seo-check: ${pages.size} sitemap URLs pass (words, H1, title/meta, canonical, money pages, templates, prices, lastmod, links ≥3 in, depth ≤2)`);
