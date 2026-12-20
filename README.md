# HypnoGoddess® — Dr. Pamela Vaden, NMD (Foundation Framework Child Site)

Official thin-overlay website for **HypnoGoddess® (Dr. Pamela Vaden, NMD)** — Doctor of Naturopathic Medicine, Clinical Hypnotherapist, International Stand-Up Comedian, and Stage Hypnotist — built on **Foundation Framework** (`earlalex/foundation`) and deployed on Cloudflare Pages.

## Features Ported & Built on Foundation
- **Bespoke Cosmic Violet & Royal Gold Brand Experience** (`site/theme.css`, `site/home-template.js`, `site/theme.js`) inspired by Dr. Pamela Vaden's official banner and 2027 Global Tour artwork.
- **Official Store & Session Bookings (`/shop`):**
  - All 5 real merch items from `hypnogoddess.org`: *MesmerPins - Hypnotic Gold Spinner ($21.00)*, *“I Got Hypnotized by HypnoGoddess” Shirts*, *Astrology/Hypno Sigil Candles*, *Florida Water/Ancestral Spray Blends*, and *“Don’t Look Me In the Eye Unless You’re Ready to Change” Mugs* ($5.00 flat shipping within the United States only).
  - All 4 priced Hypnotherapy tiers (*Demonstration $180 / 30 Mins*, *Novelty $300 / 1 Hr*, *Clinical Therapy $600 / Hr*, *Biospiritual PLT & QHHT $750 / Hr*) plus custom booking for *Stand-Up Comedy & Stage Hypnosis Shows* and *Keynote Speaking*.
- **2027 Global Tour (`/events`):** All 12 stops from her 2027 Global Tour Poster (Beijing, Singapore, Tokyo, Osaka, Lima, Lagos, London at The Camden Club, Nairobi, Dar es Salaam, Perth, Brisbane, and Europe Sep–Nov 2027).
- **Official Videos (`/videos`):** Real `@HypnoGoddess` YouTube talks, street hypnosis, and live sessions (zero placeholder videos).
- **Photo Gallery (`/gallery`):** 22 optimized photos covering stage hypnosis, stand-up comedy, street hypnosis, workshops, and 2027 tour key art.
- **The Quantum Mechanics of Hypnosis Journal:** Interactive reader for all 6 real articles from `hypnogoddess.org`.
- **Direct Google Calendar Booking & Client-Owned Analytics Ready:** Direct scheduling link wired throughout `/`, `/shop`, `/events`, and `/contact`. Owner analytics (GA4, GTM, Cloudflare Web Analytics, Microsoft Clarity, Meta Pixel, TikTok Pixel) can be connected anytime by Dr. Pamela Vaden in `/admin#tab=seo` or **Foundation Studio**.

## Local Development Build
```bash
npm run build
```
`build.mjs` pulls Foundation Core (`../foundation-main` locally or `earlalex/foundation` in CI using the `FOUNDATION_GITHUB_TOKEN` Cloudflare Pages secret) and outputs the complete deployable site into `./dist`.
