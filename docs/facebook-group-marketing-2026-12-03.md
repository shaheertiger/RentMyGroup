# New guide: /guides/facebook-group-marketing (2026-12-03)

- **Date:** 2026-12-03 (branch `claude/adoring-pasteur-d2bhfq`)
- **New page:** https://rentmygroup.com/guides/facebook-group-marketing
- **14-day check:** 2026-12-17. In Search Console, filter Page = the URL above: impressions, average
  position, and queries containing "marketing". Baseline: 0 (new URL).
- **Target:** "how to use facebook groups for marketing" (2,900/mo US, KD 30) and the topic
  (~17,400/mo US: facebook group marketing 590, facebook marketing groups 480, …). Source: Semrush
  "group" broad match, US, 3 Dec 2026.

## Step 0: new page or upgrade?

**New.** No page targeted "Facebook group marketing". The closest pages serve other intents and stay
as they are; each now links to the new guide or from it:

| Existing page | Intent | Relation |
| --- | --- | --- |
| `/guides/how-to-advertise-in-facebook-groups` | advertiser how-to (find groups, ask admins) | links both ways |
| `/facebook-group-advertising` (money page) | "facebook group advertising" | linked from the new page (calculator + bottom line) |
| `/guides/how-to-promote-a-facebook-group` | grow your own group | linked from the new page |
| `/blog/how-to-sell-ad-space-in-facebook-group` | admin side (sell ad space) | links both ways |

## Real data used

| Data | Value | Source |
| --- | --- | --- |
| Published listings | 0 | `pseo/marketplace.ts` (`LISTINGS`), as of 2026-11-28 |
| Completed bookings | 0 | `pseo/marketplace.ts` (`COMPLETED_BOOKINGS`) |
| Price per post | none (a median needs 5+ listings per row) | same |
| Database | re-checked 2026-12-03 through the Neon API: the only project is "fanout" (another app), with no marketplace tables | Neon console API |

So the page shows the live marketplace table (Facebook rows, n = 0, with its source line) and a
"price factor / what to ask the admin" table. It has no `$` figures. The "measure results" table is
labelled "Example numbers … Not real campaign data."

## Policy and Help Centre sources (all read on 2026-12-03 and cited on the page)

| Claim on the page | Source |
| --- | --- |
| Creating a group: name, privacy, private = visible or hidden | https://www.facebook.com/help/167970719931213 |
| Hidden groups not in search; join limit 6,000; private groups need approval; Pages can request to join, admins may not allow Pages, switch via interaction settings | https://www.facebook.com/help/103763583048280 |
| Up to 3 membership/participation questions; checkbox/multiple choice/written; optional | https://www.facebook.com/help/200755420421098 |
| Admins and moderators can pin posts, remove posts, remove and ban people | https://www.facebook.com/help/901690736606156 |
| Remove/ban; "Delete recent activity" | https://www.facebook.com/help/211909018842184 |
| Advertising is a Page feature, not a group or profile feature | https://www.facebook.com/business/help/2148431558717386 |
| Branded content definition; branded content tool required; only Pages, Groups and profiles with access; "Creators cannot accept anything of value to post content that does not feature themselves or that they were not involved in creating"; legal disclosures | https://www.facebook.com/business/help/221149188908254 |
| Payment counts as an exchange of value (paid partnership label) | https://www.facebook.com/business/help/653146638176520 |
| Disclosure of paid relationships (US) | https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking |

**Not confirmed, so not claimed:** the Groups-specific branded content article
(https://www.facebook.com/business/help/290887185303103) needs a login. The page links to it, says so,
and does not repeat its eligibility rules. Facebook "Units"/"Guides" in groups: no current Help Centre
article found, so the page uses pinned posts instead.

## Pages changed (link-only; none frozen)

| Page | Change |
| --- | --- |
| `/guides` | New guide listed first under "For advertisers" (click depth 2 from the homepage) |
| `/guides/how-to-advertise-in-facebook-groups` | One paragraph with the anchor "Facebook group marketing" |
| `/blog/how-to-sell-ad-space-in-facebook-group` | One paragraph with the anchor "Facebook group marketing" (blog paragraphs now render `[text](/path)` links) |
| `/how-to/facebook` | One line with the anchor "how to use Facebook groups for marketing" |
| `/how-to/facebook/profile-privacy` | "Useful next" link "How to use Facebook groups for marketing" |

Following the repo convention ("a new related block or one contextual link does not move lastmod"),
these pages keep their lastmod. Only the new URL is added to the sitemap (lastmod 2026-12-03).
Adding a sixth guide also shifts the automatic sibling links in the other guides' Related blocks.

## After the merge

```
node scripts/seo/indexnow.mjs --urls-file docs/indexnow-2026-12-03-marketing.txt --submit
```

Then request indexing in Search Console (URL Inspection) for
https://rentmygroup.com/guides/facebook-group-marketing only.

## Found while checking (not changed here)

- `/how-to/facebook/archive` and the delete page tell people to archive a group, but the Help Centre
  now says "Archiving a group is no longer available" (https://www.facebook.com/help/1754012771545090).
- `/how-to/whatsapp/leave` ("Leave … Quietly"): WhatsApp says admins see "{name} left." and it can't be
  turned off, and past members stay listed for up to 60 days (https://faq.whatsapp.com/678712076864311).
  The page's answer doesn't contradict this, but the title promises more than WhatsApp allows.
- `/blog/how-to-sell-ad-space-in-facebook-group` says listings are seen by "thousands of active
  advertisers". This is not backed by data (0 listings and 0 bookings). Same claim in another blog post.
