// Rent My Group's own marketplace data: the "unique part" of the money pages.
//
// Every price or earnings figure on the site must come from here (with its sample
// size and date range) or from a formula the reader controls. Nothing is invented.
//
// Status on 2026-11-28 (see docs/fix-2026-11.md, Phase 0 step 6):
// - The marketplace is in early access. Owners and advertisers join through the
//   waitlist form (components/WaitlistModal.tsx), which emails the submission; it
//   is not stored in a database the site can read.
// - There is no listings, prices or bookings table anywhere we have access to.
//   The only Neon project on the account ("fanout") belongs to a different app.
// - So: 0 published listings, 0 prices per post, 0 completed bookings.
//
// When real listings exist, add them to LISTINGS (or generate this file from the
// database at build time). The tables and the calculator note update themselves,
// and a cell only appears once its row has MIN_SAMPLE listings.

import type { Platform } from './types.ts';

export interface Listing {
  platform: Platform | 'telegram';
  members: number;
  pricePerPost: number; // USD, the owner's asking price for one approved post
  niche: string; // pseo/niches.ts slug
  listedOn: string; // ISO date
}

export const LISTINGS: Listing[] = [];
export const COMPLETED_BOOKINGS = 0;
/** Date the counts above were last checked. */
export const DATA_AS_OF = '2026-11-28';
/** A table cell (median) is shown only when at least this many listings back it. */
export const MIN_SAMPLE = 5;

export const SIZE_BUCKETS: { label: string; min: number; max: number }[] = [
  { label: 'Under 1,000 members', min: 0, max: 999 },
  { label: '1,000 to 9,999 members', min: 1000, max: 9999 },
  { label: '10,000+ members', min: 10000, max: Infinity },
];

const PLATFORM_LABEL: Record<Listing['platform'], string> = { facebook: 'Facebook', whatsapp: 'WhatsApp', telegram: 'Telegram' };

const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

const fmtDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** Human sample description, e.g. "based on 0 listings, as of 28 Nov 2026". */
export function sampleNote(): string {
  if (LISTINGS.length === 0) return `based on 0 listings and ${COMPLETED_BOOKINGS} completed bookings, as of ${fmtDate(DATA_AS_OF)}`;
  const dates = LISTINGS.map((l) => l.listedOn).sort();
  return `based on ${LISTINGS.length} listings, ${fmtDate(dates[0])} to ${fmtDate(dates[dates.length - 1])}`;
}

export interface MarketRow {
  platform: string;
  size: string;
  median: string; // "—" when the row has fewer than MIN_SAMPLE listings
  listings: number;
}

export function marketRows(platform?: Platform): MarketRow[] {
  const platforms: Listing['platform'][] = platform ? [platform] : ['facebook', 'whatsapp'];
  const rows: MarketRow[] = [];
  for (const p of platforms) {
    for (const b of SIZE_BUCKETS) {
      // WhatsApp groups top out at 1,024 members, so the 10,000+ bucket never applies.
      if (p === 'whatsapp' && b.min >= 10000) continue;
      const xs = LISTINGS.filter((l) => l.platform === p && l.members >= b.min && l.members <= b.max).map((l) => l.pricePerPost);
      rows.push({
        platform: PLATFORM_LABEL[p],
        size: p === 'whatsapp' && b.min === 1000 ? '1,000 to 1,024 members' : b.label,
        median: xs.length >= MIN_SAMPLE ? `$${median(xs).toFixed(0)}` : '—',
        listings: xs.length,
      });
    }
  }
  return rows;
}

/** True once any row has enough listings to show a median. Titles may then quote a range. */
export const hasPriceData = () => marketRows().some((r) => r.median !== '—');

// ─── Calculator formula ─────────────────────────────────────────────────────
// Until LISTINGS has enough data, the calculator is a plain formula the reader
// fills in. The defaults are placeholders, labelled as such on the page; they are
// not market rates and the page says so.

export interface OwnerInputs {
  members: number;
  seenPct: number; // % of members who see a sponsored post
  postsPerMonth: number;
  pricePer1000: number; // the owner's own price per 1,000 views (USD)
}

export interface AdvertiserInputs {
  groups: number;
  membersPerGroup: number;
  seenPct: number;
  pricePerPost: number; // what each owner asks for one post (USD)
}

export const OWNER_DEFAULTS: Record<Platform, OwnerInputs> = {
  facebook: { members: 5000, seenPct: 20, postsPerMonth: 4, pricePer1000: 10 },
  whatsapp: { members: 500, seenPct: 50, postsPerMonth: 4, pricePer1000: 10 },
};

export const ADVERTISER_DEFAULTS: AdvertiserInputs = { groups: 5, membersPerGroup: 2000, seenPct: 30, pricePerPost: 10 };

export function ownerEstimate(i: OwnerInputs) {
  const viewsPerPost = Math.round(i.members * (i.seenPct / 100));
  const pricePerPost = (viewsPerPost * i.pricePer1000) / 1000;
  return { viewsPerPost, pricePerPost, monthly: pricePerPost * i.postsPerMonth };
}

export function advertiserEstimate(i: AdvertiserInputs) {
  const views = Math.round(i.groups * i.membersPerGroup * (i.seenPct / 100));
  const cost = i.groups * i.pricePerPost;
  return { views, cost, costPer1000: views > 0 ? (cost / views) * 1000 : 0 };
}

export const money = (n: number) => `$${n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;

/** The source line printed under every calculator and table. The build check looks for it. */
export function sourceLine(kind: 'calculator' | 'table'): string {
  return kind === 'calculator'
    ? `Source: a formula with editable example inputs, not marketplace prices. Rent My Group data: ${sampleNote()}.`
    : `Source: Rent My Group listings, ${sampleNote()}. A median appears once a row has ${MIN_SAMPLE} or more listings.`;
}
