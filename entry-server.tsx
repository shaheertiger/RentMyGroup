// Build-time renderer used by scripts/prerender.mjs (built with `vite build --ssr`).
// Renders crawlable static HTML for pSEO pages and blog pages, and exposes the
// data needed for sitemap.xml, llms.txt, and markdown twins.
import React from 'react';
import { renderToString } from 'react-dom/server';
import { Navbar } from './components/Navbar.tsx';
import { Footer } from './components/Footer.tsx';
import { PseoPage } from './components/pseo/PseoPage.tsx';
import { BlogPost } from './components/BlogPost.tsx';
import { BlogIndex } from './components/BlogIndex.tsx';
import { getPseoPage, allPseoPaths, pseoJsonLd, pseoToMarkdown, isIndexable, breadcrumbLd } from './pseo/routes.ts';
import { blogPosts, BlogPostData, BlogSectionType } from './blog/posts.ts';
import { SITE_ORIGIN } from './pseo/types.ts';

export interface RenderedPage {
  path: string;
  html: string;
  title: string;
  description: string;
  jsonLd?: object;
  markdown: string;
  lastmod?: string;
  section: string; // grouping for llms.txt / sitemap.md
  indexable: boolean;
}

// Real content dates for blog posts (git history of blog/posts.ts):
// all posts were published 2026-05-13; wave 4 (2026-11-19) added the WhatsApp
// sponsors post and expanded the Facebook sponsors post.
const BLOG_UPDATED: Record<string, string> = {
  'how-to-get-sponsors-for-whatsapp-group': '2026-11-19',
  'how-to-get-sponsors-for-facebook-group': '2026-11-19',
};
const BLOG_PUBLISHED = '2026-05-13';

const noop = () => {};

const shell = (path: string, body: React.ReactNode) =>
  renderToString(
    <div className="min-h-screen bg-white font-sans selection:bg-indigo-500 selection:text-white relative">
      <Navbar onOpenModal={noop} onNavigate={noop} currentPath={path} />
      <main className="transition-opacity duration-300 relative z-0">{body}</main>
      <Footer onOpenModal={noop} onNavigate={noop} />
    </div>,
  );

// ─── Blog markdown twins ─────────────────────────────────────────────────────
const blogSectionMd = (s: BlogSectionType): string => {
  switch (s.type) {
    case 'h2': return `## ${s.content}`;
    case 'h3': return `### ${s.content}`;
    case 'p': return s.content;
    case 'ul': return s.items.map((i) => `- ${i}`).join('\n');
    case 'ol': return s.items.map((i, n) => `${n + 1}. ${i}`).join('\n');
    case 'callout': return `> ${s.content}`;
    case 'table': return [`| ${s.headers.join(' | ')} |`, `| ${s.headers.map(() => '---').join(' | ')} |`, ...s.rows.map((r) => `| ${r.join(' | ')} |`)].join('\n');
    case 'cta': return `**${s.headline}** ${s.body} [${s.buttonText}](${SITE_ORIGIN}${s.href.startsWith('/') ? s.href : '/'})`;
  }
};

const blogPostMd = (p: BlogPostData) => [
  '---',
  `title: ${JSON.stringify(p.metaTitle)}`,
  `description: ${JSON.stringify(p.metaDescription)}`,
  `url: ${SITE_ORIGIN}/blog/${p.slug}`,
  '---',
  '',
  `# ${p.title}`,
  '',
  ...p.sections.flatMap((s) => [blogSectionMd(s), '']),
].join('\n');

// ─── Public API ──────────────────────────────────────────────────────────────
export function listRoutes(): string[] {
  return [...allPseoPaths(), '/blog', ...blogPosts.map((p) => `/blog/${p.slug}`)];
}

export function render(path: string): RenderedPage | null {
  if (path === '/blog') {
    const title = 'Blog: Group Monetization & Community Advertising | Rent My Group';
    const description = 'Strategies, pricing guides, and tools for Facebook and WhatsApp group owners. Learn how to earn from sponsorships and reach niche audiences through community advertising.';
    return {
      path, title, description, section: 'Blog', indexable: true, lastmod: '2026-11-19',
      jsonLd: { '@context': 'https://schema.org', '@graph': [
        breadcrumbLd([{ label: 'Home', path: '/' }, { label: 'Blog', path: '/blog' }]),
        { '@type': 'CollectionPage', '@id': `${SITE_ORIGIN}/blog#page`, url: `${SITE_ORIGIN}/blog`, name: 'Rent My Group Blog', description, inLanguage: 'en' },
      ] },
      html: shell(path, <BlogIndex onOpenModal={noop} onNavigate={noop} />),
      markdown: [`# Rent My Group Blog`, '', description, '', ...blogPosts.map((p) => `- [${p.title}](${SITE_ORIGIN}/blog/${p.slug}): ${p.excerpt}`), ''].join('\n'),
    };
  }
  if (path.startsWith('/blog/')) {
    const post = blogPosts.find((p) => `/blog/${p.slug}` === path);
    if (!post) return null;
    return {
      path, title: post.metaTitle, description: post.metaDescription, section: 'Blog', indexable: true,
      lastmod: BLOG_UPDATED[post.slug] ?? BLOG_PUBLISHED,
      jsonLd: { '@context': 'https://schema.org', '@graph': [
        breadcrumbLd([{ label: 'Home', path: '/' }, { label: 'Blog', path: '/blog' }, { label: post.title, path }]),
        {
          '@type': 'Article', '@id': `${SITE_ORIGIN}${path}#page`, url: `${SITE_ORIGIN}${path}`, headline: post.title, description: post.metaDescription,
          datePublished: BLOG_PUBLISHED, dateModified: BLOG_UPDATED[post.slug] ?? BLOG_PUBLISHED, inLanguage: 'en',
          author: { '@type': 'Organization', name: 'Rent My Group', url: `${SITE_ORIGIN}/` },
          publisher: { '@type': 'Organization', name: 'Rent My Group', url: `${SITE_ORIGIN}/` },
        },
      ] },
      html: shell(path, <BlogPost slug={post.slug} onOpenModal={noop} onNavigate={noop} />),
      markdown: blogPostMd(post),
    };
  }
  const page = getPseoPage(path);
  if (!page) return null;
  return {
    path,
    title: page.metaTitle,
    description: page.metaDescription,
    jsonLd: pseoJsonLd(page),
    lastmod: page.updated,
    indexable: isIndexable(path),
    section: page.family === 'home' || page.family === 'money' ? 'Product' : page.family === 'guides' ? 'Guides' : page.family === 'how-to' ? 'How-to' : path.split('/').length > 3 ? 'Niche templates' : 'Templates',
    html: shell(path, <PseoPage path={path} onOpenModal={noop} onNavigate={noop} />),
    markdown: pseoToMarkdown(page),
  };
}
