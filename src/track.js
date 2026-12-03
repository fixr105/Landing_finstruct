// Journey tracker: records every tap across the landing page and builder,
// then posts one master JSON with the booking (via /api/lead).
const KEY = 'fs_journey_v1';
const MAX_TAPS = 1000;

function load() { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { return null; } }
function save(j) { try { localStorage.setItem(KEY, JSON.stringify(j)); } catch (e) { /* storage full or blocked */ } }
function uid() { try { return crypto.randomUUID(); } catch (e) { return 'fs-' + Date.now().toString(36) + Math.random().toString(36).slice(2); } }
function utm() {
  const q = new URLSearchParams(location.search), o = {};
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid', 'ref'].forEach((k) => { if (q.get(k)) o[k] = q.get(k); });
  return o;
}
function label(el) {
  const s = el.getAttribute('data-say') || el.getAttribute('aria-label') || (el.tagName === 'INPUT' ? el.name : '') || el.textContent || '';
  return s.replace(/\s+/g, ' ').trim().slice(0, 80);
}

// Turns raw taps into an interest map: { counts: {tag: n}, order: [tags by first tap], by_group: {group: {value: n}} }
function interestSummary(taps) {
  const counts = {}, order = [], by_group = {};
  taps.forEach((t) => {
    if (!t.interest) return;
    if (!(t.interest in counts)) { counts[t.interest] = 0; order.push(t.interest); }
    counts[t.interest]++;
    const parts = t.interest.split(':');
    const g = parts[0], v = parts.slice(1).join(':') || g;
    by_group[g] = by_group[g] || {};
    by_group[g][v] = (by_group[g][v] || 0) + 1;
  });
  const top = (g) => { const o = by_group[g]; if (!o) return null; return Object.keys(o).sort((a, b) => o[b] - o[a])[0]; };
  return { interest_counts: counts, interest_order: order, interest_by_group: by_group, top_product: top('product'), top_problem: top('problem'), interest_tap_count: taps.filter((t) => t.interest).length };
}

export function initTracker(page) {
  let j = load();
  if (!j || j.submitted_at) {
    j = { session_id: uid(), started_at: new Date().toISOString(), landing_url: location.href, referrer: document.referrer || null, utm: utm(), pages: [], taps: [], events: [], max_scroll_pct: {} };
  } else if (Object.keys(utm()).length) {
    j.utm = Object.assign({}, j.utm, utm());
  }
  j.pages.push({ page, at: new Date().toISOString(), url: location.href });
  save(j);
  const t0 = Date.parse(j.started_at);

  document.addEventListener('click', (e) => {
    const target = e.target instanceof Element ? e.target : null;
    if (!target) return;
    const el = target.closest('button, a, input, select, textarea, label, [role="tab"], [role="radio"], [data-act], [data-interest]') || target;
    const tagEl = target.closest('[data-interest]');
    const sec = target.closest('section, header, footer, aside, main, [role="dialog"]');
    j.taps.push({
      n: j.taps.length + 1,
      at: new Date().toISOString(),
      t_ms: Date.now() - t0,
      page,
      interest: tagEl ? tagEl.getAttribute('data-interest') : null,
      section: sec ? (sec.id || sec.getAttribute('aria-label') || sec.getAttribute('role') || sec.tagName.toLowerCase()) : null,
      el: el.tagName.toLowerCase(),
      act: el.getAttribute('data-act'),
      label: label(el),
      pressed: el.getAttribute('aria-pressed') || el.getAttribute('aria-selected') || el.getAttribute('aria-checked') || null,
      href: el.getAttribute('href') || null,
      x: Math.round(e.pageX), y: Math.round(e.pageY)
    });
    if (j.taps.length > MAX_TAPS) j.taps.shift();
    save(j);
  }, true);

  let raf = 0;
  window.addEventListener('scroll', () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      const h = document.documentElement.scrollHeight - innerHeight;
      const pct = h > 0 ? Math.round((scrollY / h) * 100) : 100;
      if (pct > (j.max_scroll_pct[page] || 0)) { j.max_scroll_pct[page] = pct; save(j); }
    });
  }, { passive: true });

  window.__fsTrack = {
    event(type, data) {
      j.events.push({ type, at: new Date().toISOString(), t_ms: Date.now() - t0, page, data: data || null });
      save(j);
    },
    async submit(lead, meeting, interest) {
      const payload = {
        schema: 'finstruct.cta.v1',
        submitted_at: new Date().toISOString(),
        lead: {
          name: lead.name || '', company: lead.company || '', brief: lead.brief || '',
          email: lead.email || '', phone: lead.phone || ''
        },
        meeting,
        interest: Object.assign({}, interest, interestSummary(j.taps)),
        journey: {
          session_id: j.session_id,
          started_at: j.started_at,
          duration_s: Math.round((Date.now() - t0) / 1000),
          landing_url: j.landing_url,
          referrer: j.referrer,
          utm: j.utm,
          pages: j.pages,
          max_scroll_pct: j.max_scroll_pct,
          device: {
            user_agent: navigator.userAgent, language: navigator.language,
            timezone: (Intl.DateTimeFormat().resolvedOptions().timeZone) || null,
            viewport: innerWidth + 'x' + innerHeight, screen: screen.width + 'x' + screen.height
          },
          tap_count: j.taps.length,
          taps: j.taps,
          events: j.events
        }
      };
      const res = await fetch(import.meta.env.BASE_URL + 'api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (!res.ok) {
        let msg = 'Couldn’t book that slot. Please try again.';
        try { const b = await res.json(); if (b && b.error) msg = b.error; } catch (e) { /* keep default */ }
        throw new Error(msg);
      }
      j.submitted_at = payload.submitted_at;
      save(j);
      return payload;
    }
  };
}
