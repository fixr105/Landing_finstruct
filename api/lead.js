// Vercel serverless function: receives the master CTA JSON and forwards it to the webhook.
// LEAD_WEBHOOK_URL in Vercel → Settings → Environment Variables overrides the fallback below.
const FALLBACK_WEBHOOK_URL = 'https://n8n-fvmj.srv1499064.hstgr.cloud/webhook/finstruct-lead-final';
const MAX_BYTES = 512 * 1024;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const url = process.env.LEAD_WEBHOOK_URL || FALLBACK_WEBHOOK_URL;
  if (!url) return res.status(500).json({ error: 'Booking isn’t switched on yet. Please email us instead.' });

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  if (JSON.stringify(body).length > MAX_BYTES) return res.status(413).json({ error: 'Payload too large' });

  const lead = body.lead || {};
  const meeting = body.meeting || {};
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email || '');
  if (!lead.name || !emailOk || !lead.phone || !meeting.start_iso) {
    return res.status(400).json({ error: 'Please fill your name, a valid email, phone and pick a slot.' });
  }

  const enriched = Object.assign({}, body, {
    server: {
      received_at: new Date().toISOString(),
      ip: (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || null,
      country: req.headers['x-vercel-ip-country'] || null,
      city: req.headers['x-vercel-ip-city'] ? decodeURIComponent(req.headers['x-vercel-ip-city']) : null
    }
  });

  try {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(enriched) });
    if (!r.ok) return res.status(502).json({ error: 'Couldn’t book that slot just now. Please try again.' });
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(502).json({ error: 'Couldn’t reach the booking service. Please try again.' });
  }
}
