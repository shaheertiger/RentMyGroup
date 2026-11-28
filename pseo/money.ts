// The money pages: the homepage and the 7 hand-written landing pages that sell
// the marketplace. Built on the same data → renderer → prerender pipeline as the
// pSEO pages, so their full content is in the server HTML.
//
// Shape (calcultaxesquebec): the search in the H1, the answer in the first
// sentence, the tool above the fold, then the site's own data (bestlaptop),
// steps, search-worded H2s, mistakes, CTA, FAQ, related block.
//
// Real numbers only. There are no marketplace listings yet (pseo/marketplace.ts),
// so titles use counts that are true on the page ("6 Ways", "4 Steps") and the
// calculator is a labelled formula. Platform facts link to the platform's own page.

import { ANCHORS, MONETIZE_PATH, ADVERTISE_PATH, PseoPageData, PseoFaq, PseoLink, REBUILD_UPDATED } from './types.ts';
import { DATA_AS_OF, LISTINGS, COMPLETED_BOOKINGS } from './marketplace.ts';

// Official sources (checked 2026-11-28; see docs/fix-2026-11.md).
export const SOURCES = {
  metaBrandedContent: 'https://www.facebook.com/business/help/221149188908254',
  metaSpam: 'https://transparency.meta.com/policies/community-standards/spam/',
  metaGroupBranded: 'https://www.facebook.com/business/help/290887185303103',
  fbGroupRules: 'https://www.facebook.com/help/1686671141596230',
  waTerms: 'https://www.whatsapp.com/legal/terms-of-service',
  waPin: 'https://faq.whatsapp.com/294619079641794',
  waGroupSize: 'https://faq.whatsapp.com/3242937609289432',
  ftcInfluencers: 'https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers',
  asciInfluencers: 'https://www.ascionline.in/social/guidelines/',
};

const HOME = { label: 'Home', path: '/' };
const asOf = new Date(`${DATA_AS_OF}T00:00:00Z`).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const NO_DATA = `Rent My Group is in early access. As of ${asOf} it has ${LISTINGS.length} published listings and ${COMPLETED_BOOKINGS} completed bookings, so there are no real prices to report yet. The table below is built from our own listings and fills in on its own: a median price appears once a row has five or more listings. We will not show a number before then.`;

// Shared copy blocks ───────────────────────────────────────────────────────────

const disclosure = (platform: 'Facebook' | 'WhatsApp') =>
  `Label every paid post. Put "Sponsored", "#ad" or "Paid partnership" at the top, not buried after the link. The US FTC's [guide for influencers](${SOURCES.ftcInfluencers}) and India's ASCI [influencer advertising guidelines](${SOURCES.asciInfluencers}) both expect a clear label, and ${platform} members trust a group more when the admin is upfront about it.`;

const ownerMistakes = (platform: 'Facebook' | 'WhatsApp'): string[] => [
  `Overposting. If sponsored posts crowd out member posts, people mute the ${platform === 'WhatsApp' ? 'chat' : 'group'} and the next advertiser gets fewer views. Set a monthly cap and tell members what it is.`,
  'Accepting anything that pays. One crypto scheme, loan shark or fake job offer can undo years of trust. Only accept offers you would recommend to a friend in the group.',
  'Hiding that a post is paid. An unlabelled ad that members later find out was paid looks like a scam, and in many countries it breaks advertising rules.',
  `Breaking ${platform}'s rules. Automated mass messages, spam links and prohibited products can get posts removed or the ${platform === 'WhatsApp' ? 'account banned' : 'group restricted'}.`,
  'Pricing by member count alone. Advertisers pay for people who actually see the post. Know your read or view numbers before you quote a price.',
  'Not asking members. A one-line poll ("would you mind one sponsored post a week if it is relevant?") prevents most complaints.',
];

const advertiserMistakes = (platform: string): string[] => [
  'Writing an ad instead of a message. Group members ignore copy that reads like a banner. Give the admin the facts and let them post it in their own voice.',
  'Booking on member count alone. Ask each owner for read or view counts from a recent post and use the calculator above to compare cost per 1,000 views.',
  `Spamming groups you don't own. Posting promotions in ${platform} groups without the admin's permission gets you removed and reported. Book through the owner.`,
  'No tracking. Use a unique link or code for each group so you can see which ones sold and book those again.',
  'Skipping the label. Ask the owner to mark the post as sponsored. It protects both of you and members respond better to honest ads.',
];

const howItWorksOwner: PseoPageData['blocks'] = [
  { type: 'h2', content: 'How it works on Rent My Group', id: 'how-it-works' },
  {
    type: 'steps',
    items: [
      { title: 'List your group', body: 'Tell us the platform, member count, niche and the kind of offers you would accept. Listing is free. In early access this is a short form; you keep full control of your group.' },
      { title: 'Set your price per post', body: 'You choose the price and how many sponsored posts a month you allow. Use the [group earnings calculator](#calculator) to turn your member count and read rate into a price per post.' },
      { title: 'Approve the advertisers you want', body: 'Each request shows the advertiser and the exact message. Approve it, ask for changes, or decline. Nothing is posted without your yes.' },
      { title: 'Post it and get paid', body: 'You post the approved message in your own words, labelled as sponsored. Payment for each booking is agreed in writing before you post, and you are paid for the posts you approve.' },
    ],
  },
];

const howItWorksAdvertiser: PseoPageData['blocks'] = [
  { type: 'h2', content: 'How it works for advertisers', id: 'how-it-works' },
  {
    type: 'steps',
    items: [
      { title: 'Tell us who you want to reach', body: 'Platform, niche, country or city, and your budget. In early access this is a short form; we match you with owners whose groups fit.' },
      { title: 'Choose groups and check their numbers', body: 'Each owner shows the group size and sets a price per post. Ask for read or view counts and compare groups with the [group ad cost calculator](#calculator).' },
      { title: 'Send your message for approval', body: 'Write the facts, the offer and a link. The owner approves it, suggests changes, or declines, because they know what their members will welcome.' },
      { title: 'The owner posts it and you track results', body: 'The owner posts your message, labelled as sponsored. Use a unique link or discount code per group so you know which groups to book again.' },
    ],
  },
];

const ownerFaq = (platform: 'Facebook' | 'WhatsApp'): PseoFaq[] => [
  { q: `Is it free to list my ${platform} group?`, a: 'Yes. Listing a group on Rent My Group is free, and you choose your own price per post.' },
  { q: 'Do I have to accept every advertiser?', a: 'No. You approve or decline every request and can ask for changes to the message before anything is posted.' },
  { q: 'How many members do I need?', a: `There is no minimum. Advertisers care about how many of your members actually read a post and whether they fit the offer, so a small, active ${platform === 'WhatsApp' ? 'neighbourhood or parents group' : 'local or hobby group'} can be worth more than a large, quiet one.` },
  { q: 'Can I still sell ads directly?', a: 'Yes. Listing with us does not stop you from working with sponsors you find yourself.' },
  { q: 'Will my members see who the advertiser is?', a: 'Yes. Sponsored posts should name the business and be labelled as paid. That is what keeps the group trustworthy.' },
];

const advertiserFaq = (platform: string): PseoFaq[] => [
  { q: `How much does ${platform} group advertising cost?`, a: `Each group owner sets their own price per post. Rent My Group does not have enough bookings yet to publish typical prices (${LISTINGS.length} listings as of ${asOf}), so compare offers by cost per 1,000 views with the calculator on this page.` },
  { q: 'Can I post the ad myself?', a: 'Usually the owner posts it, in their own voice, after approving your text. That is what makes members read it instead of scrolling past.' },
  { q: 'What can I not advertise?', a: `Anything ${platform}'s own policies prohibit, plus offers the owner declines. Scams, adult content, unlicensed financial products and fake job offers are always refused.` },
  { q: 'Do I need a minimum budget?', a: 'No. You can start with one post in one group and book more once you see results.' },
];

const ownerCta = (platform: string): PseoPageData['blocks'][number] => ({
  type: 'cta', role: 'admin',
  headline: `List your ${platform} group`,
  body: 'Free to list. You set the price, approve every advertiser, and post in your own words.',
  buttonText: 'List your group',
});

const advertiserCta = (platform: string): PseoPageData['blocks'][number] => ({
  type: 'cta', role: 'advertiser',
  headline: `Find ${platform} groups that fit your customers`,
  body: 'Tell us your niche, location and budget. We match you with group owners who approve every post.',
  buttonText: 'Find groups',
});

// Money pages link to each other (owners ↔ advertisers) and to the top template families.
const moneyRelated = (self: string): PseoLink[] => [
  { label: ANCHORS.monetizeFacebook, path: MONETIZE_PATH.facebook },
  { label: ANCHORS.monetizeWhatsapp, path: MONETIZE_PATH.whatsapp },
  { label: ANCHORS.fbAdvertising('local and niche'), path: ADVERTISE_PATH.facebook },
  { label: ANCHORS.waAdvertising('local and niche'), path: ADVERTISE_PATH.whatsapp },
  { label: ANCHORS.marketplace, path: '/group-advertising-marketplace' },
  { label: ANCHORS.communities, path: '/advertise-in-online-communities' },
  { label: ANCHORS.fbGuide, path: '/how-to-make-money-from-facebook-groups-2026' },
  { label: ANCHORS.waDescriptions, path: '/templates/whatsapp-group-description' },
  { label: 'WhatsApp group welcome message: templates to copy', path: '/templates/whatsapp-group-welcome-message' },
  { label: 'WhatsApp group rules: examples to copy', path: '/templates/whatsapp-group-rules' },
  { label: 'How to get sponsors for your Facebook group', path: '/blog/how-to-get-sponsors-for-facebook-group' },
  { label: 'How to get sponsors for your WhatsApp group', path: '/blog/how-to-get-sponsors-for-whatsapp-group' },
  { label: 'Free Facebook and WhatsApp group templates', path: '/templates' },
].filter((l) => l.path !== self);

const app = (owner: boolean) => owner
  ? { name: 'Group earnings calculator', description: 'Estimate monthly earnings from sponsored posts in a Facebook or WhatsApp group from members, read rate, posts per month and your price per 1,000 views.' }
  : { name: 'Group ad cost calculator', description: 'Estimate total views, total cost and cost per 1,000 views for sponsored posts across several Facebook or WhatsApp groups.' };

// ─── Homepage ───────────────────────────────────────────────────────────────

const home: PseoPageData = {
  path: '/',
  family: 'home',
  eyebrow: 'Group advertising marketplace',
  h1: 'Rent ad space in Facebook and WhatsApp groups',
  metaTitle: 'Rent My Group: Rent Ad Space in Facebook & WhatsApp Groups (2026)',
  metaDescription: 'Group owners earn from sponsored posts they approve; advertisers book posts in Facebook and WhatsApp groups that fit their customers. Free earnings calculator.',
  intro: 'Rent My Group lets group owners earn from sponsored posts they approve, and lets advertisers book those posts in Facebook, WhatsApp and Telegram groups whose members fit their customers.',
  breadcrumbs: [HOME],
  updated: REBUILD_UPDATED,
  app: app(true),
  blocks: [
    { type: 'calculator', mode: 'owner', platform: 'whatsapp' },
    { type: 'h2', content: 'Two ways to use Rent My Group' },
    {
      type: 'paths',
      items: [
        { role: 'admin', title: 'For group owners', body: 'List your group for free, set your own price per post, and approve every sponsored message before it reaches your members.', path: MONETIZE_PATH.whatsapp, linkLabel: ANCHORS.monetizeWhatsapp },
        { role: 'advertiser', title: 'For advertisers', body: 'Reach people inside groups they already read every day: parents, churches, local buy-and-sell, jobs, students and dozens of other niches.', path: ADVERTISE_PATH.facebook, linkLabel: ANCHORS.fbAdvertising('local and niche') },
      ],
    },
    { type: 'h2', content: 'What groups earn on Rent My Group' },
    { type: 'p', content: NO_DATA },
    { type: 'marketplace-table', mode: 'owner' },
    { type: 'p', content: 'Until then, the calculator above is a formula you control: put in your own member count, the share of members who read a post, and the price you want per 1,000 views. It shows the arithmetic instead of a promise.' },
    ...howItWorksOwner,
    { type: 'h2', content: 'Why advertise inside groups?' },
    { type: 'p', content: 'A message from the admin of a group people chose to join is read differently from an ad in a feed. Members already trust the group, the audience is defined by the niche (a school\'s parents, a city\'s home bakers, a church youth group), and the admin decides what fits. That is the trade Rent My Group is built around: owners keep control, advertisers get a relevant audience, and members only see offers the admin would recommend.' },
    { type: 'p', content: 'It only works if it stays honest, so every sponsored post is labelled, every advertiser is approved by the owner, and prices on this site come from real listings or from a formula you can see.' },
    { type: 'h2', content: 'Guides for group owners' },
    {
      type: 'ul',
      items: [
        `[${ANCHORS.monetizeFacebook}](${MONETIZE_PATH.facebook}): six ways ranked, with the calculator.`,
        `[${ANCHORS.monetizeWhatsapp}](${MONETIZE_PATH.whatsapp}): sponsored messages, rules and pricing for WhatsApp groups.`,
        `[${ANCHORS.fbGuide}](/how-to-make-money-from-facebook-groups-2026): every method step by step.`,
      ],
    },
    { type: 'h2', content: 'Guides for advertisers' },
    {
      type: 'ul',
      items: [
        `[${ANCHORS.fbAdvertising('local and niche')}](${ADVERTISE_PATH.facebook}): how to book posts in Facebook groups.`,
        `[WhatsApp group advertising: reach members who read every message](${ADVERTISE_PATH.whatsapp}).`,
        `[${ANCHORS.marketplace}](/group-advertising-marketplace): how buying and selling group ad space works.`,
        `[${ANCHORS.communities}](/advertise-in-online-communities): Facebook, WhatsApp, Telegram, Discord and forums compared.`,
      ],
    },
    { type: 'h2', content: 'Free tools for running a group' },
    { type: 'p', content: `Setting up or tidying a group? Copy a ready-made [${ANCHORS.waDescriptions}](/templates/whatsapp-group-description), pick a [WhatsApp group welcome message](/templates/whatsapp-group-welcome-message) or [WhatsApp group rules](/templates/whatsapp-group-rules), or browse all [Facebook and WhatsApp group templates](/templates). For settings and features, the [group how-to guides](/how-to) cover Facebook, WhatsApp, Telegram and Discord step by step.` },
    {
      type: 'links', heading: 'Templates by type',
      links: [
        { label: 'WhatsApp group descriptions', path: '/templates/whatsapp-group-description' },
        { label: 'WhatsApp group welcome messages', path: '/templates/whatsapp-group-welcome-message' },
        { label: 'WhatsApp group rules', path: '/templates/whatsapp-group-rules' },
        { label: 'Facebook group descriptions', path: '/templates/facebook-group-description' },
        { label: 'Facebook group welcome messages', path: '/templates/facebook-group-welcome-message' },
        { label: 'Facebook group rules', path: '/templates/facebook-group-rules' },
        { label: 'WhatsApp group introduction messages', path: '/templates/whatsapp-group-introduction-message' },
        { label: 'What is a group description? (examples)', path: '/templates/group-description' },
      ],
    },
    {
      type: 'links', heading: 'How-to guides by platform',
      links: [
        { label: 'Facebook group how-to guides', path: '/how-to/facebook' },
        { label: 'WhatsApp group how-to guides', path: '/how-to/whatsapp' },
        { label: 'Telegram group how-to guides', path: '/how-to/telegram' },
        { label: 'Discord how-to guides', path: '/how-to/discord' },
        { label: 'Guides for group owners and advertisers', path: '/guides' },
        { label: 'Rent My Group blog', path: '/blog' },
      ],
    },
    ownerCta('Facebook or WhatsApp'),
  ],
  faq: [
    { q: 'What is Rent My Group?', a: 'A marketplace for sponsored posts in online groups. Owners list Facebook, WhatsApp and Telegram groups and set a price per post; advertisers request posts; owners approve, post and get paid.' },
    { q: 'Is Rent My Group live?', a: `It is in early access. As of ${asOf} there are ${LISTINGS.length} published listings, so owners and advertisers join through a short form and we match them as the marketplace opens.` },
    { q: 'How much can my group earn?', a: 'It depends on how many members read a post and the price you set. Use the earnings calculator above; it shows the formula rather than an average, because we do not have enough listings to publish one yet.' },
    { q: 'Is it allowed to sell ads in a Facebook or WhatsApp group?', a: `Sponsored posts are allowed when they follow the platform's rules and are clearly labelled. See the details for [Facebook](${MONETIZE_PATH.facebook}#rules) and [WhatsApp](${MONETIZE_PATH.whatsapp}#rules).` },
  ],
  related: moneyRelated('/'),
};

// ─── /monetize-facebook-group ───────────────────────────────────────────────

const monetizeFacebook: PseoPageData = {
  path: MONETIZE_PATH.facebook,
  family: 'money',
  eyebrow: 'For Facebook group owners',
  h1: 'How to Make Money From a Facebook Group',
  metaTitle: 'How to Make Money From a Facebook Group (2026): 6 Ways, Ranked',
  metaDescription: 'Make money from a Facebook group with sponsored posts, affiliate links, paid extras, your own products, events and services. 6 ways ranked, plus a free earnings calculator.',
  intro: 'You make money from a Facebook group by selling sponsored posts to businesses that want to reach your members, then adding affiliate links, paid extras, your own products, events or services once the group trusts you. The calculator below estimates sponsored-post income from your own numbers.',
  breadcrumbs: [HOME, { label: 'Monetize a Facebook group', path: MONETIZE_PATH.facebook }],
  updated: REBUILD_UPDATED,
  app: app(true),
  blocks: [
    { type: 'calculator', mode: 'owner', platform: 'facebook' },
    { type: 'h2', content: 'What Facebook groups earn on Rent My Group' },
    { type: 'p', content: NO_DATA },
    { type: 'marketplace-table', mode: 'owner', platform: 'facebook' },
    { type: 'h2', content: '6 ways to make money from a Facebook group, ranked' },
    { type: 'p', content: 'Ranked by how soon a typical admin can start and how little of the group\'s trust each method spends. Most groups combine the first two, then add one of the others.' },
    { type: 'h3', content: '1. Sponsored posts from relevant businesses' },
    { type: 'p', content: 'A business pays you to share one approved post with your members. You keep control of the wording and the timing, and it works for any group with an audience a business wants: local groups for shops and trades, parenting groups for schools and kids\' activities, hobby groups for the brands members already buy. This is what Rent My Group is for.' },
    { type: 'h3', content: '2. Affiliate links in useful posts' },
    { type: 'p', content: 'Recommend products members ask about and earn a commission through an affiliate link. It fits review-heavy niches (gear, books, software, baby products). Disclose the link every time and only recommend things you would buy.' },
    { type: 'h3', content: '3. Paid extras for your most active members' },
    { type: 'p', content: 'Some admins see a subscription or paid-content option in the group\'s admin tools; availability depends on the group and the country. Where it is not offered, a paid newsletter, workshop or private chat for the most engaged members does the same job.' },
    { type: 'h3', content: '4. Your own products or services' },
    { type: 'p', content: 'If the group is built around your skill (fitness, baking, marketing, tutoring), the group is your best customer list. Share your offer occasionally, not in every post, and keep the group useful on its own.' },
    { type: 'h3', content: '5. Events and meetups' },
    { type: 'p', content: 'Local and hobby groups can sell tickets to meetups, classes or swaps, and bring in a sponsor for the venue or refreshments.' },
    { type: 'h3', content: '6. Consulting for brands that want your audience' },
    { type: 'p', content: 'Once you know your members well, brands will pay for advice, surveys or product testing with your community. It takes the most time to land, so it ranks last.' },
    { type: 'p', content: `Want every method in depth, with examples and the order to try them in? Read the [${ANCHORS.fbGuide}](/how-to-make-money-from-facebook-groups-2026).` },
    ...howItWorksOwner,
    { type: 'h2', content: 'How much can a Facebook group earn per post?' },
    { type: 'p', content: 'A sponsored post is worth what the people who see it are worth to the advertiser. Three things set the price: how many members actually see the post (check the view count on a recent post, or your group\'s insights), how close the group is to a buying decision (a city\'s "moving house" group is closer than a memes group), and how rare the audience is.' },
    { type: 'p', content: 'Start from views, not members. A 10,000-member group where 1,000 people see a post is closer in value to a 2,000-member group where 1,000 see it than to a busy 10,000-member group. Put your own numbers into the calculator, quote a price per post, and adjust after the first few bookings.' },
    { type: 'h2', content: 'Is it allowed to sell ads in a Facebook group?', id: 'rules' },
    { type: 'p', content: `Yes, if you follow Meta's rules. Paid posts count as branded content under Meta's [Branded Content Policies](${SOURCES.metaBrandedContent}), which ban prohibited products and require the sponsor to be tagged with the branded content tool. Meta's [branded content tool for groups](${SOURCES.metaGroupBranded}) is limited to eligible groups (public, at least 1,000 members, in supported countries, linked to a Page); if yours is not eligible, label the post "Sponsored" yourself. Mass-posting promotions or misleading links falls under Meta's [spam policy](${SOURCES.metaSpam}) and can get posts removed or the group restricted.` },
    { type: 'p', content: disclosure('Facebook') },
    { type: 'p', content: `Add a rule that only admin-approved promotions are allowed. Our [Facebook group rules templates](/templates/facebook-group-rules) include one you can copy, and Facebook explains [how to add group rules](${SOURCES.fbGroupRules}).` },
    { type: 'h2', content: 'How do I get paid?' },
    { type: 'p', content: 'Through Rent My Group, the price and the payment method for each booking are agreed in writing before you post, and you are paid for the posts you approve. Early access is run by hand, so we confirm the details with you directly. When you sell a post yourself, ask for payment upfront for first-time advertisers and send a short report afterwards (views, comments, clicks if they gave you a link).' },
    { type: 'h2', content: 'Common mistakes' },
    { type: 'ul', items: ownerMistakes('Facebook') },
    ownerCta('Facebook'),
    { type: 'p', content: `Run a WhatsApp group as well? See [${ANCHORS.monetizeWhatsapp}](${MONETIZE_PATH.whatsapp}). Want to see the other side? [${ANCHORS.fbAdvertising('local and niche')}](${ADVERTISE_PATH.facebook}) explains what advertisers look for.` },
  ],
  faq: [
    { q: 'Can you make money from a Facebook group?', a: 'Yes. The most common ways are sponsored posts, affiliate links, paid extras, selling your own products or services, and events. Sponsored posts are the quickest to start for most groups.' },
    { q: 'Does Facebook pay group admins?', a: 'Not for group activity in general. Some groups see monetization options in their admin tools, but most admins earn from sponsors, affiliates and their own offers rather than from Facebook.' },
    ...ownerFaq('Facebook').slice(0, 4),
  ],
  related: moneyRelated(MONETIZE_PATH.facebook),
};

// ─── /monetize-whatsapp-group ───────────────────────────────────────────────

const monetizeWhatsapp: PseoPageData = {
  path: MONETIZE_PATH.whatsapp,
  family: 'money',
  eyebrow: 'For WhatsApp group owners',
  h1: 'How to Monetize a WhatsApp Group',
  metaTitle: 'Monetize Your WhatsApp Group (2026): 6 Ways to Make Money, Ranked',
  metaDescription: 'Make money from a WhatsApp group with sponsored messages, affiliate links, a paid premium group, your own products, listings and events. 6 ways ranked + earnings calculator.',
  intro: 'You monetize a WhatsApp group by charging businesses to share approved sponsored messages with your members, and by adding affiliate links, a paid premium group, your own products, paid listings or events. The calculator below estimates sponsored-message income from your own numbers.',
  breadcrumbs: [HOME, { label: 'Monetize a WhatsApp group', path: MONETIZE_PATH.whatsapp }],
  updated: REBUILD_UPDATED,
  app: app(true),
  blocks: [
    { type: 'calculator', mode: 'owner', platform: 'whatsapp' },
    { type: 'h2', content: 'What WhatsApp groups earn on Rent My Group' },
    { type: 'p', content: NO_DATA },
    { type: 'marketplace-table', mode: 'owner', platform: 'whatsapp' },
    { type: 'h2', content: '6 ways to make money from a WhatsApp group, ranked' },
    { type: 'p', content: `Ranked by how soon you can start and how little trust each one costs. WhatsApp groups are small (WhatsApp caps them at [1,024 members](${SOURCES.waGroupSize})), but members get a notification for every message, so a well-run group is read more closely than most feeds.` },
    { type: 'h3', content: '1. Sponsored messages' },
    { type: 'p', content: 'A business pays you to send one approved message to the group, sometimes pinned for a few days. It suits local groups (neighbourhood, school parents, buy-and-sell), community groups (church, alumni) and niche groups (jobs, exam prep, hobbies). Rent My Group connects you with those businesses.' },
    { type: 'h3', content: '2. Affiliate links' },
    { type: 'p', content: 'Share deals and recommendations with an affiliate link. It works in deal, shopping and tech groups. Say it is an affiliate link and keep it to products members ask about.' },
    { type: 'h3', content: '3. A paid premium group' },
    { type: 'p', content: 'Keep the main group free and offer a second group for paid members: job leads first, exam notes, signals, coaching. Collect payment outside WhatsApp and add people once they have paid.' },
    { type: 'h3', content: '4. Your own products' },
    { type: 'p', content: 'If you sell something, WhatsApp Business lets you show a catalogue and send quick replies. Share offers occasionally and answer questions in private chat so the group stays useful.' },
    { type: 'h3', content: '5. Paid listings and shout-outs' },
    { type: 'p', content: 'Job, rental and buy-and-sell groups can charge a small fee per listing or for a pinned listing. Publish the price and the rules so it feels fair.' },
    { type: 'h3', content: '6. Events and classes' },
    { type: 'p', content: 'Sell seats for a workshop, trip or class to members, with a sponsor covering part of the cost.' },
    ...howItWorksOwner,
    { type: 'h2', content: 'How much can a WhatsApp group earn per post?' },
    { type: 'p', content: 'Price a sponsored message by the people who read it. WhatsApp shows you this: long-press a message you sent in the group, tap Info, and count "Read by". Do that for a few recent messages to get your read rate, then put it in the calculator with your member count and the price you want per 1,000 reads.' },
    { type: 'p', content: 'Two more things move the price: how close members are to buying (a school parents group for a tutoring centre, a city jobs group for a recruiter), and how much of the chat\'s attention the message gets (a pinned message is seen by people who join later too). Pinning is a paid extra many owners offer; WhatsApp lets you [pin up to four messages](' + SOURCES.waPin + ') for 24 hours, 7 days or always.' },
    { type: 'h2', content: 'Is it allowed to sell ads in a WhatsApp group?', id: 'rules' },
    { type: 'p', content: `Posting an approved message yourself, in a group you run, is ordinary use. What WhatsApp's [Terms of Service](${SOURCES.waTerms}) forbid is bulk messaging, auto-messaging and similar automated sending, and illegal or harmful content. Do not use bots or broadcast tools to push promotions, and do not add people to the group without their consent.` },
    { type: 'p', content: disclosure('WhatsApp') },
    { type: 'p', content: 'Put "promotions only with admin approval" in your rules. Our [WhatsApp group rules](/templates/whatsapp-group-rules) templates include it, and a [WhatsApp group description](/templates/whatsapp-group-description) is the right place to mention that the group carries an occasional sponsored message.' },
    { type: 'h2', content: 'How do I get paid?' },
    { type: 'p', content: 'Through Rent My Group, the price and payment method for each booking are agreed in writing before you send the message, and you are paid for the messages you approve. Early access is run by hand, so we confirm the details with you directly. For sponsors you find yourself, take payment before posting, then send a screenshot of the message info (delivered and read) as your report.' },
    { type: 'h2', content: 'Common mistakes' },
    { type: 'ul', items: ownerMistakes('WhatsApp') },
    ownerCta('WhatsApp'),
    { type: 'p', content: `Also run a Facebook group? Read [${ANCHORS.monetizeFacebook}](${MONETIZE_PATH.facebook}). Curious what businesses look for? [${ANCHORS.waAdvertising('local and niche')}](${ADVERTISE_PATH.whatsapp}) is written for them.` },
  ],
  faq: [
    { q: 'Can you make money from a WhatsApp group?', a: 'Yes. Sponsored messages, affiliate links, a paid premium group, your own products, paid listings and events all work. Sponsored messages are the easiest place to start.' },
    { q: 'Does WhatsApp pay group admins?', a: 'No. WhatsApp does not pay group admins. The money comes from advertisers, affiliates and members who buy from you.' },
    { q: 'How many members can a WhatsApp group have?', a: `Up to 1,024, according to [WhatsApp's help centre](${SOURCES.waGroupSize}). For bigger audiences, owners run several groups or a Community.` },
    ...ownerFaq('WhatsApp').slice(0, 3),
  ],
  related: moneyRelated(MONETIZE_PATH.whatsapp),
};

// ─── /facebook-group-advertising ────────────────────────────────────────────

const fbAdvertising: PseoPageData = {
  path: ADVERTISE_PATH.facebook,
  family: 'money',
  eyebrow: 'For advertisers',
  h1: 'Facebook Group Advertising',
  metaTitle: 'Facebook Group Advertising (2026): Advertise in Facebook Groups in 4 Steps',
  metaDescription: 'Advertise in Facebook groups by booking admin-approved sponsored posts in groups that fit your customers. 4 steps, rules, mistakes, and a free ad cost calculator.',
  intro: 'Facebook group advertising means paying a group\'s admin to share your approved post with members, because Facebook\'s own ads cannot be placed inside groups. You pick groups that match your customers, agree a price per post, and the admin posts it, labelled as sponsored.',
  breadcrumbs: [HOME, { label: 'Facebook group advertising', path: ADVERTISE_PATH.facebook }],
  updated: REBUILD_UPDATED,
  app: app(false),
  blocks: [
    { type: 'calculator', mode: 'advertiser', platform: 'facebook' },
    { type: 'h2', content: 'What Facebook group posts cost on Rent My Group' },
    { type: 'p', content: NO_DATA },
    { type: 'marketplace-table', mode: 'advertiser', platform: 'facebook' },
    ...howItWorksAdvertiser,
    { type: 'h2', content: 'How do you advertise in Facebook groups?' },
    { type: 'p', content: 'There are two honest ways. Book a sponsored post with the admin (directly or through Rent My Group), or join groups as yourself and contribute, mentioning your business only where the group\'s rules allow it. Posting promotions in groups without permission is the fastest way to be removed, and Meta treats repeated unsolicited promotion as [spam](' + SOURCES.metaSpam + ').' },
    { type: 'p', content: 'Our guide on [how to advertise in Facebook groups](/guides/how-to-advertise-in-facebook-groups) covers finding groups by niche and location and what to send an admin.' },
    { type: 'h2', content: 'Which Facebook groups are worth advertising in?' },
    {
      type: 'ul',
      items: [
        'Groups where members ask for recommendations in your category ("can anyone recommend a plumber / tutor / dentist?").',
        'Local groups for your city or neighbourhood if you sell locally.',
        'Life-stage groups (new parents, students, people moving to a city) when your product fits that moment.',
        'Hobby groups whose members already buy what you sell.',
        'Active groups over big ones: check that recent posts get comments, and ask the admin for view counts.',
      ],
    },
    { type: 'h2', content: 'How much does Facebook group advertising cost?' },
    { type: 'p', content: 'Each admin sets their own price per post, so compare groups by what you pay per 1,000 people who actually see the post. Ask for views on a recent post, put the numbers in the calculator above, and compare the result with what you pay for other ads. Start with one post per group and re-book the groups that sell.' },
    { type: 'h2', content: 'Is it allowed to pay for posts in Facebook groups?' },
    { type: 'p', content: `Yes, when the post follows Meta's [Branded Content Policies](${SOURCES.metaBrandedContent}): no prohibited products, and the paid relationship is disclosed. Eligible public groups (1,000+ members) can tag you with Meta's [branded content tool for groups](${SOURCES.metaGroupBranded}); otherwise ask the admin to label it "Sponsored". The US FTC's [disclosure guide](${SOURCES.ftcInfluencers}) expects the same.` },
    { type: 'h2', content: 'Common mistakes' },
    { type: 'ul', items: advertiserMistakes('Facebook') },
    advertiserCta('Facebook'),
    { type: 'p', content: `Advertising on WhatsApp too? See [${ANCHORS.waAdvertising('local and niche')}](${ADVERTISE_PATH.whatsapp}). Run a group yourself? [${ANCHORS.monetizeFacebook}](${MONETIZE_PATH.facebook}).` },
  ],
  faq: [
    { q: 'Can you run Facebook Ads inside a group?', a: 'No. Facebook Ads Manager does not place ads inside groups. To reach a group, you work with its admin, who posts your message.' },
    ...advertiserFaq('Facebook'),
  ],
  related: moneyRelated(ADVERTISE_PATH.facebook),
};

// ─── /whatsapp-group-advertising ────────────────────────────────────────────

const waAdvertising: PseoPageData = {
  path: ADVERTISE_PATH.whatsapp,
  family: 'money',
  eyebrow: 'For advertisers',
  h1: 'WhatsApp Group Advertising',
  metaTitle: 'WhatsApp Group Advertising (2026): Reach Group Members in 4 Steps',
  metaDescription: 'Advertise in WhatsApp groups by booking a sponsored message the admin approves and sends. 4 steps, what is allowed, mistakes to avoid, and a free ad cost calculator.',
  intro: 'WhatsApp group advertising means paying a group\'s admin to send your approved message to the group, because WhatsApp has no ads inside group chats. You choose groups whose members fit your customers, agree a price per message, and the admin sends it, labelled as sponsored.',
  breadcrumbs: [HOME, { label: 'WhatsApp group advertising', path: ADVERTISE_PATH.whatsapp }],
  updated: REBUILD_UPDATED,
  app: app(false),
  blocks: [
    { type: 'calculator', mode: 'advertiser', platform: 'whatsapp' },
    { type: 'h2', content: 'What WhatsApp group messages cost on Rent My Group' },
    { type: 'p', content: NO_DATA },
    { type: 'marketplace-table', mode: 'advertiser', platform: 'whatsapp' },
    ...howItWorksAdvertiser,
    { type: 'h2', content: 'Why advertise in WhatsApp groups?' },
    { type: 'p', content: `Members get a notification for every message, groups are capped at [1,024 members](${SOURCES.waGroupSize}) so they tend to be tight-knit, and many are built around a place or a life stage: a school's parents, a building's residents, a city's job seekers, a church. A recommendation from the admin of one of those groups reaches people who already trust the sender.` },
    { type: 'p', content: 'The trade-off is scale. One group is small, so campaigns book several groups in the same niche or city and measure each with its own link or code.' },
    { type: 'h2', content: 'How do I find WhatsApp groups to advertise in?' },
    {
      type: 'ul',
      items: [
        'Ask your existing customers which groups they are in. Local businesses often find the best groups this way.',
        'Search for groups by niche and city on Rent My Group, where owners have listed their groups and set their price.',
        'Look at Facebook groups in your niche: many admins also run a WhatsApp group.',
        'Avoid invite-link directories: you cannot verify who is in those groups, and posting there without the admin is spam.',
      ],
    },
    { type: 'p', content: 'Our guide on [how to advertise in WhatsApp groups](/guides/how-to-advertise-in-whatsapp-groups) goes into what to send an admin.' },
    { type: 'h2', content: 'How much does WhatsApp group advertising cost?' },
    { type: 'p', content: 'Each owner sets a price per message. Ask for a screenshot of "Read by" on a recent message, then use the calculator above to compare groups by cost per 1,000 reads. Pinning the message for a few days is a common paid extra.' },
    { type: 'h2', content: 'Is advertising in WhatsApp groups allowed?' },
    { type: 'p', content: `An admin sending an approved message to their own group is normal use. WhatsApp's [Terms of Service](${SOURCES.waTerms}) prohibit bulk messaging, auto-messaging and similar automated sending, so never buy "blasts" to thousands of numbers or groups, and never ask to be added to groups you were not invited to. Ask the owner to label the message as sponsored.` },
    { type: 'h2', content: 'Common mistakes' },
    { type: 'ul', items: advertiserMistakes('WhatsApp') },
    advertiserCta('WhatsApp'),
    { type: 'p', content: `Also on Facebook? See [${ANCHORS.fbAdvertising('local and niche')}](${ADVERTISE_PATH.facebook}). Own a group? [${ANCHORS.monetizeWhatsapp}](${MONETIZE_PATH.whatsapp}).` },
  ],
  faq: [
    { q: 'Does WhatsApp show ads in groups?', a: 'No. WhatsApp does not place ads inside group chats. Reaching a group means working with its admin.' },
    ...advertiserFaq('WhatsApp'),
  ],
  related: moneyRelated(ADVERTISE_PATH.whatsapp),
};

// ─── /group-advertising-marketplace ─────────────────────────────────────────

const marketplace: PseoPageData = {
  path: '/group-advertising-marketplace',
  family: 'money',
  eyebrow: 'Marketplace',
  h1: 'Group Advertising Marketplace',
  metaTitle: 'Group Advertising Marketplace (2026): Buy Ad Space in Groups in 4 Steps',
  metaDescription: 'Rent My Group is a group advertising marketplace: owners list Facebook, WhatsApp and Telegram groups and set a price per post; advertisers book approved posts. How it works.',
  intro: 'A group advertising marketplace is where group owners list their communities with a price per sponsored post and advertisers book those posts, with the owner approving each one. Rent My Group is that marketplace for Facebook, WhatsApp and Telegram groups.',
  breadcrumbs: [HOME, { label: 'Group advertising marketplace', path: '/group-advertising-marketplace' }],
  updated: REBUILD_UPDATED,
  app: app(false),
  blocks: [
    { type: 'calculator', mode: 'advertiser' },
    { type: 'h2', content: 'What group ad space costs on Rent My Group' },
    { type: 'p', content: NO_DATA },
    { type: 'marketplace-table', mode: 'advertiser' },
    ...howItWorksAdvertiser,
    { type: 'h2', content: 'How does buying ad space in groups work?' },
    { type: 'p', content: 'You are not buying a slot in an ad network. You are asking a person who runs a community to recommend you. That is why the owner approves every message and posts it in their own words, and why prices are set per group rather than by an auction.' },
    {
      type: 'table',
      headers: ['', 'Group marketplace', 'Social media ads'],
      rows: [
        ['Who decides the price', 'The group owner, per post', 'An auction, per impression or click'],
        ['Who approves the ad', 'The group owner', 'The platform\'s ad review'],
        ['Where it appears', 'Inside the group, posted by the admin', 'In feeds, stories and side panels'],
        ['Targeting', 'By choosing groups (niche, place, life stage)', 'By the platform\'s targeting options'],
        ['Label', 'The admin labels it as sponsored', 'The platform labels it as an ad'],
      ],
      caption: 'How the two models differ. No prices are compared because Rent My Group has no booking data yet.',
    },
    { type: 'h2', content: 'Selling ad space in your group' },
    { type: 'p', content: `Owners list for free, set a price per post and a monthly limit, and approve every request. Start with [${ANCHORS.monetizeFacebook}](${MONETIZE_PATH.facebook}) or [${ANCHORS.monetizeWhatsapp}](${MONETIZE_PATH.whatsapp}) to work out a price.` },
    { type: 'h2', content: 'Which groups can be listed?' },
    {
      type: 'ul',
      items: [
        'Facebook groups (public or private) where you are an admin.',
        `WhatsApp groups where you are an admin, up to WhatsApp's [1,024-member limit](${SOURCES.waGroupSize}).`,
        'Telegram groups where you are an admin.',
        'Groups in any niche except those built around content the platforms prohibit.',
      ],
    },
    { type: 'h2', content: 'Common mistakes' },
    { type: 'ul', items: [...advertiserMistakes('Facebook or WhatsApp').slice(0, 3), ownerMistakes('Facebook')[0], ownerMistakes('Facebook')[2]] },
    advertiserCta('Facebook, WhatsApp or Telegram'),
    { type: 'p', content: `Compare community types before you book: [${ANCHORS.communities}](/advertise-in-online-communities).` },
  ],
  faq: [
    { q: 'What is a group advertising marketplace?', a: 'A platform where community owners list their groups with a price per sponsored post and advertisers book those posts, with the owner approving each one.' },
    { q: 'Is Rent My Group free?', a: 'Listing a group is free. Advertisers pay the price per post that each owner sets.' },
    ...advertiserFaq('group').slice(1, 4),
  ],
  related: moneyRelated('/group-advertising-marketplace'),
};

// ─── /advertise-in-online-communities ───────────────────────────────────────

const communities: PseoPageData = {
  path: '/advertise-in-online-communities',
  family: 'money',
  eyebrow: 'For advertisers',
  h1: 'Advertise in Online Communities',
  metaTitle: 'Advertise in Online Communities (2026): 5 Community Types Compared',
  metaDescription: 'How to advertise in online communities: Facebook groups, WhatsApp groups, Telegram, Discord and forums compared, how to approach owners, rules and a free ad cost calculator.',
  intro: 'To advertise in an online community, you pay or partner with the person who runs it to share your message with members, because most communities do not sell ads through an ad network. Pick communities whose members are your customers, agree the post with the owner, and label it as sponsored.',
  breadcrumbs: [HOME, { label: 'Advertise in online communities', path: '/advertise-in-online-communities' }],
  updated: REBUILD_UPDATED,
  app: app(false),
  blocks: [
    { type: 'calculator', mode: 'advertiser' },
    { type: 'h2', content: 'What community posts cost on Rent My Group' },
    { type: 'p', content: NO_DATA },
    { type: 'marketplace-table', mode: 'advertiser' },
    { type: 'h2', content: '5 types of online community, compared' },
    {
      type: 'table',
      headers: ['Community', 'Size limit', 'How members see a post', 'Who you deal with'],
      rows: [
        ['Facebook group', 'No member limit', 'In the group and in members\' feeds, ranked by Facebook', 'Group admin'],
        ['WhatsApp group', '1,024 members', 'Notification for every message', 'Group admin'],
        ['Telegram group', '200,000 members', 'Message in the chat; members often mute large groups', 'Group owner or admin'],
        ['Discord server', 'Varies by server', 'Channel message; announcements can ping members', 'Server owner or moderators'],
        ['Forum, subreddit or newsletter', 'No fixed limit', 'Pinned post, banner or newsletter slot', 'Moderators or publisher'],
      ],
      caption: 'Size limits from each platform\'s help pages (WhatsApp and Telegram); checked November 2026.',
    },
    { type: 'p', content: `Rent My Group covers Facebook, WhatsApp and Telegram groups. For Facebook and WhatsApp specifically, see [${ANCHORS.fbAdvertising('local and niche')}](${ADVERTISE_PATH.facebook}) and [${ANCHORS.waAdvertising('local and niche')}](${ADVERTISE_PATH.whatsapp}).` },
    ...howItWorksAdvertiser,
    { type: 'h2', content: 'Is community advertising better than social media ads?' },
    { type: 'p', content: 'It is different. Feed ads reach more people and are easy to scale and measure. A post from a community\'s admin reaches fewer people, but they chose to be there and they trust the person posting. Use communities for offers that depend on trust or place (local services, schools, health, events), and measure them per community with their own links or codes, the same way you measure any other channel.' },
    { type: 'h2', content: 'How do I approach a community owner?' },
    {
      type: 'ol',
      items: [
        'Read the community\'s rules and a week of posts first.',
        'Send a short note: who you are, why your offer fits their members, and what you would like to post.',
        'Offer to write a draft and let them edit it.',
        'Agree the price, the date, and how the post will be labelled before anything goes out.',
        'Share the results with the owner afterwards. Good owners will tell you what members said.',
      ],
    },
    { type: 'h2', content: 'Is it allowed?' },
    { type: 'p', content: `Each platform has its own rules. On Facebook, paid posts are branded content under Meta's [Branded Content Policies](${SOURCES.metaBrandedContent}); on WhatsApp, the [Terms of Service](${SOURCES.waTerms}) prohibit bulk and automated messaging. Everywhere, label paid posts clearly; the US FTC and India's ASCI both require it.` },
    { type: 'h2', content: 'Common mistakes' },
    { type: 'ul', items: advertiserMistakes('community') },
    advertiserCta('community'),
    { type: 'p', content: `See how bookings work in the [${ANCHORS.marketplace}](/group-advertising-marketplace).` },
  ],
  faq: [
    { q: 'What is community advertising?', a: 'Advertising that reaches people through a community they belong to, usually a post shared by the community\'s owner or admin, rather than through an ad network.' },
    { q: 'Which online communities are best for advertising?', a: 'The ones your customers already use. Local businesses do well in neighbourhood Facebook and WhatsApp groups; niche products in hobby groups, Discord servers and forums.' },
    ...advertiserFaq('community').slice(1, 4),
  ],
  related: moneyRelated('/advertise-in-online-communities'),
};

// ─── /how-to-make-money-from-facebook-groups-2026 (long guide) ──────────────

const fbGuide: PseoPageData = {
  path: '/how-to-make-money-from-facebook-groups-2026',
  family: 'money',
  eyebrow: 'Guide for Facebook group admins',
  h1: 'Facebook Group Monetization in 2026: The Complete Guide',
  metaTitle: 'Facebook Group Monetization (2026): 6 Methods Step by Step',
  metaDescription: 'The long guide to Facebook group monetization in 2026: how each of the 6 methods works, how to price, what Meta allows, and the order to try them in.',
  intro: `Facebook group monetization works in this order: build a group members open every week, add sponsored posts from businesses that fit, then layer affiliate links, paid extras, your own products, events and consulting. This guide explains each step; for the short version with the calculator, see [${ANCHORS.monetizeFacebook}](${MONETIZE_PATH.facebook}).`,
  breadcrumbs: [HOME, { label: 'Monetize a Facebook group', path: MONETIZE_PATH.facebook }, { label: '2026 guide', path: '/how-to-make-money-from-facebook-groups-2026' }],
  updated: REBUILD_UPDATED,
  app: app(true),
  blocks: [
    { type: 'calculator', mode: 'owner', platform: 'facebook' },
    { type: 'h2', content: 'What Facebook groups earn on Rent My Group' },
    { type: 'p', content: NO_DATA },
    { type: 'marketplace-table', mode: 'owner', platform: 'facebook' },
    { type: 'h2', content: 'Step 1: Make the group worth paying for' },
    { type: 'p', content: 'Advertisers pay for attention, and attention comes from a group that is useful without them. Before you sell anything, check three things: members post and comment every week without you prompting them, the group has a clear purpose people can say in one sentence, and the rules keep spam out.' },
    { type: 'ul', items: [
      'Write a description that says who the group is for in the first line. Our [Facebook group description templates](/templates/facebook-group-description) are a starting point.',
      'Add rules, including one that only admin-approved promotions are allowed. Copy one from the [Facebook group rules templates](/templates/facebook-group-rules).',
      'Welcome new members every week so the group keeps feeling alive. See the [Facebook group welcome message templates](/templates/facebook-group-welcome-message).',
      'Know your numbers: members, posts per week, and how many people see a typical post.',
    ] },
    { type: 'h2', content: 'Step 2: Sell sponsored posts' },
    { type: 'p', content: 'This is the method most admins should start with, because it needs no product and no extra work from members. A business that wants your audience pays for one post that you approve and write in your voice.' },
    { type: 'ol', items: [
      'Make a short list of businesses your members already ask about or recommend.',
      'Decide your limit (for example, one sponsored post a week) and tell members.',
      'Work out a price per post from your views with the calculator above.',
      'Send a short pitch, or list the group on Rent My Group so advertisers come to you.',
      'Label every post "Sponsored" and report views and comments to the advertiser afterwards.',
    ] },
    { type: 'p', content: 'Ready-made pitch and follow-up messages are in [how to get sponsors for your Facebook group](/blog/how-to-get-sponsors-for-facebook-group).' },
    { type: 'h2', content: 'Step 3: Add affiliate links where they help' },
    { type: 'p', content: 'When members ask "which one should I buy?", a recommendation with an affiliate link earns a commission without costing them anything. Keep it to products you would recommend anyway, say it is an affiliate link, and never turn the group into a deals feed unless that is its purpose.' },
    { type: 'h2', content: 'Step 4: Offer paid extras' },
    { type: 'p', content: 'Some groups see a subscription or paid-content option in their admin tools, depending on the group and country. Where it is not available, offer the same thing outside Facebook: a paid newsletter, a monthly workshop, templates, or a smaller private group for members who want more.' },
    { type: 'h2', content: 'Step 5: Sell your own products, events or services' },
    { type: 'p', content: 'If you have a skill the group is built around, your members are your first customers. Share your offer occasionally and keep the group useful on its own; a group that feels like a sales funnel stops growing. Local groups can sell tickets to meetups or classes and bring in a sponsor for the venue.' },
    { type: 'h2', content: 'Step 6: Consult for brands' },
    { type: 'p', content: 'Brands that want your audience may also pay for your knowledge of it: surveys, product testing, feedback sessions. It takes the longest to land, so treat it as a later step.' },
    { type: 'h2', content: 'What Meta allows' },
    { type: 'p', content: `Paid posts are branded content under Meta's [Branded Content Policies](${SOURCES.metaBrandedContent}): no prohibited products, and the sponsor must be tagged with the branded content tool where your group is eligible for it (public, 1,000+ members, supported country); otherwise label the post yourself. Repeated, unsolicited or misleading promotion falls under Meta's [spam policy](${SOURCES.metaSpam}). ${disclosure('Facebook').split('. ').slice(1).join('. ')}` },
    { type: 'h2', content: 'Common mistakes' },
    { type: 'ul', items: ownerMistakes('Facebook') },
    ...howItWorksOwner,
    ownerCta('Facebook'),
  ],
  faq: [
    { q: 'What is the fastest way to make money from a Facebook group?', a: 'Sponsored posts from businesses that fit your members. They need no product, and you can start with one post.' },
    { q: 'How big does a group need to be to make money?', a: 'There is no minimum. What matters is how many members see posts and whether they match what an advertiser sells.' },
    { q: 'Do I need to tell members a post is paid?', a: 'Yes. Meta\'s branded content rules and advertising regulators such as the US FTC and India\'s ASCI expect paid posts to be labelled.' },
    { q: 'Where is the short version?', a: `See [${ANCHORS.monetizeFacebook}](${MONETIZE_PATH.facebook}) for the six ways ranked and the earnings calculator.` },
  ],
  related: moneyRelated('/how-to-make-money-from-facebook-groups-2026'),
};

export const moneyPages: PseoPageData[] = [home, monetizeFacebook, monetizeWhatsapp, fbAdvertising, waAdvertising, marketplace, communities, fbGuide];
