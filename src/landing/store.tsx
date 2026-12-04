import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';
import { ATOMS, CAP_L, CONNS, LOCKS, PRODUCTS, PROMPTS, RATE_L, TEN_L, TK_L, lab, parseRule, type AtomId } from './data';
import type { Toast } from '@/components/ui/valent-primitives';

export const RUN_STEPS = 7;
type Flags = Record<string, boolean>;

function useValentState() {
  const reduce = !!useReducedMotion();
  const [tab, setTab] = useState(0);
  const [seen, setSeen] = useState<Flags>({ 0: true });
  const [b, setBRaw] = useState<Flags>({ cp: true, us: true });
  const [pr, setPr] = useState<Flags>({});
  const [xr, setXr] = useState<string[]>([]);
  const [typed, setTyped] = useState<string[]>([]);
  const [custom, setCustom] = useState<string[]>([]);
  const [cap, setCap] = useState(2500000);
  const [tk, setTk] = useState(50000);
  const [ten, setTen] = useState(6);
  const [rate, setRate] = useState(24);
  const [lk, setLk] = useState<Flags>({});
  const [cn, setCn] = useState<Flags>({});
  const [fq, setFq] = useState(0);
  const [run, setRun] = useState(0);
  const [runKey, setRunKey] = useState(0);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [sheet, setSheet] = useState(false);
  const [sent, setSent] = useState('');
  const tid = useRef(0);

  const p = PRODUCTS[tab]!;
  const all = ATOMS.every((a) => b[a.id]);
  const missing = ATOMS.filter((a) => !b[a.id]).map((a) => a.sym).join(' + ');
  const bonded = ATOMS.filter((a) => b[a.id]).length;

  const toast = useCallback((text: string) => {
    const id = ++tid.current;
    setToasts((t) => [...t.slice(-1), { id, text }]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4200);
  }, []);
  const rerun = useCallback(() => setRunKey((k) => k + 1), []);

  /* the example loan: steps complete one by one once all four atoms are bonded */
  useEffect(() => {
    if (!all) { setRun(0); return; }
    if (reduce) { setRun(RUN_STEPS); return; }
    setRun(0);
    const t = window.setInterval(() => setRun((r) => { if (r >= RUN_STEPS) { window.clearInterval(t); return r; } return r + 1; }), 520);
    return () => window.clearInterval(t);
  }, [all, runKey, reduce]);

  const setB = useCallback((nb: Flags) => { setBRaw(nb); rerun(); }, [rerun]);
  const toggleAtom = (id: AtomId) => setB({ ...b, [id]: !b[id] });
  const pickProduct = (i: number) => {
    const q = PRODUCTS[i]!;
    setTab(i); setTk(q.dtk); setTen(q.dten); setSeen((s) => ({ ...s, [i]: true })); rerun();
  };
  const togglePrompt = (id: string) => { setPr((x) => ({ ...x, [id]: !x[id] })); rerun(); };

  const submitRule = (raw: string) => {
    const txt = raw.trim().slice(0, 200);
    if (!txt) { if (all) rerun(); else toast('Bond ' + missing + ' first, then run.'); return; }
    const { chips, set, parsed } = parseRule(txt);
    if (set.ten) setTen(set.ten);
    if (set.rate) setRate(set.rate);
    if (set.hand) setPr((x) => ({ ...x, c: true }));
    try { window.__fsTrack?.event(parsed ? 'prompt_rule' : 'prompt_custom', { interest: parsed ? 'prompt:typed' : 'prompt:custom', text: txt, chips }); } catch { /* tracker is optional */ }
    setXr((x) => [...x, ...chips].slice(-6));
    setTyped((x) => [...x, txt].slice(-6));
    if (!parsed) setCustom((x) => [...x, txt].slice(-6));
    rerun();
    toast(all ? 'Rule added. The loan runs again.' : 'Rule added. Bond ' + missing + ' to run it.');
  };

  const act = PROMPTS.filter((x) => pr[x.id]);
  const rules = ['Who qualifies: your call', ...act.map((x) => x.chip), ...xr];
  const ruleCount = act.length + xr.length + 1;

  const interest = useMemo(() => ({
    product_selected: p.name,
    products_seen: Object.keys(seen).map((k) => PRODUCTS[+k]!.name),
    own_money: { cap: lab(CAP_L, cap), tkt: lab(TK_L, tk), ten: lab(TEN_L, ten), rate: rate + '%', appr: pr.c ? 'You, every loan' : 'Rules + you' },
    workbench_brief: p.name,
    pieces_drafted: [
      ...ATOMS.filter((a) => b[a.id]).map((a) => 'atom:' + a.id),
      ...act.map((x) => 'prompt:' + x.id),
      ...(custom.length ? ['prompt:custom'] : []),
      ...LOCKS.filter((x) => lk[x.id]).map((x) => 'lock:' + x.id),
      ...CONNS.filter((x) => cn[x.id]).map((x) => 'connector:' + x.id),
    ],
    rules_typed: typed.slice(-6),
    faq_opened_last: fq >= 0 ? fq : null,
  }), [p, seen, cap, tk, ten, rate, pr, b, custom, lk, cn, typed, fq]); // eslint-disable-line react-hooks/exhaustive-deps

  return {
    reduce, tab, p, b, all, missing, bonded, run, pr, rules, ruleCount, cap, tk, ten, rate, lk, cn, fq, toasts, sheet, sent, interest,
    setB, toggleAtom, pickProduct, togglePrompt, submitRule, toast, rerun,
    setCap, setTk, setTen, setRate, setLk, setCn, setFq, setSheet, setSent,
    capLab: lab(CAP_L, cap), rateLists: RATE_L,
  };
}

export type Valent = ReturnType<typeof useValentState>;
const Ctx = createContext<Valent | null>(null);
export function ValentProvider({ children }: { children: ReactNode }) {
  const v = useValentState();
  return <Ctx.Provider value={v}>{children}</Ctx.Provider>;
}
export function useV() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useV outside ValentProvider');
  return v;
}
