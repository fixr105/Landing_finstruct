// GENERATED from Main.dc.html by tools/dc2jsx.py. Edit the .dc.html source, then re-run.
import React from 'react';


export default class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
  }
  componentDidMount() {
    var self = this;
    this.tapped = {};
    this.paint = function () {
      var els = document.querySelectorAll('[data-interest]');
      for (var i = 0; i < els.length; i++) { var t = els[i].getAttribute('data-interest'); if (self.tapped[t]) { if (els[i].getAttribute('data-tapped') !== '1') els[i].setAttribute('data-tapped', '1'); } else if (els[i].hasAttribute('data-tapped')) els[i].removeAttribute('data-tapped'); }
    };
    this.onTap = function (e) { self.lastClick = Date.now(); var el = e.target && e.target.closest ? e.target.closest('[data-interest]') : null; if (!el) return; self.tapped[el.getAttribute('data-interest')] = true; setTimeout(self.paint, 0); };
    document.addEventListener('click', this.onTap, true);
    try { this.mo = new MutationObserver(function () { if (self.pr) return; self.pr = requestAnimationFrame(function () { self.pr = 0; self.paint(); }); }); this.mo.observe(document.body, { childList: true, subtree: true }); } catch (e) {}
    this.onScroll = function () {
      if (self.sr) return;
      self.sr = requestAnimationFrame(function () {
        self.sr = 0;
        var past = (window.scrollY || 0) > 560, bk = document.getElementById('book'), inBook = false;
        if (bk) { var r = bk.getBoundingClientRect(); inBook = r.top < (window.innerHeight || 800) * 0.75; }
        var on = past && !inBook;
        if (on !== !!self.state.mbar || inBook !== !!self.state.inBook) self.setState({ mbar: on, inBook: inBook });
      });
    };
    window.addEventListener('scroll', this.onScroll, { passive: true });
    this.onFocus = function (e) { var t = e.target && e.target.tagName; var typing = e.type === 'focusin' && (t === 'INPUT' || t === 'TEXTAREA'); if (typing !== !!self.state.typing) self.setState({ typing: typing }); };
    document.addEventListener('focusin', this.onFocus);
    document.addEventListener('focusout', this.onFocus);
    var reduce = false;
    try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    this.reduce = reduce;
    this.revT = {};
    this.lastClick = Date.now();
    if (reduce) {
      this.onHover = function (e) {
        var el = e.target && e.target.closest ? e.target.closest('[data-tip]') : null;
        var root = document.querySelector('[data-root]');
        if (!el || !root) { if (self.state.hov) self.setState({ hov: null }); return; }
        var r = el.getBoundingClientRect(), rr = root.getBoundingClientRect();
        self.setState({ hov: { x: Math.round(r.left - rr.left + 12), y: Math.round(r.bottom - rr.top + 6), msg: el.getAttribute('data-tip') } });
      };
      document.addEventListener('mouseover', this.onHover);
      return;
    }
    var now0 = Date.now();
    this.ag = [
      ['kyc', ['check', 'read'], '#0F5C63'], ['rules', ['type', 'select', 'read'], '#4A3A8C'], ['capital', ['measure', 'select'], '#8A4B2A'], ['nbfc', ['read', 'check'], '#1F4D3A'],
      ['autopay', ['read', 'point'], '#2146B4'], ['audit', ['check', 'measure'], '#8C2F39'], ['guide', ['point', 'type'], '#15171C'], ['closer', ['point', 'select'], '#9A4514']
    ].map(function (d, k) { return { name: d[0], pref: d[1], col: d[2], x: 160 + k * 120, y: 520 + (k % 2) * 60, ph: 'idle', until: now0 + 1200 + k * 500, dur: 600, el: null, last: null }; });
    this.si = setInterval(function () { self.tickSwarm(); }, 180);
  }
  componentWillUnmount() {
    if (this.si) clearInterval(this.si);
    if (this.t) clearInterval(this.t);
    if (this.bt) clearTimeout(this.bt);
    if (this.onTap) document.removeEventListener('click', this.onTap, true);
    if (this.mo) this.mo.disconnect();
    if (this.onScroll) window.removeEventListener('scroll', this.onScroll);
    if (this.onFocus) { document.removeEventListener('focusin', this.onFocus); document.removeEventListener('focusout', this.onFocus); }
    if (this.onHover) document.removeEventListener('mouseover', this.onHover);
  }
  stop() { if (this.t) { clearInterval(this.t); this.t = null; } }
  run() {
    var self = this;
    this.stop();
    if (this.reduce) { this.setState({ c: this.total || 9999 }); this.flash('Loan live. That took one run here, and about a week for real.'); return; }
    this.setState({ c: 0 });
    this.t = setInterval(function () {
      var c = ((self.state || {}).c || 0) + 4;
      self.setState({ c: c });
      if (c >= (self.total || 0)) { self.stop(); self.revT.done = Date.now(); self.flash('Loan live. Yours can be, in about a week.'); }
    }, 45);
  }
  flash(msg) {
    var self = this;
    if (this.bt) clearTimeout(this.bt);
    this.setState({ banner: msg });
    this.bt = setTimeout(function () { self.setState({ banner: '' }); }, 6500);
  }
  pickTarget(a, now, rr, vh) {
    var busy = this.ag.filter(function (b) { return b !== a && b.el; });
    var claimed = busy.map(function (b) { return b.el; });
    var pointing = busy.some(function (b) { return b.kind === 'point'; });
    var active = busy.length;
    var els = document.querySelectorAll('[data-act]');
    var idle = now - (this.lastClick || 0) > 6000;
    var best = null, bestS = -1, pIdx = 0;
    for (var i = 0; i < els.length; i++) {
      var el = els[i]; if (claimed.indexOf(el) >= 0 || el === a.last) continue;
      var r = el.getBoundingClientRect();
      if (r.width < 24 || r.height < 14 || r.top < 70 || r.bottom > vh - 10) continue;
      var kind = el.getAttribute('data-act');
      var cx = r.left - rr.left + r.width / 2, cy = r.top - rr.top + r.height / 2, near = false;
      for (var j = 0; j < busy.length; j++) { var bb = busy[j].box; if (bb && Math.abs(bb.bx + bb.bw / 2 - cx) < 420 && Math.abs(bb.by + bb.bh / 2 - cy) < 260) { near = true; break; } }
      if (near) continue;
      var pi = a.pref.indexOf(kind);
      var s = pi >= 0 ? 3 - pi * 0.6 : 0.5;
      var key = el.getAttribute('data-key');
      var fresh = key && this.revT[key] && now - this.revT[key] < 7000;
      if (fresh) s += 9;
      if (el.getAttribute('data-prio') === '1') s += 3;
      if (kind === 'point') { if (pointing) s -= 5; else if (idle) s += 5 - pIdx * 0.4; pIdx++; }
      if (this.seenT && this.seenT.get(el) && now - this.seenT.get(el) < 20000) s -= 2.5;
      s += Math.random() * 0.8;
      if (s > bestS) { bestS = s; best = { el: el, r: r, kind: kind, s: s }; }
    }
    if (!best || active >= 2 || (active >= 1 && best.s < 2.2)) { a.until = now + 700 + Math.random() * 600; return; }
    if (!this.seenT) this.seenT = new WeakMap();
    this.seenT.set(best.el, now);
    var r2 = best.r, bx = r2.left - rr.left, by = r2.top - rr.top, bw = r2.width, bh = r2.height;
    var say = (best.el.getAttribute('data-say') || best.el.textContent || '').replace(/\s+/g, ' ').trim();
    var short = function (s, n) { return s.length > n ? s.slice(0, n - 1) + '…' : s; };
    var pos = {
      point: [bx + Math.min(bw * 0.5, 320), by + bh - 4], measure: [bx + Math.min(bw * 0.4, 360), by + bh + 16], check: [bx + Math.min(bw * 0.4, 260), by + bh - 6],
      read: [bx + 18, by + bh - 2], select: [bx + bw * 0.6, by + bh - 4], type: [bx + 24, by + bh - 6]
    }[best.kind] || [bx, by];
    var dist = Math.sqrt(Math.pow(pos[0] - a.x, 2) + Math.pow(pos[1] - a.y, 2));
    var picked = best.el.getAttribute('aria-pressed') === 'true';
    var heads = { measure: 'WHAT THIS IS', read: 'WHAT THIS IS', point: 'NEXT STEP', check: 'WHY IT MATTERS', select: picked ? 'YOU PICKED' : 'IF YOU PICK THIS', type: 'TRY THIS' };
    a.el = best.el; a.kind = best.kind; a.last = best.el;
    a.box = { bx: bx, by: by, bw: bw, bh: bh };
    a.msg = best.el.getAttribute('data-tip') || ('“' + short(say, 40) + '”. Bring it to the drafting session.');
    a.head = heads[best.kind] || '';
    a.ghost = best.el.getAttribute('data-ghost') ? say : '';
    a.dimText = Math.round(bw) + 'px wide';
    a.dur = Math.max(450, Math.min(1400, dist * 0.9));
    a.x = Math.round(pos[0]); a.y = Math.round(pos[1]);
    a.ph = 'move'; a.until = now + a.dur;
  }
  tickSwarm() {
    var now = Date.now();
    var root = document.querySelector('[data-root]'); if (!root || !this.ag) return;
    var S = this.state || {};
    if (S.typing || S.calOpen || (S.inBook && (window.innerWidth || 1200) < 700)) {
      if (S.swarm && S.swarm.length) { this.ag.forEach(function (a) { a.ph = 'idle'; a.el = null; a.until = now + 1500; }); this.setState({ swarm: [], ghost: '' }); }
      return;
    }
    var rr = root.getBoundingClientRect(), vh = window.innerHeight || 800;
    for (var k = 0; k < this.ag.length; k++) {
      var a = this.ag[k];
      if (a.el && a.ph !== 'idle') { var er = a.el.getBoundingClientRect(); if (er.bottom < 40 || er.top > vh) { a.ph = 'idle'; a.el = null; a.until = now + 300; continue; } }
      if (now < a.until) continue;
      if (a.ph === 'idle') this.pickTarget(a, now, rr, vh);
      else if (a.ph === 'move') { a.ph = 'think'; a.until = now + 420; }
      else if (a.ph === 'think' && this.ag.some(function (b) { return b !== a && b.ph === 'act'; })) { a.until = now + 300; }
      else if (a.ph === 'think') { a.ph = 'act'; a.t0 = now; a.until = now + Math.min(6200, 2200 + (a.msg || '').length * 40); }
      else if (a.ph === 'act') { a.ph = 'idle'; a.el = null; a.until = now + 400 + Math.random() * 600; }
    }
    var ghost = '';
    var snap = this.ag.map(function (a) {
      var act = a.ph === 'act', el = act ? now - a.t0 : 0;
      var b = a.box || { bx: 0, by: 0, bw: 0, bh: 0 };
      var typeMs = Math.min(1400, (a.msg || '').length * 16);
      var bub = act ? a.msg.slice(0, Math.max(1, Math.floor(a.msg.length * Math.min(1, el / typeMs)))) : '';
      if (act && a.ghost) ghost = a.ghost.slice(0, Math.max(1, Math.floor(a.ghost.length * Math.min(1, el / 1600))));
      return { name: a.name, col: a.col, x: a.x, y: a.y, dur: a.dur, act: act, ph: a.ph, kind: a.kind, box: b, dimText: a.dimText, bub: bub, head: act ? a.head : '', el: el };
    });
    this.setState({ swarm: snap, ghost: ghost, rootW: Math.round(rr.width) });
  }
  calModel() {
    var self = this, S = this.state;
    var nowIst = new Date(Date.now() + (330 + new Date().getTimezoneOffset()) * 60000);
    var WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MO = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    var days = [], d = new Date(nowIst.getTime()), guard = 0;
    var minToday = nowIst.getHours() * 60 + nowIst.getMinutes() + 120;
    while (days.length < 10 && guard < 30) {
      guard++;
      var iso = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
      var isToday = guard === 1;
      if (d.getDay() !== 0 && !(isToday && minToday > 18 * 60)) days.push({ iso: iso, wd: WD[d.getDay()], day: String(d.getDate()), mon: MO[d.getMonth()], today: isToday });
      d = new Date(d.getTime() + 86400000);
    }
    var selDay = S.calDay || '', selTime = S.calTime || '';
    var dayObj = days.filter(function (x) { return x.iso === selDay; })[0];
    var slots = [];
    for (var m = 10 * 60; m <= 18 * 60; m += 30) {
      var hh = Math.floor(m / 60), mm = m % 60, label = pad(hh) + ':' + pad(mm);
      var off = !dayObj || (dayObj.today && m < minToday);
      var sel = selTime === label && !off;
      slots.push({ in: 'cal:time:' + label, label: label, off: off, pressed: sel ? 'true' : 'false', bg: sel ? '#15171C' : '#fff', fg: off ? '#8E8B80' : (sel ? '#fff' : '#15171C'), bd: off ? '#E3E1D9' : (sel ? '#15171C' : '#C9C6BB'),
        pick: function (lab) { return function () { self.setState({ calTime: lab, calErr: '' }); }; }(label) });
    }
    var ready = !!dayObj && slots.some(function (x) { return x.label === selTime && !x.off; });
    return {
      ready: ready, day: dayObj, time: selTime,
      summary: ready ? dayObj.wd + ' ' + dayObj.day + ' ' + dayObj.mon + ' · ' + selTime + ' IST · 30 min' : (dayObj ? 'Now pick a time' : 'Pick a day, then a time'),
      days: days.map(function (x) { var sel = x.iso === selDay; return { in: 'cal:day:' + x.iso, wd: x.today ? 'Today' : x.wd, day: x.day, mon: x.mon, pressed: sel ? 'true' : 'false', bg: sel ? '#15171C' : '#fff', fg: sel ? '#fff' : '#15171C', bd: sel ? '#15171C' : '#C9C6BB', pick: function () { self.setState({ calDay: x.iso, calTime: '', calErr: '' }); } }; }),
      slots: slots
    };
  }
  confirmBooking(cal, interest) {
    var self = this, S = this.state;
    if (!cal.ready || S.sending) return;
    var meeting = { date: cal.day.iso, time: cal.time, timezone: 'Asia/Kolkata', start_iso: cal.day.iso + 'T' + cal.time + ':00+05:30', duration_min: 30, label: cal.summary };
    this.setState({ sending: true, calErr: '' });
    var send = window.__fsTrack && window.__fsTrack.submit ? window.__fsTrack.submit(self.lead || {}, meeting, interest) : new Promise(function (res) { setTimeout(res, 600); });
    send.then(function () { self.setState({ sending: false, calOpen: false, sent: true, booked: cal.summary }); })
      .catch(function (err) { self.setState({ sending: false, calErr: (err && err.message) || 'Couldn’t book that slot. Please try again.' }); });
  }
  renderVals() {
    const self = this;
    const s = this.state || {};
    const orange = '#F08A4B', blue = '#2146B4';
    const slug = (t) => String(t || '').toLowerCase().replace(/[^a-z0-9₹%]+/g, '-').replace(/^-|-$/g, '');
    const BOOK = ' Book 30 minutes and we draft yours.';
    const tab = s.tab || 0;
    const prods = [
      { name: 'Gig rider loans', cond: 'If you pay riders every week', trig: 'Rider asks for a loan', tool: 'payout history', rail: 'Weekly payouts', line: 'Your riders borrow inside your app. Repaid from their weekly payouts.' },
      { name: 'Earned wage access', cond: 'If you run payroll', trig: 'Worker draws earned wages', tool: 'payroll data', rail: 'Next payroll', line: 'Your workers draw wages they have already earned. Recovered on the next payroll.' },
      { name: 'Merchant credit line', cond: 'If you settle money to merchants', trig: 'Merchant draws on the line', tool: 'settlement data', rail: 'Settlements', line: 'Your merchants draw working capital when they need it. Repaid from their settlements.' },
      { name: 'Personal loans', cond: 'If your users already trust your app', trig: 'User asks for a loan', tool: 'bureau pull', rail: 'UPI autopay', line: 'Your users borrow for what they need. Repaid by UPI autopay.' }
    ];
    const p = prods[tab];
    const pr = s.pr || {};
    const PR = [['a', 'Only lend to riders with 6+ months on the platform', 'On platform: 6+ months'], ['b', 'Cap tickets at ₹50,000 for first-time borrowers', 'First-time ticket: up to ₹50,000'], ['c', 'Send every approval to me first', 'Approval: by hand, every loan']];
    const act = PR.filter((x) => pr[x[0]]);
    const rn = (act.length + 1) + (act.length ? ' rules' : ' rule');
    p.wire = [
      { k: 'TRIGGER', t: p.trig, s: 'in your app', bc: '#E3E1D9', sh: 'none' },
      { k: 'AGENT', t: 'KYC + ' + p.tool, s: 'valent agent · example tools', bc: '#E3E1D9', sh: 'none' },
      { k: 'RULE', t: 'You decide who qualifies', s: 'by hand or by rule', bc: '#E3E1D9', sh: 'none' },
      { k: 'NBFC', t: 'Sanctions and disburses', s: 'lender of record', bc: '#E3E1D9', sh: 'none' },
      { k: 'REPAY', t: p.rail, s: 'collected on valent rails', bc: orange, sh: '0 0 0 4px rgba(240,138,75,.22)' }
    ];

    const b = s.b || { cp: true, us: true };
    const ids = ['cp', 'us', 'lc', 'rl'];
    const setB = (nb) => {
      const all2 = ids.every((k) => nb[k]);
      this.setState({ b: nb, c: 0 });
      if (all2) this.run(); else this.stop();
    };
    const all = ids.every((k) => b[k]);
    const defs = [
      ['cp', 'Cp', 'Capital', 'yours', '#8A4B2A', 'Your money. It goes out through the partner NBFC and the interest comes back to you.'],
      ['us', 'Us', 'Users', 'yours', '#0F5C63', 'The people who already trust you. That trust is the hardest part, and you have it.'],
      ['lc', 'Lc', 'Licence', 'partner NBFC', '#1F4D3A', 'You don’t need your own. A partner RBI-regulated NBFC is the lender of record. Tap to bond it in.'],
      ['rl', 'Rl', 'Rails', 'valent', '#2146B4', 'KYC, credit rules, agreements, autopay, audit: already built. ₹5,000 a month. Tap to bond it in.']
    ];
    const atoms = defs.map((d) => {
      const on = !!b[d[0]];
      return {
        sym: d[1], name: d[2], who: d[3], on: on, in: 'atom:' + d[0], tip: d[5],
        toggle: () => setB(Object.assign({}, b, { [d[0]]: !on })),
        bg: on ? d[4] : 'transparent', fg: on ? '#fff' : '#15171C', bs: on ? 'solid' : 'dashed',
        bc: on ? d[4] : '#8E8B80', sh: on ? '0 16px 34px rgba(20,25,45,.2)' : 'none', state: on ? 'BONDED' : '+ BOND'
      };
    });

    const lines = [
      ['trigger', p.trig.toLowerCase() + ', inside your app', '0.0s', blue],
      ['agent', 'thinking… verify identity, read ' + p.tool + ', check your rule', '0.4s', blue],
      ['tool', 'kyc.check → verified', '1.9s', '#5E6470'],
      ['tool', p.tool.replace(' ', '.') + ' → read', '2.6s', '#5E6470'],
      ['tool', 'rules.evaluate → qualifies under ' + rn, '2.8s', '#5E6470'],
      ['you', 'approved. your call, by hand or by rule', '', '#9A4514'],
      ['nbfc', 'sanctioned, booked, disbursed. lender of record', '', blue],
      ['rail', 'repayment set: ' + p.rail.toLowerCase(), '', blue],
      ['done', 'loan live under your brand. every step audited', '', '#9A4514']
    ];
    const cum = []; let tot = 0;
    lines.forEach((l) => { tot += l[1].length; cum.push(tot); });
    this.total = tot;
    const c = all ? (s.c === undefined ? tot : s.c) : 0;
    const done = (i) => all && c >= cum[i];
    const started = (i) => all && c > (i ? cum[i - 1] : 0);
    const log = [];
    lines.forEach((l, i) => {
      if (!started(i) && !(all && i === 0)) return;
      const from = i ? cum[i - 1] : 0;
      log.push({ k: l[0], kc: l[3], txt: l[1].slice(0, Math.max(0, c - from)), ms: done(i) ? l[2] : '', cur: !done(i) });
    });
    const finished = done(8);
    const missing = defs.filter((d) => !b[d[0]]).map((d) => d[1]).join(' + ');
    const tint = { Us: '#0F5C63', AI: '#2146B4', '?': '#4A3A8C', You: '#15171C', Lc: '#1F4D3A', Rl: '#2146B4', Cp: '#8A4B2A' };
    const nd = (sym, t, sub, first, last, atom, core, actK, tip) => {
      const st = done(last) ? 2 : started(first) ? 1 : 0;
      const hot = core && st === 2;
      return {
        sym: sym, t: t, s: sub, op: b[atom] ? '1' : '.4', ib: tint[sym], act: actK, tip: tip,
        bc: hot ? '#F08A4B' : st === 1 ? '#15171C' : st === 2 ? '#1E6B33' : '#E1DFD7',
        sh: hot ? '0 0 0 5px rgba(240,138,75,.28)' : st ? '0 0 0 4px rgba(30,107,51,.1)' : '0 2px 6px rgba(20,25,45,.07)',
        tb: st === 2 ? '#1E6B33' : st === 1 ? '#15171C' : 'transparent', tk: st === 2 ? '✓' : st === 1 ? '…' : ''
      };
    };
    const nodes = [
      nd('Us', p.trig, 'trigger · your app', 0, 0, 'us', false, 'read', 'This is your user, inside your app. They never leave you for someone else’s loan app.'),
      nd('AI', 'valent rules', 'agent · model · ' + rn, 1, 4, 'rl', false, 'read', 'valent’s agent runs KYC and your rules on every application. You never build this part.'),
      nd('?', 'Qualifies?', 'your rule', 4, 4, 'rl', false, 'check', 'Your rule decides who qualifies. Change it in plain words in the bar below. No code.'),
      nd('You', 'You approve', pr.c ? 'every loan, by hand' : 'by hand or by rule', 5, 5, 'us', false, 'point', 'It’s your money, so the last call is yours: by hand, or by rule.'),
      nd('Lc', 'NBFC books it', 'sanction + disburse', 6, 6, 'lc', false, 'read', 'A partner RBI-regulated NBFC is the lender of record. That’s why you need no licence.'),
      nd('Rl', p.rail, 'repayment rail', 7, 7, 'rl', false, 'read', 'Repayments come back on this rail, then go out again as new loans.'),
      nd('Cp', 'Loan live', 'your capital, at work', 8, 8, 'cp', true, 'point', 'The finish line. On valent it takes about a week.' + BOOK)
    ];

    const cap = s.cap || 2500000, tk = s.tk || 50000, ten = s.ten || 6, rate = s.rate || 24;
    const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
    const opts = (key, cur, list, tip) => list.map((o) => ({
      label: o[0], sel: o[1] === cur, in: 'own:' + key + ':' + slug(o[0]), tip: tip,
      pick: () => { this.revT.calc = Date.now(); this.setState({ [key]: o[1] }); },
      bg: o[1] === cur ? '#15171C' : '#fff', fg: o[1] === cur ? '#F7F6F2' : '#15171C', bc: o[1] === cur ? '#15171C' : '#C9C6BB'
    }));
    const capL = [['₹10L', 1000000], ['₹25L', 2500000], ['₹50L', 5000000], ['₹1 Cr', 10000000]];
    const tkL = [['₹25K', 25000], ['₹50K', 50000], ['₹1L', 100000]];
    const tenL = [['3 months', 3], ['6 months', 6], ['12 months', 12]];
    const rateL = [['18% p.a.', 18], ['24% p.a.', 24], ['30% p.a.', 30]];
    const lab = (list, v) => list.filter((o) => o[1] === v)[0][0];
    const loans = Math.floor(cap / tk);
    const gross = cap * rate / 100 / 12;

    const fq = s.fq === undefined ? 0 : s.fq;
    const faqs = [
      ["I don't have a licence. Is this allowed?", 'You are not the lender. A partner RBI-regulated NBFC is the lender of record: it sanctions, books and disburses every loan. valent is operated by Noxven Ventures OPC Pvt Ltd, a Lending Service Provider.'],
      ['Whose money is lent, and who keeps the interest?', 'Yours, and you. Your capital goes out through the partner NBFC. You keep the interest.'],
      ['Who decides who gets a loan?', 'You decide who qualifies: by hand on the approval desk, or by rule in the decision engine. The partner NBFC sanctions and disburses.'],
      ['Whose brand does the borrower see?', 'Yours. The borrower journey runs under your brand. Loans are sanctioned and disbursed by the partner regulated entity.'],
      ["What if a borrower doesn't repay?", 'Losses come out of your capital — you set the rules, so you set the risk.'],
      ['What does it cost?', '₹5,000 a month for the rails: KYC, credit rules and the decision engine, agreements, autopay and collections, audit, the approval desk and the borrower journey.'],
      ['How long until the first loan?', 'About a week on valent. Building the same in-house takes about six months.'],
      ['What happens in the drafting session?', '30 minutes, free. Tell us what you want to lend and to whom. We draft the loan product with you: which product, who qualifies, how much capital. You keep the written draft.']
    ].map((r, i) => ({
      q: r[0], a: r[1], open: fq === i, sign: fq === i ? '−' : '+', sc: fq === i ? orange : '#15171C', in: 'faq:' + slug(r[0]).slice(0, 40),
      toggle: () => this.setState({ fq: fq === i ? -1 : i })
    }));

    const sent = !!s.sent;
    const er = s.er || {};
    const cal = this.calModel();
    const OWN = { cap: lab(capL, cap), tkt: lab(tkL, tk), ten: lab(tenL, ten), rate: rate + '%', appr: pr.c ? 'You, every loan' : 'Rules + you' };
    const interest = {
      product_selected: p.name,
      products_seen: Object.keys(Object.assign({ 0: true }, s.seen || {})).map((k) => prods[k].name),
      own_money: OWN,
      workbench_brief: p.name,
      pieces_drafted: defs.filter((d) => b[d[0]]).map((d) => 'atom:' + d[0]).concat(act.map((x) => 'prompt:' + x[0])),
      faq_opened_last: fq >= 0 ? fq : null
    };
    const narrow = (s.rootW || 1200) < 700;
    const rootW = s.rootW || 1200;
    const swarm = (s.swarm || []).map((a) => {
      const bx = a.box, on = a.act, k = a.kind;
      const shift = !narrow && a.x > rootW - 330 ? -(a.x - (rootW - 330)) : 0;
      return {
        name: a.name, col: a.col, x: a.x + 'px', y: a.y + 'px', dur: Math.round(a.dur) + 'ms',
        box: on && k !== 'measure', bx: Math.round(bx.bx - 6) + 'px', by: Math.round(bx.by - 6) + 'px', bw: Math.round(bx.bw + 12) + 'px', bh: Math.round(bx.bh + 12) + 'px',
        bstyle: k === 'check' || k === 'select' ? 'solid' : 'dashed',
        dim: on && k === 'measure', dy: Math.round(bx.by + bx.bh + 6) + 'px', dimText: a.dimText,
        pill: a.ph !== 'idle' && !on, hasBub: on && !!a.bub, bub: a.bub, head: a.head,
        bp: narrow ? 'fixed' : 'relative', bl: narrow ? '12px' : 'auto', br: narrow ? '12px' : 'auto', bb: narrow ? '84px' : 'auto', bwid: narrow ? 'auto' : '280px', bml: shift + 'px',
        op: a.ph === 'idle' ? 0 : 1, z: on ? 29 : 27
      };
    });
    const hov = s.hov;

    return {
      p: p, atoms: atoms, nodes: nodes, log: log,
      idle: !all, idleMsg: 'waiting: bond ' + missing + ' to run this loan',
      pill: !all ? 'Waiting for ' + missing : finished ? 'Last run succeeded' : 'Running',
      pillC: !all ? '#5E6470' : '#1E6B33', pillBg: !all ? '#EFEDE6' : '#E4F4E6',
      rules: ['Who qualifies: your call'].concat(act.map((x) => x[2] + ' (example)')),
      promptTxt: s.ghost || s.last || 'Type a rule in plain words, or tap an example below',
      prompts: PR.map((x) => ({
        t: x[1], on: !!pr[x[0]], in: 'prompt:' + x[0],
        pick: () => { this.revT.prompt = Date.now(); this.setState({ pr: Object.assign({}, pr, { [x[0]]: !pr[x[0]] }), last: x[1], c: 0 }); if (all) this.run(); },
        bg: pr[x[0]] ? '#15171C' : '#fff', fg: pr[x[0]] ? '#fff' : '#15171C', bc: pr[x[0]] ? '#15171C' : '#C9C6BB'
      })),
      runNow: () => { if (all) this.run(); else this.flash('Bond ' + missing + ' first, then run.'); },
      capLab: lab(capL, cap),
      bondAll: () => setB({ cp: true, us: true, lc: true, rl: true }),
      bondNone: () => setB({}),
      locks: [
        { n: 'LOCK 01', t: "A licence you can't get.", d: 'A partner RBI-regulated NBFC is the lender of record. It books and disburses every loan.', tip: 'No licence needed on your side. The partner NBFC carries it.' + BOOK },
        { n: 'LOCK 02', t: "A lender who won't call back.", d: 'You bring the capital. Nobody has to say yes to funding you.', tip: 'It’s your own money, so there is no lender to convince.' },
        { n: 'LOCK 03', t: 'A stack that takes six months.', d: 'The rails already run. KYC, credit rules, agreements, autopay, audit. ₹5,000 a month.', tip: 'Six months of building, or one week on valent.' + BOOK }
      ],
      steps: [
        { n: '01', t: 'Pick a product', d: 'Gig rider loans, earned wage access, a merchant credit line or personal loans.', tag: 'DRAG', tip: 'Step one happens on the drafting call. Bring your users and a rough ticket size.' },
        { n: '02', t: 'Set your rules', d: 'You decide who qualifies. By hand, or by rule in the decision engine.', tag: 'SET', tip: 'Your rules, in plain words. You can approve every loan by hand to begin with.' },
        { n: '03', t: 'Bring your capital', d: 'Your money goes out through the partner NBFC, the lender of record.', tag: 'BOND', tip: 'Your capital, the NBFC’s licence. That bond is what makes it a loan product.' },
        { n: '04', t: 'Ship', d: 'KYC, agreements, autopay and the borrower journey go live under your brand.', tag: '~1 WEEK', tip: 'About a week to the first loan, under your brand.' + BOOK },
        { n: '05', t: 'Collect and relend', d: 'Repayments come back on autopay. Every step audited. Lend it again.', tag: 'REPEAT', tip: 'Repaid capital goes back to work. The same money funds more loans each year.' }
      ],
      groups: [
        { label: 'Your capital', opts: opts('cap', cap, capL, 'How much of your own money you put to work. Start small if you like.') },
        { label: 'Ticket size', opts: opts('tkt', tk, tkL, 'Smaller tickets spread your capital across more borrowers.').map((o, i) => Object.assign(o, { pick: () => { this.revT.calc = Date.now(); this.setState({ tk: tkL[i][1] }); } })) },
        { label: 'Tenure', opts: opts('ten', ten, tenL, 'Shorter tenures bring capital back sooner, so you can lend it again.') },
        { label: 'Rate you charge', opts: opts('rate', rate, rateL, 'Your rate, your call. You keep the interest.') }
      ],
      calcLine: lab(capL, cap) + ' · ' + lab(tkL, tk) + ' tickets · ' + ten + ' mo · ' + rate + '%',
      loans: String(loans), perYear: String(Math.round(loans * 12 / ten)),
      gross: inr(gross), net: inr(gross - 5000),
      tabs: prods.map((q, i) => ({
        name: q.name, sel: i === tab, in: 'product:' + slug(q.name),
        tip: q.line + ' Pick it and the workflow above rewires.',
        pick: () => { this.revT.prod = Date.now(); this.setState({ tab: i, c: 0, seen: Object.assign({}, s.seen || {}, { [i]: true }) }); if (all) this.run(); },
        bg: i === tab ? '#15171C' : '#fff', fg: i === tab ? '#F7F6F2' : '#15171C', bc: i === tab ? '#15171C' : '#C9C6BB'
      })),
      faqs: faqs, sent: sent, notSent: !sent, bookedLabel: s.booked || '',
      erName: er.name || '', erCompany: er.company || '', erEmail: er.email || '', erPhone: er.phone || '',
      submit: (e) => {
        if (e && e.preventDefault) e.preventDefault();
        const f = e && e.currentTarget, lead = {};
        try { new FormData(f).forEach((v, k) => { lead[k] = String(v).trim(); }); } catch (err) {}
        const digits = (lead.phone || '').replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');
        const errs = {};
        if (!lead.name) errs.name = 'Add your name.';
        if (!lead.company) errs.company = 'Add your company.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email || '')) errs.email = 'Add a valid work email.';
        if (digits.length !== 10) errs.phone = 'Add a 10-digit phone number.';
        if (Object.keys(errs).length) { this.setState({ er: errs }); return; }
        lead.phone = digits;
        this.lead = lead;
        try { if (window.__fsTrack) window.__fsTrack.event('form_filled', { fields: Object.keys(lead) }); } catch (err) {}
        this.setState({ er: {}, calOpen: true, calErr: '' });
      },
      calOpen: !!s.calOpen,
      calDays: cal.days, calSlots: cal.slots, calSummary: cal.summary, calNoConfirm: !cal.ready || !!s.sending,
      calConfirmLabel: s.sending ? 'Booking…' : 'Confirm booking →', calConfirmBg: cal.ready ? orange : '#E3E1D9',
      calErr: s.calErr || '', hasCalErr: !!s.calErr,
      calClose: () => { if (!this.state.sending) this.setState({ calOpen: false }); },
      calStop: (e) => { if (e && e.stopPropagation) e.stopPropagation(); },
      calConfirm: () => { this.confirmBooking(cal, interest); },
      swarm: swarm,
      hasHov: !!hov, hovX: hov ? hov.x + 'px' : '0px', hovY: hov ? hov.y + 'px' : '0px', hovMsg: hov ? hov.msg : '',
      mbarCls: s.mbar && !s.typing && !s.calOpen ? 'mbar on' : 'mbar',
      hasBanner: !!s.banner && !s.calOpen, banner: s.banner || ''
    };
  }
  render() {
    const V = this.renderVals();
    return (<div data-root={""} style={{"position": "relative", "minHeight": "100vh", "display": "flex", "flexDirection": "column", "fontFamily": "Geist, system-ui, sans-serif", "fontSize": "17px", "lineHeight": "1.55", "color": "#15171C", "backgroundColor": "#F7F6F2", "backgroundImage": "radial-gradient(rgba(20,25,45,.11) 1px, transparent 1.4px)", "backgroundSize": "24px 24px", "overflowX": "hidden"}}><div className={"nav"}><div className={"wrap"} style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "12px", "height": "60px"}}><a href={"#top"} aria-label={"valent home"} style={{"display": "flex", "alignItems": "center", "gap": "9px", "textDecoration": "none"}}><svg width={"30"} height={"30"} viewBox={"0 0 40 40"} fill={"none"} aria-hidden={"true"}><path d={"M20 8L7 30M20 8l13 22M9 29.5h22M9 33.5h22"} stroke={"#15171C"} strokeWidth={"2"}></path><rect x={"15"} y={"2"} width={"10"} height={"10"} fill={"#15171C"}></rect><rect x={"2"} y={"26"} width={"10"} height={"10"} fill={"#15171C"}></rect><rect x={"28"} y={"26"} width={"10"} height={"10"} fill={"#15171C"}></rect><circle cx={"20"} cy={"22"} r={"3.6"} fill={"#F08A4B"}></circle></svg><span style={{"font": "700 24px/1 Geist, sans-serif", "letterSpacing": "-.05em"}}>{"valent"}</span><span className={"m mu sm-hide"} style={{"marginLeft": "8px"}}>{"va·lent, adj. able to form bonds"}</span></a><a className={"cta bk"} href={"#book"} data-interest={"cta:nav"} style={{"minHeight": "44px", "padding": "0 16px", "fontSize": "14.5px"}}><span className={"sm-hide"}>{"Book a free 30-min drafting session"}</span><span className={"sm-only"}>{"Book 30 min"}</span></a></div></div><header id={"top"} className={"silk"} style={{"color": "#fff"}}><div className={"wrap"} style={{"paddingTop": "clamp(104px, 11vw, 150px)", "paddingBottom": "150px", "textAlign": "center"}}><div className={"m"} style={{"display": "inline-flex", "alignItems": "center", "gap": "9px", "padding": "7px 13px", "borderRadius": "999px", "border": "1px solid rgba(255,255,255,.55)"}}><span style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": "#F08A4B"}}></span>{"The n8n of lending, for India"}</div><h1 data-act={"read"} data-tip={"That’s the whole offer: your capital, your users, your brand. We bond in the licence and the rails."} style={{"font": "500 clamp(2.35rem, 6vw, 5.2rem)/1 Geist, sans-serif", "letterSpacing": "-.05em", "margin": "22px 0 0", "textWrap": "balance"}}>{"Lend your own money."}<br />{"Ship your own "}<span style={{"color": "#FFD3B4"}}>{"loan product."}</span></h1><p style={{"fontSize": "clamp(1.05rem, 1.4vw, 1.2rem)", "margin": "22px auto 0", "maxWidth": "33em"}}>{"Your capital goes out through a partner RBI-regulated NBFC. You decide who qualifies. valent runs the rails for ₹5,000 a month. First loan in about a week."}</p><div style={{"display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "14px", "marginTop": "30px"}}><a className={"cta"} href={"#book"} data-interest={"cta:hero"} data-act={"point"} data-prio={"1"} data-say={"book this product"} data-tip={"One click, 30 minutes, free. We draft your loan product with you and you keep the written draft."} style={{"display": "inline-flex", "alignItems": "center", "minHeight": "58px", "padding": "8px 30px", "background": "#fff", "color": "#15171C", "borderRadius": "999px", "boxShadow": "0 12px 34px rgba(10,20,70,.32)", "font": "600 17.5px/1.2 Geist, sans-serif", "textDecoration": "none"}}>{"Book a free 30-min drafting session →"}</a><span className={"m"}>{"free · 30 min · you keep the written draft"}</span></div></div></header><div className={"wrap"} style={{"position": "relative", "width": "100%", "marginTop": "-86px", "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(200px, 100%), 1fr))", "gap": "14px"}}><div className={"g"} style={{"padding": "16px 18px"}}><div className={"m mu"}>{"RAILS FEE"}</div><div style={{"font": "600 1.5rem/1.3 Geist, sans-serif", "letterSpacing": "-.03em"}}>{"₹5,000 "}<span className={"mu"} style={{"fontSize": ".6em", "fontWeight": "400", "letterSpacing": "0"}}>{"/ month"}</span></div></div><div className={"g"} style={{"padding": "16px 18px"}}><div className={"m mu"}>{"FIRST LOAN"}</div><div style={{"font": "600 1.5rem/1.3 Geist, sans-serif", "letterSpacing": "-.03em"}}>{"~1 week"}</div></div><div className={"g"} style={{"padding": "16px 18px"}}><div className={"m mu"}>{"LICENCE"}</div><div style={{"font": "600 1.05rem/1.4 Geist, sans-serif"}}>{"Partner RBI-regulated NBFC"}</div></div><div className={"g"} style={{"padding": "16px 18px"}}><div className={"m mu"}>{"CODE · CREDIT TEAM"}</div><div style={{"font": "600 1.5rem/1.3 Geist, sans-serif", "letterSpacing": "-.03em"}}>{"None"}</div></div></div><p className={"wrap mu"} data-act={"read"} data-tip={"The founder has done this before, with regulated lenders. That’s who you draft with."} style={{"width": "100%", "marginTop": "22px", "marginBottom": "64px", "textAlign": "center", "fontSize": "15px"}}>{"Built by Rahul Gonsalves, who brought six NBFCs into EV finance: about ₹35 Cr disbursed in two years."}</p><section id={"bond"} className={"sec"}><div className={"wrap"}><div className={"m mk"}>{"01 / The bond"}</div><div style={{"display": "flex", "flexWrap": "wrap", "gap": "40px 48px", "alignItems": "flex-start", "marginTop": "4px"}}><div style={{"flex": "1 1 320px", "minWidth": "0"}}><h2 className={"h2"} style={{"fontSize": "clamp(1.9rem, 3.3vw, 2.9rem)"}}>{"Four atoms make a loan product. You already hold two."}</h2><p className={"mu"} style={{"margin": "16px 0 0"}}>{"You bring the money and the users. We bond in the licence and the rails. Bond all four and the programme runs."}</p><div style={{"display": "grid", "gridTemplateColumns": "repeat(2, minmax(0, 1fr))", "gap": "12px", "marginTop": "24px"}}>{(V.atoms || []).map((a, $index) => (<React.Fragment key={$index}><button type={"button"} data-interest={a.in} data-act={"select"} data-tip={a.tip} data-say={a.name} onClick={a.toggle} aria-pressed={a.on} style={{"minHeight": "126px", "padding": "14px", "display": "flex", "flexDirection": "column", "gap": "3px", "textAlign": "left", "font": "inherit", "cursor": "pointer", "borderRadius": "18px", "background": a.bg, "color": a.fg, "border": `1.5px ${a.bs} ${a.bc}`, "boxShadow": a.sh}}><span style={{"display": "flex", "justifyContent": "space-between", "alignItems": "baseline"}}><span style={{"font": "600 2rem/1 Geist, sans-serif", "letterSpacing": "-.04em"}}>{a.sym}</span><span className={"m"} style={{"fontSize": "10.5px"}}>{a.state}</span></span><span style={{"marginTop": "auto", "font": "600 15.5px/1.2 Geist, sans-serif"}}>{a.name}</span><span className={"m"} style={{"fontSize": "11px"}}>{a.who}</span></button></React.Fragment>))}</div><div style={{"display": "flex", "flexWrap": "wrap", "gap": "10px", "marginTop": "16px"}}><button type={"button"} data-interest={"atom:bond-all"} onClick={V.bondAll} style={{"minHeight": "44px", "padding": "0 14px", "borderRadius": "999px", "background": "#fff", "border": "1px solid #C9C6BB", "color": "#15171C", "font": "500 13px Geist, sans-serif", "cursor": "pointer"}}>{"Bond all four + run"}</button><button type={"button"} data-interest={"atom:break"} onClick={V.bondNone} style={{"minHeight": "44px", "padding": "0 14px", "borderRadius": "999px", "background": "#fff", "border": "1px solid #C9C6BB", "color": "#15171C", "font": "500 13px Geist, sans-serif", "cursor": "pointer"}}>{"Break the bonds"}</button></div></div><div className={"win"} style={{"flex": "2 1 540px", "minWidth": "0", "overflow": "hidden"}}><div style={{"display": "flex", "alignItems": "center", "flexWrap": "wrap", "gap": "8px", "padding": "12px 16px", "background": "#FBFAF7", "borderBottom": "1px solid #E8E6DE", "font": "500 13px Geist, sans-serif"}}><span aria-hidden={"true"} style={{"width": "11px", "height": "11px", "borderRadius": "50%", "background": "#EC6A5E"}}></span><span aria-hidden={"true"} style={{"width": "11px", "height": "11px", "borderRadius": "50%", "background": "#F4BF4F"}}></span><span aria-hidden={"true"} style={{"width": "11px", "height": "11px", "borderRadius": "50%", "background": "#61C554"}}></span><span style={{"marginLeft": "8px"}}>{V.p.name}{" · valent"}</span><span role={"status"} style={{"marginLeft": "auto", "display": "flex", "alignItems": "center", "gap": "6px", "padding": "3px 10px", "borderRadius": "999px", "fontWeight": "600", "background": V.pillBg, "color": V.pillC}}><span style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": V.pillC}}></span>{V.pill}</span><span className={"mu"}>{"7 steps · example run"}</span></div><div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(168px, 100%), 1fr))", "gap": "14px", "padding": "20px 18px", "backgroundImage": "radial-gradient(#D9D6CC 1px, transparent 1.3px)", "backgroundSize": "20px 20px"}}>{(V.nodes || []).map((n, $index) => (<React.Fragment key={$index}><div data-act={n.act} data-tip={n.tip} data-say={n.t} data-key={"done"} style={{"position": "relative", "display": "flex", "alignItems": "center", "gap": "9px", "minHeight": "58px", "padding": "9px 11px", "borderRadius": "12px", "background": "#fff", "border": `1px solid ${n.bc}`, "boxShadow": n.sh, "opacity": n.op}}><span className={"m"} style={{"flex": "0 0 32px", "height": "32px", "display": "grid", "placeItems": "center", "borderRadius": "8px", "fontWeight": "700", "fontSize": "10.5px", "color": "#fff", "background": n.ib}}>{n.sym}</span><span style={{"minWidth": "0"}}><span style={{"display": "block", "font": "600 13.5px/1.2 Geist, sans-serif"}}>{n.t}</span><span style={{"display": "block", "font": "400 11.5px/1.3 Geist, sans-serif", "color": "#5E6470"}}>{n.s}</span></span><span className={"m"} style={{"position": "absolute", "right": "-6px", "top": "-7px", "minWidth": "18px", "height": "18px", "display": "grid", "placeItems": "center", "borderRadius": "9px", "fontSize": "10px", "fontWeight": "700", "color": "#fff", "background": n.tb}}>{n.tk}</span></div></React.Fragment>))}</div><div style={{"padding": "16px 16px 18px", "borderTop": "1px solid #E8E6DE"}}><div style={{"display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "6px"}}><span className={"m mu"}>{"RULES"}</span>{(V.rules || []).map((r, $index) => (<React.Fragment key={$index}><span style={{"padding": "3px 10px", "borderRadius": "999px", "background": "#EFEDE6", "font": "500 12.5px Geist, sans-serif"}}>{r}</span></React.Fragment>))}</div><div data-act={"type"} data-ghost={"1"} data-prio={"1"} data-key={"prompt"} data-say={"Cap tickets at ₹50,000 for first-time borrowers"} data-tip={"You change the programme by typing plain words. Tap an example below and watch the rules change."} style={{"display": "flex", "alignItems": "center", "gap": "12px", "marginTop": "12px", "padding": "7px 7px 7px 18px", "borderRadius": "999px", "background": "#fff", "border": "1px solid #DDDAD0", "boxShadow": "0 8px 24px rgba(20,25,45,.1)", "font": "500 15px/1.3 Geist, sans-serif"}}><span style={{"flex": "1", "minWidth": "0"}}>{V.promptTxt}</span><button type={"button"} data-interest={"prompt:run"} onClick={V.runNow} aria-label={"Run the workflow"} style={{"flex": "0 0 44px", "height": "44px", "border": "0", "borderRadius": "50%", "background": "#15171C", "color": "#fff", "font": "700 17px Geist, sans-serif", "cursor": "pointer"}}>{"↑"}</button></div><div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px", "marginTop": "12px"}}>{(V.prompts || []).map((q, $index) => (<React.Fragment key={$index}><button type={"button"} data-interest={q.in} onClick={q.pick} aria-pressed={q.on} style={{"minHeight": "44px", "padding": "6px 14px", "textAlign": "left", "borderRadius": "22px", "font": "500 13px/1.3 Geist, sans-serif", "cursor": "pointer", "background": q.bg, "color": q.fg, "border": `1px solid ${q.bc}`}}>{q.t}</button></React.Fragment>))}</div><div className={"mu"} style={{"marginTop": "10px", "fontSize": "13px"}}>{"Example prompts. Tap one: the rules change and the loan runs again."}</div></div><div className={"m"} aria-live={"polite"} style={{"minHeight": "236px", "padding": "14px 16px 16px", "background": "#FBFAF7", "borderTop": "1px solid #E8E6DE", "lineHeight": "1.75", "letterSpacing": ".01em"}}><div className={"mu"} style={{"display": "flex", "justifyContent": "space-between", "gap": "12px", "marginBottom": "4px"}}><span>{"RUN LOG"}</span><span>{"example run · timings illustrative"}</span></div>{(V.idle) ? (<><div className={"mu"}>{V.idleMsg}<span className={"car"} aria-hidden={"true"}></span></div></>) : null}{(V.log || []).map((l, $index) => (<React.Fragment key={$index}><div style={{"display": "grid", "gridTemplateColumns": "62px minmax(0, 1fr) auto", "gap": "10px"}}><span style={{"color": l.kc}}>{l.k}</span><span>{l.txt}{(l.cur) ? (<><span className={"car"} aria-hidden={"true"}></span></>) : null}</span><span className={"mu"}>{l.ms}</span></div></React.Fragment>))}</div></div></div><div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(200px, 100%), 1fr))", "gap": "18px", "marginTop": "44px"}}><div className={"wc"} data-act={"check"} data-tip={"Your approval desk. Every loan your rules flag waits here for your yes or no. The count is an example."} style={{"backgroundColor": "#1F4D3A", "transform": "rotate(-1.5deg)"}}>{"Approval desk"}<div className={"ip"}><b>{"3 pending"}</b>{" "}<span className={"mu"}>{"(example)"}</span><div style={{"display": "flex", "gap": "6px", "marginTop": "8px"}}><span style={{"padding": "4px 11px", "borderRadius": "999px", "background": "#15171C", "color": "#fff", "fontSize": "12px"}}>{"Approve"}</span><span style={{"padding": "4px 11px", "borderRadius": "999px", "border": "1px solid #C9C6BB", "fontSize": "12px"}}>{"Review"}</span></div></div></div><div className={"wc"} data-act={"read"} data-key={"calc"} data-tip={"Your own capital at work. Change the amount in the calculator further down."} style={{"backgroundColor": "#8A4B2A", "transform": "rotate(1deg)"}}>{"Capital deployed"}<div className={"ip"}><b style={{"fontSize": "20px"}}>{V.capLab}</b>{" "}<span className={"mu"}>{"illustrative, from the calculator"}</span><div style={{"height": "8px", "marginTop": "8px", "borderRadius": "4px", "background": "#E8E6DE"}}><div style={{"width": "72%", "height": "8px", "borderRadius": "4px", "background": "#8A4B2A"}}></div></div></div></div><div className={"wc"} style={{"backgroundColor": "#0F5C63", "transform": "rotate(-1deg)"}}>{"Collections today"}<div className={"ip"}>{"From: "}{V.p.rail}<div aria-hidden={"true"} style={{"display": "flex", "alignItems": "flex-end", "gap": "5px", "height": "34px", "marginTop": "8px"}}><i style={{"flex": "1", "height": "40%", "background": "#0F5C63", "borderRadius": "3px"}}></i><i style={{"flex": "1", "height": "65%", "background": "#0F5C63", "borderRadius": "3px"}}></i><i style={{"flex": "1", "height": "50%", "background": "#0F5C63", "borderRadius": "3px"}}></i><i style={{"flex": "1", "height": "90%", "background": "#0F5C63", "borderRadius": "3px"}}></i><i style={{"flex": "1", "height": "70%", "background": "#0F5C63", "borderRadius": "3px"}}></i></div><span className={"mu"}>{"illustrative chart"}</span></div></div><div className={"wc"} style={{"backgroundColor": "#4A3A8C", "transform": "rotate(1.5deg)"}}>{"Rules"}<div className={"ip"}>{(V.rules || []).map((r, $index) => (<React.Fragment key={$index}><div>{r}</div></React.Fragment>))}</div></div><div className={"wc"} data-act={"check"} data-tip={"The partner NBFC is the lender of record. You never hold a licence."} style={{"backgroundColor": "#8C2F39", "transform": "rotate(-1deg)"}}>{"Partner NBFC"}<div className={"ip"}>{"Lender of record. Sanctions, books and disburses every loan."}</div></div></div></div><div className={"wrap"} style={{"marginTop": "44px", "display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "12px 20px"}}><a className={"cta bk"} href={"#book"} data-interest={"cta:bond"} data-act={"point"} data-say={"book this product"} data-tip={"You’ve seen it run. The real one starts with a 30-minute draft, free."}>{"Book a free 30-min drafting session →"}</a><span className={"mu"} style={{"fontSize": "15px"}}>{"Bring your two atoms. We bond in the other two on the call."}</span></div></section><section id={"stall"} className={"sec"}><div className={"wrap"}><div className={"m mk"}>{"02 / Why lending stalls"}</div><h2 className={"h2"}>{"Every founder is sitting on a loan book they can't touch."}</h2><p className={"mu"} style={{"margin": "20px 0 0", "maxWidth": "36em", "fontSize": "1.08rem"}}>{"You know your users better than any bank. When they need money, they leave you for a loan app that knows nothing about them. Lending was locked."}</p><div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", "gap": "16px", "marginTop": "40px"}}>{(V.locks || []).map((k, $index) => (<React.Fragment key={$index}><div className={"g"} data-act={"check"} data-tip={k.tip} data-say={k.t} style={{"display": "flex", "flexDirection": "column", "gap": "14px", "padding": "22px"}}><div className={"m mu"}>{k.n}</div><div className={"mu"} style={{"font": "600 1.45rem/1.1 Geist, sans-serif", "letterSpacing": "-.03em", "textDecoration": "line-through", "textDecorationColor": "#F08A4B", "textDecorationThickness": "2px"}}>{k.t}</div><div style={{"marginTop": "auto", "paddingTop": "14px", "borderTop": "1px solid rgba(20,25,45,.12)", "fontSize": "15.5px"}}><span className={"m"} style={{"color": "#2146B4", "marginRight": "8px"}}>{"UNLOCKED"}</span>{k.d}</div></div></React.Fragment>))}</div><p style={{"margin": "44px 0 0", "font": "600 clamp(1.4rem, 2.8vw, 2.2rem)/1.1 Geist, sans-serif", "letterSpacing": "-.035em"}}>{"Stop sending your users to someone else's loan app."}</p></div><div className={"wrap"} style={{"marginTop": "44px", "display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "12px 20px"}}><a className={"cta bk"} href={"#book"} data-interest={"cta:stall"} data-act={"point"} data-say={"book this product"} data-tip={"Every lock on this list is already open on valent. Book the session and see your version."}>{"Book a free 30-min drafting session →"}</a><span className={"mu"} style={{"fontSize": "15px"}}>{"All three locks, opened in one 30-minute session."}</span></div></section><section id={"how"} className={"sec"} style={{"backgroundColor": "#EFEDE6"}}><div className={"wrap"}><div className={"m mk"}>{"03 / How it works"}</div><h2 className={"h2"}>{"Drag. Set. Bond. "}<span className={"mu"} style={{"font": "italic 400 1em 'Instrument Serif', serif", "letterSpacing": "-.02em"}}>{"First loan in a week."}</span></h2><div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(200px, 100%), 1fr))", "gap": "14px", "marginTop": "40px"}}>{(V.steps || []).map((st, $index) => (<React.Fragment key={$index}><div className={"g"} data-act={"read"} data-tip={st.tip} data-say={st.t} style={{"display": "flex", "flexDirection": "column", "padding": "18px"}}><div className={"m"} style={{"display": "flex", "justifyContent": "space-between", "color": "#2146B4"}}><span>{st.n}</span><span>{st.tag}</span></div><h3 style={{"font": "600 1.25rem/1.15 Geist, sans-serif", "letterSpacing": "-.03em", "margin": "26px 0 8px"}}>{st.t}</h3><p className={"mu"} style={{"margin": "0", "fontSize": "15px", "lineHeight": "1.5"}}>{st.d}</p></div></React.Fragment>))}</div></div><div className={"wrap"} style={{"marginTop": "44px", "display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "12px 20px"}}><a className={"cta bk"} href={"#book"} data-interest={"cta:how"} data-act={"point"} data-say={"book this product"} data-tip={"Five steps, and the first one is a 30-minute call. It’s free."}>{"Book a free 30-min drafting session →"}</a><span className={"mu"} style={{"fontSize": "15px"}}>{"Step 1 happens on the call. You keep the written draft."}</span></div></section><section id={"calc"} className={"sec"}><div className={"wrap"}><div className={"m mk"}>{"04 / Own-money calculator"}</div><h2 className={"h2"}>{"Run your own numbers."}</h2><div style={{"display": "flex", "flexWrap": "wrap", "gap": "36px 56px", "alignItems": "flex-start", "marginTop": "36px"}}><div style={{"flex": "1 1 420px", "minWidth": "0", "display": "grid", "gap": "24px"}}>{(V.groups || []).map((gr, $index) => (<React.Fragment key={$index}><fieldset style={{"border": "0", "padding": "0", "margin": "0"}}><legend className={"m mu"} style={{"padding": "0", "marginBottom": "10px", "textTransform": "uppercase"}}>{gr.label}</legend><div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>{(gr.opts || []).map((o, $index) => (<React.Fragment key={$index}><button type={"button"} data-interest={o.in} data-act={"select"} data-tip={o.tip} data-say={o.label} onClick={o.pick} aria-pressed={o.sel} style={{"minHeight": "46px", "minWidth": "88px", "padding": "0 16px", "borderRadius": "999px", "font": "600 16px Geist, sans-serif", "cursor": "pointer", "border": `1px solid ${o.bc}`, "background": o.bg, "color": o.fg}}>{o.label}</button></React.Fragment>))}</div></fieldset></React.Fragment>))}</div><div style={{"flex": "1 1 400px", "minWidth": "0"}}><div className={"g silk dk"} role={"status"} data-act={"measure"} data-key={"calc"} data-tip={"Illustrative maths on your own numbers: interest in, ₹5,000 rails fee out. Bring these to the drafting session."} style={{"padding": "26px"}}><div className={"m"} style={{"display": "flex", "justifyContent": "space-between", "flexWrap": "wrap", "gap": "6px 12px"}}><span style={{"border": "1px solid #FFD3B4", "color": "#FFD3B4", "padding": "1px 8px", "borderRadius": "999px"}}>{"ILLUSTRATIVE"}</span><span className={"mu"}>{V.calcLine}</span></div><div style={{"display": "grid", "gridTemplateColumns": "repeat(2, minmax(0, 1fr))", "gap": "18px", "marginTop": "22px"}}><div><div style={{"font": "700 clamp(2.8rem, 5.6vw, 4.6rem)/.9 Geist, sans-serif", "letterSpacing": "-.055em"}}>{V.loans}</div><div className={"m mu"} style={{"marginTop": "8px"}}>{"loans funded at once"}</div></div><div><div style={{"font": "700 clamp(2.8rem, 5.6vw, 4.6rem)/.9 Geist, sans-serif", "letterSpacing": "-.055em"}}>{V.perYear}</div><div className={"m mu"} style={{"marginTop": "8px"}}>{"loans a year, if repaid capital is lent again"}</div></div></div><div className={"m"} style={{"display": "grid", "gap": "9px", "marginTop": "22px", "paddingTop": "16px", "borderTop": "1px solid rgba(20,25,45,.14)", "fontSize": "14px"}}><div style={{"display": "flex", "justifyContent": "space-between", "gap": "12px"}}><span className={"mu"}>{"Indicative interest / month"}</span><span>{V.gross}</span></div><div style={{"display": "flex", "justifyContent": "space-between", "gap": "12px"}}><span className={"mu"}>{"valent rails"}</span><span>{"− ₹5,000"}</span></div><div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "flexWrap": "wrap", "gap": "8px 12px", "paddingTop": "12px", "borderTop": "1px solid rgba(20,25,45,.14)", "font": "600 1.05rem Geist, sans-serif", "letterSpacing": "0"}}><span>{"Indicative net / month"}</span><span style={{"background": "#F08A4B", "color": "#1A1206", "padding": "2px 14px", "borderRadius": "999px", "fontSize": "clamp(1.4rem, 2.8vw, 2rem)", "letterSpacing": "-.03em"}}>{V.net}</span></div></div></div><p className={"mu"} style={{"margin": "18px 0 0", "fontSize": "13.5px", "lineHeight": "1.5"}}>{"Illustrative only. Simple interest on fully deployed capital, before defaults, charges and taxes. Not a projection, a return promise or an offer of credit."}</p></div></div></div><div className={"wrap"} style={{"marginTop": "44px", "display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "12px 20px"}}><a className={"cta bk"} href={"#book"} data-interest={"cta:calc"} data-act={"point"} data-say={"book this product"} data-tip={"These are your numbers. Bring them to the session and we draft around them."}>{"Book a free 30-min drafting session →"}</a><span className={"mu"} style={{"fontSize": "15px"}}>{"Bring these numbers. We draft the programme around them."}</span></div></section><section id={"week"} className={"sec"} style={{"backgroundColor": "#EFEDE6"}}><div className={"wrap"}><div className={"m mk"}>{"05 / Time to first loan"}</div><h2 className={"h2"} style={{"maxWidth": "15em"}}>{"Six months of building, or one week on valent."}</h2><div style={{"marginTop": "42px"}}><div className={"m mu"} style={{"display": "flex", "justifyContent": "space-between", "flexWrap": "wrap", "gap": "4px 12px"}}><span>{"BUILD IT IN-HOUSE"}</span><span>{"about 6 months · 26 weeks"}</span></div><div aria-hidden={"true"} style={{"height": "56px", "marginTop": "10px", "borderRadius": "10px", "border": "1px solid rgba(20,25,45,.25)", "backgroundImage": "linear-gradient(90deg, rgba(20,25,45,.3) 1px, transparent 1px), repeating-linear-gradient(135deg, rgba(20,25,45,.07) 0 6px, transparent 6px 14px)", "backgroundSize": "calc(100% / 26) 100%, auto"}}></div><p className={"mu"} style={{"margin": "12px 0 0", "maxWidth": "46em", "fontSize": "15.5px"}}>{"Get a licence, or wait on a lender who won't call back. Hire a credit team. Build KYC, a rule engine, agreements, autopay and audit. Then lend."}</p></div><div style={{"marginTop": "34px"}}><div className={"m"} style={{"display": "flex", "justifyContent": "space-between", "flexWrap": "wrap", "gap": "4px 12px", "color": "#9A4514"}}><span>{"ON VALENT"}</span><span>{"about 1 week"}</span></div><div style={{"display": "flex", "alignItems": "center", "gap": "18px", "marginTop": "10px"}}><div aria-hidden={"true"} style={{"flex": "0 0 max(3.85%, 40px)", "height": "56px", "borderRadius": "10px", "background": "#F08A4B", "boxShadow": "0 0 34px rgba(240,138,75,.7)"}}></div><div style={{"font": "600 clamp(1.3rem, 2.6vw, 2.1rem)/1.1 Geist, sans-serif", "letterSpacing": "-.035em"}}>{"First loan out."}</div></div><p className={"mu"} style={{"margin": "12px 0 0", "maxWidth": "46em", "fontSize": "15.5px"}}>{"The partner NBFC is bonded in. You set the rules. The rails already run. ₹5,000 a month."}</p></div></div><div className={"wrap"} style={{"marginTop": "44px", "display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "12px 20px"}}><a className={"cta bk"} href={"#book"} data-interest={"cta:week"} data-act={"point"} data-say={"book this product"} data-tip={"Six months, or one week. The week starts with this call."}>{"Book a free 30-min drafting session →"}</a><span className={"mu"} style={{"fontSize": "15px"}}>{"Start the one week now."}</span></div></section><section id={"products"} className={"sec"}><div className={"wrap"}><div className={"m mk"}>{"06 / Products"}</div><h2 className={"h2"}>{"Pick what your users need. The workflow rewires."}</h2><div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px", "marginTop": "30px"}}>{(V.tabs || []).map((tb, $index) => (<React.Fragment key={$index}><button type={"button"} data-interest={tb.in} data-act={"select"} data-tip={tb.tip} data-say={tb.name} onClick={tb.pick} aria-pressed={tb.sel} style={{"minHeight": "46px", "padding": "0 18px", "borderRadius": "999px", "font": "600 15.5px Geist, sans-serif", "cursor": "pointer", "border": `1px solid ${tb.bc}`, "background": tb.bg, "color": tb.fg}}>{tb.name}</button></React.Fragment>))}</div><div className={"g"} style={{"marginTop": "16px", "padding": "clamp(20px, 3vw, 32px)"}}><div style={{"display": "flex", "flexWrap": "wrap", "gap": "24px 56px", "alignItems": "flex-end"}}><div style={{"flex": "1 1 380px", "minWidth": "0"}}><div className={"m"} style={{"color": "#2146B4", "textTransform": "uppercase"}}>{V.p.cond}</div><h3 style={{"font": "700 clamp(1.8rem, 3.4vw, 2.8rem)/1 Geist, sans-serif", "letterSpacing": "-.045em", "margin": "12px 0 0"}}>{V.p.name}</h3><p className={"mu"} style={{"margin": "12px 0 0", "maxWidth": "28em", "fontSize": "1.08rem"}}>{V.p.line}</p></div><div className={"m"} style={{"flex": "1 1 320px", "minWidth": "0", "display": "grid", "gridTemplateColumns": "repeat(2, minmax(0, 1fr))", "gap": "12px 20px"}}><div><div className={"mu"}>{"WHO QUALIFIES"}</div><div style={{"font": "600 1rem Geist, sans-serif", "letterSpacing": "0"}}>{"You decide"}</div></div><div><div className={"mu"}>{"REPAID FROM"}</div><div style={{"font": "600 1rem Geist, sans-serif", "letterSpacing": "0"}}>{V.p.rail}</div></div><div><div className={"mu"}>{"LENDER OF RECORD"}</div><div style={{"font": "600 1rem Geist, sans-serif", "letterSpacing": "0"}}>{"Partner NBFC"}</div></div><div><div className={"mu"}>{"BRAND"}</div><div style={{"font": "600 1rem Geist, sans-serif", "letterSpacing": "0"}}>{"Yours"}</div></div></div></div><div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(170px, 100%), 1fr))", "gap": "10px", "marginTop": "28px", "paddingTop": "24px", "borderTop": "1px solid rgba(20,25,45,.12)"}}>{(V.p.wire || []).map((w, $index) => (<React.Fragment key={$index}><div style={{"padding": "12px 13px", "borderRadius": "13px", "background": "#fff", "border": `1px solid ${w.bc}`, "boxShadow": w.sh}}><div className={"m"} style={{"display": "flex", "justifyContent": "space-between", "fontSize": "10.5px", "color": "#2146B4"}}><span>{w.k}</span><span aria-hidden={"true"}>{"→"}</span></div><div style={{"font": "600 14.5px/1.25 Geist, sans-serif", "marginTop": "8px"}}>{w.t}</div><div className={"m mu"} style={{"fontSize": "10.5px", "letterSpacing": ".02em", "marginTop": "3px"}}>{w.s}</div></div></React.Fragment>))}</div></div></div><div className={"wrap"} style={{"marginTop": "44px", "display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "12px 20px"}}><a className={"cta bk"} href={"#book"} data-interest={"cta:products"} data-act={"point"} data-say={"book this product"} data-tip={"Picked your product? Draft it with us in 30 minutes."}>{"Book a free 30-min drafting session →"}</a><span className={"mu"} style={{"fontSize": "15px"}}>{"We draft "}{V.p.name}{" with you, live on the call."}</span></div></section><section id={"founder"} className={"sec"} style={{"backgroundColor": "#EFEDE6"}}><div className={"wrap"}><div className={"m mk"}>{"07 / From the founder"}</div><div style={{"display": "flex", "flexWrap": "wrap", "gap": "36px 56px", "alignItems": "center", "marginTop": "6px"}}><h2 className={"h2"} style={{"flex": "1 1 420px", "minWidth": "0"}}>{"You already have the hardest part: the trust."}</h2><div className={"g"} style={{"flex": "1 1 440px", "minWidth": "0", "padding": "clamp(22px, 3vw, 32px)"}}><p style={{"margin": "0", "fontSize": "1.08rem"}}>{"I brought six NBFCs into EV finance. About ₹35 Cr disbursed in two years. What I took from it: the founder who has the users should own the loan product."}</p><p className={"mu"} style={{"margin": "14px 0 0", "fontSize": "1.08rem"}}>{"So we built valent. You bring the money and the users. We bond in the licence and the rails. First loan in a week."}</p><div style={{"display": "flex", "alignItems": "center", "gap": "14px", "marginTop": "22px"}}><div aria-hidden={"true"} style={{"flex": "0 0 60px", "height": "60px", "display": "grid", "placeItems": "center", "borderRadius": "50%", "background": "#15171C", "color": "#F7F6F2", "font": "600 20px Geist, sans-serif", "letterSpacing": "-.02em"}}>{"RG"}</div><div><div style={{"font": "600 1.05rem/1.2 Geist, sans-serif"}}>{"Rahul Gonsalves"}</div><div className={"m mu"}>{"founder, valent"}</div></div></div></div></div></div><div className={"wrap"} style={{"marginTop": "44px", "display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "12px 20px"}}><a className={"cta bk"} href={"#book"} data-interest={"cta:founder"} data-act={"point"} data-say={"book this product"} data-tip={"Talk it through with the people who built the rails."}>{"Book a free 30-min drafting session →"}</a><span className={"mu"} style={{"fontSize": "15px"}}>{"Draft yours with the team that built it."}</span></div></section><section id={"faq"} className={"sec"}><div className={"wrap"} style={{"display": "flex", "flexWrap": "wrap", "gap": "28px 56px", "alignItems": "flex-start"}}><div style={{"flex": "1 1 300px", "minWidth": "0"}}><div className={"m mk"}>{"08 / Questions"}</div><h2 className={"h2"}>{"Straight answers."}</h2></div><div style={{"flex": "2 1 520px", "minWidth": "0", "borderTop": "1px solid rgba(20,25,45,.16)"}}>{(V.faqs || []).map((f, $index) => (<React.Fragment key={$index}><div style={{"borderBottom": "1px solid rgba(20,25,45,.16)"}}><button type={"button"} data-interest={f.in} data-act={"read"} data-tip={"Founders ask this a lot. Open it for the short answer, or ask it on the call."} data-say={f.q} onClick={f.toggle} aria-expanded={f.open} style={{"width": "100%", "minHeight": "60px", "padding": "14px 0", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "background": "transparent", "border": "0", "color": "#15171C", "textAlign": "left", "font": "600 1.1rem/1.25 Geist, sans-serif", "cursor": "pointer"}}><span>{f.q}</span><span className={"m"} aria-hidden={"true"} style={{"flex": "0 0 28px", "height": "28px", "display": "grid", "placeItems": "center", "borderRadius": "50%", "border": "1px solid rgba(20,25,45,.3)", "fontSize": "15px", "color": f.sc}}>{f.sign}</span></button>{(f.open) ? (<><p className={"mu"} style={{"margin": "0", "padding": "0 44px 20px 0", "maxWidth": "44em"}}>{f.a}</p></>) : null}</div></React.Fragment>))}</div></div><div className={"wrap"} style={{"marginTop": "44px", "display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "12px 20px"}}><a className={"cta bk"} href={"#book"} data-interest={"cta:faq"} data-act={"point"} data-say={"book this product"} data-tip={"Any question left is a good reason to book. It’s free and 30 minutes."}>{"Book a free 30-min drafting session →"}</a><span className={"mu"} style={{"fontSize": "15px"}}>{"Still unsure? Ask it on the call. It’s free."}</span></div></section><section id={"book"} className={"sec silk dk"}><div className={"wrap"} style={{"display": "flex", "flexWrap": "wrap", "gap": "36px 56px", "alignItems": "flex-start"}}><div style={{"flex": "1 1 400px", "minWidth": "0"}}><div className={"m mk"}>{"09 / Book the session"}</div><h2 className={"h2"} style={{"fontSize": "clamp(2.3rem, 4.8vw, 4.2rem)"}}>{"Lend like a lender. Ship like a founder."}</h2><p style={{"margin": "20px 0 0", "maxWidth": "28em", "fontSize": "1.08rem"}}>{"Tell us what you want to lend and to whom. In 30 minutes we draft your loan product with you: which product, who qualifies, how much capital."}</p><ul style={{"margin": "22px 0 0", "padding": "0", "listStyle": "none", "display": "grid", "gap": "10px", "font": "500 1.02rem/1.4 Geist, sans-serif"}}><li style={{"display": "flex", "gap": "10px"}}><span aria-hidden={"true"} style={{"color": "#FFD3B4"}}>{"✓"}</span>{"Free. 30 minutes. No commitment."}</li><li style={{"display": "flex", "gap": "10px"}}><span aria-hidden={"true"} style={{"color": "#FFD3B4"}}>{"✓"}</span>{"You keep the written draft."}</li><li style={{"display": "flex", "gap": "10px"}}><span aria-hidden={"true"} style={{"color": "#FFD3B4"}}>{"✓"}</span>{"First loan in about a week, for ₹5,000 a month."}</li></ul><p className={"m"} style={{"margin": "26px 0 0", "lineHeight": "1.7"}}>{"Rahul Gonsalves · six NBFCs into EV finance"}<br />{"about ₹35 Cr disbursed in two years"}</p></div><div className={"g"} style={{"flex": "1 1 460px", "minWidth": "0", "padding": "clamp(20px, 3vw, 30px)"}}>{(V.notSent) ? (<><form onSubmit={V.submit} style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(200px, 100%), 1fr))", "gap": "14px 16px", "margin": "0"}}><div style={{"gridColumn": "1 / -1", "font": "600 1.35rem/1.2 Geist, sans-serif", "letterSpacing": "-.03em"}}>{"Book a free 30-min drafting session"}</div><div><label htmlFor={"f-name"} className={"m mu"} style={{"display": "block", "marginBottom": "6px"}}>{"YOUR NAME"}</label><input id={"f-name"} name={"name"} type={"text"} data-act={"type"} data-say={"your name"} data-tip={"Just your name. We use it only to set up your call."} style={{"width": "100%", "minHeight": "48px", "padding": "10px 12px", "background": "#fff", "color": "#15171C", "border": "1px solid #A9A69B", "borderRadius": "10px", "font": "500 16px Geist, sans-serif"}} /><span role={"alert"} className={"er"}>{V.erName}</span></div><div><label htmlFor={"f-company"} className={"m mu"} style={{"display": "block", "marginBottom": "6px"}}>{"COMPANY"}</label><input id={"f-company"} name={"company"} type={"text"} style={{"width": "100%", "minHeight": "48px", "padding": "10px 12px", "background": "#fff", "color": "#15171C", "border": "1px solid #A9A69B", "borderRadius": "10px", "font": "500 16px Geist, sans-serif"}} /><span role={"alert"} className={"er"}>{V.erCompany}</span></div><div style={{"gridColumn": "1 / -1"}}><label htmlFor={"f-brief"} className={"m mu"} style={{"display": "block", "marginBottom": "6px"}}>{"WHAT DO YOU WANT TO LEND, AND TO WHOM?"}</label><input id={"f-brief"} name={"brief"} type={"text"} data-act={"type"} data-say={"₹50,000 loans to our riders"} data-tip={"One line is enough: what you lend, and to whom."} placeholder={"e.g. ₹50,000 loans to our riders"} style={{"width": "100%", "minHeight": "48px", "padding": "10px 12px", "background": "#fff", "color": "#15171C", "border": "1px solid #A9A69B", "borderRadius": "10px", "font": "500 16px Geist, sans-serif"}} /></div><div><label htmlFor={"f-email"} className={"m mu"} style={{"display": "block", "marginBottom": "6px"}}>{"WORK EMAIL"}</label><input id={"f-email"} name={"email"} type={"email"} style={{"width": "100%", "minHeight": "48px", "padding": "10px 12px", "background": "#fff", "color": "#15171C", "border": "1px solid #A9A69B", "borderRadius": "10px", "font": "500 16px Geist, sans-serif"}} /><span role={"alert"} className={"er"}>{V.erEmail}</span></div><div><label htmlFor={"f-phone"} className={"m mu"} style={{"display": "block", "marginBottom": "6px"}}>{"PHONE"}</label><input id={"f-phone"} name={"phone"} type={"tel"} style={{"width": "100%", "minHeight": "48px", "padding": "10px 12px", "background": "#fff", "color": "#15171C", "border": "1px solid #A9A69B", "borderRadius": "10px", "font": "500 16px Geist, sans-serif"}} /><span role={"alert"} className={"er"}>{V.erPhone}</span></div><div style={{"gridColumn": "1 / -1", "display": "grid", "gap": "10px", "marginTop": "4px"}}><button type={"submit"} className={"cta"} data-interest={"cta:pick-slot"} style={{"minHeight": "58px", "padding": "8px 26px", "background": "#F08A4B", "color": "#1A1206", "border": "0", "borderRadius": "999px", "boxShadow": "0 10px 28px rgba(240,138,75,.4)", "font": "600 17.5px Geist, sans-serif", "cursor": "pointer"}}>{"Pick my 30-min slot →"}</button><div className={"mu"} style={{"textAlign": "center", "fontSize": "13.5px"}}>{"free · 30 min · you keep the written draft · invite lands in your inbox"}</div></div></form></>) : null}{(V.sent) ? (<><div role={"status"} style={{"padding": "12px 4px"}}><div className={"m"} style={{"display": "inline-flex", "alignItems": "center", "gap": "8px", "padding": "3px 10px", "borderRadius": "999px", "background": "#E4F4E6", "color": "#1E6B33"}}>{"BOOKED"}</div><h3 style={{"font": "600 clamp(1.8rem, 3vw, 2.4rem)/1.05 Geist, sans-serif", "letterSpacing": "-.04em", "margin": "14px 0 0"}}>{"Invite on its way."}</h3><p style={{"margin": "12px 0 0", "font": "600 1.08rem Geist, sans-serif", "color": "#2146B4"}}>{V.bookedLabel}</p><p className={"mu"} style={{"margin": "8px 0 0"}}>{"A calendar invite is on its way to your email. Bring your users and your numbers."}</p></div></>) : null}</div></div></section><footer style={{"padding": "40px 0 34px", "borderTop": "1px solid rgba(20,25,45,.1)", "background": "#EFEDE6"}}><div className={"wrap"} style={{"display": "flex", "flexWrap": "wrap", "gap": "20px 56px", "justifyContent": "space-between"}}><div style={{"flex": "1 1 260px", "minWidth": "0"}}><span style={{"font": "700 22px/1 Geist, sans-serif", "letterSpacing": "-.05em"}}>{"valent"}</span><p className={"m mu"} style={{"margin": "10px 0 0"}}>{"va·lent, adj., chemistry: able to form bonds."}</p></div><div className={"mu"} style={{"flex": "2 1 420px", "minWidth": "0", "fontSize": "14px", "lineHeight": "1.6"}}><p style={{"margin": "0", "maxWidth": "48em"}}>{"valent is operated by Noxven Ventures OPC Pvt Ltd, a Lending Service Provider, Bengaluru. Loans are sanctioned and disbursed by partner regulated entities."}</p><p className={"m"} style={{"margin": "10px 0 0", "fontSize": "11.5px"}}><a href={"#privacy"}>{"Privacy"}</a>{" · "}<a href={"#terms"}>{"Terms"}</a>{" · "}<a href={"#grievance"}>{"Grievance redressal"}</a>{" · © 2026 Noxven Ventures OPC Pvt Ltd"}</p></div></div></footer><div style={{"flex": "1 0 auto", "minHeight": "250px", "display": "flex", "flexDirection": "column", "alignItems": "center", "justifyContent": "center", "gap": "20px", "overflow": "hidden", "background": "#EFEDE6", "backgroundImage": "radial-gradient(ellipse 50% 90% at 50% 100%, rgba(33,70,180,.16), transparent 70%)"}}><div className={"ow"} aria-hidden={"true"} style={{"font": "700 clamp(5rem, 18vw, 15rem)/.8 Geist, sans-serif", "letterSpacing": "-.07em"}}>{"valent"}</div><div className={"m mu"} style={{"textAlign": "center", "padding": "0 20px"}}>{"Drag. Set. Bond. First loan in a week."}</div></div>{(V.calOpen) ? (<><div role={"dialog"} aria-modal={"true"} aria-labelledby={"cal-title"} onClick={V.calClose} style={{"position": "fixed", "inset": "0", "zIndex": "70", "background": "rgba(15,20,40,.55)", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "16px"}}><div className={"g"} onClick={V.calStop} style={{"width": "100%", "maxWidth": "760px", "maxHeight": "92vh", "overflow": "auto", "padding": "clamp(18px, 3vw, 28px)", "borderRadius": "20px", "boxShadow": "0 40px 90px rgba(10,15,40,.4)"}}><div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "flex-start", "gap": "16px"}}><div><div className={"m"} style={{"color": "#2146B4"}}>{"PICK A SLOT · 30 MIN · IST"}</div><h3 id={"cal-title"} style={{"font": "600 clamp(1.5rem, 3vw, 1.9rem)/1.1 Geist, sans-serif", "letterSpacing": "-.035em", "margin": "8px 0 0"}}>{"When should we draft it with you?"}</h3></div><button type={"button"} onClick={V.calClose} aria-label={"Close"} style={{"flex": "none", "width": "44px", "height": "44px", "border": "1px solid #C9C6BB", "borderRadius": "50%", "background": "#fff", "font": "600 20px Geist, sans-serif", "color": "#15171C", "cursor": "pointer"}}>{"×"}</button></div><div className={"m mu"} style={{"marginTop": "20px"}}>{"01 · DAY"}</div><div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fill, minmax(76px, 1fr))", "gap": "8px", "marginTop": "8px"}}>{(V.calDays || []).map((d, $index) => (<React.Fragment key={$index}><button type={"button"} data-interest={d.in} onClick={d.pick} aria-pressed={d.pressed} style={{"minHeight": "70px", "border": `1px solid ${d.bd}`, "borderRadius": "14px", "background": d.bg, "color": d.fg, "cursor": "pointer", "display": "flex", "flexDirection": "column", "alignItems": "center", "justifyContent": "center", "gap": "2px"}}><span className={"m"} style={{"fontSize": "10.5px"}}>{d.wd}</span><span style={{"font": "600 22px/1 Geist, sans-serif"}}>{d.day}</span><span className={"m"} style={{"fontSize": "10.5px"}}>{d.mon}</span></button></React.Fragment>))}</div><div className={"m mu"} style={{"marginTop": "18px"}}>{"02 · TIME"}</div><div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fill, minmax(74px, 1fr))", "gap": "8px", "marginTop": "8px"}}>{(V.calSlots || []).map((t, $index) => (<React.Fragment key={$index}><button type={"button"} data-interest={t.in} onClick={t.pick} disabled={t.off} aria-pressed={t.pressed} style={{"minHeight": "44px", "border": `1px solid ${t.bd}`, "borderRadius": "999px", "background": t.bg, "color": t.fg, "font": "500 13px 'Geist Mono', monospace", "cursor": "pointer"}}>{t.label}</button></React.Fragment>))}</div><div style={{"marginTop": "20px", "paddingTop": "16px", "borderTop": "1px solid #E3E1D9", "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "center", "gap": "14px"}}><div style={{"font": "600 15px Geist, sans-serif"}}>{V.calSummary}</div><button type={"button"} data-interest={"cta:confirm-booking"} onClick={V.calConfirm} disabled={V.calNoConfirm} style={{"minHeight": "54px", "padding": "0 26px", "border": "0", "borderRadius": "999px", "background": V.calConfirmBg, "color": "#1A1206", "font": "600 16.5px Geist, sans-serif", "cursor": "pointer"}}>{V.calConfirmLabel}</button></div>{(V.hasCalErr) ? (<><p role={"alert"} style={{"margin": "12px 0 0", "font": "600 13.5px Geist, sans-serif", "color": "#A32014"}}>{V.calErr}</p></>) : null}</div></div></>) : null}{(V.swarm || []).map((a, $index) => (<React.Fragment key={$index}>{(a.box) ? (<><div className={"abox"} aria-hidden={"true"} style={{"position": "absolute", "left": a.bx, "top": a.by, "width": a.bw, "height": a.bh, "border": `1.5px ${a.bstyle} ${a.col}`, "borderRadius": "16px", "zIndex": "24", "pointerEvents": "none"}}></div></>) : null}{(a.dim) ? (<><div className={"abox"} aria-hidden={"true"} style={{"position": "absolute", "left": a.bx, "top": a.dy, "width": a.bw, "height": "22px", "zIndex": "24", "pointerEvents": "none"}}><span style={{"position": "absolute", "left": "0", "right": "0", "top": "10px", "height": "1.5px", "background": a.col}}></span><span style={{"position": "absolute", "left": "0", "top": "4px", "width": "1.5px", "height": "14px", "background": a.col}}></span><span style={{"position": "absolute", "right": "0", "top": "4px", "width": "1.5px", "height": "14px", "background": a.col}}></span><span className={"achip"} style={{"position": "absolute", "left": "50%", "top": "0", "transform": "translateX(-50%)", "background": a.col}}>{a.dimText}</span></div></>) : null}<div className={"sw"} aria-hidden={"true"} style={{"position": "absolute", "left": a.x, "top": a.y, "opacity": a.op, "transitionDuration": `${a.dur}, ${a.dur}, .3s`, "zIndex": a.z, "pointerEvents": "none"}}><svg width={"20"} height={"20"} viewBox={"0 0 24 24"} style={{"display": "block", "filter": "drop-shadow(0 3px 5px rgba(20,25,45,.3))"}}><path d={"M4 2l16 9-7 2-3 7z"} fill={a.col} stroke={"#fff"} strokeWidth={"1.8"} strokeLinejoin={"round"}></path></svg><div style={{"margin": "0 0 0 14px", "display": "flex", "flexDirection": "column", "alignItems": "flex-start", "gap": "4px"}}>{(a.pill) ? (<><span className={"achip"} style={{"background": a.col}}>{a.name}</span></>) : null}{(a.hasBub) ? (<><span className={"abub"} style={{"position": a.bp, "left": a.bl, "right": a.br, "bottom": a.bb, "width": a.bwid, "marginLeft": a.bml}}><span style={{"display": "flex", "justifyContent": "space-between", "gap": "10px", "marginBottom": "5px", "font": "600 10.5px 'Geist Mono', monospace", "letterSpacing": ".06em"}}><span style={{"color": a.col}}>{a.head}</span><span style={{"display": "inline-flex", "alignItems": "center", "gap": "5px", "color": "#5E6470"}}><i style={{"width": "7px", "height": "7px", "borderRadius": "50%", "background": a.col}}></i>{a.name}</span></span>{a.bub}</span></>) : null}</div></div></React.Fragment>))}{(V.hasHov) ? (<><span className={"abub"} aria-hidden={"true"} style={{"position": "absolute", "left": V.hovX, "top": V.hovY, "width": "280px", "zIndex": "29", "pointerEvents": "none"}}>{V.hovMsg}</span></>) : null}{(V.hasBanner) ? (<><div className={"ban"} role={"status"}><span style={{"width": "8px", "height": "8px", "flex": "none", "borderRadius": "50%", "background": "#F08A4B"}}></span><span>{V.banner}</span><a href={"#book"} data-interest={"cta:banner"} style={{"flex": "none", "fontWeight": "600", "color": "#fff"}}>{"Book 30 min →"}</a></div></>) : null}<div className={V.mbarCls}><a className={"cta"} href={"#book"} data-interest={"cta:sticky-mobile"} style={{"display": "flex", "alignItems": "center", "justifyContent": "center", "minHeight": "50px", "background": "#F08A4B", "color": "#1A1206", "borderRadius": "999px", "font": "600 16px Geist, sans-serif", "textDecoration": "none"}}>{"Book a free 30-min drafting session →"}</a></div></div>);
  }
}
