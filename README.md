# NUVIQ AI Studio — Website

Next.js (App Router) ad-agency website for **NUVIQ AI Studio**: cinematic dark
"Spotlight Cinema" design built from the NUVIQ logo, with animated navbar,
site-wide currency switching, Vimeo work previews, Lenis smooth scrolling,
GSAP scroll animations and a Three.js spotlight particle hero.

## Pages
- `/` — hero showreel, marquee, selected Vimeo work, services with live prices, process, CTA
- `/work` — filterable Vimeo portfolio (hover = muted preview, click = full player)
- `/services` — all six services with deliverables and prices
- `/pricing` — plans, rate card, FAQ (all currency-aware)
- `/studio` — about / principles / process
- `/contact` — booking brief form (budget ranges follow selected currency)
- `/concepts` — the 5 homepage design directions as a visual draft

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build check
```

## Deploy on your domain (Vercel — easiest)
1. Push this folder to a GitHub repo.
2. vercel.com → Add New → Project → import the repo (framework auto-detected: Next.js).
3. Deploy, then Project → Settings → Domains → add your domain and follow the DNS records shown.
Any Node host works too: `npm run build && npm start`.

## Make it yours (3 edits)
1. **Your videos (any platform)** — in `lib/data.ts`, set `showreel.videoUrl`
   and each work item's `videoUrl` to whatever link you have: a Vimeo link
   (`vimeo.com/XXXXXXXXX`, unlisted links work too), a YouTube link
   (`youtube.com/watch?v=…`, `youtu.be/…`, Shorts), or a direct `.mp4`/`.webm`
   URL. Mix and match — the player adapts automatically, so there's no need
   to pick Vimeo *or* YouTube up front. Swap titles/posters alongside.
   (The old `vimeoId` field still works; its current value is Vimeo's public
   sample film, used only as a working placeholder. For Vimeo background
   previews, set each video's privacy to allow embedding.)
2. **Prices & currencies** — base prices are BDT in `lib/data.ts`;
   conversion rates live in `components/Currency.tsx` (`RATES`). Update rates
   there, or wire them to a live FX API.
3. **Contact form + email** — the form in `app/contact/page.tsx` is front-end
   only; connect Formspree / Resend / your CRM, and replace `hello@nuviq.studio`.

## Tech
Next.js 15 · React 19 · GSAP + ScrollTrigger · Lenis smooth scroll · Three.js ·
Vimeo Player embeds · Cinzel + Manrope (Google Fonts via next/font)

<!-- deploy trigger 2026-12-29 -->

<!-- auto-deploy test 2026-12-31 -->
