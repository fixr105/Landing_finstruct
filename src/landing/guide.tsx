/* The guide: one quiet glass chip, at most one on screen, shown in a slot the
   section header reserves for it, so it can never sit on top of copy. It speaks
   when a section is first seen, or after eight idle seconds. Desktop only. */
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { MousePointer2 } from 'lucide-react';
import { EXPO } from '@/components/ui/valent-primitives';

const TIPS: Record<string, string[]> = {
  bond: ['Tap Licence and Rails. With all four bonded, the example loan runs.', 'Type a rule in plain words. The rules change and the loan runs again.'],
  stall: ['Each lock opens on tap. All three are already solved.'],
  products: ['Pick the one closest to your users. The workflow and calculator follow.'],
  how: ['Five steps. Tap through them; none of them is code.'],
  calc: ['Set your own capital and rate. The figures are simple arithmetic, nothing more.'],
  week: ['Tap a row to see what changes on valent.'],
  connect: ['Tap what you already have. We plan around it in the session.'],
  control: ['It is your money, so every rule is yours.'],
  faq: ['The fifth answer is the one most founders ask first.'],
  book: ['Four fields, then pick a time. You keep the written draft.'],
};

const GuideCtx = createContext<{ sec: string; text: string } | null>(null);

export function GuideProvider({ blocked, children }: { blocked: boolean; children: ReactNode }) {
  const reduce = !!useReducedMotion();
  const [g, setG] = useState<{ sec: string; text: string } | null>(null);
  const used = useRef<Record<string, number>>({});
  const vis = useRef<Set<string>>(new Set());
  const last = useRef(Date.now());
  const hideT = useRef(0);
  const blockedRef = useRef(blocked);
  blockedRef.current = blocked;
  const active = useRef(false);

  useEffect(() => { if (blocked) { window.clearTimeout(hideT.current); active.current = false; setG(null); } }, [blocked]);

  useEffect(() => {
    if (!window.matchMedia('(min-width: 1024px)').matches) return;
    const show = (sec: string) => {
      const list = TIPS[sec]; const n = used.current[sec] ?? 0;
      if (!list || n >= list.length || active.current || blockedRef.current) return false;
      used.current[sec] = n + 1; active.current = true;
      setG({ sec, text: list[n]! });
      window.clearTimeout(hideT.current);
      hideT.current = window.setTimeout(() => { active.current = false; setG(null); }, 6500);
      return true;
    };
    const io = new IntersectionObserver((es) => {
      for (const e of es) {
        const sec = (e.target as HTMLElement).dataset.guideSlot!;
        if (e.isIntersecting) { vis.current.add(sec); if (!used.current[sec]) window.setTimeout(() => { if (vis.current.has(sec) && !used.current[sec]) show(sec); }, 700); }
        else vis.current.delete(sec);
      }
    }, { threshold: 1, rootMargin: '-70px 0px -25% 0px' });
    document.querySelectorAll('[data-guide-slot]').forEach((el) => io.observe(el));
    const touch = () => { last.current = Date.now(); };
    const evs = ['pointerdown', 'keydown', 'scroll', 'wheel'] as const;
    evs.forEach((ev) => window.addEventListener(ev, touch, { passive: true }));
    const idle = reduce ? 0 : window.setInterval(() => {
      if (Date.now() - last.current < 8000 || active.current) return;
      for (const sec of vis.current) if (show(sec)) { last.current = Date.now(); break; }
    }, 1000);
    return () => { io.disconnect(); evs.forEach((ev) => window.removeEventListener(ev, touch)); if (idle) window.clearInterval(idle); window.clearTimeout(hideT.current); };
  }, [reduce]);

  return <GuideCtx.Provider value={g}>{children}</GuideCtx.Provider>;
}

/** The slot a section header reserves. Empty until the guide has something to say there. */
export function GuideSlot({ sec, stack = false }: { sec: string; stack?: boolean }) {
  const g = useContext(GuideCtx);
  const on = g?.sec === sec;
  return (
    <div data-guide-slot={sec} className={`hidden w-[270px] flex-none items-end lg:flex ${stack ? 'min-h-px justify-start' : 'min-h-[76px] justify-end'}`} aria-live="polite">
      <AnimatePresence>
        {on && (
          <motion.div
            data-guide-chip=""
            className="flex items-start gap-2.5 rounded-[var(--r-sheet)] bg-[var(--cb-glass-2)] px-3.5 py-3 text-[13.5px] leading-snug shadow-[inset_0_0_0_1px_var(--cb-rim),var(--cb-shadow-lift)] backdrop-blur-md"
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6, transition: { duration: 0.25 } }} transition={{ duration: 0.6, ease: EXPO }}
          >
            <span className="mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-[var(--r)] bg-[var(--cb-pill)] text-[var(--cb-on-pill)]"><MousePointer2 size={12} aria-hidden="true" /></span>
            <span>{g!.text}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
