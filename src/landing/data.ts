/* Facts, copy and pure logic for the landing page. No React in here. */

export const slug = (t: string) => String(t || '').toLowerCase().replace(/[^a-z0-9₹%]+/g, '-').replace(/^-|-$/g, '');
export const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
export const CTA = 'Book a free 30-min drafting session';

export interface Product { id: string; name: string; cond: string; trig: string; tool: string; rail: string; line: string; dtk: number; dten: number; tone: 'sky' | 'mint' | 'sand' | 'paper' }
export const PRODUCTS: Product[] = [
  { id: 'gig', tone: 'sky', dtk: 25000, dten: 6, name: 'Gig rider loans', cond: 'If you pay riders every week', trig: 'Rider asks for a loan', tool: 'payout history', rail: 'Weekly payouts', line: 'Your riders borrow inside your app. Repaid from their weekly payouts.' },
  { id: 'ewa', tone: 'mint', dtk: 25000, dten: 3, name: 'Earned wage access', cond: 'If you run payroll', trig: 'Worker draws earned wages', tool: 'payroll data', rail: 'Next payroll', line: 'Your workers draw wages they have already earned. Recovered on the next payroll.' },
  { id: 'merchant', tone: 'sand', dtk: 100000, dten: 12, name: 'Merchant credit line', cond: 'If you settle money to merchants', trig: 'Merchant draws on the line', tool: 'settlement data', rail: 'Settlements', line: 'Your merchants draw working capital when they need it. Repaid from their settlements.' },
  { id: 'personal', tone: 'paper', dtk: 50000, dten: 12, name: 'Personal loans', cond: 'If your users already trust your app', trig: 'User asks for a loan', tool: 'bureau pull', rail: 'UPI autopay', line: 'Your users borrow for what they need. Repaid by UPI autopay.' },
];

export type AtomId = 'cp' | 'us' | 'lc' | 'rl';
export const ATOMS: { id: AtomId; sym: string; name: string; who: string; tip: string }[] = [
  { id: 'cp', sym: 'Cp', name: 'Capital', who: 'yours', tip: 'Your money. It goes out through the partner NBFC and the interest comes back to you.' },
  { id: 'us', sym: 'Us', name: 'Users', who: 'yours', tip: 'The people who already trust you. That is the hardest part, and you have it.' },
  { id: 'lc', sym: 'Lc', name: 'Licence', who: 'partner NBFC', tip: 'A partner RBI-regulated NBFC is the lender of record. You need no licence of your own.' },
  { id: 'rl', sym: 'Rl', name: 'Rails', who: 'valent', tip: 'KYC, credit rules, agreements, autopay and audit, already built. ₹5,000 a month.' },
];

export const PROMPTS: { id: 'a' | 'b' | 'c'; text: string; chip: string }[] = [
  { id: 'a', text: 'Only lend to riders with 6+ months on the platform', chip: 'On platform: 6+ months' },
  { id: 'b', text: 'Cap tickets at ₹50,000 for first-time borrowers', chip: 'First-time ticket: up to ₹50,000' },
  { id: 'c', text: 'Send every approval to me first', chip: 'Approval: by hand, every loan' },
];

export const LOCKS = [
  { id: 'licence', t: "A licence you can't get.", d: 'A partner RBI-regulated NBFC is the lender of record. It books and disburses every loan.' },
  { id: 'lender', t: "A lender who won't call back.", d: 'You bring the capital. Nobody has to say yes to funding you.' },
  { id: 'stack', t: 'A stack that takes six months.', d: 'The rails already run: KYC, credit rules, agreements, autopay, audit. ₹5,000 a month.' },
];

export const STEPS = [
  { t: 'Pick a product', s: 'Pick', h: 'Start from the one your users already ask for.', p: 'Gig rider loans, earned wage access, a merchant credit line or personal loans.' },
  { t: 'Set your rules', s: 'Rules', h: 'You decide who qualifies.', p: 'By hand on the approval desk, or by rule in the decision engine.' },
  { t: 'Bring your capital', s: 'Capital', h: 'Your money, through a regulated lender.', p: 'It goes out through the partner NBFC, the lender of record. It books and disburses.' },
  { t: 'Ship', s: 'Ship', h: 'Live under your brand in about a week.', p: 'KYC, agreements, autopay and the borrower journey. No code.' },
  { t: 'Collect and relend', s: 'Relend', h: 'Repayments come back on the rail.', p: 'Every step audited. Lend it again.' },
];

export const CAP_L: [string, number][] = [['₹10L', 1000000], ['₹25L', 2500000], ['₹50L', 5000000], ['₹1 Cr', 10000000]];
export const TK_L: [string, number][] = [['₹25K', 25000], ['₹50K', 50000], ['₹1L', 100000]];
export const TEN_L: [string, number][] = [['3 months', 3], ['6 months', 6], ['12 months', 12]];
export const RATE_L: [string, number][] = [['18% p.a.', 18], ['24% p.a.', 24], ['30% p.a.', 30]];
export const lab = (list: [string, number][], v: number) => (list.find((o) => o[1] === v) ?? list[0]!)[0];

export const COMPARE = [
  ['Time to first loan', 'About 6 months', 'About 1 week', 'The week starts with a 30-minute drafting session.'],
  ['Licence', 'Your own, or a lender who says yes', 'Partner RBI-regulated NBFC, bonded in', 'The partner NBFC is the lender of record on every loan.'],
  ['Credit rules', 'Built and rebuilt by hand', 'Set in plain words, run by the decision engine', 'Change a rule by typing it. No code.'],
  ['Who decides', 'Whoever funds you', 'You, by hand or by rule', 'It is your capital, so the call is yours.'],
  ['Compliance and audit', 'Added after launch', 'Every decision logged from the first loan', 'The audit trail is part of the rails, not a later project.'],
  ['Team', 'A credit team and engineers', 'No credit team, no code', 'You keep running your business. valent runs the rails.'],
  ['Cost', 'Six months of a team', '₹5,000 a month', 'One flat fee for the rails.'],
] as const;

export const CONNS = [
  { id: 'app', t: 'Your app or API', s: 'you bring this' },
  { id: 'kyc', t: 'KYC', s: 'on valent rails' },
  { id: 'bureau', t: 'Credit bureau', s: 'on valent rails' },
  { id: 'nbfc', t: 'Partner NBFC', s: 'lender of record' },
  { id: 'autopay', t: 'UPI autopay / NACH', s: 'on valent rails' },
  { id: 'payouts', t: 'Payouts and settlements', s: 'from your platform' },
  { id: 'crm', t: 'Your CRM or sheet', s: 'you bring this' },
] as const;

export const CONTROLS = [
  ['The NBFC is the lender of record', 'Loans are sanctioned and disbursed by partner regulated entities. You never lend without one.'],
  ['Every decision is logged', 'Each approval, decline and rule change lands in the audit trail.'],
  ['Borrower consent is captured', 'Consent is taken inside the borrower journey, before anything else runs.'],
  ['Key fact statement and agreement are generated', 'Every loan gets its key fact statement and agreement as part of the journey.'],
  ['You set every rule', 'Who qualifies is your call: by hand on the approval desk, or by rule in the decision engine.'],
] as const;

export const FAQS = [
  ["I don't have a licence. Is this allowed?", 'You are not the lender. A partner RBI-regulated NBFC is the lender of record: it sanctions, books and disburses every loan. valent is operated by Noxven Ventures OPC Pvt Ltd, a Lending Service Provider.'],
  ['Whose money is lent, and who keeps the interest?', 'Yours, and you. Your capital goes out through the partner NBFC. You keep the interest.'],
  ['Who decides who gets a loan?', 'You decide who qualifies: by hand on the approval desk, or by rule in the decision engine. The partner NBFC sanctions and disburses.'],
  ['Whose brand does the borrower see?', 'Yours. The borrower journey runs under your brand. Loans are sanctioned and disbursed by the partner regulated entity.'],
  ["What if a borrower doesn't repay?", 'Losses come out of your capital — you set the rules, so you set the risk.'],
  ['What does it cost?', '₹5,000 a month for the rails: KYC, credit rules and the decision engine, agreements, autopay and collections, audit, the approval desk and the borrower journey.'],
  ['How long until the first loan?', 'About a week on valent. Building the same in-house takes about six months.'],
  ['What happens in the drafting session?', '30 minutes, free. Tell us what you want to lend and to whom. We draft the loan product with you: which product, who qualifies, how much capital. You keep the written draft.'],
] as const;

/** Turn a rule typed in plain words into rule chips. Unparsed text is kept for the drafting session. */
export function parseRule(txt: string) {
  const low = txt.toLowerCase();
  const chips: string[] = [];
  const set: { ten?: number; rate?: number; hand?: boolean } = {};
  let m: RegExpMatchArray | null;
  if ((m = low.match(/(\d+)\s*\+?\s*(?:months?|mos?)\b/))) {
    if (/tenure|repay|term/.test(low)) { chips.push('Tenure: ' + m[1] + ' months'); if ([3, 6, 12].includes(+m[1]!)) set.ten = +m[1]!; }
    else chips.push('On platform: ' + m[1] + '+ months');
  }
  if ((m = low.match(/(?:₹|rs\.?|inr)\s*([\d,]+(?:\.\d+)?)\s*(k|lakhs?|lacs?|l|crores?|cr)?\b/))) {
    const u = m[2];
    chips.push('Ticket cap: ₹' + m[1]!.replace(/,+$/, '') + (u ? (u[0] === 'k' ? 'K' : u[0] === 'l' ? 'L' : ' Cr') : ''));
  }
  if (/manual|by hand|myself|to me\b|every approval|approve (each|every|all)/.test(low)) set.hand = true;
  else if (/auto.?approv|by rule/.test(low)) chips.push('Approval: by rule');
  if ((m = low.match(/(\d+(?:\.\d+)?)\s*%/))) { chips.push('Rate: ' + m[1] + '% p.a.'); if ([18, 24, 30].includes(+m[1]!)) set.rate = +m[1]!; }
  if ((m = txt.match(/\b(Bengaluru|Bangalore|Mumbai|Delhi|Hyderabad|Chennai|Pune|Kolkata|Ahmedabad|Jaipur|Surat|Lucknow|Kochi|Indore|Gurgaon|Gurugram|Noida)\b/i))) chips.push('City: ' + m[1]);
  const parsed = chips.length > 0 || !!set.hand;
  if (!parsed) chips.push('Noted for your drafting session');
  return { chips, set, parsed };
}

export interface CalDay { iso: string; wd: string; day: string; mon: string; today: boolean }
export interface CalSlot { label: string; off: boolean }
const pad = (n: number) => (n < 10 ? '0' : '') + n;

/** Ten working days (Mon–Sat) in IST, 10:00–18:00 in 30-minute slots; today opens two hours from now. */
export function calModel(selDay: string) {
  const nowIst = new Date(Date.now() + (330 + new Date().getTimezoneOffset()) * 60000);
  const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MO = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const days: CalDay[] = [];
  let d = new Date(nowIst.getTime()), guard = 0;
  const minToday = nowIst.getHours() * 60 + nowIst.getMinutes() + 120;
  while (days.length < 10 && guard < 30) {
    guard++;
    const iso = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    const isToday = guard === 1;
    if (d.getDay() !== 0 && !(isToday && minToday > 18 * 60)) days.push({ iso, wd: WD[d.getDay()]!, day: String(d.getDate()), mon: MO[d.getMonth()]!, today: isToday });
    d = new Date(d.getTime() + 86400000);
  }
  const dayObj = days.find((x) => x.iso === selDay);
  const slots: CalSlot[] = [];
  for (let m = 10 * 60; m <= 18 * 60; m += 30) slots.push({ label: pad(Math.floor(m / 60)) + ':' + pad(m % 60), off: !dayObj || (dayObj.today && m < minToday) });
  return { days, slots, dayObj };
}
