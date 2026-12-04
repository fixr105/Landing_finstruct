import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp, Check } from 'lucide-react';
import { EXPO, Gauge, Land } from '@/components/ui/valent-primitives';
import { ATOMS, PROMPTS, type AtomId } from './data';
import { RUN_STEPS, useV } from './store';
import { Cta, Head, Note, Section } from './parts';

export function Bond() {
  const v = useV();
  const [rule, setRule] = useState('');
  const { p, b, all, run } = v;
  const finished = all && run >= RUN_STEPS;
  const rows: { sym: string; t: string; s: string; atom: AtomId }[] = [
    { sym: 'Us', t: p.trig, s: 'in your app', atom: 'us' },
    { sym: 'Rl', t: 'KYC and ' + p.tool, s: 'checked on valent rails', atom: 'rl' },
    { sym: 'Rl', t: 'Your rules', s: v.ruleCount + (v.ruleCount > 1 ? ' rules' : ' rule') + ', run by the decision engine', atom: 'rl' },
    { sym: 'Us', t: 'You approve', s: v.pr.c ? 'every loan, by hand' : 'by hand or by rule', atom: 'us' },
    { sym: 'Lc', t: 'NBFC books it', s: 'sanctions and disburses, lender of record', atom: 'lc' },
    { sym: 'Rl', t: p.rail, s: 'repayment rail', atom: 'rl' },
    { sym: 'Cp', t: 'Loan live', s: 'your capital, at work under your brand', atom: 'cp' },
  ];
  const onRule = (e: FormEvent) => { e.preventDefault(); v.submitRule(rule); setRule(''); };
  return (
    <Section id="bond" label="The bond">
      <Head sec="bond" title="Four atoms make a loan product. You already hold two." accent="two" lead="You bring the money and the users. We bond in the licence and the rails. Bond all four and the programme runs." />
      <div className="grid gap-4 lg:grid-cols-[.82fr_1.18fr] lg:items-start">
        <Land className="cb-pane grid gap-5 p-[clamp(16px,2vw,24px)]">
          <div className="grid grid-cols-2 gap-2.5">
            {ATOMS.map((a) => {
              const on = !!b[a.id];
              return (
                <button key={a.id} type="button" aria-pressed={on} data-interest={`atom:${a.id}`} title={a.tip} onClick={() => v.toggleAtom(a.id)} className={`cb-atom ${on ? (a.who === 'yours' ? 'cb-tile cb-sky' : 'cb-ocean') : ''}`}>
                  <span className="flex w-full items-start justify-between">
                    <b className="text-[30px] font-semibold leading-none tracking-[-0.04em]">{a.sym}</b>
                    <span className="cb-muted text-[12.5px] font-semibold">{on ? 'bonded' : 'tap to bond'}</span>
                  </span>
                  <span className="mt-auto grid leading-tight"><b className="font-semibold">{a.name}</b><small className="cb-muted text-[13px]">{a.who}</small></span>
                </button>
              );
            })}
          </div>
          <Gauge score={v.bonded * 25} figure={(n) => Math.round(n / 25) + '/4'} caption={all ? 'programme ready' : 'atoms bonded'} label={`Programme readiness: ${v.bonded} of 4 atoms bonded`} />
          <div className="flex flex-wrap gap-2">
            <button type="button" data-interest="atom:bond-all" className="cb-btn cb-btn-ink flex-1" onClick={() => v.setB({ cp: true, us: true, lc: true, rl: true })}>Bond all four and run</button>
            <button type="button" data-interest="atom:break" className="cb-btn" onClick={() => v.setB({})}>Break the bonds</button>
          </div>
        </Land>

        <Land i={1} className="cb-pane grid gap-1 p-[clamp(12px,1.6vw,18px)]" label="Workflow">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 px-2.5 pb-2 pt-1.5">
            <b className="text-[17px] font-semibold tracking-[-0.01em]">{p.name}</b>
            <span className={`cb-chip ml-auto ${finished ? '!bg-[var(--cb-up-soft)] !text-[var(--cb-up)]' : ''}`} role="status">
              {!all ? 'Waiting for ' + v.missing : finished ? 'Loan live' : 'Running'}
            </span>
          </div>
          <ol className="grid">
            {rows.map((r, i) => {
              const st = !all ? 'idle' : i < run ? (i === RUN_STEPS - 1 ? 'live' : 'done') : i === run ? 'run' : 'idle';
              return (
                <li key={i} className="cb-row flex items-center gap-3 rounded-[var(--r-sheet)] px-2.5 py-2.5">
                  <span className={`grid h-10 w-10 flex-none place-items-center rounded-[var(--r-sheet)] text-sm font-bold transition-colors duration-300 ${b[r.atom] ? 'bg-[var(--cb-primary-soft)] text-[var(--cb-primary-ink)]' : 'shadow-[inset_0_0_0_1.5px_var(--cb-line-2)]'}`}>{r.sym}</span>
                  <span className="grid min-w-0 leading-tight"><b className="truncate font-semibold">{r.t}</b><small className="cb-muted text-[13px]">{r.s}</small></span>
                  <span className="cb-dot ml-auto" data-s={st} aria-label={st === 'idle' ? 'not run' : st === 'run' ? 'running' : 'done'}>
                    {st === 'run' && <span className="cb-ping absolute inset-0 rounded-[var(--r)]" aria-hidden="true" />}
                    {(st === 'done' || st === 'live') && <Check size={13} strokeWidth={2.6} aria-hidden="true" />}
                  </span>
                </li>
              );
            })}
          </ol>
          <AnimatePresence initial={false}>
            {finished && (
              <motion.div className="overflow-hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: EXPO }}>
                <div className="mx-1 mb-1 flex flex-wrap items-center justify-between gap-3 rounded-[var(--r-sheet)] bg-[var(--cb-glass-2)] px-3.5 py-2.5">
                  <span className="font-semibold">Loan live. Yours can be, in about a week.</span>
                  <Cta id="banner" quiet label="Book the session" className="!min-h-11" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="mt-1 grid gap-3 rounded-[var(--r-sheet)] bg-[var(--cb-glass-2)] p-3.5">
            <div className="flex flex-wrap gap-1.5" aria-label="Rules">
              <AnimatePresence initial={false}>
                {v.rules.map((r, i) => (
                  <motion.span key={r + i} layout className="cb-chip" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, ease: EXPO }}>{r}</motion.span>
                ))}
              </AnimatePresence>
            </div>
            <form onSubmit={onRule} className="flex gap-2">
              <label className="sr-only" htmlFor="rule">Type a rule in plain words</label>
              <input id="rule" name="rule" maxLength={200} autoComplete="off" value={rule} onChange={(e) => setRule(e.target.value)} placeholder="Type a rule, e.g. cap tickets at ₹50,000" className="cb-input" />
              <button type="submit" data-interest="prompt:run" aria-label="Add the rule and run" className="grid h-[46px] w-[46px] flex-none place-items-center rounded-[var(--r)] bg-[var(--cb-pill)] text-[var(--cb-on-pill)]"><ArrowUp size={18} aria-hidden="true" /></button>
            </form>
            <div className="flex flex-wrap gap-1.5">
              {PROMPTS.map((q) => (
                <button key={q.id} type="button" data-interest={`prompt:${q.id}`} aria-pressed={!!v.pr[q.id]} onClick={() => v.togglePrompt(q.id)}
                  className={`min-h-11 rounded-[var(--r)] px-3.5 text-left text-[13.5px] font-semibold transition-colors ${v.pr[q.id] ? 'bg-[var(--cb-pill)] text-[var(--cb-on-pill)]' : 'shadow-[inset_0_0_0_1px_var(--cb-line-2)] hover:bg-[var(--cb-glass-3)]'}`}>
                  {q.text}
                </button>
              ))}
            </div>
            <Note>Example run, for illustration.</Note>
          </div>
        </Land>
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2"><Cta id="bond" /><span className="cb-muted text-sm">Bring your two atoms. We bond in the other two on the call.</span></div>
    </Section>
  );
}
