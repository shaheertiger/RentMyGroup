// Export Search Console data (all available dates, ~16 months) per page, per query
// and per page+query to research/gsc/<date>/. Read only.
//   GOOGLE_CLIENT_EMAIL / GOOGLE_PRIVATE_KEY: a service account added as a user on the
//   rentmygroup.com property (Search Console > Settings > Users and permissions).
//   GSC_SITE (optional): defaults to sc-domain:rentmygroup.com, then https://rentmygroup.com/
import crypto from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '../..');
const today = new Date().toISOString().slice(0, 10);
const OUT = join(ROOT, 'research/gsc', process.argv[2] || today);

async function token() {
  const now = Math.floor(Date.now() / 1000);
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const head = b64({ alg: 'RS256', typ: 'JWT' });
  const claim = b64({ iss: process.env.GOOGLE_CLIENT_EMAIL, scope: 'https://www.googleapis.com/auth/webmasters.readonly', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 });
  const sig = crypto.createSign('RSA-SHA256').update(`${head}.${claim}`).sign(process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n')).toString('base64url');
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${head}.${claim}.${sig}` }) });
  const j = await r.json();
  if (!j.access_token) throw new Error(`token: ${JSON.stringify(j)}`);
  return j.access_token;
}

const tok = await token();
const api = (path, body) => fetch(`https://www.googleapis.com/webmasters/v3/${path}`, { method: body ? 'POST' : 'GET', headers: { Authorization: `Bearer ${tok}`, 'content-type': 'application/json' }, body: body && JSON.stringify(body) }).then((r) => r.json());

const sites = (await api('sites')).siteEntry?.map((s) => s.siteUrl) ?? [];
const site = process.env.GSC_SITE || ['sc-domain:rentmygroup.com', 'https://rentmygroup.com/'].find((s) => sites.includes(s));
if (!site) { console.error(`No rentmygroup.com property for ${process.env.GOOGLE_CLIENT_EMAIL}. Visible: ${sites.join(', ') || 'none'}`); process.exit(2); }

const end = today;
const start = new Date(Date.now() - 16 * 30 * 864e5).toISOString().slice(0, 10);
mkdirSync(OUT, { recursive: true });
for (const dims of [['page'], ['query'], ['page', 'query'], ['date'], ['country'], ['device']]) {
  const rows = [];
  for (let startRow = 0; ; startRow += 25000) {
    const r = await api(`sites/${encodeURIComponent(site)}/searchAnalytics/query`, { startDate: start, endDate: end, dimensions: dims, rowLimit: 25000, startRow, dataState: 'all' });
    if (r.error) throw new Error(JSON.stringify(r.error));
    rows.push(...(r.rows ?? []));
    if (!r.rows || r.rows.length < 25000) break;
  }
  const name = dims.join('-');
  const csv = [[...dims, 'clicks', 'impressions', 'ctr', 'position'].join(','), ...rows.map((x) => [...x.keys.map((k) => `"${String(k).replace(/"/g, '""')}"`), x.clicks, x.impressions, x.ctr.toFixed(4), x.position.toFixed(2)].join(','))].join('\n');
  writeFileSync(join(OUT, `${name}.csv`), csv + '\n');
  console.log(`${name}: ${rows.length} rows`);
}
writeFileSync(join(OUT, 'meta.json'), JSON.stringify({ site, start, end, exported: new Date().toISOString() }, null, 2));
