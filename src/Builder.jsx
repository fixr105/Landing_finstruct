// GENERATED from Builder.dc.html by tools/dc2jsx.py. Edit the .dc.html source, then re-run.
import React from 'react';


export default class Builder extends React.Component {
  constructor(props) {
    super(props);
    this.state = { prod: 0, sel: 'decision', off: {}, ticket: 50000, tenure: 12, rate: 24, minScore: 700, months: 1, kyc: 0, pan: true, fields: { name: true, phone: true, pan: true, bank: true, pid: true }, decision: 0, esign: true, estamp: true, payTo: 0, repay: 0, test: -1, log: [], shipped: false };
  }
  componentDidMount() {
    try {
      var q = new URLSearchParams(window.location.search).get('product');
      var idx = ['riders', 'payroll', 'merchants', 'micro'].indexOf(q);
      var T = [[50000, 12, 0], [25000, 30, 1], [200000, 12, 2], [15000, 6, 3]];
      if (idx > 0) this.setState({ prod: idx, ticket: T[idx][0], tenure: T[idx][1], repay: T[idx][2] });
    } catch (e) {}
  }
  componentWillUnmount() { if (this.iv) clearInterval(this.iv); if (this.st) clearTimeout(this.st); }
  renderVals() {
    var self = this, S = this.state;
    var set = function (o) { return function () { self.setState(o); }; };
    var inr = function (n) { return '₹' + Math.round(n).toLocaleString('en-IN'); };
    var PRODS = [
      { label: 'GIG RIDER', code: 'P_01 · GIG', name: 'Gig rider loans', ticket: 50000, tStep: 5000, tenure: 12, unit: 'months', nStep: 1, nMax: 24, repay: 0, data: 'Payout check', dataDesc: 'Pull each rider’s earnings and trip history from your platform.' },
      { label: 'EWA', code: 'P_02 · EWA', name: 'Earned wage access', ticket: 25000, tStep: 5000, tenure: 30, unit: 'days', nStep: 5, nMax: 60, repay: 1, data: 'Employer check', dataDesc: 'Confirm employment and salary already earned this cycle.' },
      { label: 'MERCHANTS', code: 'P_03 · MERCHANTS', name: 'Merchant credit line', ticket: 200000, tStep: 25000, tenure: 12, unit: 'months', nStep: 1, nMax: 24, repay: 2, data: 'Sales check', dataDesc: 'Read each merchant’s sales and settlements on your platform.' },
      { label: 'PERSONAL', code: 'P_04 · PERSONAL', name: 'Personal loans', ticket: 15000, tStep: 5000, tenure: 6, unit: 'months', nStep: 1, nMax: 12, repay: 3, data: 'History check', dataDesc: 'Score each user on their history and activity with you.' }
    ];
    var P = PRODS[S.prod];
    var KYC = ['Aadhaar OTP', 'DigiLocker', 'Video KYC'];
    var MONTHS = ['3 months', '6 months', '12 months'];
    var DEC = ['You approve every loan', 'Rules auto-approve, you review the rest', 'Rules decide everything'];
    var PAY = ['Borrower’s bank account', 'Platform wallet'];
    var REPAY = ['Weekly payout deduction', 'Payroll deduction', 'Settlement split', 'UPI autopay', 'e-NACH mandate'];
    var FIELDS = [['name', 'Name'], ['phone', 'Phone'], ['pan', 'PAN'], ['bank', 'Bank account'], ['pid', 'Platform ID']];
    var NODES = [
      { id: 'apply', name: 'Apply', owner: 'borrower', opt: false, desc: 'What borrowers fill in when they start. Keep it short: you already know them.' },
      { id: 'kyc', name: 'KYC', owner: 'auto', opt: false, desc: 'Verify identity before anything else happens.' },
      { id: 'data', name: P.data, owner: 'auto', opt: true, desc: P.dataDesc },
      { id: 'bureau', name: 'Bureau check', owner: 'auto', opt: true, desc: 'Pull a credit score and set the floor below which you decline.' },
      { id: 'rules', name: 'Limits & price', owner: 'auto', opt: false, desc: 'Loan size, tenure and the rate you charge on your own money.' },
      { id: 'decision', name: 'Decision', owner: S.decision === 2 ? 'auto' : 'you', opt: false, desc: 'Who says yes. It’s your money, so it’s your call.' },
      { id: 'agree', name: 'Agreement', owner: 'borrower', opt: false, desc: 'The loan agreement and key fact statement, signed digitally.' },
      { id: 'disburse', name: 'Disburse', owner: 'NBFC', opt: false, desc: 'The partner NBFC books the loan and pays it out.' },
      { id: 'repay', name: 'Repay', owner: 'auto', opt: false, desc: 'How money comes back to you, automatically.' }
    ];
    var off = S.off || {};
    var enabled = NODES.filter(function (n) { return !off[n.id]; });
    var summary = {
      apply: FIELDS.filter(function (f) { return S.fields[f[0]]; }).length + ' fields',
      kyc: KYC[S.kyc] + (S.pan ? ' + PAN' : ''),
      data: 'last ' + MONTHS[S.months],
      bureau: 'min score ' + S.minScore,
      rules: inr(S.ticket) + ' · ' + S.tenure + ' ' + P.unit + ' · ' + S.rate + '%',
      decision: DEC[S.decision],
      agree: (S.esign ? 'e-sign' : 'wet sign') + (S.estamp ? ' + e-stamp' : ''),
      disburse: 'to ' + PAY[S.payTo].toLowerCase(),
      repay: REPAY[S.repay]
    };
    var testIds = enabled.map(function (n) { return n.id; });
    var nodes = NODES.map(function (n, k) {
      var sel = S.sel === n.id, isOff = !!off[n.id];
      var tIdx = testIds.indexOf(n.id);
      var testing = S.test >= 0 && tIdx === S.test;
      var passed = S.test >= 0 && tIdx >= 0 && tIdx < S.test || (S.test === -2 && tIdx >= 0);
      return {
        no: (k + 1 < 10 ? '0' : '') + (k + 1), name: n.name, owner: n.owner.toUpperCase(), summary: isOff ? 'switched off' : summary[n.id],
        sel: sel ? 'true' : 'false',
        border: isOff ? '1.5px dashed rgba(255,255,255,0.6)' : (sel ? '1.5px solid #F6F4EE' : '1.5px solid #FFFFFF'),
        bg: testing ? '#F08A4B' : (sel ? '#F6F4EE' : (isOff ? 'transparent' : 'rgba(23,51,143,0.55)')),
        fg: sel || testing ? '#1F2328' : '#FFFFFF',
        op: isOff ? 0.6 : 1,
        shadow: sel ? '5px 5px 0 #17338F' : 'none',
        state: isOff ? 'OFF' : (testing ? '▶ TESTING…' : (passed ? '✓ PASSED' : 'ON')),
        stateColor: testing || sel ? '#1F2328' : (passed ? '#F08A4B' : '#FFFFFF'),
        arrow: k === NODES.length - 1 ? 0 : 1,
        pick: set({ sel: n.id })
      };
    });
    var cur = NODES.filter(function (n) { return n.id === S.sel; })[0];
    var curIdx = NODES.indexOf(cur);
    var seg = function (label, opts, val, field) {
      return { label: label, isSeg: true, options: opts.map(function (o, k) { var s = val === k; var u = {}; u[field] = k; return { label: o, pressed: s ? 'true' : 'false', bg: s ? '#2146B4' : 'transparent', fg: s ? '#FFFFFF' : '#1F2328', pick: set(u) }; }) };
    };
    var step = function (label, value, field, st, min, max, fmt) {
      var d = {}, u = {}; d[field] = Math.max(min, S[field] - st); u[field] = Math.min(max, S[field] + st);
      return { label: label, isStep: true, value: fmt(value), dec: set(d), inc: set(u) };
    };
    var flag = function (label, items) {
      return { label: label, isChecks: true, items: items.map(function (it) { return { label: it[1], pressed: it[2] ? 'true' : 'false', mark: it[2] ? '✓' : '+', bg: it[2] ? '#1F2328' : 'transparent', fg: it[2] ? '#FFFFFF' : '#1F2328', pick: it[3] }; }) };
    };
    var controls = [];
    if (S.sel === 'apply') controls = [flag('FIELDS YOU ASK FOR', FIELDS.map(function (f) { return [f[0], f[1], S.fields[f[0]], function () { var o = Object.assign({}, S.fields); o[f[0]] = !o[f[0]]; self.setState({ fields: o }); }]; }))];
    if (S.sel === 'kyc') controls = [seg('METHOD', KYC, S.kyc, 'kyc'), flag('ALSO VERIFY', [['pan', 'PAN', S.pan, set({ pan: !S.pan })]])];
    if (S.sel === 'data') controls = [seg('LOOK BACK', MONTHS, S.months, 'months')];
    if (S.sel === 'bureau') controls = [step('MINIMUM SCORE', S.minScore, 'minScore', 25, 600, 800, function (v) { return String(v); })];
    if (S.sel === 'rules') controls = [
      step('LOAN SIZE', S.ticket, 'ticket', P.tStep, P.tStep, P.ticket * 4, inr),
      step('TENURE (' + P.unit.toUpperCase() + ')', S.tenure, 'tenure', P.nStep, P.nStep, P.nMax, function (v) { return v + ' ' + P.unit; }),
      step('RATE YOU CHARGE (% P.A.)', S.rate, 'rate', 1, 1, 36, function (v) { return v + '%'; })
    ];
    if (S.sel === 'decision') controls = [seg('WHO APPROVES', DEC, S.decision, 'decision')];
    if (S.sel === 'agree') controls = [flag('SIGNING', [['es', 'e-sign', S.esign, set({ esign: !S.esign })], ['st', 'e-stamp', S.estamp, set({ estamp: !S.estamp })]]), { label: 'ALWAYS INCLUDED', isNote: true, value: 'Key fact statement with the lender named, as RBI requires.' }];
    if (S.sel === 'disburse') controls = [seg('PAY OUT TO', PAY, S.payTo, 'payTo'), { label: 'BOOKED BY', isNote: true, value: 'Your partner NBFC books every loan and disburses from your capital.' }];
    if (S.sel === 'repay') controls = [seg('COLLECT BY', REPAY, S.repay, 'repay')];
    controls = controls.map(function (c) { c.isSeg = !!c.isSeg; c.isStep = !!c.isStep; c.isChecks = !!c.isChecks; c.isNote = !!c.isNote; return c; });

    var selOff = !!off[S.sel];
    var testing = S.test >= 0;
    var monthly = S.ticket * S.rate / 100 / 12;
    return {
      prods: PRODS.map(function (p, k) { var s = S.prod === k; return { label: p.label, sel: s ? 'true' : 'false', bg: s ? '#F6F4EE' : 'transparent', fg: s ? '#2146B4' : '#FFFFFF', pick: function () { if (self.iv) clearInterval(self.iv); self.setState({ prod: k, ticket: p.ticket, tenure: p.tenure, repay: p.repay, test: -1, log: [], shipped: false }); } }; }),
      prodCode: P.code, prodName: P.name,
      nodes: nodes,
      stepsOn: enabled.length,
      selNo: 'STEP ' + (curIdx + 1 < 10 ? '0' : '') + (curIdx + 1) + ' · ' + cur.owner.toUpperCase(),
      selName: cur.name, selDesc: cur.desc,
      selOptional: cur.opt, selOnAttr: selOff ? 'false' : 'true', selOnText: selOff ? 'OFF' : 'ON',
      swBg: selOff ? '#B8BCC4' : '#2146B4', swKnob: selOff ? '3px' : '23px',
      toggleNode: function () { var o = Object.assign({}, off); o[S.sel] = !o[S.sel]; self.setState({ off: o }); },
      controls: controls,
      selHint: selOff ? 'switched off · borrowers skip this step' : (S.sel === 'decision' ? 'your money, your call' : 'changes save as you go'),
      spec: [
        { k: 'PRODUCT', v: P.name }, { k: 'CAPITAL', v: 'Your own, via partner NBFC' },
        { k: 'LOAN SIZE', v: inr(S.ticket) }, { k: 'TENURE', v: S.tenure + ' ' + P.unit },
        { k: 'RATE', v: S.rate + '% a year' }, { k: 'INTEREST / LOAN / MONTH', v: inr(monthly) },
        { k: 'APPROVAL', v: DEC[S.decision] }, { k: 'PROGRAMME FEE', v: '₹5,000 / month' }
      ],
      testLog: (S.log || []).map(function (l) { return { text: l }; }),
      noTest: !(S.log || []).length,
      testLabel: testing ? 'Testing…' : 'Run test borrower',
      runTest: function () {
        if (self.iv) clearInterval(self.iv);
        var ids = testIds.slice(), names = enabled.map(function (n) { return n.name; });
        var i = 0;
        self.setState({ test: 0, log: [] });
        self.iv = setInterval(function () {
          var lg = (self.state.log || []).slice(); lg.push(names[i] + ' passed');
          i++;
          if (i >= ids.length) { clearInterval(self.iv); self.iv = 0; lg.push('test borrower cleared all ' + ids.length + ' steps'); self.setState({ test: -2, log: lg }); }
          else self.setState({ test: i, log: lg });
        }, 650);
      },
      shipped: !!S.shipped,
      homeHref: window.__fsHome || 'Main.dc.html',
      ship: function () {
        var cfg = { product: P.name, steps_on: enabled.map(function (n) { return n.name; }), steps_off: NODES.filter(function (n) { return off[n.id]; }).map(function (n) { return n.name; }), apply_fields: FIELDS.filter(function (f) { return S.fields[f[0]]; }).map(function (f) { return f[1]; }), kyc: KYC[S.kyc] + (S.pan ? ' + PAN' : ''), data_lookback: MONTHS[S.months], bureau_min_score: off.bureau ? null : S.minScore, loan_size: S.ticket, tenure: S.tenure + ' ' + P.unit, rate_pa: S.rate, decision: DEC[S.decision], signing: (S.esign ? 'e-sign' : 'wet sign') + (S.estamp ? ' + e-stamp' : ''), payout_to: PAY[S.payTo], repay: REPAY[S.repay] };
        try { if (window.__fsTrack) window.__fsTrack.event('builder_ship', cfg); } catch (e) {}
        self.setState({ shipped: true });
        if (window.__fsHome) self.st = setTimeout(function () { window.location.href = window.__fsHome + '?from=builder#start'; }, 1800);
      }
    };
  }
  render() {
    const V = this.renderVals();
    return (<div style={{"minHeight": "100vh", "fontFamily": "Inter, sans-serif", "color": "#FFFFFF", "backgroundColor": "#2146B4", "backgroundImage": "linear-gradient(rgba(255,255,255,0.32) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.32) 1px, transparent 1px)", "backgroundSize": "48px 48px, 48px 48px", "display": "flex", "flexDirection": "column"}}><header style={{"background": "#17338F", "borderBottom": "1.5px solid #FFFFFF", "padding": "12px 24px", "display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "16px"}}><a href={V.homeHref} style={{"display": "flex", "alignItems": "center", "gap": "8px"}}><svg aria-hidden={"true"} width={"24"} height={"24"} viewBox={"0 0 32 32"} fill={"none"} stroke={"#FFFFFF"} strokeWidth={"1.8"}><rect x={"4"} y={"4"} width={"24"} height={"24"}></rect><path d={"M4 28 28 4"}></path><rect x={"2"} y={"2"} width={"4"} height={"4"} fill={"#FFFFFF"} stroke={"none"}></rect><rect x={"26"} y={"26"} width={"4"} height={"4"} fill={"#FFFFFF"} stroke={"none"}></rect></svg><span style={{"font": "700 20px 'Space Grotesk', sans-serif", "letterSpacing": "-0.03em"}}>{"valent"}</span><span style={{"font": "400 12px 'JetBrains Mono', monospace", "opacity": "0.85"}}>{"/ builder"}</span></a><label style={{"display": "flex", "alignItems": "center", "gap": "8px", "font": "600 11px 'JetBrains Mono', monospace"}}>{"PROGRAMME"}<input type={"text"} placeholder={"Name your programme"} style={{"minHeight": "36px", "width": "200px", "padding": "0 10px", "border": "1px solid rgba(255,255,255,0.7)", "background": "transparent", "color": "#FFFFFF", "font": "500 14px Inter, sans-serif"}} /></label><div role={"tablist"} aria-label={"Product"} style={{"display": "flex", "flexWrap": "wrap", "border": "1px solid #FFFFFF"}}>{(V.prods || []).map((p, $index) => (<React.Fragment key={$index}><button type={"button"} role={"tab"} aria-selected={p.sel} onClick={p.pick} style={{"minHeight": "36px", "padding": "0 12px", "border": "0", "borderRight": "1px solid rgba(255,255,255,0.5)", "background": p.bg, "color": p.fg, "font": "600 12px 'JetBrains Mono', monospace", "cursor": "pointer"}}>{p.label}</button></React.Fragment>))}</div><div style={{"marginLeft": "auto", "display": "flex", "flexWrap": "wrap", "gap": "10px", "alignItems": "center"}}><a href={V.homeHref} style={{"font": "600 12px 'JetBrains Mono', monospace", "padding": "0 6px"}}>{"← SITE"}</a><button type={"button"} onClick={V.runTest} style={{"minHeight": "40px", "padding": "0 14px", "border": "1.5px solid #FFFFFF", "background": "transparent", "color": "#FFFFFF", "font": "700 14px 'Space Grotesk', sans-serif", "cursor": "pointer"}}>{V.testLabel}</button><button type={"button"} onClick={V.ship} style={{"minHeight": "40px", "padding": "0 18px", "border": "0", "background": "#F08A4B", "color": "#1F2328", "font": "700 14px 'Space Grotesk', sans-serif", "letterSpacing": "0.06em", "cursor": "pointer", "boxShadow": "3px 3px 0 #1F2328"}}>{"SHIP PROGRAMME"}</button></div></header>{(V.shipped) ? (<><div className={"pop"} role={"status"} style={{"background": "#F08A4B", "color": "#1F2328", "padding": "12px 24px", "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "gap": "12px", "font": "600 13px 'JetBrains Mono', monospace"}}><span>{"● DRAFT SHIPPED FOR REVIEW · "}{V.prodName}{" · "}{V.stepsOn}{" steps"}</span><span>{"Book a drafting session to take it live with your partner NBFC."}</span></div></>) : null}<div style={{"flex": "1", "display": "flex", "flexWrap": "wrap", "alignItems": "stretch"}}><main style={{"flex": "999 1 560px", "minWidth": "0", "padding": "28px 28px 40px"}}><div style={{"display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "baseline", "gap": "12px"}}><div><div style={{"font": "600 12px 'JetBrains Mono', monospace"}}>{"[FLOW] · "}{V.prodCode}</div><h1 style={{"font": "700 34px/1.1 'Space Grotesk', sans-serif", "letterSpacing": "-0.02em", "margin": "8px 0 0"}}>{V.prodName}</h1></div><span style={{"font": "600 22px Caveat, cursive", "color": "#F6F4EE"}}>{"click a step to configure it →"}</span></div><ol style={{"listStyle": "none", "padding": "0", "margin": "26px 0 0", "display": "grid", "gridTemplateColumns": "repeat(auto-fill, minmax(200px, 1fr))", "gap": "26px"}}>{(V.nodes || []).map((n, $index) => (<React.Fragment key={$index}><li style={{"position": "relative"}}><button type={"button"} className={"nd"} onClick={n.pick} aria-pressed={n.sel} style={{"width": "100%", "minHeight": "150px", "padding": "16px", "boxSizing": "border-box", "textAlign": "left", "cursor": "pointer", "display": "flex", "flexDirection": "column", "gap": "8px", "border": n.border, "background": n.bg, "color": n.fg, "opacity": n.op, "boxShadow": n.shadow}}><span style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "width": "100%", "font": "600 11px 'JetBrains Mono', monospace"}}><span>{n.no}</span><span style={{"padding": "2px 6px", "border": "1px solid currentColor"}}>{n.owner}</span></span><span style={{"font": "700 19px 'Space Grotesk', sans-serif"}}>{n.name}</span><span style={{"font": "400 12px/1.45 'JetBrains Mono', monospace", "opacity": "0.85"}}>{n.summary}</span><span style={{"marginTop": "auto", "font": "600 11px 'JetBrains Mono', monospace", "color": n.stateColor}}>{n.state}</span></button><span aria-hidden={"true"} style={{"position": "absolute", "right": "-22px", "top": "62px", "font": "600 16px 'JetBrains Mono', monospace", "opacity": n.arrow}}>{"→"}</span></li></React.Fragment>))}</ol><div style={{"marginTop": "32px", "display": "flex", "flexWrap": "wrap", "gap": "24px"}}><div style={{"flex": "1 1 320px", "minWidth": "0", "border": "1px solid #FFFFFF", "padding": "18px", "position": "relative"}}><span aria-hidden={"true"} style={{"position": "absolute", "left": "-4px", "top": "-4px", "width": "7px", "height": "7px", "background": "#FFFFFF"}}></span><span aria-hidden={"true"} style={{"position": "absolute", "right": "-4px", "bottom": "-4px", "width": "7px", "height": "7px", "background": "#FFFFFF"}}></span><div style={{"font": "600 12px 'JetBrains Mono', monospace"}}>{"[PROGRAMME_SPEC]"}</div><div style={{"marginTop": "12px", "display": "grid", "gridTemplateColumns": "repeat(2, minmax(0, 1fr))", "gap": "10px 20px", "font": "400 13px 'JetBrains Mono', monospace"}}>{(V.spec || []).map((s, $index) => (<React.Fragment key={$index}><div style={{"borderTop": "1px solid rgba(255,255,255,0.5)", "paddingTop": "6px"}}><div style={{"opacity": "0.8", "fontSize": "11px"}}>{s.k}</div><div style={{"fontWeight": "600", "marginTop": "2px"}}>{s.v}</div></div></React.Fragment>))}</div></div><div style={{"flex": "1 1 280px", "minWidth": "0", "border": "1px dashed #FFFFFF", "padding": "18px"}}><div style={{"font": "600 12px 'JetBrains Mono', monospace"}}>{"[TEST_LOG]"}</div><div style={{"marginTop": "10px", "display": "flex", "flexDirection": "column", "gap": "6px", "font": "400 12px/1.5 'JetBrains Mono', monospace"}}>{(V.testLog || []).map((l, $index) => (<React.Fragment key={$index}><div className={"pop"}><span style={{"color": "#F08A4B"}}>{"✓"}</span>{" "}{l.text}</div></React.Fragment>))}{(V.noTest) ? (<><div style={{"opacity": "0.85"}}>{"Run a test borrower to walk them through every step you've switched on."}</div></>) : null}</div></div></div></main><aside aria-label={"Step settings"} style={{"flex": "1 1 360px", "minWidth": "0", "maxWidth": "440px", "background": "#F6F4EE", "color": "#1F2328", "padding": "28px", "boxSizing": "border-box", "borderLeft": "1.5px solid #FFFFFF"}}><div style={{"font": "600 12px 'JetBrains Mono', monospace", "color": "#2146B4"}}>{"[INSPECTOR] · "}{V.selNo}</div><h2 style={{"font": "700 28px/1.1 'Space Grotesk', sans-serif", "margin": "8px 0 0"}}>{V.selName}</h2><p style={{"fontSize": "15px", "lineHeight": "1.6", "margin": "8px 0 0", "color": "#33373d"}}>{V.selDesc}</p>{(V.selOptional) ? (<><button type={"button"} onClick={V.toggleNode} aria-pressed={V.selOnAttr} style={{"marginTop": "16px", "width": "100%", "minHeight": "48px", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "padding": "0 14px", "border": "1.5px solid #1F2328", "background": "transparent", "cursor": "pointer", "font": "600 13px 'JetBrains Mono', monospace", "color": "#1F2328"}}><span>{"STEP SWITCHED "}{V.selOnText}</span><span style={{"width": "44px", "height": "24px", "background": V.swBg, "position": "relative", "display": "inline-block"}}><span style={{"position": "absolute", "top": "3px", "left": V.swKnob, "width": "18px", "height": "18px", "background": "#FFFFFF", "border": "1px solid #1F2328", "transition": "left .2s ease"}}></span></span></button></>) : null}<div style={{"marginTop": "20px", "display": "flex", "flexDirection": "column", "gap": "22px"}}>{(V.controls || []).map((c, $index) => (<React.Fragment key={$index}><div><div style={{"font": "600 11px 'JetBrains Mono', monospace", "color": "#2146B4", "marginBottom": "8px"}}>{c.label}</div>{(c.isSeg) ? (<><div style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}>{(c.options || []).map((o, $index) => (<React.Fragment key={$index}><button type={"button"} onClick={o.pick} aria-pressed={o.pressed} style={{"minHeight": "44px", "padding": "0 12px", "textAlign": "left", "border": "1.5px solid #1F2328", "background": o.bg, "color": o.fg, "font": "600 14px Inter, sans-serif", "cursor": "pointer"}}>{o.label}</button></React.Fragment>))}</div></>) : null}{(c.isStep) ? (<><div style={{"display": "flex", "alignItems": "center", "border": "1.5px solid #1F2328"}}><button type={"button"} onClick={c.dec} aria-label={"Decrease"} style={{"width": "48px", "minHeight": "48px", "border": "0", "borderRight": "1.5px solid #1F2328", "background": "transparent", "font": "700 20px 'Space Grotesk', sans-serif", "cursor": "pointer", "color": "#1F2328"}}>{"−"}</button><span style={{"flex": "1", "textAlign": "center", "font": "700 22px 'Space Grotesk', sans-serif"}}>{c.value}</span><button type={"button"} onClick={c.inc} aria-label={"Increase"} style={{"width": "48px", "minHeight": "48px", "border": "0", "borderLeft": "1.5px solid #1F2328", "background": "transparent", "font": "700 20px 'Space Grotesk', sans-serif", "cursor": "pointer", "color": "#1F2328"}}>{"+"}</button></div></>) : null}{(c.isChecks) ? (<><div style={{"display": "flex", "flexWrap": "wrap", "gap": "6px"}}>{(c.items || []).map((o, $index) => (<React.Fragment key={$index}><button type={"button"} onClick={o.pick} aria-pressed={o.pressed} style={{"minHeight": "40px", "padding": "0 12px", "border": "1.5px solid #1F2328", "background": o.bg, "color": o.fg, "font": "600 13px Inter, sans-serif", "cursor": "pointer"}}>{o.mark}{" "}{o.label}</button></React.Fragment>))}</div></>) : null}{(c.isNote) ? (<><div style={{"font": "400 13px/1.6 'JetBrains Mono', monospace", "padding": "12px", "border": "1px dashed #1F2328"}}>{c.value}</div></>) : null}</div></React.Fragment>))}</div><div style={{"marginTop": "26px", "paddingTop": "14px", "borderTop": "1px solid #1F2328", "font": "600 20px Caveat, cursive", "color": "#2146B4"}}>{V.selHint}</div></aside></div></div>);
  }
}
