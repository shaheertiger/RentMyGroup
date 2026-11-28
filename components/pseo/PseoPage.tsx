import React, { useEffect, useState } from 'react';
import { ArrowRight, Calculator, Check, ChevronRight, Copy } from 'lucide-react';
import { Role } from '../../types.ts';
import { INLINE_LINK, MONETIZE_PATH, PseoBlock, PseoLink, PseoPageData, SITE_ORIGIN } from '../../pseo/types.ts';
import { getPseoPage, isIndexable, pseoJsonLd } from '../../pseo/routes.ts';
import { marketRows, sourceLine } from '../../pseo/marketplace.ts';
import { EarningsCalculator } from './EarningsCalculator.tsx';

interface Props {
  path: string;
  onOpenModal: (role: Role) => void;
  onNavigate: (path: string) => void;
}

// Real <a href> links so crawlers can follow them; clicks stay in the SPA.
const Link: React.FC<{ to: string; onNavigate: (p: string) => void; className?: string; children: React.ReactNode }> = ({ to, onNavigate, className, children }) => (
  <a
    href={to}
    className={className}
    onClick={(e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      onNavigate(to);
    }}
  >
    {children}
  </a>
);

/** Text with inline [anchor](/path) links rendered as real <a href> links. */
const Rich: React.FC<{ text: string; onNavigate: (p: string) => void }> = ({ text, onNavigate }) => {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE_LINK)) {
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    const href = m[2];
    out.push(href.startsWith('/')
      ? <Link key={i} to={href} onNavigate={onNavigate} className="font-bold text-indigo-600 underline decoration-indigo-200 underline-offset-2 hover:decoration-indigo-500">{m[1]}</Link>
      : <a key={i} href={href} rel="noopener" target="_blank" className="font-bold text-indigo-600 underline decoration-indigo-200 underline-offset-2 hover:decoration-indigo-500">{m[1]}</a>);
    last = i + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
};

/** Characters as people see them (an emoji counts as one), so the count matches what the app shows. */
const charCount = (text: string) => {
  const Seg = (Intl as unknown as { Segmenter?: new (l: string, o: { granularity: string }) => { segment: (s: string) => Iterable<unknown> } }).Segmenter;
  return Seg ? Array.from(new Seg('en', { granularity: 'grapheme' }).segment(text)).length : Array.from(text).length;
};

/** Copies plain text (emoji and line breaks kept). Falls back to a hidden textarea for in-app browsers without the Clipboard API. */
async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; }
  } catch { /* fall through */ }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

const CopyBlock: React.FC<{ label: string; text: string; note?: string; best?: boolean; compact?: boolean; limit?: number }> = ({ label, text, note, best, compact, limit }) => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    if (await copyText(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };
  const chars = charCount(text);
  return (
    <div className={`${compact ? 'my-4' : 'my-6'} rounded-2xl border bg-white shadow-sm overflow-hidden ${best ? 'border-indigo-300 ring-4 ring-indigo-50' : 'border-slate-200'}`} data-copy-box={best ? 'lead' : 'example'}>
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 md:px-5 md:py-3 bg-slate-50 border-b border-slate-200">
        {best ? <p className="text-sm font-black text-slate-900">{label}</p> : <h3 className="text-sm font-black text-slate-900">{label}</h3>}
        <button
          type="button"
          onClick={copy}
          className="shrink-0 inline-flex items-center justify-center gap-1.5 w-[5.75rem] h-10 text-sm font-black text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors"
          aria-label={copied ? `Copied: ${label}` : `Copy: ${label}`}
          aria-live="polite"
        >
          {copied ? <><Check size={15} aria-hidden="true" /> Copied</> : <><Copy size={15} aria-hidden="true" /> Copy</>}
        </button>
      </div>
      <pre className="px-4 py-3 md:px-5 md:py-4 whitespace-pre-wrap break-words font-sans text-[15px] leading-relaxed text-slate-700">{text}</pre>
      <div className="flex items-start justify-between gap-4 px-4 pb-3 md:px-5 md:pb-4">
        {note ? <p className="text-xs font-semibold text-slate-500">{note}</p> : <span />}
        <p className="shrink-0 text-xs font-bold text-slate-500 tabular-nums" data-char-count={chars}>{chars.toLocaleString('en-US')}{limit ? ` / ${limit.toLocaleString('en-US')}` : ''} characters</p>
      </div>
    </div>
  );
};

const LinkGrid: React.FC<{ heading?: string; links: PseoLink[]; onNavigate: (p: string) => void; asH2?: boolean }> = ({ heading, links, onNavigate, asH2 }) => (
  <div className="my-6">
    {heading && (asH2
      ? <h2 className="text-2xl md:text-3xl font-display font-black text-slate-900 tracking-tight mt-12 mb-5">{heading}</h2>
      : <h3 className="text-sm font-black uppercase tracking-widest text-slate-600 mb-3">{heading}</h3>)}
    <ul className="grid sm:grid-cols-2 gap-3">
      {links.map((l) => (
        <li key={l.path}>
          <Link to={l.path} onNavigate={onNavigate} className="group flex items-start justify-between gap-3 h-full rounded-xl border border-slate-200 bg-white px-4 py-3 hover:border-indigo-300 hover:bg-indigo-50/40 transition-colors">
            <span>
              <span className="block text-sm font-bold text-slate-800 group-hover:text-indigo-700">{l.label}</span>
              {l.desc && <span className="block text-xs text-slate-500 mt-1 leading-relaxed">{l.desc}</span>}
            </span>
            <ChevronRight size={16} className="shrink-0 mt-0.5 text-slate-300 group-hover:text-indigo-500" />
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

const Block: React.FC<{ block: PseoBlock; onOpenModal: (r: Role) => void; onNavigate: (p: string) => void; limit?: number }> = ({ block: b, onOpenModal, onNavigate, limit }) => {
  switch (b.type) {
    case 'h2': return <h2 id={b.id} className="text-2xl md:text-3xl font-display font-black text-slate-900 tracking-tight mt-12 mb-5 leading-snug scroll-mt-28">{b.content}</h2>;
    case 'h3': return <h3 className="text-xl font-display font-black text-slate-800 tracking-tight mt-8 mb-3">{b.content}</h3>;
    case 'p': return <p className="text-slate-600 text-lg leading-relaxed font-medium mb-5"><Rich text={b.content} onNavigate={onNavigate} /></p>;
    case 'ul':
      return (
        <ul className="mb-6 space-y-3">
          {b.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2.5 shrink-0" aria-hidden="true" />
              <span className="text-slate-600 text-base font-medium leading-relaxed"><Rich text={item} onNavigate={onNavigate} /></span>
            </li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol className="mb-6 space-y-4">
          {b.items.map((item, i) => (
            <li key={i} className="flex items-start gap-4">
              <span className="w-8 h-8 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 font-black text-sm flex items-center justify-center shrink-0">{i + 1}</span>
              <span className="text-slate-600 text-base font-medium leading-relaxed pt-1"><Rich text={item} onNavigate={onNavigate} /></span>
            </li>
          ))}
        </ol>
      );
    case 'callout':
      return (
        <div className="my-8 bg-indigo-50 border-l-4 border-indigo-500 rounded-r-2xl px-6 py-5">
          <p className="text-indigo-800 font-semibold text-base leading-relaxed"><Rich text={b.content} onNavigate={onNavigate} /></p>
        </div>
      );
    case 'table':
      return (
        <div className="my-8 overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
          <table className="w-full min-w-[480px]">
            {b.caption && <caption className="caption-bottom px-5 py-3 text-left text-xs font-semibold text-slate-500">{b.caption}</caption>}
            <thead>
              <tr className="bg-slate-900">
                {b.headers.map((h, i) => <th key={i} className="px-5 py-3 text-left text-[11px] font-black text-slate-300 uppercase tracking-widest">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                  {row.map((c, j) => <td key={j} className={`px-5 py-3.5 text-sm font-medium border-t border-slate-100 align-top ${j === 0 ? 'font-bold text-slate-900' : 'text-slate-600'}`}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'copy': return <CopyBlock label={b.label} text={b.text} note={b.note} limit={limit} />;
    case 'calculator': return <EarningsCalculator mode={b.mode} platform={b.platform} />;
    case 'calculator-teaser':
      return (
        <div className="my-6 flex items-start gap-4 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-5">
          <span className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0" aria-hidden="true"><Calculator size={18} /></span>
          <p className="text-slate-700 text-base font-medium leading-relaxed">
            What could your group earn? The <Link to={`${MONETIZE_PATH[b.platform]}#calculator`} onNavigate={onNavigate} className="font-bold text-indigo-600 underline decoration-indigo-200 underline-offset-2">group earnings calculator</Link> works it out from your member count, how many members see a post, and the price you set.
          </p>
        </div>
      );
    case 'marketplace-table': {
      const rows = marketRows(b.platform);
      return (
        <div className="my-8">
          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full min-w-[480px]">
              <thead>
                <tr className="bg-slate-900">
                  {['Platform', 'Group size', b.mode === 'owner' ? 'Median price per post' : 'Median price per post', 'Listings'].map((h) => <th key={h} className="px-5 py-3 text-left text-[11px] font-black text-slate-300 uppercase tracking-widest">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={r.platform + r.size} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                    <td className="px-5 py-3.5 text-sm font-bold text-slate-900 border-t border-slate-100">{r.platform}</td>
                    <td className="px-5 py-3.5 text-sm font-medium text-slate-600 border-t border-slate-100">{r.size}</td>
                    <td className="px-5 py-3.5 text-sm font-medium text-slate-600 border-t border-slate-100">{r.median === '—' ? <span title="Not enough listings yet">Not enough listings yet</span> : r.median}</td>
                    <td className="px-5 py-3.5 text-sm font-medium text-slate-600 border-t border-slate-100 tabular-nums">{r.listings}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs font-semibold text-slate-500" data-source="table">{sourceLine('table')}</p>
        </div>
      );
    }
    case 'steps':
      return (
        <ol className="my-6 space-y-5">
          {b.items.map((s, i) => (
            <li key={s.title} className="flex items-start gap-4">
              <span className="w-9 h-9 rounded-xl bg-indigo-600 text-white font-black text-sm flex items-center justify-center shrink-0 mt-0.5" aria-hidden="true">{i + 1}</span>
              <div>
                <h3 className="text-lg font-display font-black text-slate-900 leading-snug mb-1">{s.title}</h3>
                <p className="text-slate-600 text-base font-medium leading-relaxed"><Rich text={s.body} onNavigate={onNavigate} /></p>
              </div>
            </li>
          ))}
        </ol>
      );
    case 'paths':
      return (
        <div className="my-8 grid sm:grid-cols-2 gap-4">
          {b.items.map((x) => (
            <div key={x.path} className={`rounded-2xl p-6 border ${x.role === 'admin' ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-200'}`}>
              <h3 className={`text-xl font-display font-black mb-2 ${x.role === 'admin' ? 'text-white' : 'text-slate-900'}`}>{x.title}</h3>
              <p className={`text-base leading-relaxed mb-4 ${x.role === 'admin' ? 'text-indigo-100' : 'text-slate-600'}`}>{x.body}</p>
              <Link to={x.path} onNavigate={onNavigate} className={`inline-flex items-center gap-1.5 font-black underline underline-offset-4 ${x.role === 'admin' ? 'text-white decoration-indigo-300' : 'text-indigo-600 decoration-indigo-200'}`}>
                {x.linkLabel} <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <button type="button" onClick={() => onOpenModal(x.role)} className={`mt-4 block w-full h-11 rounded-xl font-black ${x.role === 'admin' ? 'bg-white text-indigo-700' : 'bg-slate-900 text-white'}`}>
                {x.role === 'admin' ? 'List your group' : 'Find groups to advertise in'}
              </button>
            </div>
          ))}
        </div>
      );
    case 'links':
      if (b.compact) return (
        <div className="my-6" data-audience-grid>
          {b.heading && <h3 className="text-sm font-black uppercase tracking-widest text-slate-600 mb-3">{b.heading}</h3>}
          <ul className="flex flex-wrap gap-2">
            {b.links.map((l) => (
              <li key={l.path}>
                <Link to={l.path} onNavigate={onNavigate} className="inline-flex items-center min-h-[40px] rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-bold text-slate-700 hover:border-indigo-300 hover:text-indigo-700">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      );
      return <LinkGrid heading={b.heading} links={b.links} onNavigate={onNavigate} />;
    case 'cta':
      return (
        <div className="my-12 bg-indigo-600 rounded-[2rem] p-8 md:p-10 text-white">
          <h2 className="text-2xl md:text-3xl font-display font-black leading-tight mb-3">{b.headline}</h2>
          <p className="text-indigo-100 text-base md:text-lg leading-relaxed mb-6 max-w-2xl">{b.body}</p>
          <button
            type="button"
            onClick={() => onOpenModal(b.role)}
            className="inline-flex items-center gap-2 h-12 px-8 bg-white text-indigo-600 rounded-2xl font-black hover:bg-indigo-50 transition-colors"
          >
            {b.buttonText} <ArrowRight size={18} />
          </button>
        </div>
      );
  }
};

function applyMeta(page: PseoPageData | null, path: string) {
  const set = (sel: string, attr: string, val: string) => document.querySelector(sel)?.setAttribute(attr, val);
  if (!page) {
    document.title = 'Page not found | Rent My Group';
    const robots = document.querySelector('meta[name="robots"]');
    robots?.setAttribute('content', 'noindex');
    return;
  }
  const url = `${SITE_ORIGIN}${path === '/' ? '/' : path}`;
  document.title = page.metaTitle;
  document.querySelector('meta[name="robots"]')?.setAttribute('content', isIndexable(path) ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' : 'noindex, follow');
  set('meta[name="description"]', 'content', page.metaDescription);
  set('#canonical-link', 'href', url);
  set('#og-title', 'content', page.metaTitle);
  set('#og-desc', 'content', page.metaDescription);
  set('#twitter-title', 'content', page.metaTitle);
  set('#twitter-desc', 'content', page.metaDescription);
  set('meta[property="og:url"]', 'content', url);
  let ld = document.getElementById('pseo-jsonld');
  if (!ld) {
    ld = document.createElement('script');
    ld.id = 'pseo-jsonld';
    ld.setAttribute('type', 'application/ld+json');
    document.head.appendChild(ld);
  }
  ld.textContent = JSON.stringify(pseoJsonLd(page));
}

export const PseoPage: React.FC<Props> = ({ path, onOpenModal, onNavigate }) => {
  const page = getPseoPage(path);

  useEffect(() => {
    applyMeta(page, path);
    return () => {
      document.getElementById('pseo-jsonld')?.remove();
      document.querySelector('meta[name="robots"]')?.setAttribute('content', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    };
  }, [path]);

  if (!page) {
    return (
      <section className="pt-40 pb-32 px-6 text-center">
        <h1 className="text-3xl md:text-5xl font-display font-black text-slate-900 mb-4">Page not found</h1>
        <p className="text-slate-500 mb-8">We couldn't find that page.</p>
        <Link to="/templates" onNavigate={onNavigate} className="text-indigo-600 font-black">Browse group templates →</Link>
      </section>
    );
  }

  const isTemplate = page.family === 'templates' && !!page.lead;
  return (
    <article className={`${isTemplate ? 'pt-24' : 'pt-28'} md:pt-36 pb-16`}>
      <header className="px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          {page.breadcrumbs.length > 1 && <nav aria-label="Breadcrumb" className={isTemplate ? 'mb-3 md:mb-6' : 'mb-6'}>
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-slate-600">
              {page.breadcrumbs.map((b, i) => (
                <li key={b.path} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight size={12} aria-hidden="true" />}
                  {i === page.breadcrumbs.length - 1
                    ? <span className="text-slate-600" aria-current="page">{b.label}</span>
                    : <Link to={b.path} onNavigate={onNavigate} className="hover:text-indigo-600">{b.label}</Link>}
                </li>
              ))}
            </ol>
          </nav>}
          <p className={`text-[11px] font-black uppercase tracking-widest text-indigo-700 mb-4 ${isTemplate ? 'hidden md:block' : ''}`}>{page.eyebrow}</p>
          <h1 className={`${isTemplate ? 'text-[1.65rem] leading-tight mb-2 md:mb-4' : 'text-3xl leading-[1.1] mb-6'} md:text-5xl md:leading-[1.1] font-display font-black text-slate-900 tracking-tight`}>{page.h1}</h1>
          {page.answer && <p className="text-base md:text-lg text-slate-700 font-semibold leading-snug" data-answer><Rich text={page.answer} onNavigate={onNavigate} /></p>}
          {page.lead && <CopyBlock label={page.lead.label} text={page.lead.text} note={page.lead.note} best compact limit={page.charLimit} />}
          {page.top?.map((c) => <CopyBlock key={c.label} label={c.label} text={c.text} note={c.note} compact limit={page.charLimit} />)}
          <p className={`${isTemplate ? 'mt-6 text-base md:text-xl' : 'text-lg md:text-xl'} text-slate-600 font-medium leading-relaxed`}><Rich text={page.intro} onNavigate={onNavigate} /></p>
          <p className="mt-4 text-xs font-bold text-slate-600">Updated {new Date(page.updated + 'T00:00:00Z').toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })}</p>
        </div>
      </header>

      <div className="px-4 md:px-6 mt-6">
        <div className="max-w-3xl mx-auto">
          {page.blocks.map((b, i) => <Block key={i} block={b} onOpenModal={onOpenModal} onNavigate={onNavigate} limit={page.charLimit} />)}

          {page.faq.length > 0 && (
            <section className="mt-12">
              <h2 className="text-2xl md:text-3xl font-display font-black text-slate-900 tracking-tight mb-5">Frequently asked questions</h2>
              <div className="space-y-3">
                {page.faq.map((f) => (
                  <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white px-5 py-4">
                    <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-bold text-slate-900">
                      {f.q}
                      <ChevronRight size={18} className="shrink-0 text-slate-400 transition-transform group-open:rotate-90" />
                    </summary>
                    <p className="mt-3 text-slate-600 leading-relaxed"><Rich text={f.a} onNavigate={onNavigate} /></p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {page.related.length > 0 && <LinkGrid heading="Related" links={page.related} onNavigate={onNavigate} asH2 />}
        </div>
      </div>
    </article>
  );
};

export default PseoPage;
