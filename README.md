# HypnoGoddess — Dr. Pamela Vaden, NMD

**"Doctor | Hypnotist | Comedian — Hypnosis that heals, connecting through laughter, and transforming your story into success."**

Official portfolio, booking, and media showcase website for **Dr. Pamela Vaden, NMD** (*HypnoGoddess*), a naturopathic doctor, Neuro-Emotional Technique (NET) practitioner, professional hypnotist, speaker, and stand-up comedian.

> **Status Note:** This repository holds the original static HTML/CSS/JS site (v1) and media assets, recently unarchived in preparation for a ground-up rebuild as a **Foundation Framework** (`earlalex/foundation`) child site.

---

## What This Site Covers

- **Hero & Direct Booking:** Introduces Dr. Pamela Vaden with direct Google Calendar appointment scheduling (`Book Your Session`) and a jump link to live show media (`See a Show`).
- **About & Credentials (`#about`):** Full biography highlighting her medical background (Doctorate of Naturopathic Medicine, Harvard academic experience, NET Practitioner), stage/street hypnosis, national & European comedy tours, youth empowerment work, and private celebrity coaching (*IconMaker*).
- **Specialized Services (`#services`):**
  - **Hypnotherapy Sessions** — Clinical and quantum-based subconscious reprogramming for phobias, addictions, trauma recovery, and behavior change.
  - **Stand-Up Comedy & Hypnosis Shows** — Customizable clean or uncensored hypnosis and stand-up sets for comedy clubs, festivals, schools, and corporate/private events.
  - **Keynotes & Education** — Talks and workshops covering mind-body-spirit medicine, neuropsychology, and the mechanics of hypnosis.
- **Success Stories (`#testimonials`):** Client and collaborator testimonials (including Charlie Mac, Rich Gifted, and Miss Noni Shaney).
- **Interactive Gallery & Upcoming Shows (`#showcase`):**
  - 20-photo interactive showcase gallery (`gallery/pic-0.jpg` – `pic-19.jpg`) with smooth main-display switching and a YouTube video modal overlay.
  - Dynamic **Upcoming Shows** schedule (`src/script.js`) designed to fetch and render tour dates & ticket links from a published Google Sheet.
- **Contact & Inquiries (`#contact`):** Direct email/phone/calendar links, social links (`@hypnogoddessisis`, `@HypnoGoddess`), and a Netlify-compatible booking/inquiry form (`Hypnotherapy Session`, `Stage Performance Booking`, `Workshop Inquiry`, `General Question`).

---

## Tech Stack & Project Structure

- **Frontend:** Vanilla HTML5, CSS3 (`Cinzel` & `Montserrat` via Google Fonts, Font Awesome 6 icons), and native ES Module JavaScript (`src/script.js`).
- **Forms & Scheduling:** Netlify Forms (`<form netlify>`) + Google Calendar Appointment Schedules.

```text
hypnogoddess/
├── index.html          # Single-page site markup, sections, gallery & video modal
├── src/
│   ├── style.css       # Layout, dark/gold visual theme, responsive styles & modal transitions
│   └── script.js       # Google Sheet tour-date loader, interactive gallery & YouTube modal
├── gallery/            # 20 stage, comedy & workshop showcase photos (pic-0..pic-19)
└── media/              # Logos, hero portraits, banners, about photos & backgrounds
```

---

## Local Preview

No build step is required for the current v1 static site—serve the root directory with any static server:

```bash
npx serve .
```

## Planned Rebuild Notes (Foundation Framework)
When migrating to a **Foundation Framework** child site:
- Convert oversized legacy PNG backgrounds (`media/bkgds/hero-bg.png` at ~11 MB and `media/hero-bg-1.png` at ~7.4 MB) and gallery images to compressed WebP with `loading="lazy"`.
- Replace the v1 Google Sheet HTML/CSV fetcher and Netlify form with Foundation's native Events/Calendar module, Contact/Booking API (`functions/api/`), and Google Workspace Drive + Cloudflare R2 media pipeline.
