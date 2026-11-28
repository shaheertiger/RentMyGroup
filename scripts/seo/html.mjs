// Tiny no-dependency HTML inspector used by the SEO build checks and the
// Phase 0 "before" snapshot. It reads raw HTML the way a crawler that does not
// run JavaScript would.

const decode = (s) => s
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'")
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n));

const stripTags = (s) => decode(s.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

/** Visible body text: no <head>, scripts, styles, svg or template content. */
export function bodyText(html) {
  const body = (html.match(/<body[^>]*>([\s\S]*)<\/body>/i) || [, html])[1];
  return stripTags(body
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<template[\s\S]*?<\/template>/gi, ' '));
}

export const countWords = (text) => (text.match(/[\p{L}\p{N}][\p{L}\p{N}'’\-]*/gu) || []).length;

/** Text inside <main> (falls back to body) — the page's own content, without nav and footer. */
export function mainHtml(html) {
  const m = html.match(/<main[^>]*>([\s\S]*)<\/main>/i);
  return m ? m[1] : (html.match(/<body[^>]*>([\s\S]*)<\/body>/i) || [, html])[1];
}

export function inspect(html) {
  const attr = (re) => { const m = html.match(re); return m ? decode(m[1]) : null; };
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => stripTags(m[1]));
  const links = [...html.matchAll(/<a\s[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi)].map((m) => ({ href: decode(m[1]), text: stripTags(m[2]) }));
  const main = mainHtml(html);
  const contentLinks = [...main.matchAll(/<a\s[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi)].map((m) => ({ href: decode(m[1]), text: stripTags(m[2]) }));
  const jsonLd = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => {
    try { return JSON.parse(m[1]); } catch { return null; }
  }).filter(Boolean);
  const types = new Set();
  const walk = (o) => { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') { if (o['@type']) [].concat(o['@type']).forEach((t) => types.add(t)); Object.values(o).forEach(walk); } };
  walk(jsonLd);
  const text = bodyText(html);
  return {
    title: attr(/<title>([\s\S]*?)<\/title>/i),
    description: attr(/<meta name="description" content="([^"]*)"/i),
    canonical: attr(/<link rel="canonical"[^>]*href="([^"]*)"/i),
    robots: attr(/<meta name="robots" content="([^"]*)"/i),
    h1s,
    words: countWords(text),
    mainWords: countWords(stripTags(main.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<svg[\s\S]*?<\/svg>/gi, ' '))),
    firstSentence: (stripTags(main.replace(/<script[\s\S]*?<\/script>/gi, ' ')).split(/(?<=[.?!])\s/)[0] || '').slice(0, 300),
    links,
    contentLinks,
    jsonLdTypes: [...types],
    mainHtml: main,
    text,
  };
}
