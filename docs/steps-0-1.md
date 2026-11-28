# Steps 0–1: basics and mobile-first template pages (2026-11-28)

## Step 0: basics

### 1. Raw HTML for a browser and for Googlebot

Fetched with `node scripts/seo/verify-live.mjs` (no JavaScript, redirects not followed). The 5 audience pages were picked at random (seed 20261128) from all 342 audience pages, plus the homepage and one blog post.

**Production before this PR** (Googlebot rows; the browser rows are identical):

| URL | UA | Status | Title | Canonical | Template text in raw HTML | BreadcrumbList |
| --- | --- | --- | --- | --- | --- | --- |
| /templates/whatsapp-group-description | googlebot | 200 | WhatsApp Group Description Examples: 200+ to Copy & Paste (2026) | self ✓ | ✓ template, 119 chars: "✨ Community group for members to share ideas, ask …" | ✓ |
| /templates/whatsapp-group-welcome-message/church | googlebot | 200 | Church WhatsApp Group Welcome Message: 25+ Examples With Bible Verses (2026) | self ✓ | ✓ template, 250 chars: "Welcome to the group, [Name]! ⛪ This is where we s…" | ✓ |
| /how-to/discord/link | googlebot | 200 | How to Create a Discord Invite Link and Find Servers to Join | self ✓ | ✓ steps, 171 chars: "1 Right-click the server icon (desktop) or tap the…" | ✓ |
| /templates/facebook-group-description/volunteers | googlebot | 200 | Volunteers Facebook Group Description: 5 Examples to Copy & Paste (2026) | self ✓ | ✓ template, 328 chars: "Welcome to [Group Name]! This is a group for volun…" | ✓ |
| /templates/facebook-group-rules/school-parents | googlebot | 200 | School Parents Facebook Group Rules: 4 Examples to Copy & Paste (2026) | self ✓ | ✓ template, 1126 chars: "1. Be kind and respectful Healthy debate is fine, …" | ✓ |
| /templates/whatsapp-group-description/neighborhood | googlebot | 200 | Neighborhood WhatsApp Group Description: 5 Examples to Copy & Paste (2026) | self ✓ | ✓ template, 134 chars: "🏡 Neighborhood group for neighbors to share local…" | ✓ |
| /templates/facebook-group-rules/music | googlebot | 200 | Music Facebook Group Rules: 4 Examples to Copy & Paste (2026) | self ✓ | ✓ template, 1042 chars: "1. Be kind and respectful Healthy debate is fine, …" | ✓ |
| /templates/facebook-group-description/hiking | googlebot | 200 | Hiking Facebook Group Description: 5 Examples to Copy & Paste (2026) | self ✓ | ✓ template, 294 chars: "Welcome to [Group Name]! This is a group for hiker…" | ✓ |
| / | googlebot | 200 | Rent My Group: Rent Ad Space in Facebook & WhatsApp Groups (2026) | self ✓ | ✓ steps, 755 chars: "1 List your group Tell us the platform, member cou…" | ✗ |
| /blog/how-to-get-sponsors-for-whatsapp-group | googlebot | 200 | How to Get Sponsors for Your WhatsApp Group (+ Pitch Messages) \| Rent My Group | self ✓ | ✓ steps, 508 chars: "1 One admin post: you write a short, friendly mess…" | ✗ |

**This branch** (`vite preview` of the build; canonicals compared against `https://rentmygroup.com`):

| URL | UA | Status | Title | Canonical | Template text in raw HTML | BreadcrumbList |
| --- | --- | --- | --- | --- | --- | --- |
| /templates/whatsapp-group-description | browser | 200 | WhatsApp Group Description Examples: 200+ to Copy & Paste (2026) | self ✓ | ✓ template, 119 chars: "✨ Community group for members to share ideas, ask …" | ✓ |
| /templates/whatsapp-group-description | googlebot | 200 | WhatsApp Group Description Examples: 200+ to Copy & Paste (2026) | self ✓ | ✓ template, 119 chars: "✨ Community group for members to share ideas, ask …" | ✓ |
| /templates/whatsapp-group-welcome-message/church | browser | 200 | Church WhatsApp Group Welcome Message: 25+ Examples With Bible Verses (2026) | self ✓ | ✓ template, 250 chars: "Welcome to the group, [Name]! ⛪ This is where we s…" | ✓ |
| /templates/whatsapp-group-welcome-message/church | googlebot | 200 | Church WhatsApp Group Welcome Message: 25+ Examples With Bible Verses (2026) | self ✓ | ✓ template, 250 chars: "Welcome to the group, [Name]! ⛪ This is where we s…" | ✓ |
| /how-to/discord/link | browser | 200 | How to Create a Discord Invite Link and Find Servers to Join | self ✓ | ✓ steps, 171 chars: "1 Right-click the server icon (desktop) or tap the…" | ✓ |
| /how-to/discord/link | googlebot | 200 | How to Create a Discord Invite Link and Find Servers to Join | self ✓ | ✓ steps, 171 chars: "1 Right-click the server icon (desktop) or tap the…" | ✓ |
| /templates/facebook-group-description/volunteers | browser | 200 | Volunteers Facebook Group Description: 5 Examples to Copy & Paste (2026) | self ✓ | ✓ template, 328 chars: "Welcome to [Group Name]! This is a group for volun…" | ✓ |
| /templates/facebook-group-description/volunteers | googlebot | 200 | Volunteers Facebook Group Description: 5 Examples to Copy & Paste (2026) | self ✓ | ✓ template, 328 chars: "Welcome to [Group Name]! This is a group for volun…" | ✓ |
| /templates/facebook-group-rules/school-parents | browser | 200 | School Parents Facebook Group Rules: 4 Examples to Copy & Paste (2026) | self ✓ | ✓ template, 559 chars: "1. Be kind and respectful: Healthy debate is fine,…" | ✓ |
| /templates/facebook-group-rules/school-parents | googlebot | 200 | School Parents Facebook Group Rules: 4 Examples to Copy & Paste (2026) | self ✓ | ✓ template, 559 chars: "1. Be kind and respectful: Healthy debate is fine,…" | ✓ |
| /templates/whatsapp-group-description/neighborhood | browser | 200 | Neighborhood WhatsApp Group Description: 5 Examples to Copy & Paste (2026) | self ✓ | ✓ template, 134 chars: "🏡 Neighborhood group for neighbors to share local…" | ✓ |
| /templates/whatsapp-group-description/neighborhood | googlebot | 200 | Neighborhood WhatsApp Group Description: 5 Examples to Copy & Paste (2026) | self ✓ | ✓ template, 134 chars: "🏡 Neighborhood group for neighbors to share local…" | ✓ |
| /templates/facebook-group-rules/music | browser | 200 | Music Facebook Group Rules: 4 Examples to Copy & Paste (2026) | self ✓ | ✓ template, 512 chars: "1. Be kind and respectful: Healthy debate is fine,…" | ✓ |
| /templates/facebook-group-rules/music | googlebot | 200 | Music Facebook Group Rules: 4 Examples to Copy & Paste (2026) | self ✓ | ✓ template, 512 chars: "1. Be kind and respectful: Healthy debate is fine,…" | ✓ |
| /templates/facebook-group-description/hiking | browser | 200 | Hiking Facebook Group Description: 5 Examples to Copy & Paste (2026) | self ✓ | ✓ template, 294 chars: "Welcome to [Group Name]! This is a group for hiker…" | ✓ |
| /templates/facebook-group-description/hiking | googlebot | 200 | Hiking Facebook Group Description: 5 Examples to Copy & Paste (2026) | self ✓ | ✓ template, 294 chars: "Welcome to [Group Name]! This is a group for hiker…" | ✓ |
| / | browser | 200 | Rent My Group: Rent Ad Space in Facebook & WhatsApp Groups (2026) | self ✓ | ✓ steps, 755 chars: "1 List your group Tell us the platform, member cou…" | ✓ |
| / | googlebot | 200 | Rent My Group: Rent Ad Space in Facebook & WhatsApp Groups (2026) | self ✓ | ✓ steps, 755 chars: "1 List your group Tell us the platform, member cou…" | ✓ |
| /blog/how-to-get-sponsors-for-whatsapp-group | browser | 200 | How to Get Sponsors for Your WhatsApp Group (+ Pitch Messages) \| Rent My Group | self ✓ | ✓ steps, 508 chars: "1 One admin post: you write a short, friendly mess…" | ✓ |
| /blog/how-to-get-sponsors-for-whatsapp-group | googlebot | 200 | How to Get Sponsors for Your WhatsApp Group (+ Pitch Messages) \| Rent My Group | self ✓ | ✓ steps, 508 chars: "1 One admin post: you write a short, friendly mess…" | ✓ |

Every page was already prerendered (no empty root div), so no prerendering work was needed. All 432 sitemap URLs return 200 on production.

### 2. One host

- `https://www.rentmygroup.com/*` → apex: was **308**, now **301** (`statusCode: 301` in `vercel.json`). `http://www.` still takes two hops: Vercel upgrades to HTTPS first, then 301s to the apex.
- `/templates/` → 308 → `/templates` (Vercel `trailingSlash: false`). Every canonical is the apex URL with no trailing slash, and the build fails if any canonical is not the page's own URL.

### 3. Sitemap

432 URLs, all 200 on production, none noindexed. lastmod is each page's content date: 2026-05-13 (9 blog posts), 2026-11-04 (60 how-to pages), 2026-11-19 (7), 2026-11-28 (356). The build now also fails on a malformed or future lastmod.

### 4. BreadcrumbList on every page

It was missing on the homepage, `/blog` and the 9 blog posts. Blog posts also had their Article JSON-LD added by JavaScript only, so crawlers that don't run JS never saw it. Both now ship in the prerendered HTML, and the build fails if any sitemap page lacks BreadcrumbList.

## Step 1: mobile-first template pages

- **Above the fold at 390 px:** H1, then a one-line answer, then the first template with its Copy button. The next two templates follow, and the intro, limits and everything else come after those. On mobile the eyebrow label is hidden and the top padding is smaller.
- **Measured with Playwright** on all 174 WhatsApp template pages at 390×844 and at 390×664 (about what Safari shows after its toolbars): the H1, answer line and Copy button are visible on every page, with the whole first card in view, and nothing scrolls sideways. The one exception is `/templates/whatsapp-group-ideas`, an ideas list with no copy templates.
- **Rules pages** now lead with the short rule list. The full list used to come first and ran past the screen.
- **Each template is a card** with its text, a Copy button and a character count. Copy writes plain text (emoji and line breaks kept) and then shows "Copied". In-app browsers without the Clipboard API get a textarea fallback. Tested in Chromium: the clipboard matched the card text exactly.
- **WhatsApp description limit: left out.** WhatsApp's Help Center ([How to make changes to groups](https://faq.whatsapp.com/493270532852273)) gives 100 characters for the group name and no description limit. The site used to say "2,048 characters" in 4 places (group-description page, 2 how-to pages, FAQs). That figure is now removed, and the build fails if it comes back. The how-to limits page also said "3 pinned messages"; WhatsApp says [four](https://faq.whatsapp.com/294619079641794).
- **Wording:** a scan of all WhatsApp template text found no US-only references (no holidays, $ amounts, ZIP codes, grade levels). US spellings (neighborhood, favorite) were left as they are.
- **Build checks added:** every `/templates/*` page with templates must have an answer line between the H1 and the first template, at least 3 templates before the first H2, and a character count on every card.

Screenshots (390 px, 2×): `docs/seo/step1/`.
