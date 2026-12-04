import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Banknote, Check, Fingerprint, FileSearch, Landmark, Lock, LockOpen, Minus, Plus, Repeat, Smartphone, Table2 } from 'lucide-react';
import { Count, EXPO, Gauge, Land, Odometer, PillTabs, Segmented } from '@/components/ui/valent-primitives';
import { CAP_L, COMPARE, CONNS, CONTROLS, FAQS, LOCKS, PRODUCTS, RATE_L, STEPS, TEN_L, TK_L, inr, lab, slug } from './data';
import { useV } from './store';
import { Cta, Head, Note, Section } from './parts';

const Reveal = ({ open, children }: { open: boolean; children: ReactNode }) => (
  <AnimatePresence initial={false}>
    {open && (
      <motion.div className="overflow-hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: EXPO }}>
        {children}
      </motion.div>
    )}
  </AnimatePresence>
);

export function Stall() {
  const v = useV();
  const tones = ['cb-sand', 'cb-sky', 'cb-mint'];
  const n = LOCKS.filter((x) => v.lk[x.id]).length;
  return (
    <Section id="stall" label="Why lending stalls" className="vl-band">
      <Head sec="stall" eyebrow="Why it stalls" title="Every founder is sitting on a loan book they can't touch." accent="touch" lead="You know your users better than any bank. When they need money, they leave you for a loan app that knows nothing about them. Lending was locked, three ways." />
      <div className="grid gap-3 md:grid-cols-3">
        {LOCKS.map((k, i) => {
          const open = !!v.lk[k.id];
          return (
            <Land key={k.id} i={i}>
              <button type="button" data-interest={`lock:${k.id}`} aria-expanded={open} onClick={() => v.setLk({ ...v.lk, [k.id]: !open })} className={`cb-tile ${open ? tones[i] : 'cb-paper'} grid h-full min-h-[190px] w-full content-between gap-5 p-5 text-left transition-colors duration-300`}>
                <span className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-[var(--r)] bg-[var(--cb-well)]">{open ? <LockOpen size={18} aria-hidden="true" /> : <Lock size={18} aria-hidden="true" />}</span>
                  <span className="cb-muted text-[13px] font-semibold">{open ? 'unlocked' : 'tap to unlock'}</span>
                </span>
                <span className="grid gap-1.5">
                  <b className={`text-[21px] font-semibold leading-tight tracking-[-0.02em] ${open ? 'line-through decoration-[1.5px]' : ''}`}>{k.t}</b>
                  <Reveal open={open}><span className="cb-muted block">{k.d}</span></Reveal>
                </span>
              </button>
            </Land>
          );
        })}
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2"><Cta id="stall" quiet /><span className="cb-muted text-sm">{n} of 3 unlocked.</span></div>
    </Section>
  );
}

export function Products() {
  const v = useV();
  const { p } = v;
  const wire = [
    ['Trigger', p.trig, 'in your app'],
    ['Checks', 'KYC and ' + p.tool, 'on valent rails'],
    ['Rule', 'You decide who qualifies', 'by hand or by rule'],
    ['NBFC', 'Sanctions and disburses', 'lender of record'],
    ['Repaid from', p.rail, 'collected on valent rails'],
  ];
  return (
    <Section id="products" label="Products">
      <Head sec="products" eyebrow="Products" title="Build what your users need." accent="need" lead="Pick one. The workflow above rewires and the calculator picks up example defaults." />
      <PillTabs variant="ink" label="Products" value={p.id} items={PRODUCTS.map((q) => ({ id: q.id, label: q.name, interest: 'product:' + slug(q.name) }))} onSelect={(id) => v.pickProduct(PRODUCTS.findIndex((q) => q.id === id))} />
      <div className="grid gap-3 lg:grid-cols-[.9fr_1.1fr]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={p.id} className={`cb-tile cb-${p.tone} grid content-between gap-8 p-[clamp(20px,2.6vw,30px)]`} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.15 } }} transition={{ duration: 0.6, ease: EXPO }}>
            <div className="grid gap-2.5">
              <span className="cb-muted text-sm font-semibold">{p.cond}</span>
              <h3 className="text-[clamp(26px,3vw,36px)] font-semibold leading-[1.05] tracking-[-0.03em]">{p.name}</h3>
              <p className="cb-muted max-w-[30em] text-[16px]">{p.line}</p>
            </div>
            <dl className="grid grid-cols-3 gap-3">
              {[['Trigger', p.trig], ['Repaid from', p.rail], ['Example ticket', lab(TK_L, p.dtk) + ' · ' + p.dten + ' mo']].map(([k, val]) => (
                <div key={k} className="grid gap-0.5"><dt className="cb-muted text-[13px] font-semibold">{k}</dt><dd className="font-semibold leading-tight">{val}</dd></div>
              ))}
            </dl>
          </motion.div>
        </AnimatePresence>
        <div className="cb-pane grid content-start p-[clamp(10px,1.4vw,16px)]">
          {wire.map(([k, t, s], i) => (
            <div key={k} className="cb-row flex items-center gap-3 rounded-[var(--r-sheet)] px-3 py-3">
              <span className="cb-faint w-[92px] flex-none text-[13px] font-semibold">{k}</span>
              <span className="grid min-w-0 leading-tight">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.b key={t} className="font-semibold" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.1 } }} transition={{ duration: 0.45, ease: EXPO, delay: i * 0.04 }}>{t}</motion.b>
                </AnimatePresence>
                <small className="cb-muted text-[13px]">{s}</small>
              </span>
              {i === wire.length - 1 && <span className="ml-auto h-2.5 w-2.5 flex-none rounded-[var(--r)] bg-[var(--cb-live)]" aria-hidden="true" />}
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <Cta id="products" quiet />
        <a href="#book" data-interest="product:your-idea" className="inline-flex min-h-11 items-center gap-1.5 pl-3.5 font-semibold underline decoration-[var(--cb-line-2)] underline-offset-4">Something else? Bring your idea</a>
      </div>
    </Section>
  );
}

export function How() {
  const v = useV();
  const [i, setI] = useState(0);
  const s = STEPS[i]!;
  const pct = { 1000000: 25, 2500000: 50, 5000000: 75, 10000000: 100 }[v.cap] ?? 50;
  const visual = [
    <div key="0" className="flex flex-wrap gap-1.5">{PRODUCTS.map((q) => <span key={q.id} className={`cb-chip ${q.id === v.p.id ? '!bg-[var(--cb-pill)] !text-[var(--cb-on-pill)]' : ''}`}>{q.name}</span>)}</div>,
    <div key="1" className="flex flex-wrap gap-1.5">{v.rules.map((r, k) => <span key={k} className="cb-chip">{r}</span>)}</div>,
    <div key="2" className="grid gap-2">
      <span className="flex items-baseline justify-between"><span className="cb-muted text-sm font-semibold">Your capital</span><b className="text-[26px] font-semibold tracking-[-0.03em]">{v.capLab}</b></span>
      <span className="cb-well block h-3 overflow-hidden rounded-[var(--r)]"><motion.span className="block h-full rounded-[var(--r)] bg-[var(--cb-primary)]" initial={false} animate={{ width: pct + '%' }} transition={{ duration: 0.8, ease: EXPO }} /></span>
      <Note>Illustrative. Change it in the calculator.</Note>
    </div>,
    <ul key="3" className="grid grid-cols-2 gap-2">{['KYC', 'Agreement', 'Autopay', 'Audit'].map((x) => <li key={x} className="flex items-center gap-2 font-semibold"><span className="cb-dot" data-s="done"><Check size={13} strokeWidth={2.6} aria-hidden="true" /></span>{x}</li>)}</ul>,
    <div key="4" className="flex flex-wrap items-center gap-2 font-semibold">{['Disbursed', 'Collected', 'Lent again'].map((x, k) => <span key={x} className="flex items-center gap-2"><span className="cb-chip">{x}</span>{k < 2 ? <ArrowRight size={15} aria-hidden="true" /> : <Repeat size={16} aria-hidden="true" />}</span>)}<span className="cb-muted w-full text-sm font-medium">Repaid from: {v.p.rail}</span></div>,
  ];
  return (
    <Section id="how" label="How it works" className="vl-band">
      <Head sec="how" eyebrow="How it works" title="Pick. Set. Bond. First loan in a week." accent="week" />
      <div className="cb-noscroll -mx-1 overflow-x-auto px-1">
        <div className="min-w-[520px]">
          <Segmented block label="Steps" value={String(i)} onChange={(x) => setI(+x)} items={STEPS.map((x, k) => ({ id: String(k), label: `${k + 1}  ${x.s}`, interest: 'step:' + slug(x.t) }))} />
        </div>
      </div>
      <div className="cb-pane overflow-hidden p-[clamp(20px,3vw,36px)]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={i} className="grid gap-8 md:grid-cols-2 md:items-center" initial={{ opacity: 0, x: 22 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, transition: { duration: 0.12 } }} transition={{ duration: 0.55, ease: EXPO }}>
            <div className="grid gap-2">
              <span className="cb-faint text-sm font-semibold">Step {i + 1} of 5 · {s.t}</span>
              <h3 className="text-[clamp(24px,2.8vw,34px)] font-semibold leading-[1.08] tracking-[-0.03em]">{s.h}</h3>
              <p className="cb-muted text-[16px]">{s.p}</p>
            </div>
            <div className="rounded-[var(--r-sheet)] bg-[var(--cb-glass-2)] p-5">{visual[i]}</div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div><Cta id="how" quiet /></div>
    </Section>
  );
}

export function Calc() {
  const v = useV();
  const loans = Math.floor(v.cap / v.tk);
  const perYear = Math.round((loans * 12) / v.ten);
  const gross = (v.cap * v.rate) / 100 / 12;
  const net = gross - 5000;
  const groups: { label: string; key: string; list: [string, number][]; cur: number; set: (n: number) => void }[] = [
    { label: 'Your capital', key: 'cap', list: CAP_L, cur: v.cap, set: v.setCap },
    { label: 'Ticket size', key: 'tkt', list: TK_L, cur: v.tk, set: v.setTk },
    { label: 'Tenure', key: 'ten', list: TEN_L, cur: v.ten, set: v.setTen },
    { label: 'Rate you charge', key: 'rate', list: RATE_L, cur: v.rate, set: v.setRate },
  ];
  const big = 'block text-[clamp(26px,3vw,38px)] font-semibold leading-none tracking-[-0.035em]';
  return (
    <Section id="calc" label="Calculator">
      <Head sec="calc" eyebrow="Own money" title="Run your own numbers." accent="numbers" />
      <div className="grid gap-3 lg:grid-cols-[1fr_1fr]">
        <div className="cb-pane grid content-start gap-5 p-[clamp(16px,2.2vw,26px)]">
          {groups.map((g) => (
            <div key={g.key} className="grid gap-2">
              <span className="text-sm font-semibold">{g.label}</span>
              <Segmented block small label={g.label} value={String(g.cur)} onChange={(x) => g.set(+x)} items={g.list.map((o) => ({ id: String(o[1]), label: o[0], interest: `own:${g.key}:${slug(o[0])}` }))} />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="cb-tile cb-sky grid min-h-[128px] content-between p-5"><span className="cb-muted text-sm font-semibold">Loans funded at once</span><b className={big}><Odometer value={loans} /></b></div>
          <div className="cb-tile cb-mint grid min-h-[128px] content-between p-5"><span className="cb-muted text-sm font-semibold">Loans a year, if relent</span><b className={big}><Odometer value={perYear} /></b></div>
          <div className="cb-tile cb-sand grid min-h-[128px] content-between p-5"><span className="cb-muted text-sm font-semibold">Indicative interest a month</span><Count value={gross} format={inr} duration={0.7} className={big} /></div>
          <div className="cb-ocean grid min-h-[128px] content-between p-5"><span className="cb-muted text-sm font-semibold">After the ₹5,000 rails fee</span><Count value={net} format={inr} duration={0.7} className={big} /></div>
          <div className="cb-pane col-span-2 grid items-center gap-4 p-5 sm:grid-cols-[230px_1fr]">
            <Gauge score={Math.max(0, Math.min(100, (net / gross) * 100))} figure={(n) => Math.round(n) + '%'} caption="kept after the fee" label={`Share of indicative interest kept after the rails fee: ${Math.round((net / gross) * 100)} percent`} />
            <div className="min-w-0"><Note>Illustrative only. Simple interest on fully deployed capital, before defaults, charges and taxes. Not a projection, a return promise or an offer of credit.</Note></div>
          </div>
        </div>
      </div>
      <div><Cta id="calc" quiet /></div>
    </Section>
  );
}

export function Compare() {
  const [open, setOpen] = useState(-1);
  return (
    <Section id="week" label="In-house or valent" className="vl-band">
      <Head sec="week" eyebrow="In-house or valent" title="Six months of building, or one week on valent." accent="valent" />
      <div className="cb-pane p-[clamp(8px,1.2vw,14px)]" role="table" aria-label="Building in-house compared with valent">
        <div role="row" className="hidden grid-cols-[1fr_1.2fr_1.3fr] gap-3 px-4 pb-2 pt-2.5 text-sm font-semibold md:grid">
          <span role="columnheader" className="cb-faint">&nbsp;</span><span role="columnheader" className="cb-faint">Build it in-house</span><span role="columnheader">On valent</span>
        </div>
        {COMPARE.map((c, i) => (
          <div key={c[0]} role="row">
            <button type="button" data-interest={`compare:${slug(c[0])}`} aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="cb-row grid w-full gap-x-3 gap-y-1 rounded-[var(--r-sheet)] px-4 py-3.5 text-left md:grid-cols-[1fr_1.2fr_1.3fr] md:items-center">
              <span role="cell" className="font-semibold">{c[0]}</span>
              <span role="cell" className="cb-muted"><span className="cb-faint text-[13px] font-semibold md:hidden">In-house: </span>{c[1]}</span>
              <span role="cell" className="flex items-center gap-2 font-semibold"><span className="cb-dot" data-s="done"><Check size={13} strokeWidth={2.6} aria-hidden="true" /></span>{c[2]}</span>
            </button>
            <Reveal open={open === i}><p className="cb-muted px-4 pb-3 md:pl-[calc(28.6%+10px)]">{c[3]}</p></Reveal>
          </div>
        ))}
      </div>
      <div><Cta id="week" quiet /></div>
    </Section>
  );
}

const CONN_ICON = { app: Smartphone, kyc: Fingerprint, bureau: FileSearch, nbfc: Landmark, autopay: Repeat, payouts: Banknote, crm: Table2 } as const;

export function Connections() {
  const v = useV();
  const n = CONNS.filter((x) => v.cn[x.id]).length;
  return (
    <Section id="connect" label="Connections">
      <Head sec="connect" eyebrow="Connections" title="Connected to what lending runs on." accent="runs" lead="Tap what you already have. We note it for your drafting session." />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {CONNS.map((c, i) => {
          const on = !!v.cn[c.id]; const Icon = CONN_ICON[c.id];
          return (
            <Land key={c.id} i={i % 4}>
              <button type="button" data-interest={`connector:${c.id}`} aria-pressed={on} onClick={() => v.setCn({ ...v.cn, [c.id]: !on })} className={`cb-tile ${on ? 'cb-mint' : 'cb-paper'} grid h-full min-h-[132px] w-full content-between gap-4 p-4 text-left transition-colors duration-300`}>
                <span className="flex items-center justify-between"><Icon size={22} aria-hidden="true" /><span className="cb-dot" data-s={on ? 'done' : 'idle'}>{on && <Check size={13} strokeWidth={2.6} aria-hidden="true" />}</span></span>
                <span className="grid leading-tight"><b className="font-semibold">{c.t}</b><small className="cb-muted text-[13px]">{on ? 'you have it' : c.s}</small></span>
              </button>
            </Land>
          );
        })}
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2"><Cta id="connect" quiet /><span className="cb-muted text-sm">{n ? n + ' noted. ' : ''}Generic connection types. Specific providers are agreed in the drafting session.</span></div>
    </Section>
  );
}

function Accordion({ rows, tag, open, setOpen }: { rows: readonly (readonly [string, string])[]; tag: (q: string) => string; open: number; setOpen: (n: number) => void }) {
  return (
    <div className="cb-pane p-[clamp(8px,1.2vw,14px)]">
      {rows.map((r, i) => (
        <div key={r[0]}>
          <button type="button" data-interest={tag(r[0])} aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="cb-row flex min-h-[56px] w-full items-center gap-4 rounded-[var(--r-sheet)] px-4 py-3 text-left text-[16.5px] font-semibold">
            {r[0]}
            <span className="ml-auto grid h-8 w-8 flex-none place-items-center rounded-[var(--r)] bg-[var(--cb-well)]">{open === i ? <Minus size={15} aria-hidden="true" /> : <Plus size={15} aria-hidden="true" />}</span>
          </button>
          <Reveal open={open === i}><p className="cb-muted max-w-[46em] px-4 pb-4 text-[16px]">{r[1]}</p></Reveal>
        </div>
      ))}
    </div>
  );
}

export function Control() {
  const [open, setOpen] = useState(0);
  return (
    <Section id="control" label="Control" className="vl-band">
      <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
        <div className="grid gap-5">
          <Head stack sec="control" eyebrow="Control" title="Control, built in." lead="Built around how regulated digital lending has to work: a regulated lender on every loan, and a record of every decision." />
          <Note>No compliance certification is claimed here. Ask us anything on the call.</Note>
          <div><Cta id="control" quiet /></div>
        </div>
        <Accordion rows={CONTROLS} tag={(t) => 'control:' + slug(t).slice(0, 36)} open={open} setOpen={setOpen} />
      </div>
    </Section>
  );
}

export function Founder() {
  return (
    <Section id="founder" label="From the founder">
      <Land className="cb-ocean grid gap-8 !rounded-[var(--r-sheet)] p-[clamp(22px,4.4vw,56px)] lg:grid-cols-[1fr_1fr] lg:items-end">
        <div className="grid gap-4">
          <span className="cb-eyebrow">From the founder</span>
          <h2 className="cb-h2">You already have the hardest part: the trust.</h2>
        </div>
        <div className="grid gap-4 text-[17px]">
          <p>I brought six NBFCs into EV finance. About ₹35 Cr disbursed in two years. What I took from it: the founder who has the users should own the loan product.</p>
          <p className="cb-muted">So we built valent. You bring the money and the users. We bond in the licence and the rails.</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3 pt-2">
            <span className="grid h-11 w-11 place-items-center rounded-[var(--r)] bg-[#f4f6fc] font-bold text-[#17338f]">RG</span>
            <span className="grid leading-tight"><b className="font-semibold">Rahul Gonsalves</b><small className="cb-muted text-sm">founder, valent</small></span>
            <Cta id="founder" className="sm:ml-auto" />
          </div>
        </div>
      </Land>
    </Section>
  );
}

export function Faq() {
  const v = useV();
  return (
    <Section id="faq" label="Questions" className="vl-band">
      <Head sec="faq" eyebrow="Questions" title="Straight answers." />
      <Accordion rows={FAQS} tag={(q) => 'faq:' + slug(q).slice(0, 40)} open={v.fq} setOpen={v.setFq} />
      <div><Cta id="faq" quiet /></div>
    </Section>
  );
}
