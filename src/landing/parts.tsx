import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { RiseTitle } from '@/components/ui/valent-primitives';
import { CTA } from './data';
import { GuideSlot } from './guide';

/** The one call to action. `quiet` is the same action as an ink link, so orange stays rare. */
export function Cta({ id, quiet = false, className = '', label = CTA }: { id: string; quiet?: boolean; className?: string; label?: string }) {
  return (
    <a href="#book" data-interest={`cta:${id}`} className={`${quiet ? 'cb-btn cb-quiet' : 'cb-cta'} ${className}`}>
      {label} <ArrowRight size={16} aria-hidden="true" />
    </a>
  );
}

export function Section({ id, label, children, className = '' }: { id: string; label: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-label={label} className={`relative py-[clamp(52px,7vw,96px)] ${className}`}>
      <div className="cb-wrap grid gap-[clamp(22px,3vw,36px)]">{children}</div>
    </section>
  );
}

export function Head({ sec, eyebrow, title, accent, lead, stack = false }: { sec: string; eyebrow?: string; title: string; accent?: string; lead?: string; stack?: boolean }) {
  return (
    <div className={stack ? 'grid gap-4' : 'flex items-end justify-between gap-8'}>
      <div className="grid max-w-[760px] gap-3.5">
        {eyebrow && <span className="cb-eyebrow">{eyebrow}</span>}
        <RiseTitle text={title} accent={accent} className="cb-h2" />
        {lead && <p className="cb-lead">{lead}</p>}
      </div>
      <GuideSlot sec={sec} stack={stack} />
    </div>
  );
}

export const Note = ({ children }: { children: ReactNode }) => <p className="cb-note">{children}</p>;
