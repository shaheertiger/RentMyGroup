# Bing Webmaster export: 2026-11-28 (not available)

The API key in `BINGAPIKEY2` belongs to a Bing Webmaster account whose sites are
leakless.ca, reviewstech1.blogspot.com, shaheeralikhan.com and bestbezellessmonitor.com.
rentmygroup.com is not in it (`GetUserSites`), so no stats can be read.

To fix: add rentmygroup.com in that Bing Webmaster account (Import from Google Search
Console is quickest), or use an API key from the account that has it, then run

    node scripts/seo/export-bing.mjs 2026-11-28

It writes page.csv, query.csv and page-query.csv here (Bing keeps about 6 months).
