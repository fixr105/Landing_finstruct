import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { EXPO, Toasts } from '@/components/ui/valent-primitives';
import { ValentProvider, useV } from './store';
import { GuideProvider } from './guide';
import { Cta } from './parts';
import { Facts, Hero, Nav } from './Top';
import { Bond } from './Bond';
import { Calc, Compare, Connections, Control, Faq, Founder, How, Products, Stall } from './Middle';
import { Booking, Footer } from './Booking';

/** Paints every tapped interest target: the tinted edge turns orange and stays. */
function useTapPaint() {
  useEffect(() => {
    const tapped: Record<string, boolean> = {};
    let raf = 0;
    const paint = () => {
      raf = 0;
      document.querySelectorAll<HTMLElement>('[data-interest]').forEach((el) => {
        const on = !!tapped[el.dataset.interest!];
        if (on && el.dataset.tapped !== '1') el.dataset.tapped = '1';
        else if (!on && el.dataset.tapped) delete el.dataset.tapped;
      });
    };
    const onTap = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.('[data-interest]');
      if (!el) return;
      tapped[el.getAttribute('data-interest')!] = true;
      window.setTimeout(paint, 0);
    };
    document.addEventListener('click', onTap, true);
    const mo = new MutationObserver(() => { if (!raf) raf = requestAnimationFrame(paint); });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { document.removeEventListener('click', onTap, true); mo.disconnect(); if (raf) cancelAnimationFrame(raf); };
  }, []);
}

function Page() {
  const v = useV();
  const [typing, setTyping] = useState(false);
  const [bar, setBar] = useState(false);
  useTapPaint();
  useEffect(() => {
    const onFocus = (e: FocusEvent) => { const t = (e.target as HTMLElement | null)?.tagName; setTyping(e.type === 'focusin' && (t === 'INPUT' || t === 'TEXTAREA')); };
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const bk = document.getElementById('book');
        const inBook = !!bk && bk.getBoundingClientRect().top < window.innerHeight * 0.75;
        setBar(window.scrollY > 560 && !inBook);
      });
    };
    document.addEventListener('focusin', onFocus); document.addEventListener('focusout', onFocus);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { document.removeEventListener('focusin', onFocus); document.removeEventListener('focusout', onFocus); window.removeEventListener('scroll', onScroll); };
  }, []);
  return (
    <GuideProvider blocked={typing || v.sheet}>
      <div className="cb relative min-h-screen overflow-x-clip" data-root="">
        <div className="cb-mesh pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true"><i /><i /><i /></div>
        <div className="relative">
          <Nav />
          <main>
            <Hero />
            <Facts />
            <Bond />
            <Stall />
            <Products />
            <How />
            <Calc />
            <Compare />
            <Connections />
            <Control />
            <Founder />
            <Faq />
            <Booking />
          </main>
          <Footer />
        </div>
        <AnimatePresence>
          {bar && !typing && !v.sheet && !v.sent && (
            <motion.div className="fixed inset-x-0 bottom-0 z-50 p-3 pb-[max(12px,env(safe-area-inset-bottom))] md:hidden" initial={{ y: '110%' }} animate={{ y: 0 }} exit={{ y: '110%' }} transition={{ duration: 0.5, ease: EXPO }}>
              <div className="cb-float rounded-full p-1.5"><Cta id="sticky-mobile" className="w-full" /></div>
            </motion.div>
          )}
        </AnimatePresence>
        <Toasts items={v.toasts} />
      </div>
    </GuideProvider>
  );
}

export default function Landing() {
  return (
    <MotionConfig reducedMotion="user">
      <ValentProvider><Page /></ValentProvider>
    </MotionConfig>
  );
}
