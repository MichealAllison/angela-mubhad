# Charles Ifeanyi Real Estate Consulting — Demo Site

Speculative pitch demo built for outreach to Charles Ifeanyi Real Estate
Consulting (Jabi, Abuja). Next.js 14 (App Router) + TypeScript + Tailwind.

## Design direction
Real estate in Abuja runs on trust in land titles, not glossy photography —
every review this business has is about honesty and "no hidden issues."
The site is styled after a land survey plan / title document instead of a
generic real estate template: cadastral grid background, corner beacon
marks (`.beacon` class in globals.css), monospace plot reference codes,
and a rotated rating "stamp." Palette: warm paper, deep ink navy, soil
terracotta, verified green, brass gold.

## Pages
- `/` — Home (hero, trust strip, 4-step process, featured plots, testimonial, CTA)
- `/listings` — Full plot/property register (placeholder listings — swap for real inventory)
- `/about` — Firm story + standards
- `/contact` — Lead form that opens a prefilled WhatsApp chat to +234 810 831 0653

## Run locally
```bash
npm install
npm run dev
```

## Deploy to Vercel
```bash
npm i -g vercel
vercel
```
Or push to GitHub and import the repo at vercel.com/new.

## Before sending to the client
- Swap placeholder plots in `app/listings/page.tsx` and `app/page.tsx` (featured array) for real inventory
- Confirm phone number / WhatsApp link (currently +234 810 831 0653)
- Confirm office hours in `components/Footer.tsx` and `app/contact/page.tsx`
- Add real property photos if the client can supply them (site currently has none, by design)
