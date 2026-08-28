# ORJ Technical Services Website

Presentation-ready React website for ORJ Technical Services L.L.C. It includes the five public routes, all 25 verified services, 16 original project photographs, a responsive Three.js hero, portfolio filtering and lightbox, WhatsApp and phone actions, a company-knowledge chatbot, and lead capture.

## Run locally

```bash
npm install
npm run dev
```

The website runs at `http://127.0.0.1:5173` and the lead API runs at `http://127.0.0.1:8787`.

For a production-style local demo:

```bash
npm run demo
```

That builds and serves the complete site at `http://127.0.0.1:4173`.

## Admin email delivery

Copy `.env.example` to `.env` and enter the SMTP credentials supplied by the ORJ email provider. The server automatically loads `.env` and sends contact-form and chatbot leads to `ADMIN_EMAIL`, which defaults to `info@orjtechnicalservices.com`.

Until SMTP is connected, every valid request is safely recorded in `data/leads.ndjson`. The contact form and chatbot also generate a prefilled email to `info@orjtechnicalservices.com`, matching the current ORJ site's delivery fallback, while urgent clients can move directly to WhatsApp.

## Verification

```bash
npm run build
npm audit
```
