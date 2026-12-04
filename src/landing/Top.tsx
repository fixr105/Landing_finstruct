import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { EXPO, Mark, PillTabs } from '@/components/ui/valent-primitives';
import { Cta } from './parts';

const NAV = [
  { id: 'products', label: 'Products' },
  { id: 'how', label: 'How it works' },
  { id: 'calc', label: 'Calculator' },
  { id: 'faq', label: 'Questions' },
] as const;
type NavId = (typeof NAV)[number]['id'];

export function Nav() {
  const [at, setAt] = useState<NavId | null>(null);
  useEffect(() => {
    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) setAt(NAV.some((n) => n.id === e.target.id) ? (e.target.id as NavId) : null);
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('section[id]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--cb-line)] bg-[var(--cb-bg)]">
      <div className="cb-wrap flex min-h-[60px] items-center gap-6">
        <a href="#top" aria-label="valent, home" className="flex min-h-11 items-center gap-2 text-[var(--cb-primary-ink)]">
          <Mark size={24} /> <span className="text-[21px] font-extrabold tracking-[-0.03em] text-[var(--cb-text)] [font-stretch:125%]">valent</span>
        </a>
        <div className="hidden md:block">
          <PillTabs items={[...NAV]} value={at} label="Sections" variant="glass" onSelect={(id) => document.getElementById(id)?.scrollIntoView()} />
        </div>
        <Cta id="nav" label="Book a session" className="ml-auto !min-h-10 !px-4 !text-sm" />
      </div>
    </header>
  );
}

/* The hero is the product: a loan programme wired on a canvas. Two nodes are yours,
   one is the partner NBFC, and the wires between them are valent. */
const NODES = [
  { k: 'Your app', t: 'A rider applies', d: 'Inside your product, under your brand', mine: true, x: 3, y: 5 },
  { k: 'Your rules', t: 'You decide who qualifies', d: '6+ months on platform: approve', mine: true, x: 41, y: 29 },
  { k: 'Partner NBFC', t: 'The loan is booked', d: 'RBI-regulated lender of record', mine: false, x: 3, y: 53 },
  { k: 'Your capital', t: 'Your money goes out', d: 'Repaid by autopay, interest to you', mine: true, x: 41, y: 77 },
] as const;
const NW = 56; // node width, % of canvas
const NH = 18; // node height, % of canvas
const WIRES = NODES.slice(1).map((b, i) => {
  const a = NODES[i]!;
  const ax = a.x + NW / 2, ay = a.y + NH, bx = b.x + NW / 2, by = b.y;
  const m = (ay + by) / 2;
  return { ax, ay, bx, by, d: `M${ax} ${ay} C${ax} ${m + 2}, ${bx} ${m - 2}, ${bx} ${by}` };
});

function Canvas() {
  const reduce = useReducedMotion();
  const step = 0.42;
  return (
    <figure className="m-0 grid gap-2.5">
      <div className="vl-canvas relative h-[clamp(400px,46vw,500px)] overflow-hidden" role="img" aria-label="A loan programme as a workflow: a rider applies in your app, your rules decide, the partner NBFC books the loan, your capital is disbursed. valent is the wiring between them.">
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {WIRES.map((w, i) => (
            <motion.path key={i} d={w.d} fill="none" stroke="var(--cb-wire)" strokeWidth={2} vectorEffect="non-scaling-stroke"
              initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ duration: 0.35, ease: EXPO, delay: 0.25 + i * step + 0.3 }} />
          ))}
        </svg>
        {NODES.map((n, i) => (
          <motion.div key={n.k} className="vl-node grid content-start gap-0.5 px-3.5 py-3" style={{ left: `${n.x}%`, top: `${n.y}%`, width: `${NW}%`, height: `${NH}%` }}
            initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, delay: 0.25 + i * step }}>
            <span className={`flex items-center gap-1.5 text-[12.5px] font-semibold ${n.mine ? 'text-[var(--cb-primary)]' : 'cb-muted'}`}>
              <span aria-hidden="true" className={`h-2 w-2 ${n.mine ? 'bg-[var(--cb-primary)]' : 'border border-[var(--cb-muted)]'}`} />{n.k}
            </span>
            <b className="text-[clamp(14px,1.3vw,16px)] font-bold leading-tight [font-stretch:110%]">{n.t}</b>
            <span className="cb-faint truncate text-[12.5px] max-sm:hidden">{n.d}</span>
          </motion.div>
        ))}
        {WIRES.flatMap((w, i) => [
          <span key={`o${i}`} className="vl-port" style={{ left: `${w.ax}%`, top: `${w.ay}%` }} aria-hidden="true" />,
          <span key={`i${i}`} className="vl-port" style={{ left: `${w.bx}%`, top: `${w.by}%` }} aria-hidden="true" />,
        ])}
        <motion.span className="vl-port !bg-[var(--cb-live)] ![box-shadow:none]" style={{ left: `${NODES[3].x + NW / 2}%`, top: `${NODES[3].y + NH}%` }} aria-hidden="true"
          initial={reduce ? false : { scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.3, delay: 0.25 + 4 * step }} />
      </div>
      <figcaption className="cb-faint text-[13px]">Blue nodes are yours. The wires are valent: KYC, agreements, autopay, records. Example rule.</figcaption>
    </figure>
  );
}

export function Hero() {
  return (
    <section id="top" aria-label="valent" className="pb-[clamp(40px,6vw,72px)] pt-[clamp(28px,5vw,64px)]">
      <div className="cb-wrap grid items-center gap-[clamp(28px,4vw,56px)] lg:grid-cols-[1.12fr_1fr]">
        <div className="grid content-center gap-6">
          <p className="cb-muted m-0 text-[15px] font-semibold">The n8n of lending, for India</p>
          <h1 className="cb-h1 m-0">Lend your own money. Ship your own loan product.</h1>
          <p className="cb-lead m-0 !max-w-[34em] !text-[clamp(16px,1.4vw,18px)]">Your capital goes out through a partner RBI-regulated NBFC. You decide who qualifies. valent runs the rails for ₹5,000 a month. First loan in about a week.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Cta id="hero" className="max-sm:w-full" />
            <span className="cb-muted text-sm">Free, 30 minutes. You keep the written draft.</span>
          </div>
        </div>
        <Canvas />
      </div>
    </section>
  );
}

const FACTS = [
  { k: 'Rails fee', v: '₹5,000', s: 'a month, flat' },
  { k: 'First loan', v: '~1 week', s: 'about 26 weeks in-house' },
  { k: 'Licence needed', v: 'None', s: 'a partner RBI-regulated NBFC books every loan' },
  { k: 'Code or credit team', v: 'None', s: 'we run the rails' },
];

export function Facts() {
  return (
    <section aria-label="The facts" className="pb-[clamp(24px,4vw,48px)]">
      <div className="cb-wrap grid gap-3">
        <dl className="m-0 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--r-sheet)] bg-[var(--cb-line)] shadow-[0_0_0_1px_var(--cb-line)] lg:grid-cols-4">
          {FACTS.map((f) => (
            <div key={f.k} className="grid content-start gap-1 bg-white p-[clamp(14px,2vw,22px)]">
              <dt className="cb-muted text-[13.5px] font-semibold">{f.k}</dt>
              <dd className="m-0 text-[clamp(22px,2.6vw,32px)] font-extrabold leading-[1.05] tracking-[-0.02em] [font-stretch:118%]">{f.v}</dd>
              <dd className="cb-faint m-0 text-[13.5px]">{f.s}</dd>
            </div>
          ))}
        </dl>
        <p className="cb-note m-0">Built by Rahul Gonsalves, who brought six NBFCs into EV finance: about ₹35 Cr disbursed in two years.</p>
      </div>
    </section>
  );
}
