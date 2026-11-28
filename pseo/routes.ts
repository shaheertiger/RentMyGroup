import { REBUILD_UPDATED, ANCHORS, INLINE_LINK, MONETIZE_PATH, ADVERTISE_PATH, PseoPageData, PseoBlock, PseoLink, Platform, SITE_ORIGIN, stripInline } from './types.ts';
import { getTemplatePage, templatePaths } from './templates.ts';
import { ideasPages } from './ideas.ts';
import { guidePages } from './guides.ts';
import { extraPages } from './extras.ts';
import { getHowToPage, howToPaths } from './howto.ts';
import { moneyPages } from './money.ts';
import { NOINDEX_PATHS } from './indexing.ts';
import { getNiche } from './niches.ts';
import { marketRows, sourceLine, OWNER_DEFAULTS, ADVERTISER_DEFAULTS, ownerEstimate, advertiserEstimate, money } from './marketplace.ts';

const staticPages = new Map<string, PseoPageData>([...moneyPages, ...ideasPages, ...guidePages, ...extraPages].map((p) => [p.path, p]));

/** Path prefixes owned by the pSEO system (used by App.tsx without loading this module). */
export const PSEO_PREFIXES = ['/templates', '/guides', '/how-to'];

export const isIndexable = (path: string) => !NOINDEX_PATHS.has(path);

// ─── Related block (Phase 5) ─────────────────────────────────────────────────
// Every page ends with 8-12 related links whose anchors are the target's query.

const platformOf = (path: string): Platform | undefined =>
  path.includes('whatsapp') ? 'whatsapp' : path.includes('facebook') ? 'facebook' : undefined;

/** Template families with the most impressions (brief + wave 4 notes; re-rank from the GSC export). */
export const TOP_TEMPLATE_FAMILIES: PseoLink[] = [
  { label: ANCHORS.waDescriptions, path: '/templates/whatsapp-group-description' },
  { label: 'WhatsApp group welcome message: templates to copy', path: '/templates/whatsapp-group-welcome-message' },
  { label: 'WhatsApp group rules: examples to copy', path: '/templates/whatsapp-group-rules' },
];

function coreLinks(page: PseoPageData): PseoLink[] {
  const p = platformOf(page.path);
  const nicheSlug = page.path.startsWith('/templates/') ? page.path.split('/')[3] : undefined;
  const niche = nicheSlug ? getNiche(nicheSlug)?.name.toLowerCase() : undefined;
  const monetize: PseoLink[] = p === 'facebook'
    ? [{ label: ANCHORS.monetizeFacebook, path: MONETIZE_PATH.facebook }, { label: ANCHORS.monetizeWhatsapp, path: MONETIZE_PATH.whatsapp }]
    : [{ label: ANCHORS.monetizeWhatsapp, path: MONETIZE_PATH.whatsapp }, { label: ANCHORS.monetizeFacebook, path: MONETIZE_PATH.facebook }];
  const advertising: PseoLink[] = p === 'whatsapp'
    ? [{ label: ANCHORS.waAdvertising(niche), path: ADVERTISE_PATH.whatsapp }, { label: ANCHORS.fbAdvertising(niche), path: ADVERTISE_PATH.facebook }]
    : [{ label: ANCHORS.fbAdvertising(niche), path: ADVERTISE_PATH.facebook }, { label: ANCHORS.waAdvertising(niche), path: ADVERTISE_PATH.whatsapp }];
  return [
    monetize[0],
    advertising[0],
    { label: ANCHORS.calculator, path: `${MONETIZE_PATH[p ?? 'whatsapp']}#calculator` },
    ...TOP_TEMPLATE_FAMILIES,
    monetize[1],
    advertising[1],
    { label: ANCHORS.marketplace, path: '/group-advertising-marketplace' },
    { label: 'Free Facebook and WhatsApp group templates', path: '/templates' },
    { label: 'Group how-to guides', path: '/how-to' },
  ];
}

const bare = (path: string) => path.split('#')[0];

const TEMPLATE_EXTRAS = ['/templates/whatsapp-group-introduction-message', '/templates/group-description', '/templates/facebook-page-welcome-message', '/templates/facebook-group-post-ideas', '/templates/whatsapp-group-ideas'];

function siblings(page: PseoPageData): PseoLink[] {
  let group: string[] = [];
  if (page.family === 'how-to' && page.path.split('/').length === 4) {
    const prefix = page.path.split('/').slice(0, 3).join('/') + '/';
    group = howToPaths().filter((p) => p.startsWith(prefix));
  } else if (page.family === 'guides' && page.path !== '/guides') {
    group = guidePages.map((g) => g.path).filter((p) => p !== '/guides');
  } else if (TEMPLATE_EXTRAS.includes(page.path)) {
    group = TEMPLATE_EXTRAS;
  }
  const i = group.indexOf(page.path);
  if (i < 0 || group.length < 2) return [];
  const out: PseoLink[] = [];
  for (let k = 1; k <= Math.min(3, group.length - 1); k++) {
    const path = group[(i + k) % group.length];
    const target = staticPages.get(path) ?? getHowToPage(path);
    if (target) out.push({ label: target.h1, path });
  }
  return out;
}

export function withRelated(page: PseoPageData): PseoPageData {
  const seen = new Set<string>([page.path]);
  const out: PseoLink[] = [];
  const add = (l: PseoLink) => {
    const key = l.path;
    if (seen.has(key) || (bare(l.path) === page.path && !l.path.includes('#'))) return;
    if (l.path.includes('#') && bare(l.path) === page.path) return; // no self-anchors
    seen.add(key);
    out.push(l);
  };
  // Siblings in a cycle (how-to tasks per platform, guides, template extras), so every page gets links in.
  for (const l of siblings(page)) add(l);
  // The page's own related links next (they were picked for it), then the core set.
  page.related.slice(0, 6).forEach(add);
  for (const l of coreLinks(page)) if (out.length < 12) add(l);
  for (const l of page.related.slice(6)) if (out.length < 12) add(l);
  return { ...page, related: out };
}

// ─── Lookup ─────────────────────────────────────────────────────────────────

/** Phase 4: one contextual link from each how-to page to the matching monetize page (or the homepage). */
function withHowToLink(page: PseoPageData): PseoPageData {
  if (page.family !== 'how-to' || page.path === '/how-to') return page;
  const plat = page.path.split('/')[2];
  const content = plat === 'whatsapp'
    ? `Run an active WhatsApp group? You can [${ANCHORS.monetizeWhatsapp.charAt(0).toLowerCase()}${ANCHORS.monetizeWhatsapp.slice(1)}](${MONETIZE_PATH.whatsapp}) by sharing sponsored messages you approve.`
    : plat === 'facebook'
      ? `Run an active Facebook group? Here is [how to make money from a Facebook group](${MONETIZE_PATH.facebook}) with sponsored posts you approve.`
      : `Run an active ${plat === 'telegram' ? 'Telegram group' : 'community'}? [Rent My Group lets you rent ad space in your group](/) to businesses that fit your members, and you approve every post.`;
  return { ...page, blocks: [...page.blocks, { type: 'p', content }] };
}

/** Template pages outside the 6 generated families: lead copy box + in-text monetize link. */
function withTemplateBasics(page: PseoPageData): PseoPageData {
  if (page.family !== 'templates' || page.path === '/templates') return page;
  let blocks = page.blocks;
  let lead = page.lead;
  let top = page.top;
  // Mobile-first (Step 1): H1, a one-line answer, then the first 3 templates; intro and the rest below.
  const take = () => {
    const i = blocks.findIndex((b) => b.type === 'copy');
    if (i < 0) return null;
    const c = blocks[i] as Extract<PseoBlock, { type: 'copy' }>;
    blocks = [...blocks.slice(0, i), ...blocks.slice(i + 1)];
    return { label: c.label, text: c.text, note: c.note };
  };
  if (!lead) {
    const c = take();
    if (c) lead = { ...c, label: `Best pick: ${c.label}` };
  }
  if (!top && lead) top = [take(), take()].filter((c): c is NonNullable<typeof c> => !!c);
  // Drop headings left with nothing under them after the templates moved up.
  blocks = blocks.filter((b, i) => {
    if (b.type !== 'h2' && b.type !== 'h3') return true;
    const next = blocks[i + 1];
    return !!next && !(next.type === 'h2' || (b.type === 'h3' && next.type === 'h3'));
  });
  const answer = page.answer ?? (lead ? 'Tap Copy on any template below, replace the [brackets] and paste it into your group.' : undefined);
  const p = platformOf(page.path) ?? 'whatsapp';
  const hasMonetize = blocks.some((b) => 'content' in b && typeof b.content === 'string' && b.content.includes(`](${MONETIZE_PATH[p]})`));
  if (!hasMonetize) {
    const anchor = p === 'whatsapp' ? 'monetize your WhatsApp group: earn per post' : 'make money from your Facebook group: earn per post';
    blocks = [...blocks.filter((b) => b.type !== 'cta'),
      { type: 'h2', content: `Turn your ${p === 'whatsapp' ? 'WhatsApp' : 'Facebook'} group into income` },
      { type: 'p', content: `Once your group is active, businesses will pay to reach it. You can [${anchor}](${MONETIZE_PATH[p]}): list the group for free, set your own price, and approve every sponsored post.` },
      { type: 'calculator-teaser', platform: p }];
  }
  return { ...page, answer, lead, top, blocks, updated: REBUILD_UPDATED };
}

/** Number of copy-paste templates on a page (lead + top cards + copy blocks). */
export const templateCount = (page: PseoPageData) =>
  (page.lead ? 1 : 0) + (page.top?.length ?? 0) + page.blocks.filter((b) => b.type === 'copy').length;

/** `{N}` in a title or H1 becomes the real template count, so every number in a title is true. */
function withCounts(page: PseoPageData): PseoPageData {
  if (!page.metaTitle.includes('{N}') && !page.h1.includes('{N}') && !page.metaDescription.includes('{N}')) return page;
  const n = String(templateCount(page));
  return { ...page, metaTitle: page.metaTitle.replace('{N}', n), h1: page.h1.replace('{N}', n), metaDescription: page.metaDescription.replace('{N}', n) };
}

export function getPseoPage(path: string): PseoPageData | null {
  const page = staticPages.get(path) ?? getTemplatePage(path) ?? getHowToPage(path);
  if (!page) return null;
  // Only pages whose main content changed in this release carry its date (templates and money
  // pages set it themselves). A new related block or one contextual link does not move lastmod.
  return withRelated(withCounts(withTemplateBasics(withHowToLink(page))));
}

/** Money pages first, then everything else. */
export function allPseoPaths(): string[] {
  return [...moneyPages.map((p) => p.path), ...templatePaths(), ...[...staticPages.keys()].filter((p) => !moneyPages.some((m) => m.path === p)), ...howToPaths()];
}

// ─── Structured data ─────────────────────────────────────────────────────────

const abs = (path: string) => `${SITE_ORIGIN}${path === '/' ? '/' : path}`;

/** BreadcrumbList for every page (Step 0). Shared with the blog pages in entry-server.tsx. */
export const breadcrumbLd = (crumbs: PseoLink[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((b, i) => ({ '@type': 'ListItem', position: i + 1, name: b.label, item: abs(b.path) })),
});

export function pseoJsonLd(page: PseoPageData): object {
  const url = abs(page.path);
  const graph: object[] = [breadcrumbLd(page.breadcrumbs.length ? page.breadcrumbs : [{ label: 'Home', path: '/' }])];
  if (page.family === 'home') {
    graph.push(
      {
        '@type': 'Organization',
        '@id': `${SITE_ORIGIN}/#organization`,
        name: 'Rent My Group',
        url: `${SITE_ORIGIN}/`,
        description: page.metaDescription,
      },
      { '@type': 'WebSite', '@id': `${SITE_ORIGIN}/#website`, url: `${SITE_ORIGIN}/`, name: 'Rent My Group', publisher: { '@id': `${SITE_ORIGIN}/#organization` } },
    );
  }
  const isArticle = page.family === 'templates' ? page.path !== '/templates' : page.family === 'how-to' || page.family === 'guides';
  graph.push({
    '@type': isArticle ? 'Article' : page.path === '/templates' ? 'CollectionPage' : 'WebPage',
    '@id': `${url}#page`,
    url,
    ...(isArticle ? { headline: page.h1 } : { name: page.h1 }),
    description: page.metaDescription,
    dateModified: page.updated,
    inLanguage: 'en',
    isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
    ...(isArticle ? { author: { '@id': `${SITE_ORIGIN}/#organization` }, publisher: { '@id': `${SITE_ORIGIN}/#organization` } } : {}),
  });
  if (page.app) {
    graph.push({
      '@type': 'WebApplication',
      '@id': `${url}#calculator`,
      name: page.app.name,
      description: page.app.description,
      url: `${url}#calculator`,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any (web browser)',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    });
  }
  if (page.faq.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: page.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: stripInline(f.a) } })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

// ─── Markdown twin (dualmark.dev convention) ─────────────────────────────────

const cell = (s: string) => s.replace(/\|/g, '\\|').replace(/\n/g, ' ');
const md = (s: string) => s.replace(INLINE_LINK, (_, t, h) => `[${t}](${h.startsWith('/') ? abs(h) : h})`);

function blockToMarkdown(b: PseoBlock, path: string): string {
  switch (b.type) {
    case 'h2': return `## ${b.content}`;
    case 'h3': return `### ${b.content}`;
    case 'p': return md(b.content);
    case 'ul': return b.items.map((i) => `- ${md(i)}`).join('\n');
    case 'ol': return b.items.map((i, n) => `${n + 1}. ${md(i)}`).join('\n');
    case 'callout': return `> ${md(b.content)}`;
    case 'table':
      return [
        `| ${b.headers.map(cell).join(' | ')} |`,
        `| ${b.headers.map(() => '---').join(' | ')} |`,
        ...b.rows.map((r) => `| ${r.map(cell).join(' | ')} |`),
        ...(b.caption ? ['', `*${b.caption}*`] : []),
      ].join('\n');
    case 'copy':
      return [`### ${b.label}`, '', '```text', b.text, '```', ...(b.note ? ['', `*${b.note}*`] : [])].join('\n');
    case 'links':
      return [
        ...(b.heading ? [`### ${b.heading}`, ''] : []),
        ...b.links.map((l) => `- [${l.label}](${abs(l.path)})${l.desc ? `: ${l.desc}` : ''}`),
      ].join('\n');
    case 'cta':
      return `**${b.headline}** ${b.body} [${b.buttonText}](${abs(b.role === 'advertiser' ? '/group-advertising-marketplace' : path.includes('whatsapp') ? '/monetize-whatsapp-group' : '/monetize-facebook-group')})`;
    case 'calculator': {
      if (b.mode === 'owner') {
        const d = OWNER_DEFAULTS[b.platform ?? 'whatsapp'];
        const e = ownerEstimate(d);
        return `## Group earnings calculator\n\nFormula: members × % who see a post = views per post; views ÷ 1,000 × your price per 1,000 views = price per post; × posts per month = monthly estimate.\n\nExample inputs (placeholders, not market rates): ${d.members.toLocaleString('en-US')} members, ${d.seenPct}% see a post, ${d.postsPerMonth} posts a month, ${money(d.pricePer1000)} per 1,000 views → ${e.viewsPerPost.toLocaleString('en-US')} views per post, ${money(e.pricePerPost)} per post, ${money(e.monthly)} a month.\n\n*${sourceLine('calculator')}*`;
      }
      const e = advertiserEstimate(ADVERTISER_DEFAULTS);
      const d = ADVERTISER_DEFAULTS;
      return `## Group ad cost calculator\n\nFormula: groups × members × % who see a post = total views; groups × price per post = total cost; cost ÷ views × 1,000 = cost per 1,000 views.\n\nExample inputs (placeholders, not market rates): ${d.groups} groups, ${d.membersPerGroup.toLocaleString('en-US')} members each, ${d.seenPct}% see a post, ${money(d.pricePerPost)} per post → ${e.views.toLocaleString('en-US')} views, ${money(e.cost)} total, ${money(e.costPer1000)} per 1,000 views.\n\n*${sourceLine('calculator')}*`;
    }
    case 'calculator-teaser':
      return `What could your group earn? Use the [group earnings calculator](${abs(MONETIZE_PATH[b.platform])}#calculator).`;
    case 'marketplace-table':
      return [
        '| Platform | Group size | Median price per post | Listings |',
        '| --- | --- | --- | --- |',
        ...marketRows(b.platform).map((r) => `| ${r.platform} | ${r.size} | ${r.median === '—' ? 'Not enough listings yet' : r.median} | ${r.listings} |`),
        '',
        `*${sourceLine('table')}*`,
      ].join('\n');
    case 'steps':
      return b.items.map((s, i) => `### ${i + 1}. ${s.title}\n\n${md(s.body)}`).join('\n\n');
    case 'paths':
      return b.items.map((x) => `- **${x.title}** ${x.body} [${x.linkLabel}](${abs(x.path)})`).join('\n');
  }
}

export function pseoToMarkdown(page: PseoPageData): string {
  const parts = [
    '---',
    `title: ${JSON.stringify(page.metaTitle)}`,
    `description: ${JSON.stringify(page.metaDescription)}`,
    `url: ${abs(page.path)}`,
    `updated: ${page.updated}`,
    '---',
    '',
    `# ${page.h1}`,
    '',
    ...(page.answer ? [md(page.answer), ''] : []),
    ...[page.lead, ...(page.top ?? [])].filter((c): c is NonNullable<typeof c> => !!c).flatMap((c) => [`**${c.label}**`, '', '```text', c.text, '```', '']),
    md(page.intro),
    '',
    ...page.blocks.flatMap((b) => [blockToMarkdown(b, page.path), '']),
  ];
  if (page.faq.length) {
    parts.push('## Frequently asked questions', '');
    for (const f of page.faq) parts.push(`### ${f.q}`, '', md(f.a), '');
  }
  if (page.related.length) {
    parts.push('## Related', '', ...page.related.map((l) => `- [${l.label}](${abs(l.path)})`), '');
  }
  return parts.join('\n');
}
