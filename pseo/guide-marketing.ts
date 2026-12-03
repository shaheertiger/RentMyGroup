// /guides/facebook-group-marketing (added 2026-12-03).
//
// Search family: "how to use facebook groups for marketing" (2,900/mo US) and the
// "facebook group marketing" topic (~17,400/mo US, Semrush broad match, 3 Dec 2026).
// Angle: the ranking marketing blogs cover "start your own branded group"; this page
// also covers promoting inside other people's groups and paying admins for posts.
//
// Fact rule: every statement about what Facebook does or allows is taken from the
// Facebook Help Centre or Meta Business Help Centre pages listed in FB_SOURCES, read
// on 3 Dec 2026. Prices: Rent My Group has 0 listings and 0 completed bookings
// (pseo/marketplace.ts), so the page shows the live marketplace table (n = 0) and
// lists price factors, never price claims.
import { PseoPageData, ADVERTISE_PATH, MONETIZE_PATH } from './types.ts';
import { hubPath } from './templates.ts';

export const MARKETING_GUIDE_PATH = '/guides/facebook-group-marketing';
export const MARKETING_GUIDE_UPDATED = '2026-12-03';

const BHC = 'https://www.facebook.com/business/help';
const CHECKED = 'checked 3 Dec 2026';

export const facebookGroupMarketing: PseoPageData = {
  path: MARKETING_GUIDE_PATH,
  family: 'guides',
  eyebrow: 'Guide for Businesses and Marketers',
  h1: "How to Use Facebook Groups for Marketing: 9 Ways That Don't Get You Banned",
  metaTitle: 'How to Use Facebook Groups for Marketing (9 Ways, 2026)',
  metaDescription: 'Run your own group, join niche groups, or pay admins for promoted posts. 9 Facebook group marketing methods, compared by cost, speed and ban risk.',
  intro: 'There are three ways to market with Facebook groups: build your own group, take part in other groups, or pay group admins to promote your post. Each one reaches people who chose to be in a group about a topic, which is why Facebook group marketing still works when feed reach is hard to get.',
  breadcrumbs: [
    { label: 'Home', path: '/' },
    { label: 'Guides', path: '/guides' },
    { label: 'Facebook group marketing', path: MARKETING_GUIDE_PATH },
  ],
  blocks: [
    { type: 'p', content: 'Most guides on Facebook group marketing stop at the first way: start a branded group and grow it. That is a good long-term play, but it takes months before the group is big enough to sell to.' },
    { type: 'p', content: 'What most guides miss is the third way. Thousands of groups already have the exact audience you want, and many of their admins will publish a sponsored post for you. This guide covers all three ways, as 9 methods, with what each costs, how fast it works and how likely it is to get you removed. Below, "Facebook says" means the [Facebook Help Centre](https://www.facebook.com/help/) or Meta\'s business help pages, linked where used and checked on 3 Dec 2026.' },

    // ─── Section 2: comparison ────────────────────────────────────────────────
    { type: 'h2', content: 'The 3 Ways to Market With Facebook Groups (Compared)' },
    { type: 'table', headers: ['Method', 'Cost', 'Time to results', 'Reach', 'Ban/removal risk', 'Best for'], rows: [
      ['Build your own group (methods 1–3)', 'Free, but costs hours every week', 'Slow: months before it is big enough to sell to', 'Only the members you recruit', 'Low: you set the rules', 'Brands that want a long-term community and repeat customers'],
      ['Take part in other groups (methods 4–6)', 'Free, but costs hours every week', 'Medium: weeks of being useful before anyone trusts you', 'The group\'s audience, limited by its rules', 'High if you post promotions the rules don\'t allow', 'Founders, consultants and local businesses who can answer questions'],
      ['Pay group admins to promote your post (methods 7–9)', 'A fee per post, set by each admin', 'Fast: days, once a post is agreed', 'The group\'s audience, introduced by its admin', 'Low when the admin agrees and the post is labelled', 'Launches, offers, events and testing new niches'],
    ], caption: 'A qualitative comparison. Costs depend on each group; see "How much does it cost to advertise in a Facebook group?" below.' },
    { type: 'callout', content: 'Key point: your own group is slow. Other people\'s groups have the audience already. The fastest safe route into them is through the admin.' },

    // ─── Section 3: own group ─────────────────────────────────────────────────
    { type: 'h2', content: '1–3: Build Your Own Group' },
    { type: 'p', content: 'A group you own is the only Facebook audience you control. Nobody can remove your posts, and members join because they want the topic. The trade-off is time: you have to run it like a community, not like a Page.' },
    { type: 'h3', content: '1. Choose the group type and set it up' },
    { type: 'p', content: 'When you create a Facebook group you choose its name, its privacy option and who to invite. Private groups can also be visible or hidden ([Facebook Help Centre: How to create a Facebook group](https://www.facebook.com/help/167970719931213), ' + CHECKED + '). Hidden groups do not appear in search for non-members, so a marketing group should normally stay visible ([How to join a Facebook group](https://www.facebook.com/help/103763583048280)).' },
    { type: 'ul', items: [
      'Public suits groups that want to be found and do not discuss anything sensitive.',
      'Private and visible suits most brand communities. People can find the group, but only members see the posts, so members talk more openly.',
      'Name the group after the topic, not the brand ("Home Bakers Club", not "Acme Flour Group"). People join topics.',
      'Write the description and rules before inviting anyone. Use our [Facebook group description templates](' + hubPath('facebook', 'description') + ') and [Facebook group rules templates](' + hubPath('facebook', 'rules') + ') as a starting point.',
    ] },
    { type: 'h3', content: '2. Turn new members into leads (with their consent)' },
    { type: 'p', content: 'Facebook lets admins ask people who request to join up to 3 questions, as checkboxes, multiple choice or a written answer. Answering is optional, and the request still goes through if someone skips them ([Facebook Help Centre: membership and participation questions](https://www.facebook.com/help/200755420421098), ' + CHECKED + ').' },
    { type: 'ul', items: [
      'Question 1 qualifies: "What are you hoping to learn here?"',
      'Question 2 segments: "Are you a beginner, intermediate or pro?"',
      'Question 3 asks for consent: "Want our free starter guide? Leave your email and we\'ll send it. We won\'t share it." Treat the email like any other opt-in and follow the privacy rules where you operate.',
      'Greet new members with a welcome post that says what the group is for and what to do first. Our [Facebook group welcome message templates](' + hubPath('facebook', 'welcome-message') + ') are a quick start.',
    ] },
    { type: 'h3', content: '3. Run a weekly content rhythm' },
    { type: 'p', content: 'Groups grow on habits. Pick a few themed days and stick to them, so members know when to show up.' },
    { type: 'ul', items: [
      'Monday: a question members can answer from experience.',
      'Wednesday: a tip, tutorial or behind-the-scenes post from your team.',
      'Friday: wins of the week, or members share their own work.',
      'Once a month: an offer, launch or event, and only once a month, so the group never feels like an ad feed.',
      'Pin your best resource. Admins and moderators can pin and unpin posts ([Difference between admin and moderator](https://www.facebook.com/help/901690736606156), ' + CHECKED + ').',
    ] },
    { type: 'p', content: 'For growth tactics, see [how to promote a Facebook group](/guides/how-to-promote-a-facebook-group). One limit to plan around: a Facebook group itself cannot run ads. Meta\'s comparison of Pages, profiles and groups lists advertising as a Page feature only ([Meta Business Help Centre](' + BHC + '/2148431558717386), ' + CHECKED + '). To advertise the group, run an ad from your Page.' },

    // ─── Section 4: other groups ──────────────────────────────────────────────
    { type: 'h2', content: "4–6: Market Inside Other People's Groups (Without Spamming)" },
    { type: 'p', content: 'Other groups already have your customers in them. The rule that decides everything here is simple: the admin\'s rules win. Admins and moderators can remove posts, and remove or ban members ([Facebook Help Centre: remove, ban or unban someone](https://www.facebook.com/help/211909018842184), ' + CHECKED + ').' },
    { type: 'h3', content: '4. Find niche groups and read the rules first' },
    { type: 'ol', items: [
      'List where your customers gather: their job, hobby, city, life stage ("new parents Leeds", "Shopify store owners", "vegan bakers").',
      'Search those phrases in Facebook and filter by Groups. You can join up to 6,000 groups, and private groups need an admin to approve you ([How to join a Facebook group](https://www.facebook.com/help/103763583048280)).',
      'Shortlist active groups: posts from today, and real comment threads under them.',
      'Read the rules and the pinned posts before you post anything. Look for "no self-promotion", "promo Fridays" or "contact admins for ads".',
    ] },
    { type: 'h3', content: '5. Be useful first (the 80/20 rule of thumb)' },
    { type: 'p', content: 'A common rule of thumb is that at least 80% of what you post should help members with no link attached, and at most 20% should mention what you sell, and only where the rules allow it. It is not a Facebook rule. It is how you become the person members recognise and trust.' },
    { type: 'ul', items: [
      'Answer questions in full in the comments. Don\'t say "DM me".',
      'Share results, data or mistakes from your own work.',
      'Only mention your product when someone asks for a recommendation, and say you are the owner.',
    ] },
    { type: 'h3', content: '6. Use promo threads, and post as your Page where allowed' },
    { type: 'p', content: 'Many groups keep promotion to one place: a weekly promo thread, a "business Saturday" or an approved-vendor list. Use those, and post there every week, not everywhere every day.' },
    { type: 'p', content: 'You can also take part as your business Page. Facebook lets a Page request to join a group, but groups cannot invite Pages, and group admins might not allow Pages at all. If you already joined as your profile, you switch to the Page in your interaction settings ([How to join a Facebook group](https://www.facebook.com/help/103763583048280), ' + CHECKED + '). Posting as the Page keeps your personal profile separate from your business.' },
    { type: 'p', content: 'Want the step-by-step of posting itself? See [how to post in Facebook groups without getting removed](/guides/how-to-post-in-facebook-groups).' },

    // ─── Section 5: paid (core) ───────────────────────────────────────────────
    { type: 'h2', content: '7–9: Pay Group Admins to Promote Your Post (Sponsored Group Posts)' },
    { type: 'p', content: 'This is the part most Facebook group marketing guides skip. Meta\'s help pages describe no way to buy an ad slot inside a specific group, and a group itself can\'t run ads. But the admin of a group can publish, pin or introduce your post, and many admins are open to it when the offer fits their members.' },
    { type: 'p', content: 'It is the fastest of the three ways. The audience exists, the admin vouches for you, and members see the post in a group they chose to join. It is also where most of the risk is: paying the wrong group, or paying someone who never posts.' },
    { type: 'h3', content: 'How Paid Group Posts Work' },
    { type: 'table', headers: ['Format', 'What the admin does', 'Good for'], rows: [
      ['7. Admin post', 'Writes and publishes a post about your offer, in their own words, labelled as sponsored', 'Trust: it reads like a recommendation'],
      ['8. Pinned post or announcement', 'Your post stays pinned at the top of the group for an agreed period', 'Launches and time-limited offers'],
      ['8. Shoutout', 'A mention inside a regular post, a live, or a weekly round-up', 'Low-cost tests of a new niche'],
      ['9. Bundle', 'Several posts, or the same post in several groups the admin runs or you book together', 'Campaigns that need reach across one niche'],
    ] },
    { type: 'p', content: 'Agree five things in writing before anything goes live: the exact post text and link, the date and time, how long it stays up or pinned, how it will be labelled, and what proof you will get afterwards.' },

    { type: 'h3', content: 'How Much Does It Cost to Advertise in a Facebook Group?' },
    { type: 'p', content: 'There is no standard price. Each admin sets their own, and we will not quote a number we cannot back. Rent My Group is in early access: the table below is built from our own listings and shows a median only once 5 listings back it. Today it has none.' },
    { type: 'marketplace-table', mode: 'advertiser', platform: 'facebook' },
    { type: 'p', content: 'Until there is real price data, use these factors to judge whether a quote is fair:' },
    { type: 'table', headers: ['Price factor', 'What to ask the admin', 'Why it matters'], rows: [
      ['Members', 'How many members, and how many joined in the last 30 days?', 'Size sets the ceiling, but only active members see posts'],
      ['Activity', 'How many posts and comments a day? Can I see last week\'s posts?', 'A smaller active group can beat a large silent one'],
      ['Niche', 'Who are the members (job, interests, buying stage)?', 'Narrow, high-value niches (B2B, property, finance) usually cost more'],
      ['Country', 'Where are most members based?', 'Members need to be where you can sell'],
      ['Format and duration', 'Is it a post, a pin or a shoutout? For how many days?', 'A week-long pin is worth more than a one-off post'],
      ['Proof', 'Will you send the post link and stats afterwards?', 'No proof, no way to measure what you paid for'],
    ] },
    { type: 'p', content: 'To estimate cost per 1,000 views from any quote, use our [group ad cost calculator](' + ADVERTISE_PATH.facebook + '#calculator). You type in each admin\'s price. It holds no prices of its own.' },

    { type: 'h3', content: 'How to Vet a Group Before You Pay' },
    { type: 'ul', items: [
      'Real activity: count posts per day and comments per post over the last week.',
      'Member location: ask, and check that commenters look like your customers.',
      'Recent admin posts: an active admin keeps the group clean and will actually publish your post.',
      'Group age and history: ask when the group was created and whether its name or topic has changed.',
      'Rules on promotions: the group\'s own rules should allow sponsored posts, or the admin should say how they handle them.',
    ] },
    { type: 'table', headers: ['Green flag', 'Red flag'], rows: [
      ['Several new posts a day with real comment threads', 'Thousands of members, posts with no comments'],
      ['Admin answers questions about members openly', 'Admin won\'t say where members are based'],
      ['Rules mention sponsored posts or a promo day', 'Rules ban all promotion, but the admin sells posts anyway'],
      ['Admin offers the post link and stats afterwards', 'Payment up front, "trust me" on results'],
      ['Comments match the niche (questions, advice, photos)', 'Comments full of generic spam or "interested" bots'],
      ['Name and topic have been stable', 'Group renamed from an unrelated topic'],
    ] },

    { type: 'h3', content: 'How to Avoid Group Promotion Scams' },
    { type: 'p', content: 'Selling posts in groups that are not really yours, or that have fake members, is the main scam in this market. Protect yourself:' },
    { type: 'ol', items: [
      'Pay through a platform that holds the payment until the post is live, not by gift card, crypto or an untraceable transfer.',
      'Never pay the full amount before the person proves they run the group, for example by posting a code word you choose in it.',
      'Ask for the live post link and a screenshot of its reach or comments after the agreed period.',
      'Start with one small post before you book a bundle.',
      'Keep the whole agreement in writing.',
    ] },
    { type: 'callout', content: 'Bottom line: pay for proof, not promises. Check that the person runs the group, see the post go live, then release the payment.' },

    { type: 'h3', content: 'Is It Allowed by Facebook?' },
    { type: 'p', content: 'Yes, with conditions, and parts of it are unclear. Meta treats a post as branded content when it "features or is influenced by a business partner for an exchange of value", which includes payment. Its Branded Content Policies say branded content "may only be posted with the use of the branded content tool", by Pages, Groups and profiles that have access to the tool, with the business partner tagged with their permission ([Meta Branded Content Policies](' + BHC + '/221149188908254), ' + CHECKED + '; [About Branded Content Policies](' + BHC + '/653146638176520)).' },
    { type: 'p', content: 'Two more lines in that policy matter for paid group posts. Creators "cannot accept anything of value to post content that does not feature themselves or that they were not involved in creating", so the admin should write or co-create the post rather than paste your ad. And you must still make any disclosures the law requires.' },
    { type: 'p', content: 'Meta has a separate business help article on branded content in groups ([Managing Branded Content with Facebook Groups](' + BHC + '/290887185303103)). We could not open it without a login on 3 Dec 2026, so we don\'t repeat its eligibility rules here. What Meta does not spell out is how a paid post in a group without access to the branded content tool is treated. Our advice: ask the admin to label every paid post clearly as sponsored, use the tool where they have it, and follow the group\'s own rules.' },
    { type: 'p', content: 'Is it legal to pay an admin to post? Paying for a post is ordinary advertising. Advertising laws such as the [US FTC Endorsement Guides](https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking) require that the paid relationship is disclosed, which is why the label matters.' },

    { type: 'h3', content: 'When Rent My Group Is (and Isn\'t) the Right Fit' },
    { type: 'p', content: 'Rent My Group is a marketplace where group admins list their groups and advertisers book sponsored posts that the admin approves. It is the right fit if you want to test or reach a niche quickly through groups that already exist, and you want the admin, the post and the proof in one place.' },
    { type: 'ul', items: [
      'Not the right fit if you want your own long-term community. Build your own group (methods 1–3).',
      'Not the right fit if you have no budget. Methods 1–6 are free, just slow.',
      'Not the right fit yet if you need a large choice of groups in a narrow niche today. We are in early access, and the table above shows our real listing count.',
    ] },
    { type: 'p', content: 'Running a group yourself? The other side of this is [Facebook group advertising for admins: how to sell ad space in your Facebook group](/blog/how-to-sell-ad-space-in-facebook-group), and [how to make money from a Facebook group](' + MONETIZE_PATH.facebook + ').' },

    // ─── Section 6: mistakes ──────────────────────────────────────────────────
    { type: 'h2', content: 'Facebook Group Marketing Mistakes That Get You Removed' },
    { type: 'table', headers: ['Mistake', 'What happens', 'Do this instead'], rows: [
      ['Dropping links in groups that ban promotion', 'The post is removed. Admins can remove or ban you, and can delete your recent activity in the group', 'Use the promo thread or ask the admin first'],
      ['Posting the same message in many groups at once', 'Members and admins report it as spam', 'Write a post for each group, and space them out'],
      ['Commenting "DM me" under every question', 'Admins read it as fishing for leads', 'Answer in full in the comment'],
      ['Adding people to your group without asking', 'They leave or mute, and your group looks inactive', 'Invite people who already engage with you'],
      ['Paying for a post without checking the admin', 'You pay someone who can\'t or won\'t post', 'Ask for proof they run the group and pay against the live post'],
      ['Hiding that a post is paid', 'It breaks Meta\'s branded content rules and disclosure laws, and members stop trusting the group', 'Label it as sponsored and use the branded content tool where available'],
    ], caption: 'Admin powers: Facebook Help Centre, remove, ban or unban someone in a Facebook group (' + CHECKED + ').' },

    // ─── Section 7: measurement ───────────────────────────────────────────────
    { type: 'h2', content: 'How to Measure Results' },
    { type: 'ol', items: [
      'Give every group its own UTM link, for example ?utm_source=facebook&utm_medium=group&utm_campaign=spring-launch&utm_content=group-name.',
      'Give every group its own promo code, so offline or in-app sales still count.',
      'Track three numbers per group: clicks (from your analytics), joins or sign-ups, and sales.',
      'Compare cost per sale across groups, then rebook the winners and drop the rest.',
    ] },
    { type: 'table', headers: ['Group (example)', 'Clicks', 'Sign-ups', 'Sales', 'Rebook?'], rows: [
      ['Group A', '240', '31', '9', 'Yes'],
      ['Group B', '410', '12', '2', 'Test a different offer'],
      ['Group C', '65', '14', '6', 'Yes: small but buying'],
    ], caption: 'Example numbers to show the method. Not real campaign data.' },
    { type: 'p', content: 'Note that Group B had the most clicks and the fewest sales. That is why you measure all three numbers.' },

    // ─── Section 9: bottom line (FAQ renders after the blocks) ────────────────
    { type: 'h2', content: 'The Bottom Line' },
    { type: 'ul', items: [
      'Build your own group if you want a long-term community and can post every week for months.',
      'Take part in other groups if you have time and expertise, and follow every group\'s rules.',
      'Pay group admins to promote your post if you need results this month. Vet the group, label the post and pay against proof.',
    ] },
    { type: 'p', content: 'Most brands do best with a mix: a small group of their own, and paid posts in other people\'s groups to fill it. Compare formats in [Facebook group advertising: reach niche groups](' + ADVERTISE_PATH.facebook + '), or read [how to advertise in Facebook groups and find the best ones](/guides/how-to-advertise-in-facebook-groups).' },
    { type: 'cta', role: 'advertiser', headline: 'Find groups that accept sponsored posts', body: 'Browse Facebook and WhatsApp groups on Rent My Group, book a post, and the admin approves it before it goes live. Run a group instead? List it for free.', buttonText: 'Browse Groups' },
  ],
  faq: [
    { q: 'How do I use Facebook groups for marketing?', a: 'Use Facebook groups for marketing in three ways: build your own group around your topic, take part in niche groups by answering questions and using their promo threads, or pay group admins to publish a labelled sponsored post. Most brands combine the first and third.' },
    { q: 'Can you advertise in Facebook groups?', a: 'Yes, but not through Ads Manager. Meta\'s help pages describe no way to buy an ad slot inside a specific group, so you advertise in a group by agreeing a sponsored post with its admin, or through a marketplace like Rent My Group. Meta\'s branded content rules apply to paid posts.' },
    { q: 'How much does it cost to advertise in a Facebook group?', a: 'It depends on the group: each admin sets their own price, based on members, activity, niche, country and format (post, pin or shoutout). Rent My Group shows a median price only when 5 or more listings back it, and has none yet, so ask each admin and compare the cost per 1,000 views.' },
    { q: 'Is it legal to pay a Facebook group admin to post?', a: 'Yes, paying for a post is ordinary advertising, as long as the paid relationship is disclosed. Meta\'s Branded Content Policies also say paid content must be posted with the branded content tool by accounts that have access to it, and that the creator should be involved in making the post.' },
    { q: 'How do I find Facebook groups to promote my business?', a: 'Search Facebook for your customers\' job, hobby or city and filter by Groups, then shortlist the active ones and read their rules. Groups with a promo day or a "contact admins for ads" rule are the ones open to business posts.' },
    { q: 'Are Facebook groups good for marketing in 2026?', a: 'Yes, for niche and local audiences. Members join groups by choice, admins can vouch for you, and a post in an active group often gets more attention than a feed post. They are weaker for broad, national campaigns, where Ads Manager scales better.' },
    { q: 'Can I post in Facebook groups as my business Page?', a: 'Yes, where the group allows it: a Page can request to join a group, and if you already joined as your profile you can switch to the Page in your interaction settings. Some group admins do not allow Pages to join.' },
    { q: 'What is the difference between Facebook group marketing and Facebook ads?', a: 'Facebook ads are bought in Ads Manager and shown to people Meta targets for you. Facebook group marketing reaches people inside groups they chose, through your own posts or posts agreed with the admin. Groups themselves cannot run ads.' },
  ],
  related: [
    { label: 'How to advertise in Facebook groups (and find the best ones)', path: '/guides/how-to-advertise-in-facebook-groups' },
    { label: 'Facebook group advertising: reach niche groups', path: ADVERTISE_PATH.facebook },
    { label: 'How to sell ad space in your Facebook group', path: '/blog/how-to-sell-ad-space-in-facebook-group' },
    { label: 'How to promote a Facebook group', path: '/guides/how-to-promote-a-facebook-group' },
    { label: 'How to post in Facebook groups without getting removed', path: '/guides/how-to-post-in-facebook-groups' },
    { label: 'Facebook group rules templates', path: hubPath('facebook', 'rules') },
    { label: 'Facebook group welcome message templates', path: hubPath('facebook', 'welcome-message') },
    { label: 'Facebook group description templates', path: hubPath('facebook', 'description') },
  ],
  updated: MARKETING_GUIDE_UPDATED,
};
