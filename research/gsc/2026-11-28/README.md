# Search Console export: 2026-11-28 (not available)

The export could not run from the build environment. The service account in
`GOOGLE_CLIENT_EMAIL` (gsc-reader@…) can only see one property, and it is not
rentmygroup.com:

```
GET webmasters/v3/sites            -> sc-domain:bcpnpcalculator.ca (siteRestrictedUser)
GET sites/sc-domain:rentmygroup.com -> 404 "not a verified Search Console site in this account"
GET sites/https://rentmygroup.com/  -> 404 "not a verified Search Console site in this account"
```

To fix: in Search Console for rentmygroup.com, go to Settings > Users and permissions > Add user,
add the service account email with "Restricted" (read) access, then run

    node scripts/seo/export-gsc.mjs 2026-11-28

It writes page.csv, query.csv, page-query.csv, date.csv, country.csv and device.csv here
(all available dates, about 16 months).
