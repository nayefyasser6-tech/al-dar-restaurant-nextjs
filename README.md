# Al Dar Restaurant — مطعم الدار

A luxurious, fully interactive restaurant website built with **Next.js 14 (App Router) + React 18 + TypeScript**, front-end only with no backend. Burgundy & silver identity, **English-first (LTR)** with a **globe 🌐 language menu** (English / العربية) that translates the whole interface and flips to RTL for Arabic. Fixed header and a full-height side drawer that opens from any scroll position; every link navigates to a real separate page.

## Pages (real multi-page routing)
- `/` Home — cinematic hero, stats, menu category tiles, 3 signature dishes, story teaser, reservation call-to-action
- `/menu` — 30 dishes (6 per section: starters, mains, grill, desserts, drinks) with search, badge filters, sorting and favourites; `/menu?cat=grill` opens a section directly
- `/dish/[id]` — dish detail & customisation: quantity, doneness, paid extras, removals, kitchen notes, live price, related dishes
- `/reservations` — table booking with a silver confirmation card · `/dashboard` — My Orders & My Reservations
- `/gallery` — photo gallery with lightbox · `/about` — our story & the chef · `/reviews` — guest reviews
- `/contact` — hours, contact details, working message form · `/login` — demo login saved locally (guest checkout always available)
- `/cart` → `/checkout` → `/tracking` — delivery ($3, free over $60) or pickup, validated checkout, live order tracking
- `/favourites`, `/faq`, `/privacy` (Privacy Policy), `/terms` (Terms of Use)

Cart, favourites, orders, reservations, language and demo login are shared across pages via React Context and persisted in `localStorage`. All links are internal and every button works; no alcohol imagery anywhere.

## Run locally
```bash
npm install
npm run dev     # http://localhost:3000
```

## Build & deploy
```bash
npm run build
npm run start
```
To deploy on Vercel: push to GitHub and import the project (default Next.js settings, no environment variables needed).

## Structure
- `app/lib.tsx` — bilingual data (EN/AR), i18n dictionary, store/context, fixed header + side drawer, footer and shared components
- `app/*/page.tsx` — one route per page; `app/dish/[id]/page.tsx` for dish details
- `app/globals.css` — burgundy/silver identity, animations, responsive layout
- `app/layout.tsx` — Cairo + Amiri fonts, English LTR by default
- `public/images/` — local dish & ambience photos so no image ever breaks

Crafted with passion by Al-Mu'tasim | Mister Code
