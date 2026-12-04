import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Code2, ShieldCheck } from 'lucide-react';
import { Count, EXPO, Equaliser, Land, Mark, PillTabs, RiseTitle } from '@/components/ui/valent-primitives';
import { ATOMS } from './data';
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
    <header className="cb-head pointer-events-none sticky top-0 z-40 py-2.5 [&_a]:pointer-events-auto [&_nav]:pointer-events-auto">
      <div className="cb-wrap flex items-center gap-3">
        <a href="#top" aria-label="valent, home" className="flex min-h-11 items-center gap-2 rounded-full bg-[var(--cb-glass-2)] py-1 pl-2.5 pr-4 text-[19px] font-bold tracking-[-0.03em] text-[var(--cb-primary-ink)] shadow-[inset_0_0_0_1px_var(--cb-rim),var(--cb-shadow)] backdrop-blur-md">
          <Mark size={26} /> <span className="text-[var(--cb-text)]">valent</span>
        </a>
        <div className="mx-auto hidden md:block">
          <PillTabs items={[...NAV]} value={at} label="Sections" variant="glass" onSelect={(id) => document.getElementById(id)?.scrollIntoView()} />
        </div>
        <Cta id="nav" label="Book a session" className="ml-auto !min-h-11 !px-4 !text-sm md:ml-0" />
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section id="top" aria-label="valent" className="pb-4 pt-3">
      <div className="cb-wrap">
        <div className="cb-ocean relative grid gap-8 overflow-hidden !rounded-[28px] p-[clamp(22px,4.4vw,56px)] lg:grid-cols-[1.25fr_.75fr] lg:items-end">
          <div className="grid gap-5">
            <span className="cb-eyebrow">The n8n of lending, for India</span>
            <RiseTitle as="h1" text="Lend your own money. Ship your own loan product." className="text-[clamp(38px,6.2vw,76px)] font-semibold leading-[.98] tracking-[-0.04em]" />
            <p className="cb-lead !text-[clamp(16px,1.5vw,19px)]">Your capital goes out through a partner RBI-regulated NBFC. You decide who qualifies. valent runs the rails for ₹5,000 a month. First loan in about a week.</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
              <Cta id="hero" className="max-sm:w-full max-sm:!px-3 max-sm:!text-[14.5px]" />
              <span className="cb-muted text-sm">Free. 30 minutes. You keep the written draft.</span>
            </div>
          </div>
          <motion.div
            className="grid gap-1 rounded-[22px] bg-[var(--cb-glass)] p-2 shadow-[inset_0_0_0_1px_var(--cb-line)]"
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EXPO, delay: 0.35 }}
          >
            <span className="cb-muted px-3 pb-1 pt-2 text-[13px] font-semibold">Four atoms make a loan product</span>
            {ATOMS.map((a, i) => (
              <div key={a.id} className="flex items-center gap-3 rounded-2xl px-3 py-2.5">
                <span className={`grid h-10 w-10 flex-none place-items-center rounded-xl text-[15px] font-bold ${i < 2 ? 'bg-[#f4f6fc] text-[#17338f]' : 'shadow-[inset_0_0_0_1.5px_var(--cb-line-2)]'}`}>{a.sym}</span>
                <span className="grid leading-tight"><b className="font-semibold">{a.name}</b><small className="cb-muted text-[13px]">{a.who}</small></span>
                <span className="cb-muted ml-auto text-[13px] font-semibold">{i < 2 ? 'you hold this' : 'we bond it in'}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function Facts() {
  return (
    <section aria-label="The facts" className="pb-6">
      <div className="cb-wrap grid gap-3">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Land i={0} className="cb-tile cb-sky grid min-h-[150px] content-between gap-3 p-5">
            <span className="cb-muted text-sm font-semibold">Rails fee</span>
            <span><Count value={5000} format={(n) => '₹' + Math.round(n).toLocaleString('en-IN')} className="block text-[clamp(28px,3.4vw,40px)] font-semibold leading-none tracking-[-0.035em]" /><small className="cb-muted text-sm">a month, flat</small></span>
          </Land>
          <Land i={1} className="cb-tile cb-paper grid min-h-[150px] content-between gap-3 p-5">
            <span className="flex items-start justify-between gap-2"><span className="cb-muted text-sm font-semibold">First loan</span><span className="hidden sm:block"><Equaliser values={Array.from({ length: 13 }, (_, i) => (i === 0 ? 1 : 0.5))} hot={0} delay={0.3} /></span></span>
            <span><b className="block text-[clamp(28px,3.4vw,40px)] font-semibold leading-none tracking-[-0.035em]">about 1 week</b><small className="cb-muted text-sm">about 26 weeks if you build it in-house</small></span>
          </Land>
          <Land i={2} className="cb-tile cb-mint grid min-h-[150px] content-between gap-3 p-5">
            <span className="flex items-start justify-between"><span className="cb-muted text-sm font-semibold">Licence</span><ShieldCheck size={22} aria-hidden="true" /></span>
            <span><b className="block text-[clamp(19px,2vw,24px)] font-semibold leading-[1.1] tracking-[-0.02em]">Partner RBI-regulated NBFC</b><small className="cb-muted text-sm">lender of record</small></span>
          </Land>
          <Land i={3} className="cb-tile cb-sand grid min-h-[150px] content-between gap-3 p-5">
            <span className="flex items-start justify-between"><span className="cb-muted text-sm font-semibold">Code, credit team</span><Code2 size={22} aria-hidden="true" /></span>
            <span><b className="block text-[clamp(28px,3.4vw,40px)] font-semibold leading-none tracking-[-0.035em]">None</b><small className="cb-muted text-sm">on your side</small></span>
          </Land>
        </div>
        <p className="cb-note px-1">Built by Rahul Gonsalves, who brought six NBFCs into EV finance: about ₹35 Cr disbursed in two years.</p>
      </div>
    </section>
  );
}
