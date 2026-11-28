// Step 2 (2026-11-28): reword pages to the queries Google already shows them for
// (Search Console, Nov 1-28) and the rules demand Semrush shows (~3,300 US/month).
// Every change is logged in docs/what-works.md; judge after 14 days.
//
// `{N}` in a title or H1 is replaced at build time with the real number of
// copy-paste templates on the page (pseo/routes.ts → withCounts). Rule counts
// ("N Rules to Copy") come from the length of the rule list itself.
//
// Pages ranking #1-4 (church, teachers, jobs, islamic, family rules) keep their titles.
import type { PageOverride } from './overrides.ts';
import type { PseoBlock } from './types.ts';

const UPDATED = '2026-11-28';
const RULES = '/templates/whatsapp-group-rules';

/** Turn one-line suggestions (a `ul`) into copy cards, so every template can be copied in one tap. */
export const ulToCopies = (blocks: PseoBlock[], label: string): PseoBlock[] =>
  blocks.flatMap((b): PseoBlock[] => (b.type === 'ul' ? b.items.map((text, i) => ({ type: 'copy' as const, label: `${label} ${i + 1}`, text })) : [b]));

const numbered = (rules: string[]) => rules.map((r, i) => `${i + 1}. ${r}`).join('\n');

// ─── Rules lists (counts in titles come from these) ─────────────────────────

/** "Rules of a WhatsApp Group Chat (Full Version)": the title's rule count. */
export const FULL_CHAT_RULES: [string, string][] = [
  ['Respect everyone', 'No insults, name-calling, bullying or hate speech, even as a joke.'],
  ['Stay on topic', 'Post what the group is for. Take side conversations to a private chat.'],
  ['No spam', 'No repeated messages, sticker floods or long chains of emoji.'],
  ['No forwards without checking', 'Do not forward news, health tips or offers unless you have checked they are true.'],
  ['No advertising without permission', 'Ask an admin before you post a product, service, link or referral code.'],
  ['Protect privacy', 'Do not share members\' numbers, photos or messages outside the group.'],
  ['No screenshots to shame people', 'Disagreements stay inside the group, or go to the admins.'],
  ['Keep politics and religion debates out', 'Unless that is what the group is for.'],
  ['No adult, violent or illegal content', 'Posting it means removal without warning.'],
  ['Respect quiet hours', 'No non-urgent messages between [10pm] and [7am].'],
  ['Use polls for decisions', 'Dates, venues and plans go in a poll so the chat does not fill up with votes.'],
  ['One topic per message', 'It makes questions easier to find and answer.'],
  ['Search before you ask', 'Check the pinned messages and recent chat first.'],
  ['Voice notes: keep them short', 'Under a minute, and only when typing is hard.'],
  ['No money requests', 'Do not ask members for loans, donations or payments unless an admin has approved it.'],
  ['Report scams to an admin', 'Do not click or reply to suspicious links. Tell an admin so they can remove them.'],
  ['Disagree politely', 'Argue with the idea, not the person.'],
  ['Admins decide', 'Admins can delete messages and remove members who break these rules.'],
  ['Warnings first', 'A first break gets a reminder, a second a warning, a third removal.'],
  ['Leaving is fine', 'If the group is not for you anymore, you can leave quietly. No hard feelings.'],
];

const SHORT_CHAT_RULES = [
  'Be respectful. No insults or bullying.',
  'Stay on topic.',
  'No spam, chain messages or unchecked forwards.',
  'No ads or links without an admin\'s OK.',
  'Keep members\' numbers and messages private.',
  'Quiet hours: [10pm] to [7am].',
  'No adult, violent or illegal content.',
  'Admins can remove anyone who breaks the rules.',
];

/** "WhatsApp Study Group Rules: N Rules to Copy (Short List)": the title's rule count. */
export const STUDY_GROUP_RULES = [
  'Study messages only: notes, doubts, practice questions and exam news.',
  'Ask a doubt with the chapter, page or question number.',
  'Search the chat before you ask. It may already be answered.',
  'Share notes as a PDF or a clear photo, one topic per message.',
  'No forwards, memes or "good morning" posts.',
  'No answers or hints during a live test or exam.',
  'Quiet hours: [10pm] to [6am], unless it is urgent.',
  'Help when you can, and thank people who help you.',
  'Do not share members\' notes or numbers outside the group.',
  'Off-topic messages get deleted. Repeat breaks mean removal.',
];

// ─── Overrides ──────────────────────────────────────────────────────────────

export const STEP2_OVERRIDES: Record<string, (base: PageOverride | undefined) => PageOverride> = {
  // 1. Parent description page: 1,000 impressions, 10 clicks, #7.0
  'whatsapp/description': (base) => ({
    ...base,
    metaTitle: 'Group Description for WhatsApp: {N} Examples to Copy (Family, Church, Study)',
    h1: 'WhatsApp Group Description Examples',
    metaDescription: 'Group description for WhatsApp: {N} short and long examples to copy for family, church, study, class and business groups, plus how to add a group description on Android and iPhone.',
    answer: 'A group description in WhatsApp is the text under the group name in Group info that says what the group is for. To add one, tap the group name, then "Add group description".',
    intro: 'Pick the example closest to your group, replace the [brackets] and paste it into Group info. Your group type is in the grid below. Further down: the best short and long descriptions, and how to add a group description on Android and iPhone.',
    extraBlocks: [
      { type: 'h2', content: 'Best Group Description for WhatsApp (Short and Long)' },
      { type: 'p', content: 'Only the first lines of a description show before "Read more", so the short versions carry the purpose and one rule. Use a long version when the group needs admins, timings or an ordering number in writing.' },
      { type: 'h3', content: 'Short group descriptions' },
      { type: 'copy', label: 'Family (short)', text: '❤️ The [Surname] family chat: news, photos and plans. Family only, no forwards.' },
      { type: 'copy', label: 'Church (short)', text: '⛪ [Church Name] members: service times, prayer requests and church news. Keep it kind. 🙏' },
      { type: 'copy', label: 'Study group (short)', text: '📚 [Subject / Exam] study group: notes, doubts and practice papers. Study messages only.' },
      { type: 'copy', label: 'Friends (short)', text: '😎 Plans, memes and catch-ups since [year]. What is said here stays here.' },
      { type: 'copy', label: 'Crazy friends (funny)', text: '🤪 Certified chaos since [year]. Zero chill, 100% loyalty. Screenshots are illegal here.' },
      { type: 'copy', label: 'Study group for students (short)', text: '✏️ [Class / Course] students: notes, doubts and deadlines. Ask freely, help often, no spam.' },
      { type: 'copy', label: 'Business (short)', text: '🛍️ Offers and updates from [Business Name]. Admins post, you shop. Orders: [number].' },
      { type: 'h3', content: 'Long group descriptions' },
      { type: 'copy', label: 'Family (long)', text: '🏡 *[Surname] Family*\n\nOne chat for everyone, from [hometown] to wherever we live now.\n\n📸 Share: news, photos, birthdays, visit plans\n🚫 Please avoid: forwards, politics, late-night messages\n🎂 Birthdays are pinned at the top\n\nAdmins: [Name], [Name]. Message us if someone should be added.' },
      { type: 'copy', label: 'Church (long)', text: '⛪ *[Church Name] Fellowship*\n\nFor members and friends of [Church Name] to stay connected during the week.\n\n🕘 Sunday service: [time]\n🙏 Prayer requests: post them here or message [Pastor / Leader]\n📅 Events and notices are pinned\n\nPlease keep messages uplifting and on church matters. Thank you and God bless!' },
      { type: 'copy', label: 'Study group (long)', text: '📚 *[Subject / Exam] Study Group*\n\nWe prepare for [exam] together, one chapter a week.\n\n✅ Post: notes, doubts (with the question number), past papers\n🚫 Not here: forwards, memes, answers during live tests\n⏰ Quiet hours: [10pm] to [6am]\n\nWeekly plan is pinned. Admin: [Name].' },
      { type: 'copy', label: 'Residents or community (long)', text: '🏘️ *[Building / Street] Residents*\n\nNotices, maintenance updates, lost and found, and local recommendations.\n\n📌 Official notices come from the committee only\n🚫 No forwards, ads or political posts\n🆘 Emergencies: call [number] first, then post here\n\nCommittee: [Name], [Name], [Name].' },
      ...(base?.extraBlocks ?? []),
    ],
    extraFaq: [
      { q: 'What is a group description in WhatsApp?', a: 'It is the text under the group name in Group info. It tells members and people who open an invite link what the group is for, who it is for and the main rules.' },
      { q: 'How do I add a group description on WhatsApp?', a: 'Open the group, tap the group name, tap "Add group description" (or the current description), type or paste it and save. If you cannot edit it, an admin has limited group settings to admins only.' },
      { q: 'What is a good WhatsApp group description?', a: 'One that says who the group is for, what to share and the one rule that matters, in the first line, because only the first lines show before "Read more". For example: "[Subject] study group: notes, doubts and practice papers. Study messages only."' },
      { q: 'What is a group description example?', a: 'Family: "The [Surname] family chat: news, photos and plans. Family only, no forwards." Friends: "Plans, memes and catch-ups since [year]. What is said here stays here." Business: "Offers and updates from [Business Name]. Admins post, you shop."' },
      { q: 'What should I write in a friends group description?', a: 'Keep it fun and short: what the group is for (plans, memes, catch-ups), one inside joke or the year you met, and one rule, such as "no screenshots" or "reply to the poll".' },
      ...(base?.extraFaq ?? []),
    ],
    updated: UPDATED,
  }),

  // 2. Family description: 275 impressions, 3 clicks, #6.3 ("family group description for whatsapp" 43 impressions, #6.9)
  'whatsapp/description/family': (base) => ({
    ...base,
    metaTitle: 'Family Group Description for WhatsApp: {N} Examples to Copy',
    h1: 'Family WhatsApp Group Description: {N} Examples to Copy',
    answer: 'Family group description for WhatsApp: pick one of these examples, add your surname and paste it into Group info.',
    extraBlocks: ulToCopies(base?.extraBlocks ?? [], 'One line'),
    extraFaq: [
      { q: 'How do you describe a family group?', a: 'Say who is in it, what it is for and one gentle rule: "Children and grandchildren of [names]. News, photos and birthdays. Family only, please."' },
      { q: 'What is a good description for a family group on WhatsApp?', a: 'One warm line that says who the group is for and sets one rule, such as "The [Surname] family chat: news, photos and plans. Family only, no forwards." Add a longer version with admins and quiet hours if the family is large.' },
      ...(base?.extraFaq ?? []).filter((f) => !/good description for a family group/i.test(f.q)),
    ],
    updated: UPDATED,
  }),

  // 3. Family welcome: 304 impressions, 3 clicks, #6.7 ("welcome to family group" 12 impressions, #6.6)
  'whatsapp/welcome-message/family': (base) => ({
    ...base,
    extraBlocks: [
      { type: 'h2', content: 'Welcome to the Family Group: Messages to Send' },
      { type: 'copy', label: 'Welcome one person', text: 'Welcome to the family group, [Name]! 🏡 This is where we share news, photos and plans. Say hello whenever you are ready.' },
      { type: 'copy', label: 'Welcome everyone (new group)', text: 'Welcome to the family group, everyone! 👋 One chat for all of us, near and far. Start us off with your favourite family memory.' },
      { type: 'copy', label: 'Welcome a new in-law', text: 'Welcome to the family group, [Name] 🙏 The elders are here, the cousins are here, and now you are too. We are so glad.' },
      { type: 'copy', label: 'Welcome a couple', text: 'Welcome to the family group, [Name] and [Name]! 💞 Expect birthday reminders, baby photos and plenty of dinner invitations.' },
      { type: 'copy', label: 'Welcome a new baby', text: 'Welcome to the family group, little one! 👶 [Baby\'s name] joined our family on [date]. Parents, share a photo when you can ❤️' },
      ...(base?.extraBlocks ?? []),
    ],
    updated: UPDATED,
  }),

  // 4. Study group rules ("whatsapp study group rules" 9 impressions #7.8 in GSC; 320 US/month)
  'whatsapp/rules/study-group': (base) => ({
    ...base,
    metaTitle: `WhatsApp Study Group Rules: ${STUDY_GROUP_RULES.length} Rules to Copy (Short List)`,
    exactTitle: true,
    h1: 'WhatsApp Study Group Rules',
    answer: `WhatsApp study group rules keep the chat for notes, doubts and exam prep. Copy the ${STUDY_GROUP_RULES.length}-rule short list below and pin it.`,
    lead: { label: `Best pick: ${STUDY_GROUP_RULES.length} study group rules (short list)`, text: `📚 *[Subject / Exam] Study Group Rules*\n${numbered(STUDY_GROUP_RULES)}`, note: 'Pin this message, and paste the first 4 rules into the group description.' },
    metaDescription: `WhatsApp study group rules: a ${STUDY_GROUP_RULES.length}-rule short list to copy and pin, plus versions for the group description, exam season and a polite reminder.`,
    extraBlocks: [
      { type: 'h2', content: 'Study group rules for exam season' },
      { type: 'copy', label: 'Exam week rules', text: '📝 *Exam week: [dates]*\n1. Only exam questions and notes until [date].\n2. Post doubts with the question number.\n3. No answers during the paper. Discuss after it ends.\n4. Share the timetable once; it is pinned.\n5. Be kind. Everyone is stressed. 💙' },
      { type: 'copy', label: 'Weekly study plan message', text: '🗓️ *This week: [Chapter / Topic]*\nMon to Wed: read and make notes\nThu: post your doubts here\nFri: practice paper (answers on Saturday)\n\nReply ✅ when you have finished the chapter.' },
      { type: 'copy', label: 'Polite reminder', text: 'Hi everyone 📚 quick reminder that this group is for study only. Please move other chats to private messages so notes and doubts do not get lost. Thanks!' },
      { type: 'links', links: [{ label: 'WhatsApp group chat rules and regulations (all groups)', path: RULES }, { label: 'Class WhatsApp group rules', path: `${RULES}/class` }] },
      ...(base?.extraBlocks ?? []),
    ],
    updated: UPDATED,
  }),

  // Welcome parent: SERP for "whatsapp group welcome message" shows an AI Overview grouped by group type and
  // snippets that state the formula first; "starting group message whatsapp example" shows People Also Ask:
  // how to start a group message, good introduction, first message, how to write a welcome message.
  'whatsapp/welcome-message': (base) => ({
    ...base,
    answer: 'A good WhatsApp group welcome message has 3 parts: greet the person by name, say what the group is for, and point to the rules with one easy question to answer.',
    extraBlocks: [
      { type: 'h2', content: 'Short WhatsApp Group Welcome Messages by Group Type' },
      { type: 'copy', label: 'Friends', text: 'Welcome to the gang, [Name]! 🎉 Plans, memes and zero spam. Tell us your go-to snack for movie night.' },
      { type: 'copy', label: 'Family', text: 'Welcome to the family group, [Name]! ❤️ News, photos and birthdays all live here. Say hi to everyone!' },
      { type: 'copy', label: 'Office or team', text: 'Welcome to the team chat, [Name] 👋 Updates and quick questions go here; the rules are in the description. What will you be working on?' },
      { type: 'copy', label: 'Class or study', text: 'Welcome, [Name]! 📚 Notes, doubts and exam dates are shared here. Which subject could you use help with?' },
      { type: 'copy', label: 'Community or residents', text: 'Welcome to the neighbourhood group, [Name] 🏡 Notices and local tips are posted here. Which street or block are you on?' },
      { type: 'copy', label: 'Customers (business)', text: 'Welcome to [Business Name] updates, [Name]! 🛍️ Offers and new arrivals, never spam. To order, message [number].' },
      { type: 'h2', content: 'First Message to Start a WhatsApp Group' },
      { type: 'p', content: 'The first message in a new group sets its tone. Say who you are, why the group exists, what to post and what not to, then ask everyone one easy question so the chat starts moving.' },
      { type: 'copy', label: 'Opening message (any group)', text: '👋 Hi everyone, and welcome to *[Group Name]*!\n\nI started this group so we can [purpose].\n✅ Share: [topics]\n🚫 Please avoid: spam, forwards, off-topic chat\n\nTo kick things off: tell us your name and [one easy question].' },
      { type: 'copy', label: 'Opening message (event or trip)', text: '📢 Welcome, everyone! This group is for [event / trip] on [date]. I will post timings, location and changes here, so please keep it to event messages. Reply 👍 so I know you have seen this.' },
      { type: 'copy', label: 'Opening message (announcements only)', text: '📌 Welcome to [Group Name]. Only admins post here, so you will get updates without the noise: about [number] messages a week. Questions? Message [Name] directly.' },
      ...(base?.extraBlocks ?? []),
    ],
    extraFaq: [
      { q: 'How do I write a welcome message for a WhatsApp group?', a: 'Greet the person by name, say in one line what the group is for, point to the rules (usually in the group description) and ask one easy question so they reply. Keep it short enough to read on one phone screen.' },
      { q: 'How do I start a WhatsApp group message?', a: 'Open with a greeting and who you are, then say why the group exists, what members should share and what to avoid. End with a question everyone can answer, such as their name and where they are from.' },
      { q: 'What should be the first message in a WhatsApp group?', a: 'A short welcome from the admin that states the purpose, two or three rules and one question to get people talking. Pin it so people who join later see it too.' },
      ...(base?.extraFaq ?? []),
    ],
    updated: UPDATED,
  }),

  // Church welcome (#4.1, title unchanged): the SERP for church welcome messages is led by spoken
  // Sunday-service welcome speeches, so add short ones people can read out or post.
  'whatsapp/welcome-message/church': (base) => ({
    ...base,
    extraBlocks: [
      ...(base?.extraBlocks ?? []),
      { type: 'h2', content: 'Church Welcome Speech for Sunday Service (Short Examples)' },
      { type: 'p', content: 'Short welcomes to read out at the start of a service. Each one also works as the morning post in the church WhatsApp group.' },
      { type: 'copy', label: 'Sunday service welcome (short)', text: 'Good morning, church family, and welcome to [Church Name]! Whether this is your first Sunday or your hundredth, we are glad you are here. Let us lift our hearts and worship together.' },
      { type: 'copy', label: 'Welcome for first-time visitors', text: 'A special welcome to everyone visiting us today. You are not here by accident. After the service, please stop by the welcome desk so we can say hello properly and pray with you.' },
      { type: 'copy', label: 'Welcome with a verse', text: 'Welcome to the house of the Lord! "This is the day which the LORD hath made; we will rejoice and be glad in it." (Psalm 118:24) We are so glad you chose to worship with us this morning.' },
      { type: 'copy', label: 'Special service or celebration', text: 'Good morning and welcome to our [anniversary / harvest / Christmas] service! Today we celebrate God\'s faithfulness to [Church Name]. A warm welcome to our guests and families. Please feel at home.' },
    ],
    updated: UPDATED,
  }),

  // Islamic welcome (#3.2, title unchanged): add spoken welcomes for gatherings (the SERP shows the Islamic greeting used in welcome addresses).
  'whatsapp/welcome-message/islamic': (base) => ({
    ...base,
    extraBlocks: [
      ...(base?.extraBlocks ?? []),
      { type: 'h2', content: 'Islamic Welcome Greeting for a Gathering or Event' },
      { type: 'copy', label: 'Opening a gathering', text: 'Assalamu alaikum wa rahmatullahi wa barakatuh. I warmly welcome you all to [event / halaqa]. JazakAllahu khairan for taking the time to be here. May Allah put barakah in our gathering and accept it from us.' },
      { type: 'copy', label: 'School or madrasa welcome', text: 'Assalamu alaikum, dear parents and students. Welcome to a new term at [School / Madrasa Name]. We pray this year brings you knowledge, good character and closeness to Allah. Our doors are always open.' },
      { type: 'copy', label: 'Eid gathering', text: 'Eid Mubarak and Assalamu alaikum, everyone! Welcome to our Eid gathering at [place]. May Allah accept our fasts and prayers, and fill your homes with joy. 🌙' },
    ],
    updated: UPDATED,
  }),

  // 7. Rules parent: 8 impressions, #7.6; ~3,300 US searches/month for rules queries
  'whatsapp/rules': (base) => ({
    ...base,
    metaTitle: `WhatsApp Group Rules and Regulations: ${FULL_CHAT_RULES.length} Rules to Copy (Chat, Class, Study)`,
    exactTitle: true,
    h1: 'WhatsApp Group Chat Rules and Regulations',
    metaDescription: `WhatsApp group chat rules and regulations: a short list, the full ${FULL_CHAT_RULES.length}-rule version, class and study group rules, funny rules, and how to pin them on Android and iPhone.`,
    answer: 'WhatsApp group rules are the dos and don\'ts every member agrees to. Post them in the group description or as a pinned message so everyone sees them.',
    intro: 'Copy the short list, the full rules or the version for your group type in the grid below, then pin it. Class, study and funny rules, and how to pin rules on Android and iPhone, follow.',
    lead: { label: 'Best pick: rules for the group description', text: '📜 *Group rules*\n1. Be respectful\n2. Stay on topic\n3. No spam or unchecked forwards\n4. No ads without admin approval\n5. Keep members\' info private', note: 'Short enough to show before "Read more" in the description. Pin the full version as a message.' },
    top: [
      { label: 'Pinned rules announcement', text: '📌 *PLEASE READ: Group rules*\n\nWelcome to [Group Name]! To keep this chat useful:\n✅ Stay on topic and be kind\n🚫 No spam, forwards or ads\n🔒 What is shared here stays here\n🌙 Quiet hours [10pm] to [7am]\n\nBreak a rule: reminder, then warning, then removal. Thanks! 🙏' },
      { label: 'Gentle reminder (when the chat drifts)', text: 'Hi all 👋 friendly reminder of the group rules: stay on topic, no forwards or ads, and keep it kind. The full rules are pinned at the top. Thank you!' },
    ],
    dropGeneratedExamples: true,
    extraBlocks: [
      { type: 'h2', content: 'Rules for a WhatsApp Group Chat (Short List)' },
      { type: 'p', content: `${SHORT_CHAT_RULES.length} rules that fit almost any group. Send them, then pin the message.` },
      { type: 'copy', label: `Short list (${SHORT_CHAT_RULES.length} rules)`, text: `*[Group Name] rules*\n${numbered(SHORT_CHAT_RULES)}` },
      { type: 'h2', content: 'Rules of a WhatsApp Group Chat (Full Version)' },
      { type: 'p', content: `The full ${FULL_CHAT_RULES.length} rules, each with one line of explanation. Delete the ones your group does not need.` },
      { type: 'copy', label: `Full version (${FULL_CHAT_RULES.length} rules)`, text: `*[Group Name]: Rules and Regulations*\n\n${FULL_CHAT_RULES.map(([t, d], i) => `*${i + 1}. ${t}.* ${d}`).join('\n')}\n\nBy staying in the group you agree to these rules. Thank you!` },
      { type: 'h2', content: 'Class WhatsApp Group Rules' },
      { type: 'copy', label: 'Class group (students)', text: '🏫 *[Class and Section] group rules*\n1. Class matters only: homework, timetables, notices.\n2. Teachers\' messages come first. Do not reply with "ok" to every notice; react 👍 instead.\n3. No forwards, stickers or memes.\n4. No messages after [9pm].\n5. Be kind. Bullying means removal and a report to the class teacher.' },
      { type: 'copy', label: 'Class group (teacher and parents)', text: '📣 *[Class] parents group: rules*\n1. This group is for school notices and homework updates.\n2. Questions about your own child: message the teacher privately.\n3. No forwards, greetings or adverts.\n4. Messages between [8am] and [7pm] on school days.\n5. Please read notices fully before asking.\nThank you for your support! 🙏' },
      { type: 'links', links: [{ label: 'Class WhatsApp group rules (more examples)', path: `${RULES}/class` }, { label: 'School parents WhatsApp group rules', path: `${RULES}/school-parents` }] },
      { type: 'h2', content: 'WhatsApp Study Group Rules' },
      { type: 'copy', label: 'Study group (short)', text: `📚 *Study group rules*\n${numbered(STUDY_GROUP_RULES.slice(0, 6))}` },
      { type: 'links', links: [{ label: `WhatsApp study group rules (${STUDY_GROUP_RULES.length}-rule short list)`, path: `${RULES}/study-group` }] },
      { type: 'h2', content: 'WhatsApp Group Admin Rules' },
      { type: 'p', content: 'Rules for the admins themselves, so moderation feels fair. Share them with co-admins, or post them so members know what to expect.' },
      { type: 'copy', label: 'Admin rules', text: '🛡️ *Admin rules for [Group Name]*\n1. Admins follow every group rule too.\n2. Warn privately first; remove only after a second break.\n3. Delete scams and harmful posts straight away, then tell the group why.\n4. Ask before adding someone; share the invite link instead.\n5. Agree changes to the rules together and announce them in the group.\n6. Never share members\' numbers or private messages.' },
      { type: 'h2', content: 'Funny WhatsApp Group Rules' },
      { type: 'copy', label: 'Funny rules', text: '😄 *The very official group rules*\n1. "Good morning" images: one per person, per day, maximum.\n2. Voice notes longer than a song will not be played.\n3. Reply to the poll. The poll can see you.\n4. Forwarded "100% true" news is 100% not allowed.\n5. Leaving dramatically is allowed once a year.\n6. The admin is always right, especially when wrong.' },
      { type: 'copy', label: 'Funny but firm', text: '🚨 *Group rules (we mean it, mostly)*\n• Spam = instant time-out\n• Politics = take it to your uncle\'s group\n• 3am messages = only if the house is on fire 🔥\n• Be nice, or the admins will remove you, nicely' },
      ...(base?.extraBlocks ?? []),
    ],
    extraFaq: [
      { q: 'Where should I post WhatsApp group rules?', a: 'Put a short version in the group description and send the full rules as a message, then pin it. WhatsApp lets you [pin up to four messages](https://faq.whatsapp.com/294619079641794) for 24 hours, 7 days or always.' },
      { q: 'What is the limit on a WhatsApp group chat?', a: 'A WhatsApp group can have up to 1,024 members, and the group name can be up to 100 characters ([WhatsApp Help Center](https://faq.whatsapp.com/3242937609289432)).' },
      { q: 'What are the basic rules of a WhatsApp group chat?', a: 'Be respectful, stay on topic, no spam or unchecked forwards, no ads without permission, keep members\' information private, and respect quiet hours.' },
      ...(base?.extraFaq ?? []),
    ],
    updated: UPDATED,
  }),
};

