# Query map: one search family per page (2026-11-28)

Each money page owns one search family. Its title, H1 and first sentence answer that
search, and every other page links to it with the family's query as the anchor.

| Search family | Owner page | Title (new) | H1 |
| --- | --- | --- | --- |
| how to make money from a facebook group · monetize facebook group | `/monetize-facebook-group` | How to Make Money From a Facebook Group (2026): 6 Ways, Ranked | How to Make Money From a Facebook Group |
| monetize whatsapp group · make money from whatsapp group | `/monetize-whatsapp-group` | Monetize Your WhatsApp Group (2026): 6 Ways to Make Money, Ranked | How to Monetize a WhatsApp Group |
| facebook group advertising · advertise in facebook groups | `/facebook-group-advertising` | Facebook Group Advertising (2026): Advertise in Facebook Groups in 4 Steps | Facebook Group Advertising |
| whatsapp group advertising | `/whatsapp-group-advertising` | WhatsApp Group Advertising (2026): Reach Group Members in 4 Steps | WhatsApp Group Advertising |
| group advertising marketplace · buy ad space in groups | `/group-advertising-marketplace` | Group Advertising Marketplace (2026): Buy Ad Space in Groups in 4 Steps | Group Advertising Marketplace |
| advertise in online communities | `/advertise-in-online-communities` | Advertise in Online Communities (2026): 5 Community Types Compared | Advertise in Online Communities |
| facebook group monetization guide · (long-tail, step by step) | `/how-to-make-money-from-facebook-groups-2026` | Facebook Group Monetization (2026): 6 Methods Step by Step | Facebook Group Monetization in 2026: The Complete Guide |
| rent my group · rent ad space in facebook / whatsapp groups | `/` | Rent My Group: Rent Ad Space in Facebook & WhatsApp Groups (2026) | Rent ad space in Facebook and WhatsApp groups |

Titles use a price range only when `pseo/marketplace.ts` has enough listings
(`hasPriceData()`); today it has none, so they use counts that are true on the page
("6 Ways", "4 Steps", "5 Community Types").

## The 2026 guide vs /monetize-facebook-group

The two pages targeted the same search ("how to make money from Facebook groups"). Search
Console per-query data was not readable (see `docs/fix-2026-11.md`), so the overlap was judged
from intent and titles, and it is total. Following the brief, the 2026 page is now the long
guide (each method step by step, 1,500+ words of content). Its first sentence links to
`/monetize-facebook-group` with the query as anchor, and its title moves to the long-tail
"Facebook Group Monetization (2026)". No redirect was added.

## Other pages competing for the same families (needs your decision)

These pages compete with the owner pages above. They were **not** redirected or retitled.
Each now links to the owner page from its Related block, with the query as anchor.

| Competing page | Competes with | Suggested action (needs your OK) |
| --- | --- | --- |
| `/blog/how-to-make-money-from-a-facebook-group` | `/monetize-facebook-group` | 301 to the monetize page, or retitle to a long-tail angle |
| `/blog/best-ways-facebook-group-admins-earn-money` | `/monetize-facebook-group` | Merge into the monetize page and 301 |
| `/guides/can-you-make-money-from-facebook-groups` | `/monetize-facebook-group` | Keep as the "can you" yes/no answer; link up (done) |
| `/blog/how-to-monetize-a-whatsapp-group` | `/monetize-whatsapp-group` | 301 to the monetize page |
| `/blog/can-you-make-money-from-whatsapp-group` | `/monetize-whatsapp-group` | Keep as the "can you" answer; link up (done) |
| `/guides/how-to-advertise-in-facebook-groups` | `/facebook-group-advertising` | Keep as the how-to guide; the money page links to it |
| `/guides/how-to-advertise-in-whatsapp-groups` | `/whatsapp-group-advertising` | Same |

Check page+query data from `research/gsc/<date>/page-query.csv` before deciding: redirect
only a page that gets fewer impressions for the family than the owner page.

## Anchors used across the site

| Anchor | Target |
| --- | --- |
| Monetize your WhatsApp group: earn per post | `/monetize-whatsapp-group` |
| How to make money from a Facebook group | `/monetize-facebook-group` |
| Facebook group advertising: reach {niche} groups | `/facebook-group-advertising` |
| WhatsApp group advertising: reach {niche} groups | `/whatsapp-group-advertising` |
| Group advertising marketplace: buy ad space in groups | `/group-advertising-marketplace` |
| WhatsApp group description: 200+ to copy | `/templates/whatsapp-group-description` |
| Group earnings calculator | `/monetize-{platform}-group#calculator` |

Defined once in `ANCHORS` (`pseo/types.ts`).
