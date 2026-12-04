import { useMemo, useRef, useState, type FormEvent } from 'react';
import { CalendarDays, Check } from 'lucide-react';
import { Land, Mark, Sheet } from '@/components/ui/valent-primitives';
import { CTA, calModel } from './data';
import { useV } from './store';
import { Head, Section } from './parts';

type Lead = { name: string; company: string; brief: string; email: string; phone: string };
type Errs = Partial<Record<keyof Lead, string>>;

const FIELDS: { k: keyof Lead; label: string; type?: string; ac: string; ph: string; im?: 'tel' | 'email'; max: number }[] = [
  { k: 'name', label: 'Your name', ac: 'name', ph: 'Asha Rao', max: 80 },
  { k: 'company', label: 'Company', ac: 'organization', ph: 'Your company', max: 100 },
  { k: 'brief', label: 'What do you want to lend, and to whom?', ac: 'off', ph: 'Optional. One line is enough.', max: 280 },
  { k: 'email', label: 'Work email', type: 'email', ac: 'email', ph: 'you@company.com', im: 'email', max: 120 },
  { k: 'phone', label: 'Phone', type: 'tel', ac: 'tel', ph: '10-digit mobile', im: 'tel', max: 20 },
];

export function Booking() {
  const v = useV();
  const [er, setEr] = useState<Errs>({});
  const lead = useRef<Lead | null>(null);
  const [day, setDay] = useState('');
  const [time, setTime] = useState('');
  const [sending, setSending] = useState(false);
  const [calErr, setCalErr] = useState('');
  const cal = useMemo(() => calModel(day), [day, v.sheet]); // eslint-disable-line react-hooks/exhaustive-deps
  const ready = !!cal.dayObj && cal.slots.some((s) => s.label === time && !s.off);
  const summary = ready ? `${cal.dayObj!.wd} ${cal.dayObj!.day} ${cal.dayObj!.mon} · ${time} IST · 30 min` : cal.dayObj ? 'Now pick a time' : 'Pick a day, then a time';

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const l = Object.fromEntries(FIELDS.map((f) => [f.k, String(fd.get(f.k) ?? '').trim()])) as Lead;
    const digits = l.phone.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');
    const errs: Errs = {};
    if (!l.name) errs.name = 'Add your name.';
    if (!l.company) errs.company = 'Add your company.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(l.email)) errs.email = 'Add a valid work email.';
    if (digits.length !== 10) errs.phone = 'Add a 10-digit phone number.';
    setEr(errs);
    if (Object.keys(errs).length) { e.currentTarget.querySelector<HTMLInputElement>(`[name="${Object.keys(errs)[0]}"]`)?.focus(); return; }
    l.phone = digits;
    lead.current = l;
    try { window.__fsTrack?.event('form_filled', { fields: Object.keys(l) }); } catch { /* tracker is optional */ }
    setCalErr(''); v.setSheet(true);
  };

  const confirm = () => {
    if (!ready || sending || !lead.current) return;
    const iso = cal.dayObj!.iso;
    const meeting = { date: iso, time, timezone: 'Asia/Kolkata', start_iso: `${iso}T${time}:00+05:30`, duration_min: 30, label: summary };
    setSending(true); setCalErr('');
    const send: Promise<unknown> = window.__fsTrack?.submit ? window.__fsTrack.submit(lead.current, meeting, v.interest) : new Promise((r) => setTimeout(r, 600));
    send.then(() => { setSending(false); v.setSheet(false); v.setSent(summary); v.toast('Booked: ' + summary); })
      .catch((err: unknown) => { setSending(false); setCalErr((err instanceof Error && err.message) || 'Couldn’t book that slot. Please try again.'); });
  };

  return (
    <Section id="book" label="Book the session">
      <div className="grid gap-[clamp(22px,4vw,56px)] lg:grid-cols-[1fr_1fr] lg:items-start">
        <div className="grid gap-6">
          <Head stack sec="book" eyebrow="Book the session" title="Lend like a lender. Ship like a founder." accent="founder." lead="Tell us what you want to lend and to whom. In 30 minutes we draft your loan product with you: which product, who qualifies, how much capital." />
          <ul className="grid gap-2.5">
            {['Free. 30 minutes. No commitment.', 'You keep the written draft.', 'First loan in about a week, for ₹5,000 a month.'].map((t) => (
              <li key={t} className="flex items-center gap-3 font-semibold"><span className="cb-dot" data-s="done"><Check size={13} strokeWidth={2.6} aria-hidden="true" /></span>{t}</li>
            ))}
          </ul>
          <p className="cb-note">Rahul Gonsalves · six NBFCs into EV finance, about ₹35 Cr disbursed in two years.</p>
        </div>

        <Land className="cb-pane p-[clamp(16px,2.4vw,28px)]">
          {v.sent ? (
            <div className="grid justify-items-start gap-4 py-6" role="status">
              <span className="grid h-12 w-12 place-items-center rounded-[var(--r)] bg-[var(--cb-up-soft)] text-[var(--cb-up)]"><Check size={22} strokeWidth={2.4} aria-hidden="true" /></span>
              <h3 className="text-[28px] font-semibold leading-tight tracking-[-0.03em]">You're booked.</h3>
              <p className="text-[17px] font-semibold">{v.sent}</p>
              <p className="cb-muted">We'll confirm by email. Bring what you want to lend and to whom; you leave with a written draft.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="grid gap-4">
              <h3 className="text-[22px] font-semibold tracking-[-0.02em]">{CTA}</h3>
              <div className="grid gap-3.5 sm:grid-cols-2">
                {FIELDS.map((f) => (
                  <label key={f.k} className={`grid gap-1.5 ${f.k === 'brief' ? 'sm:col-span-2' : ''}`}>
                    <span className="text-sm font-semibold">{f.label}</span>
                    <input name={f.k} type={f.type ?? 'text'} autoComplete={f.ac} inputMode={f.im} maxLength={f.max} placeholder={f.ph} aria-invalid={!!er[f.k]} aria-describedby={er[f.k] ? `er-${f.k}` : undefined} className="cb-input" />
                    {er[f.k] && <span id={`er-${f.k}`} className="cb-err">{er[f.k]}</span>}
                  </label>
                ))}
              </div>
              <button type="submit" data-interest="cta:pick-slot" className="cb-cta w-full"><CalendarDays size={17} aria-hidden="true" /> Pick a time</button>
              <p className="cb-note">Next: choose a 30-minute slot. Times are in IST.</p>
            </form>
          )}
        </Land>
      </div>

      <Sheet open={v.sheet} onClose={() => { if (!sending) v.setSheet(false); }} title="Pick a time"
        footer={<>
          <span className="grid leading-tight"><b className="font-semibold">{summary}</b>{calErr && <span className="cb-err" role="alert">{calErr}</span>}</span>
          <button type="button" data-interest="cta:confirm-booking" disabled={!ready || sending} onClick={confirm} className="cb-cta disabled:cursor-not-allowed disabled:bg-[var(--cb-well)] disabled:text-[var(--cb-faint)] max-sm:w-full">{sending ? 'Booking…' : 'Confirm booking'}</button>
        </>}>
        <div className="grid gap-2.5">
          <span className="text-sm font-semibold">Day</span>
          <div className="grid grid-cols-5 gap-2">
            {cal.days.map((d) => {
              const on = d.iso === day;
              return (
                <button key={d.iso} type="button" data-interest={`cal:day:${d.iso}`} aria-pressed={on} onClick={() => { setDay(d.iso); setTime(''); setCalErr(''); }}
                  className={`grid min-h-[64px] place-items-center rounded-[var(--r-sheet)] py-1.5 leading-tight transition-colors ${on ? 'bg-[var(--cb-pill)] text-[var(--cb-on-pill)]' : 'shadow-[inset_0_0_0_1px_var(--cb-line-2)] hover:bg-[var(--cb-well)]'}`}>
                  <small className="text-[12.5px] font-semibold">{d.today ? 'Today' : d.wd}</small><b className="text-[19px] font-semibold">{d.day}</b><small className="text-[12.5px]">{d.mon}</small>
                </button>
              );
            })}
          </div>
        </div>
        <div className="grid gap-2.5">
          <span className="text-sm font-semibold">Time, IST</span>
          <div className="grid grid-cols-4 gap-2">
            {cal.slots.map((s) => {
              const on = s.label === time && !s.off;
              return (
                <button key={s.label} type="button" data-interest={`cal:time:${s.label}`} aria-pressed={on} disabled={s.off} onClick={() => { setTime(s.label); setCalErr(''); }}
                  className={`min-h-11 rounded-[var(--r)] text-sm font-semibold transition-colors ${on ? 'bg-[var(--cb-pill)] text-[var(--cb-on-pill)]' : s.off ? 'cb-faint cursor-not-allowed bg-[var(--cb-well)] line-through' : 'shadow-[inset_0_0_0_1px_var(--cb-line-2)] hover:bg-[var(--cb-well)]'}`}>
                  {s.label}
                </button>
              );
            })}
          </div>
        </div>
      </Sheet>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="pb-28 pt-6 md:pb-10">
      <div className="cb-wrap grid gap-4 border-t border-[var(--cb-line)] pt-6 md:grid-cols-[auto_1fr] md:items-start md:gap-10">
        <span className="flex items-center gap-2 text-[19px] font-bold tracking-[-0.03em] text-[var(--cb-primary-ink)]"><Mark size={24} /><span className="text-[var(--cb-text)]">valent</span></span>
        <p className="cb-note max-w-[60em]">valent is operated by Noxven Ventures OPC Pvt Ltd, a Lending Service Provider, Bengaluru. Loans are sanctioned and disbursed by partner regulated entities. Figures on this page marked illustrative are examples, not projections or an offer of credit.</p>
      </div>
    </footer>
  );
}
