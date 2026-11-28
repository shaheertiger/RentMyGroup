// Which pages are kept out of the index (Phase 3).
//
// Rule: a template family or niche page is set to noindex,follow ONLY when it has
// zero impressions on BOTH Google Search Console and Bing Webmaster Tools over all
// available dates. It stays live, stays linked from its family page, and is left
// out of the sitemap. Nothing is deleted or redirected.
//
// Status 2026-11-28: the list is EMPTY on purpose. Neither credential available to
// this build can read rentmygroup.com (the Search Console service account only sees
// another property, and the Bing API key's account does not include the site), so
// "zero on both" cannot be proven for any page. Run
//   node scripts/seo/export-gsc.mjs && node scripts/seo/export-bing.mjs
//   node scripts/seo/noindex-candidates.mjs
// once access is granted; it writes the proven-zero list to
// research/noindex-candidates.json. Copy reviewed paths here.

export const NOINDEX_PATHS: ReadonlySet<string> = new Set<string>([]);
