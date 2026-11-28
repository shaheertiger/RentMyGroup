// Shared types for programmatic SEO (pSEO) pages.
// Every pSEO page is a plain data object rendered by components/pseo/PseoPage.tsx,
// both in the browser and at build time (scripts/prerender.mjs).
//
// Text in `p`, `ul`, `ol`, `callout` and step bodies may contain inline links
// written as [anchor text](/path). They render as real <a href> links (and as
// markdown links in the .md twin). Use the target page's search query as the
// anchor, never "click here" or "read more".

export type Platform = 'facebook' | 'whatsapp';

export interface PseoStep {
  title: string; // rendered as an H3 that names the action
  body: string;
}

export interface PseoPath {
  role: 'admin' | 'advertiser';
  title: string;
  body: string;
  path: string;
  linkLabel: string; // query-style anchor, e.g. "Monetize your WhatsApp group: earn per post"
}

export type PseoBlock =
  | { type: 'h2'; content: string; id?: string }
  | { type: 'h3'; content: string }
  | { type: 'p'; content: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'callout'; content: string }
  | { type: 'table'; headers: string[]; rows: string[][]; caption?: string }
  | { type: 'copy'; label: string; text: string; note?: string }
  // compact: a dense chip grid (audience grids near the top of a page).
  | { type: 'links'; heading?: string; links: PseoLink[]; compact?: boolean }
  | { type: 'cta'; role: 'admin' | 'advertiser'; headline: string; body: string; buttonText: string }
  // Earnings (owner) or cost (advertiser) calculator. Rendered with default inputs at build time.
  | { type: 'calculator'; mode: 'owner' | 'advertiser'; platform?: Platform }
  // "What groups earn on Rent My Group": built from pseo/marketplace.ts (the site's own listings).
  | { type: 'marketplace-table'; mode: 'owner' | 'advertiser'; platform?: Platform }
  // Numbered steps, each an H3 naming the action.
  | { type: 'steps'; items: PseoStep[] }
  // Two clear paths (owners / advertisers) on the homepage.
  | { type: 'paths'; items: PseoPath[] }
  // Small teaser that sends template readers to the earnings calculator.
  | { type: 'calculator-teaser'; platform: Platform };

export interface PseoLink {
  label: string;
  path: string;
  desc?: string;
}

export interface PseoFaq {
  q: string;
  a: string;
}

export interface PseoCopy {
  label: string;
  text: string;
  note?: string;
}

export type PseoFamily = 'templates' | 'guides' | 'how-to' | 'money' | 'home';

export interface PseoPageData {
  path: string;
  family: PseoFamily;
  eyebrow: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  /** Template pages: one short sentence under the H1 that answers the search (mobile: above the fold). */
  answer?: string;
  /** Template pages: the single best example, shown in a copy box directly under the answer line. */
  lead?: PseoCopy;
  /** Template pages: the next two examples, shown right after the lead (before the intro). */
  top?: PseoCopy[];
  /** Shown next to each template's character count (only when the platform publishes the limit on its own help pages). */
  charLimit?: number;
  breadcrumbs: PseoLink[];
  blocks: PseoBlock[];
  faq: PseoFaq[];
  related: PseoLink[];
  updated: string; // ISO date of the last real content change
  /** Money pages and the homepage carry a calculator, so they are also a WebApplication. */
  app?: { name: string; description: string };
}

export const SITE_ORIGIN = 'https://rentmygroup.com';
export const PSEO_UPDATED = '2026-11-04';
/** Content date of the November 2026 rebuild (money pages, templates, related blocks). */
export const REBUILD_UPDATED = '2026-11-28';

/** The 7 hand-written money pages plus the homepage, in sitemap order. */
export const MONEY_PATHS = [
  '/',
  '/monetize-facebook-group',
  '/monetize-whatsapp-group',
  '/facebook-group-advertising',
  '/whatsapp-group-advertising',
  '/group-advertising-marketplace',
  '/advertise-in-online-communities',
  '/how-to-make-money-from-facebook-groups-2026',
] as const;

export const MONETIZE_PATH: Record<Platform, string> = {
  facebook: '/monetize-facebook-group',
  whatsapp: '/monetize-whatsapp-group',
};

export const ADVERTISE_PATH: Record<Platform, string> = {
  facebook: '/facebook-group-advertising',
  whatsapp: '/whatsapp-group-advertising',
};

/** Query-style anchors for the pages every related block points at (Phase 5). */
export const ANCHORS = {
  monetizeWhatsapp: 'Monetize your WhatsApp group: earn per post',
  monetizeFacebook: 'How to make money from a Facebook group',
  fbAdvertising: (niche = 'niche') => `Facebook group advertising: reach ${niche} groups`,
  waAdvertising: (niche = 'niche') => `WhatsApp group advertising: reach ${niche} groups`,
  marketplace: 'Group advertising marketplace: buy ad space in groups',
  communities: 'Advertise in online communities',
  fbGuide: 'How to make money from Facebook groups in 2026 (full guide)',
  waDescriptions: 'WhatsApp group description: 200+ to copy',
  calculator: 'Group earnings calculator',
} as const;

/** Parse [text](/path) inline links. Shared by the renderer, markdown twins and JSON-LD. */
export const INLINE_LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;
export const stripInline = (s: string) => s.replace(INLINE_LINK, '$1');
