/**
 * valent primitives.
 * Adapted from Corbel — Sales Analytics Dashboard, a free piece by Code and Chill
 * (see ./corbel-sales-dashboard.tsx, kept verbatim as the source). Same motion
 * vocabulary and construction; recoloured through the .cb tokens in index.css,
 * headings made to rise when they scroll into view, and tracker attributes
 * (data-interest) passed through so every tap is still recorded.
 */
import {
  useCallback, useEffect, useId, useLayoutEffect, useRef, useState,
  type KeyboardEvent as ReactKeyboardEvent, type ReactNode,
} from "react";
import {
  AnimatePresence, animate, motion, useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform,
} from "motion/react";
import { Check, X } from "lucide-react";

/* motion vocabulary: things arrive fast and settle long. Calm: no overshoot anywhere. */
export const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const IN_OUT: [number, number, number, number] = [0.65, 0, 0.35, 1];
export const BACK: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fillY = (v: number, max: number) => 100 - Math.max(6, Math.min(100, (v / (max || 1)) * 100));

/** A figure that counts to its value, through a formatter, from where it is. Starts when seen. */
export function Count({ value, format, duration = 1.2, delay = 0, className }: { value: number; format: (n: number) => string; duration?: number; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const mv = useMotionValue(0);
  const text = useTransform(mv, (v) => format(v));
  useEffect(() => {
    if (reduce) { mv.set(value); return; }
    if (!seen) return;
    const c = animate(mv, value, { duration, delay, ease: [0.33, 1, 0.68, 1] });
    return () => c.stop();
  }, [value, duration, delay, reduce, mv, seen]);
  return <motion.span ref={ref} className={className}>{text}</motion.span>;
}

/** Letters ride up out of a per-word mask, once, when the heading scrolls into view. */
export function RiseTitle({ text, as = "h2", className = "", accent }: { text: string; as?: "h1" | "h2"; className?: string; accent?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const Tag = as;
  let n = 0;
  return (
    <Tag ref={ref} aria-label={text} className={className}>
      {words.map((w, wi) => (
        <span key={`${text}-${wi}`} aria-hidden="true" style={accent && w.replace(/[.,]/g, "") === accent ? { color: "var(--cb-primary)" } : undefined}>
          <span className="inline-block overflow-hidden pb-[.12em] align-top -mb-[.12em]">
            {[...w].map((c, ci) => {
              const d = Math.min(n++ * 0.016, 0.5);
              return (
                <motion.span key={ci} className="inline-block" initial={reduce ? false : { y: "110%" }} animate={seen || reduce ? { y: 0 } : { y: "110%" }} transition={{ duration: 0.8, ease: EXPO, delay: d }}>
                  {c}
                </motion.span>
              );
            })}
          </span>
          {wi < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}

/** A card landing in reading order as it enters the viewport: up, a touch of scale, settle. */
export function Land({ i = 0, className = "", children, as = "div", label, id }: { i?: number; className?: string; children: ReactNode; as?: "section" | "div"; label?: string; id?: string }) {
  const Comp = as === "section" ? motion.section : motion.div;
  const reduce = useReducedMotion();
  return (
    <Comp
      id={id}
      aria-label={label}
      className={className}
      initial={reduce ? false : { opacity: 0, y: 26, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.9, ease: EXPO, delay: 0.05 + i * 0.07 }}
    >
      {children}
    </Comp>
  );
}

export interface SegItem<T extends string> { id: T; label: string; interest?: string }

/** A segmented control: a soft thumb slides under the chosen option. */
export function Segmented<T extends string>({ items, value, onChange, label, small = false, block = false }: {
  items: SegItem<T>[]; value: T; onChange: (v: T) => void; label: string; small?: boolean; block?: boolean;
}) {
  const i = Math.max(0, items.findIndex((x) => x.id === value));
  const onKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const n = (i + (e.key === "ArrowRight" ? 1 : items.length - 1)) % items.length;
    const next = items[n];
    if (!next) return;
    onChange(next.id);
    e.currentTarget.querySelectorAll("button")[n]?.focus();
  };
  return (
    <div role="group" aria-label={label} onKeyDown={onKey} className={`cb-well relative ${block ? "grid w-full" : "inline-grid"} auto-cols-fr grid-flow-col rounded-full p-[3px]`}>
      <span className="pointer-events-none absolute inset-y-[3px] left-[3px]" style={{ width: `calc((100% - 6px) / ${items.length})` }} aria-hidden="true">
        <motion.span className="block h-full rounded-full bg-[var(--cb-glass-3)] shadow-[0_2px_8px_rgba(18,30,70,.12)]" initial={false} animate={{ x: `${i * 100}%` }} transition={{ duration: 0.5, ease: EXPO }} />
      </span>
      {items.map((it) => {
        const on = it.id === value;
        return (
          <button
            key={it.id}
            type="button"
            aria-pressed={on}
            data-interest={it.interest}
            onClick={() => onChange(it.id)}
            className={`relative z-[1] inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-full font-semibold transition-colors ${small ? "px-2.5 text-[13px]" : "px-4 text-sm"} ${on ? "" : "cb-muted hover:text-[var(--cb-text)]"}`}
          >
            {it.label}
          </button>
        );
      })}
    </div>
  );
}

export interface PillItem<T extends string> { id: T; label: string; interest?: string }

/** Tabs with a pill whose two edges travel on their own: it stretches toward
    the new tab, never scales, and the label turns light exactly at its edge. */
export function PillTabs<T extends string>({ items, value, onSelect, label, variant }: {
  items: PillItem<T>[]; value: T | null; onSelect: (v: T) => void; label: string; variant: "ink" | "glass";
}) {
  const track = useRef<HTMLDivElement>(null);
  const l = useMotionValue(0);
  const r = useMotionValue(0);
  const t = useMotionValue(0);
  const b = useMotionValue(0);
  const op = useMotionValue(0);
  const clip = useTransform([l, r, t, b], ([a, c, d, e]) => `inset(${d}px ${c}px ${e}px ${a}px round 999px)`);
  const prev = useRef<[number, number] | null>(null);
  const reduce = useReducedMotion();
  const place = useCallback((animated: boolean) => {
    const box = track.current;
    if (!box) return;
    const el = value ? box.querySelector<HTMLElement>(`[data-tab="${value}"]`) : null;
    if (!el || !el.offsetWidth) { animate(op, 0, { duration: 0.2 }); prev.current = null; return; }
    const W = box.scrollWidth, H = box.offsetHeight;
    const L0 = el.offsetLeft, R0 = W - (el.offsetLeft + el.offsetWidth);
    t.set(el.offsetTop); b.set(H - (el.offsetTop + el.offsetHeight));
    const p = prev.current;
    prev.current = [L0, R0];
    if (!animated || reduce || !p) { l.set(L0); r.set(R0); animate(op, 1, { duration: p || !animated ? 0 : 0.25 }); return; }
    animate(op, 1, { duration: 0.2 });
    const right = L0 > p[0];
    animate(l, L0, { duration: right ? 0.55 : 0.36, ease: right ? IN_OUT : BACK });
    animate(r, R0, { duration: right ? 0.36 : 0.55, ease: right ? BACK : IN_OUT });
  }, [value, reduce, l, r, t, b, op]);
  useLayoutEffect(() => { place(true); }, [place]);
  useEffect(() => {
    const box = track.current;
    if (!box) return;
    const ro = new ResizeObserver(() => place(false));
    ro.observe(box);
    return () => ro.disconnect();
  }, [place]);
  const ink = variant === "ink";
  const cls = `inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full px-4 text-sm font-semibold`;
  const row = (copy: boolean) =>
    items.map((it) => {
      const on = it.id === value;
      return copy ? (
        <span key={it.id} className={cls}>{it.label}</span>
      ) : (
        <button
          key={it.id}
          type="button"
          data-tab={it.id}
          data-interest={it.interest}
          aria-pressed={on}
          onClick={() => onSelect(it.id)}
          className={`${cls} relative z-[1] transition-colors ${on ? "" : "cb-muted hover:text-[var(--cb-text)]"}`}
        >
          {it.label}
        </button>
      );
    });
  return (
    <nav aria-label={label} className={`cb-noscroll w-fit min-w-0 max-w-full overflow-x-auto rounded-full bg-[var(--cb-glass)] shadow-[inset_0_0_0_1px_var(--cb-rim),var(--cb-shadow)] ${ink ? "" : "backdrop-blur-md"}`}>
      <div ref={track} className="relative flex w-max gap-0.5 p-1">
        {row(false)}
        <motion.span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-[2] flex gap-0.5 p-1 ${ink ? "bg-[var(--cb-pill)] text-[var(--cb-on-pill)]" : "bg-[var(--cb-glass-3)]"}`}
          style={{ clipPath: clip, opacity: op }}
        >
          {row(true)}
        </motion.span>
      </div>
    </nav>
  );
}

/** An odometer: each digit a rolling strip. */
export function Odometer({ value, format }: { value: number; format?: (n: number) => string }) {
  const s = format ? format(value) : Math.round(value).toLocaleString("en-IN");
  return (
    <span className="inline-flex h-[1.3em] overflow-hidden leading-[1.3]" role="text" aria-label={s}>
      {[...s].map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={s.length - i} aria-hidden="true" className="inline-block h-[1.3em] w-[.6em] overflow-hidden text-center">
            <motion.span className="flex flex-col" initial={false} animate={{ y: `${-Number(ch) * 1.3}em` }} transition={{ duration: 0.9, ease: EXPO }}>
              {"0123456789".split("").map((d) => <span key={d} className="h-[1.3em]">{d}</span>)}
            </motion.span>
          </span>
        ) : (
          <span key={`s${s.length - i}`} aria-hidden="true">{ch}</span>
        ),
      )}
    </span>
  );
}

export function MiniBars({ values, hot = values.length - 1, delay = 0 }: { values: number[]; hot?: number; delay?: number }) {
  const max = Math.max(...values);
  return (
    <span className="flex h-[42px] items-stretch gap-[5px]" aria-hidden="true">
      {values.map((v, i) => (
        <span key={i} className="cb-well relative w-[13px] overflow-hidden rounded-[5px]">
          <motion.span className="absolute inset-0 rounded-[5px]" style={{ background: i === hot ? "var(--cb-primary)" : "var(--cb-c2)" }} initial={{ y: "100%" }} whileInView={{ y: `${fillY(v * 0.92, max)}%` }} viewport={{ once: true }} transition={{ duration: 1, ease: EXPO, delay: delay + i * 0.08 }} />
        </span>
      ))}
    </span>
  );
}

export function Equaliser({ values, hot = 0, delay = 0 }: { values: number[]; hot?: number; delay?: number }) {
  return (
    <span className="flex h-[42px] items-stretch gap-[3px]" aria-hidden="true">
      {values.map((v, i) => (
        <span key={i} className="cb-well relative w-[5px] overflow-hidden rounded-[3px]">
          <motion.span className="absolute inset-0 rounded-[3px]" style={{ background: i === hot ? "var(--cb-live)" : "var(--cb-c2)" }} initial={{ y: "100%" }} whileInView={{ y: `${fillY(v, 1)}%` }} viewport={{ once: true }} transition={{ duration: 0.9, ease: EXPO, delay: delay + i * 0.03 }} />
        </span>
      ))}
    </span>
  );
}

export function MiniRing({ share, label, delay = 0 }: { share: number; label: string; delay?: number }) {
  return (
    <span className="relative h-[46px] w-[46px]" aria-hidden="true">
      <svg viewBox="0 0 44 44" className="h-full w-full -rotate-90">
        <circle cx="22" cy="22" r="17" fill="none" strokeWidth={5} stroke="var(--cb-well)" />
        <motion.circle cx="22" cy="22" r="17" fill="none" strokeWidth={5} stroke="var(--cb-c3)" strokeLinecap="round" initial={false} animate={{ pathLength: share }} transition={{ duration: 1.1, ease: IN_OUT, delay }} />
      </svg>
      <b className="absolute inset-0 grid place-items-center text-[11px] font-semibold">{label}</b>
    </span>
  );
}

export function Spark({ points, delay = 0 }: { points: number[]; delay?: number }) {
  const id = useId().replace(/:/g, "");
  const lo = Math.min(...points) * 0.9, hi = Math.max(...points);
  const xy = points.map((v, i) => [4 + i * (76 / (points.length - 1)), 34 - ((v - lo) / (hi - lo || 1)) * 28] as const);
  const line = xy.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const end = xy[xy.length - 1] ?? [80, 20];
  return (
    <svg viewBox="0 0 84 40" className="h-10 w-[84px] overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}g`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--cb-c1)", stopOpacity: 0.28 }} />
          <stop offset="1" style={{ stopColor: "var(--cb-c1)", stopOpacity: 0 }} />
        </linearGradient>
      </defs>
      <motion.path d={`${line} L80 40 L4 40 Z`} fill={`url(#${id}g)`} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: delay + 0.6 }} />
      <motion.path d={line} fill="none" stroke="var(--cb-c1)" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.3, ease: IN_OUT, delay }} />
      <motion.circle cx={end[0]} cy={end[1]} r={3.2} fill="var(--cb-surface)" stroke="var(--cb-c1)" strokeWidth={2.2} initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, ease: BACK, delay: delay + 1.15 }} />
    </svg>
  );
}

const TICKS = 31;
const GAUGE_ARC = "M30 125 A90 90 0 0 1 210 125";
const TICK_LINES = Array.from({ length: TICKS }, (_, i) => {
  const a = Math.PI - (i / (TICKS - 1)) * Math.PI;
  const r1 = 104, r2 = i % 5 === 0 ? 113 : 109;
  return { x1: 120 + r1 * Math.cos(a), y1: 125 - r1 * Math.sin(a), x2: 120 + r2 * Math.cos(a), y2: 125 - r2 * Math.sin(a) };
});

/** One tweened value drives the arc, the knob, the ticks and the figure. */
export function Gauge({ score, figure, caption, label }: { score: number; figure: (n: number) => string; caption: string; label: string }) {
  const reduce = useReducedMotion();
  const v = useMotionValue(0);
  useEffect(() => {
    if (reduce) { v.set(score); return; }
    const c = animate(v, score, { duration: 1.2, ease: IN_OUT });
    return () => c.stop();
  }, [score, reduce, v]);
  const len = useTransform(v, (x) => x / 100);
  const kx = useTransform(v, (x) => 120 + 90 * Math.cos(Math.PI - (x / 100) * Math.PI));
  const ky = useTransform(v, (x) => 125 - 90 * Math.sin(Math.PI - (x / 100) * Math.PI));
  const txt = useTransform(v, (x) => figure(x));
  const [lit, setLit] = useState(-1);
  useMotionValueEvent(v, "change", (x) => {
    const n = x > 0.5 ? Math.round((x / 100) * (TICKS - 1)) : -1;
    setLit((p) => (p === n ? p : n));
  });
  return (
    <div className="relative mx-auto w-full max-w-[270px]">
      <svg viewBox="0 0 240 136" className="block h-auto w-full overflow-visible" role="img" aria-label={label}>
        <g>
          {TICK_LINES.map((t, i) => (
            <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} stroke="var(--cb-primary)" strokeWidth={2} strokeLinecap="round" style={{ opacity: i <= lit ? 0.85 : 0.16, transition: "opacity .25s" }} />
          ))}
        </g>
        <path d={GAUGE_ARC} fill="none" stroke="var(--cb-well)" strokeWidth={16} strokeLinecap="round" />
        <motion.path d={GAUGE_ARC} fill="none" stroke={score >= 100 ? "var(--cb-live)" : "var(--cb-primary)"} strokeWidth={16} strokeLinecap="round" style={{ pathLength: len }} />
        <motion.circle r={10} cx={kx} cy={ky} fill="var(--cb-surface)" stroke="var(--cb-primary)" strokeWidth={3} />
        <motion.circle r={4} cx={kx} cy={ky} fill="var(--cb-primary)" />
      </svg>
      <div className="absolute inset-x-0 bottom-0 grid justify-items-center gap-0.5">
        <motion.b className="text-[32px] font-semibold leading-none tracking-[-0.035em]">{txt}</motion.b>
        <small className="cb-faint text-[12.5px]">{caption}</small>
      </div>
    </div>
  );
}

/** A side sheet: slides in from the right, closes on Escape or the scrim, returns focus. */
export function Sheet({ open, onClose, title, children, footer }: { open: boolean; onClose: () => void; title: string; children: ReactNode; footer?: ReactNode }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const back = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (!open) return;
    back.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const t = window.setTimeout(() => closeRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => { window.clearTimeout(t); window.removeEventListener("keydown", onKey); back.current?.focus(); };
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <div className="cb fixed inset-0 z-[70] !bg-transparent" data-noagent="">
          <motion.div className="absolute inset-0 bg-[rgba(18,26,48,.34)] backdrop-blur-[6px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} onClick={onClose} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className="cb-float absolute bottom-3 right-3 top-3 flex w-[min(520px,calc(100vw-24px))] flex-col overflow-hidden rounded-[28px] max-sm:inset-0 max-sm:w-full max-sm:rounded-none"
            initial={{ x: "105%" }}
            animate={{ x: 0 }}
            exit={{ x: "105%" }}
            transition={{ duration: 0.55, ease: EXPO }}
          >
            <div className="flex items-center gap-2.5 border-b border-[var(--cb-line)] px-[22px] py-4">
              <h2 className="text-[22px] font-bold tracking-[-0.02em]">{title}</h2>
              <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className="cb-muted ml-auto grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-[var(--cb-well)] hover:text-[var(--cb-text)]"><X size={18} aria-hidden="true" /></button>
            </div>
            <div className="cb-scroll grid flex-1 content-start gap-[18px] overflow-y-auto p-[22px]">{children}</div>
            {footer && <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--cb-line)] px-[22px] py-3.5 max-sm:pb-[max(14px,env(safe-area-inset-bottom))]">{footer}</div>}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export interface Toast { id: number; text: string }

/** Toasts: an ink pill that rises from the bottom, one line each. */
export function Toasts({ items }: { items: Toast[] }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[84px] z-[80] grid justify-items-center gap-2 px-4 sm:bottom-6" role="status" aria-live="polite" data-noagent="">
      <AnimatePresence>
        {items.map((t) => (
          <motion.div
            key={t.id}
            layout
            className="pointer-events-auto flex max-w-[min(440px,calc(100vw-32px))] items-center gap-2.5 rounded-full bg-[var(--cb-pill)] py-2.5 pl-2.5 pr-4 text-sm font-semibold text-[var(--cb-on-pill)] shadow-[var(--cb-shadow-pop)]"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98, transition: { duration: 0.2 } }}
            transition={{ duration: 0.45, ease: BACK }}
          >
            <span className="grid h-[26px] w-[26px] flex-none place-items-center rounded-full bg-[var(--cb-mint)] text-[#1f2328]"><Check size={14} strokeWidth={2.4} aria-hidden="true" /></span>
            {t.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

/** The valent mark: three square nodes, a double bond, one orange core. */
export function Mark({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M20 8L7 30M20 8l13 22M9 29.5h22M9 33.5h22" stroke="currentColor" strokeWidth={2} />
      <rect x="15" y="2" width="10" height="10" fill="currentColor" />
      <rect x="2" y="26" width="10" height="10" fill="currentColor" />
      <rect x="28" y="26" width="10" height="10" fill="currentColor" />
      <circle cx="20" cy="22" r="3.6" fill="#F08A4B" />
    </svg>
  );
}
