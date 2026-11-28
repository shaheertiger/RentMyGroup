// Post-build step: writes static HTML for every pSEO + blog route, a markdown
// twin for each (dualmark.dev convention), sitemap.xml, sitemap.md, llms.txt,
// and robots.txt into dist/.
//
// Runs after `vite build` (client) and `vite build --ssr entry-server.tsx`.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = resolve(import.meta.dirname, '..');
const DIST = join(ROOT, 'dist');
const SSR_DIR = join(ROOT, 'dist-ssr');
const ORIGIN = 'https://rentmygroup.com';

const { render, listRoutes } = await import(pathToFileURL(join(SSR_DIR, 'entry-server.js')).href);
const template = readFileSync(join(DIST, 'index.html'), 'utf8');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const write = (rel, content) => {
  const file = join(DIST, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
};

/** index.html with title, description, canonical and social URLs set for `path`. */
function withMeta(path, title, description) {
  const url = `${ORIGIN}${path}`;
  const t = esc(title);
  const d = esc(description);
  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${t}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${d}$2`)
    .replace(/(<link rel="canonical" id="canonical-link" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta name="twitter:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:title" id="og-title" content=")[^"]*(")/, `$1${t}$2`)
    .replace(/(<meta property="og:description" id="og-desc" content=")[^"]*(")/, `$1${d}$2`)
    .replace(/(<meta name="twitter:title" id="twitter-title" content=")[^"]*(")/, `$1${t}$2`)
    .replace(/(<meta name="twitter:description" id="twitter-desc" content=")[^"]*(")/, `$1${d}$2`);
}

const ROBOTS_INDEX = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

function toHtml(page) {
  const html = withMeta(page.path, page.title, page.description)
    .replace(/(<meta name="robots" content=")[^"]*(")/, `$1${page.indexable ? ROBOTS_INDEX : 'noindex, follow'}$2`)
    .replace('<div id="root"></div>', `<div id="root">${page.html}</div>`);
  const twin = page.path === '/' ? '/index.md' : `${page.path}.md`;
  const extraHead = [
    `<link rel="alternate" type="text/markdown" href="${twin}" />`,
    page.jsonLd
      ? `<script type="application/ld+json" id="pseo-jsonld">${JSON.stringify(page.jsonLd).replace(/</g, '\\u003c')}</script>`
      : '',
  ].join('\n    ');
  return html.replace('</head>', `    ${extraHead}\n  </head>`);
}

if (!template.includes('<div id="root"></div>')) throw new Error('index.html root marker not found');

// ─── Render every route (homepage and money pages first) ────────────────────
const pages = [];
for (const path of listRoutes()) {
  const page = render(path);
  if (!page) throw new Error(`No page rendered for ${path}`);
  write(path === '/' ? 'index.html' : `${path}.html`, toHtml(page));
  write(path === '/' ? 'index.md' : `${path}.md`, page.markdown.endsWith('\n') ? page.markdown : `${page.markdown}\n`);
  pages.push(page);
}
const money = pages.filter((p) => p.section === 'Product');

// ─── sitemap.xml: indexable 200 URLs only, money pages first, real lastmod ──
const urls = pages.filter((p) => p.indexable).map((p) => {
  if (!p.lastmod) throw new Error(`No lastmod for ${p.path}`);
  return { loc: `${ORIGIN}${p.path}`, lastmod: p.lastmod };
});
write('sitemap.xml', [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod></url>`),
  '</urlset>',
  '',
].join('\n'));
write('sitemap-urls.json', JSON.stringify(urls, null, 0));

// ─── llms.txt + sitemap.md (dualmark / llmstxt.org) ──────────────────────────
const bySection = new Map();
for (const p of pages) {
  if (!bySection.has(p.section)) bySection.set(p.section, []);
  bySection.get(p.section).push(p);
}
const SECTION_ORDER = ['Product', 'Guides', 'How-to', 'Templates', 'Blog', 'Niche templates'];

write('llms.txt', [
  '# Rent My Group',
  '',
  '> Marketplace connecting advertisers with Facebook, WhatsApp, and Telegram group owners. Group owners earn from approved sponsored posts; advertisers reach niche, engaged communities. Every page below has a markdown version at the same URL with a .md suffix.',
  '',
  '## Product',
  '',
  ...money.map((p) => `- [${p.title}](${ORIGIN}${p.path === '/' ? '/index.md' : `${p.path}.md`}): ${p.description}`),
  '',
  ...SECTION_ORDER.filter((s) => s !== 'Niche templates' && s !== 'Product').flatMap((s) => [
    `## ${s}`,
    '',
    ...(bySection.get(s) ?? []).map((p) => `- [${p.title}](${ORIGIN}${p.path}.md): ${p.description}`),
    '',
  ]),
  '## Optional',
  '',
  `- [All ${(bySection.get('Niche templates') ?? []).length} niche templates](${ORIGIN}/sitemap.md): one page per niche, platform, and template type`,
  '',
].join('\n'));

write('sitemap.md', [
  '# Sitemap',
  '',
  ...SECTION_ORDER.flatMap((s) => [
    `## ${s}`,
    ...(bySection.get(s) ?? []).map((p) => `- [${p.title}](${p.path}.md)`),
    '',
  ]),
].join('\n'));

// ─── robots.txt ──────────────────────────────────────────────────────────────
write('robots.txt', [
  'User-agent: *',
  'Allow: /',
  '',
  ...['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended'].flatMap((b) => [`User-agent: ${b}`, 'Allow: /', '']),
  `Sitemap: ${ORIGIN}/sitemap.xml`,
  '',
].join('\n'));

rmSync(SSR_DIR, { recursive: true, force: true });
rmSync(join(DIST, 'index.html.tmp'), { force: true });
console.log(`prerender: ${pages.length} pages (+ .md twins), sitemap.xml (${urls.length} urls), llms.txt, sitemap.md, robots.txt`);
