import React, { useMemo, useState } from 'react';
import { Calculator } from 'lucide-react';
import type { Platform } from '../../pseo/types.ts';
import { niches } from '../../pseo/niches.ts';
import {
  OWNER_DEFAULTS, ADVERTISER_DEFAULTS, ownerEstimate, advertiserEstimate, money, sourceLine,
} from '../../pseo/marketplace.ts';

// Earnings (owner) and cost (advertiser) calculator. Server-rendered with the
// default inputs so the numbers are in the raw HTML; the layout has fixed sizes
// so editing inputs never shifts the page.

const WA_MAX = 1024;

const Field: React.FC<{ id: string; label: string; hint?: string; children: React.ReactNode }> = ({ id, label, hint, children }) => (
  <div>
    <label htmlFor={id} className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-1.5">{label}</label>
    {children}
    {hint && <p className="mt-1 text-xs text-slate-400 leading-snug min-h-[2rem]">{hint}</p>}
  </div>
);

const inputCls = 'w-full h-11 rounded-xl border border-slate-200 bg-white px-3 text-base font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500';

const num = (v: string, min: number, max: number) => {
  const n = Number(v);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : min;
};

export const EarningsCalculator: React.FC<{ mode: 'owner' | 'advertiser'; platform?: Platform }> = ({ mode, platform }) => {
  const [p, setP] = useState<Platform>(platform ?? 'whatsapp');
  const [niche, setNiche] = useState('family');
  const [owner, setOwner] = useState(OWNER_DEFAULTS[platform ?? 'whatsapp']);
  const [adv, setAdv] = useState(ADVERTISER_DEFAULTS);

  const o = useMemo(() => ownerEstimate(owner), [owner]);
  const a = useMemo(() => advertiserEstimate(adv), [adv]);
  const n = niches.find((x) => x.slug === niche);
  const membersMax = p === 'whatsapp' ? WA_MAX : 10_000_000;

  const switchPlatform = (next: Platform) => {
    setP(next);
    setOwner(OWNER_DEFAULTS[next]);
  };

  return (
    <section id="calculator" aria-labelledby="calculator-title" className="my-8 rounded-[1.75rem] border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white p-5 md:p-7 shadow-sm">
      <div className="flex items-center gap-3 mb-5">
        <span className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0" aria-hidden="true"><Calculator size={20} /></span>
        <div>
          <h2 id="calculator-title" className="text-xl md:text-2xl font-display font-black text-slate-900 leading-tight">
            {mode === 'owner' ? 'Group earnings calculator' : 'Group ad cost calculator'}
          </h2>
          <p className="text-xs font-bold text-slate-500">Example inputs: replace them with your group's numbers.</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {mode === 'owner' ? (
          <>
            <Field id="calc-platform" label="Platform">
              <select id="calc-platform" className={inputCls} value={p} onChange={(e) => switchPlatform(e.target.value as Platform)}>
                <option value="whatsapp">WhatsApp</option>
                <option value="facebook">Facebook</option>
              </select>
            </Field>
            <Field id="calc-niche" label="Niche">
              <select id="calc-niche" className={inputCls} value={niche} onChange={(e) => setNiche(e.target.value)}>
                {niches.map((x) => <option key={x.slug} value={x.slug}>{x.name}</option>)}
              </select>
            </Field>
            <Field id="calc-members" label="Members" hint={p === 'whatsapp' ? 'WhatsApp groups hold up to 1,024 members.' : 'Your member count from the group\'s About section.'}>
              <input id="calc-members" type="number" inputMode="numeric" min={1} max={membersMax} className={inputCls} value={owner.members} onChange={(e) => setOwner({ ...owner, members: num(e.target.value, 1, membersMax) })} />
            </Field>
            <Field id="calc-seen" label="% of members who see a post" hint={p === 'whatsapp' ? 'Check a recent message: long-press it, tap Info, count "Read by".' : 'Check the view count on a recent post or your group insights.'}>
              <input id="calc-seen" type="number" inputMode="numeric" min={1} max={100} className={inputCls} value={owner.seenPct} onChange={(e) => setOwner({ ...owner, seenPct: num(e.target.value, 1, 100) })} />
            </Field>
            <Field id="calc-posts" label="Sponsored posts per month" hint="Most groups keep this low so members don't feel spammed.">
              <input id="calc-posts" type="number" inputMode="numeric" min={0} max={60} className={inputCls} value={owner.postsPerMonth} onChange={(e) => setOwner({ ...owner, postsPerMonth: num(e.target.value, 0, 60) })} />
            </Field>
            <Field id="calc-cpm" label="Your price per 1,000 views ($)" hint="You set this. It is an example, not a market rate.">
              <input id="calc-cpm" type="number" inputMode="decimal" min={0} max={1000} step="0.5" className={inputCls} value={owner.pricePer1000} onChange={(e) => setOwner({ ...owner, pricePer1000: num(e.target.value, 0, 1000) })} />
            </Field>
          </>
        ) : (
          <>
            <Field id="calc-groups" label="Groups you book" hint="One sponsored post in each group.">
              <input id="calc-groups" type="number" inputMode="numeric" min={1} max={500} className={inputCls} value={adv.groups} onChange={(e) => setAdv({ ...adv, groups: num(e.target.value, 1, 500) })} />
            </Field>
            <Field id="calc-mpg" label="Members per group" hint="Average across the groups.">
              <input id="calc-mpg" type="number" inputMode="numeric" min={1} max={10_000_000} className={inputCls} value={adv.membersPerGroup} onChange={(e) => setAdv({ ...adv, membersPerGroup: num(e.target.value, 1, 10_000_000) })} />
            </Field>
            <Field id="calc-aseen" label="% of members who see a post" hint="Ask each owner for read counts from a recent post.">
              <input id="calc-aseen" type="number" inputMode="numeric" min={1} max={100} className={inputCls} value={adv.seenPct} onChange={(e) => setAdv({ ...adv, seenPct: num(e.target.value, 1, 100) })} />
            </Field>
            <Field id="calc-ppp" label="Price per post ($)" hint="What each owner quotes. It is an example, not a market rate.">
              <input id="calc-ppp" type="number" inputMode="decimal" min={0} max={100000} className={inputCls} value={adv.pricePerPost} onChange={(e) => setAdv({ ...adv, pricePerPost: num(e.target.value, 0, 100000) })} />
            </Field>
          </>
        )}
      </div>

      <output htmlFor={mode === 'owner' ? 'calc-members calc-seen calc-posts calc-cpm' : 'calc-groups calc-mpg calc-aseen calc-ppp'} className="mt-5 grid grid-cols-3 gap-2 md:gap-3 rounded-2xl bg-slate-900 p-4 md:p-5 text-white" aria-live="polite">
        {(mode === 'owner'
          ? [['Views per post', o.viewsPerPost.toLocaleString('en-US')], ['Price per post', money(o.pricePerPost)], ['Per month', money(o.monthly)]]
          : [['Total views', a.views.toLocaleString('en-US')], ['Total cost', money(a.cost)], ['Per 1,000 views', money(a.costPer1000)]]
        ).map(([k, v], i) => (
          <span key={k} className="block min-w-0">
            <span className="block text-[10px] md:text-[11px] font-black uppercase tracking-widest text-slate-400">{k}</span>
            <span className={`block font-display font-black tabular-nums truncate ${i === 2 ? 'text-2xl md:text-3xl text-indigo-300' : 'text-lg md:text-2xl'}`}>{v}</span>
          </span>
        ))}
      </output>

      <p className="mt-3 text-sm text-slate-600 leading-relaxed">
        {mode === 'owner'
          ? <>Formula: members × % who see it = views per post; views ÷ 1,000 × your price = price per post; × posts per month = monthly estimate.{n && <> Advertisers who fit a {n.name.toLowerCase()} group: {n.sponsors.join(', ')}.</>}</>
          : <>Formula: groups × members × % who see it = total views; groups × price per post = total cost; cost ÷ views × 1,000 = cost per 1,000 views. Compare that number with what you pay for other ads.</>}
      </p>
      <p className="mt-2 text-xs font-semibold text-slate-500" data-source="calculator">{sourceLine('calculator')}</p>
    </section>
  );
};

export default EarningsCalculator;
