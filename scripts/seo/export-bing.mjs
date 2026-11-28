// Export Bing Webmaster Tools page and query stats to research/bing/<date>/. Read only.
//   BINGAPIKEY2 (or BING_API_KEY): an API key from a Bing Webmaster account that has
//   rentmygroup.com verified (Settings > API access).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '../..');
const key = process.env.BING_API_KEY || process.env.BINGAPIKEY2;
const OUT = join(ROOT, 'research/bing', process.argv[2] || new Date().toISOString().slice(0, 10));
const base = 'https://ssl.bing.com/webmaster/api.svc/json';
const call = async (m, q = {}) => {
  const r = await fetch(`${base}/${m}?${new URLSearchParams({ ...q, apikey: key })}`);
  const j = await r.json();
  if (j.ErrorCode !== undefined) throw new Error(`${m}: ${JSON.stringify(j)}`);
  return j.d;
};

const sites = await call('GetUserSites');
const site = sites.map((s) => s.Url).find((u) => /\/\/(www\.)?rentmygroup\.com\/?$/.test(u));
if (!site) { console.error(`rentmygroup.com is not in this Bing account. Sites: ${sites.map((s) => s.Url).join(', ')}`); process.exit(2); }
mkdirSync(OUT, { recursive: true });
const csv = (rows, cols) => [cols.join(','), ...rows.map((r) => cols.map((c) => `"${String(r[c] ?? '').replace(/"/g, '""')}"`).join(','))].join('\n') + '\n';
const pages = await call('GetPageStats', { siteUrl: site });
writeFileSync(join(OUT, 'page.csv'), csv(pages, ['Query', 'Date', 'Clicks', 'Impressions', 'AvgClickPosition', 'AvgImpressionPosition']));
const queries = await call('GetQueryStats', { siteUrl: site });
writeFileSync(join(OUT, 'query.csv'), csv(queries, ['Query', 'Date', 'Clicks', 'Impressions', 'AvgClickPosition', 'AvgImpressionPosition']));
const pq = [];
for (const page of [...new Set(pages.map((p) => p.Query))]) {
  for (const r of await call('GetPageQueryStats', { siteUrl: site, page })) pq.push({ Page: page, ...r });
}
writeFileSync(join(OUT, 'page-query.csv'), csv(pq, ['Page', 'Query', 'Date', 'Clicks', 'Impressions', 'AvgClickPosition', 'AvgImpressionPosition']));
writeFileSync(join(OUT, 'meta.json'), JSON.stringify({ site, exported: new Date().toISOString(), note: 'Bing returns about 6 months; Page rows use the field name "Query" for the URL.' }, null, 2));
console.log(`bing: ${pages.length} page rows, ${queries.length} query rows, ${pq.length} page+query rows`);
