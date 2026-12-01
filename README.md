# Finstruct landing page

Landing page (`/`) and programme builder (`/builder`) for Finstruct. Vite + React, deployed on Vercel.

## How it's put together

| Path | What it is |
|---|---|
| `source/*.dc.html` | Design source (the canvas files). Edit these. |
| `tools/dc2jsx.py` | Converts the design source into React. `npm run convert` |
| `src/App.jsx`, `src/Builder.jsx` | Generated React components. Don't hand-edit; re-run `npm run convert`. |
| `src/track.js` | Records every tap, scroll depth and key events across both pages into one journey (localStorage), and sends the master JSON when a meeting is booked. |
| `api/lead.js` | Vercel function. Validates the booking and forwards the master JSON to `LEAD_WEBHOOK_URL`. |
| `public/robots.txt`, `llms.txt`, `llms-full.txt`, `sitemap.xml` | Crawler and AI-assistant files. |
| `docs/cta-payload.example.json` | Example of the JSON your webhook receives. |

## Deploy

1. Push this repo to GitHub.
2. Vercel → Add New Project → import the repo. Framework: Vite (auto-detected). Build `npm run build`, output `dist`.
3. Vercel → Settings → Environment Variables → add `LEAD_WEBHOOK_URL` = your webhook URL (Production + Preview). Redeploy.
4. Live at https://landingfinstruct.vercel.app. If you add a custom domain, replace that URL in `index.html`, `builder.html` and `public/*`.

## Booking flow

Form → **Pick a time** → calendar modal (next 10 working days, Mon–Sat, 10:00–18:00 IST, 30-min slots, today only from 2 hours ahead) → **Confirm booking** → `POST /api/lead` → webhook.

Webhook receives `schema: "finstruct.cta.v1"` with `lead`, `meeting` (`start_iso` in +05:30), `interest` (product, products seen, own-money picks, pieces drafted), `journey` (every tap with section/label/time, events such as `auto_flip`, `form_filled`, `builder_ship` with the full builder config, UTM, referrer, pages, scroll depth, device) and `server` (received time, IP, country, city).

Local dev: `npm install && npm run dev`. The `/api/lead` route only runs on Vercel (`vercel dev` to test it locally).

## n8n lead flow

`n8n/finstruct-landing-lead.workflow.json` → import into n8n.

Webhook → Airtable *Get config* (Finstruct Landing → Config) → Code *Shape lead* (logic only) → Airtable *Create lead* (Finstruct Landing → Leads) → *Reply to site* `{ok, lead_id}` → in parallel: Outlook calendar invite to the founder (Graph `/me/events`, Teams link) and an alert email to `notify_to`.

All text, recipients and meeting length live in the Airtable Config table. Production webhook URL goes into Vercel as `LEAD_WEBHOOK_URL`.
