# HypnoGoddess® — Dr. Pam (Foundation Framework Child Site)

Official thin-overlay website for **HypnoGoddess® (Dr. Pam)** — Clinical Hypnotherapist, International Stand-Up Comedian, and Stage Hypnotist — built on **Foundation Framework** (`earlalex/foundation`) and deployed on **Cloudflare Pages** (`hypnogoddess.pages.dev`).

> **Brand Naming Standard:** Use **Dr. Pam** across public site copy and store/event listings; use **Dr. Pamela Vaden** exclusively on the `/about` page.

---

## Live Features & Overlays

- **Cosmic Violet & Royal Gold Brand Experience & Smooth 3D Magic Stage:** Bespoke theme (`site/theme.css`, `site/theme.js`, `site/home-template.js`) with a smooth, high-resolution, performance-optimized Three.js 3D homepage visual (`sigmaRadians` clamped, fast load, zero main-thread stalls).
- **Google Drive–First Etsy Storefront & Session Bookings (`/shop`, `/detail`):**
  - Official HypnoGoddess merch (*MesmerPins*, Shirts, Astrology/Hypno Sigil Candles, Florida Water/Ancestral Spray Blends, Mugs — \$5.00 flat US shipping) + 4 Hypnotherapy session tiers (*Demonstration*, *Novelty*, *Clinical Therapy*, *Biospiritual PLT & QHHT*) + Comedy & Keynote bookings.
  - Live bidirectional Google Drive catalog (`02_Products_&_Inventory/Catalog/`) so Dr. Pam can drop product folders/photos directly into Google Drive or publish from `/admin` or **Foundation Studio** with Etsy filters, multi-photo galleries, variations, and buyer personalization.
- **2027 World Tour (`/events`):** All **46 separate World Tour 2027 events** powered by Foundation's Eventbrite-grade **Events Engine v2** (accessible modals, Registration Cart, promo codes, and direct booking links).
- **Collection-Grouped Photo Gallery (`/gallery`):** **59 curated photos** organized by collection sections with pill filters and in-collection lightbox navigation.
- **Official Videos (`/videos`) & The Quantum Mechanics of Hypnosis Journal (`/blog`):** Real `@HypnoGoddess` YouTube sessions/comedy clips and all 6 original journal articles.
- **Full-Page Smart Multi-Language Translation, Asset Tracker & Client-Isolated Analytics:** Full-page translation across all sections, native Snipe-IT × AssetTiger equipment/inventory tracker in `/admin`, and client-owned analytics ready to connect in `/admin` or **Foundation Studio**.

---

## Local Build & Cloudflare Pages Deployment

```bash
npm run build
```

`build.mjs` assembles Foundation Core (`../foundation-main` locally or `earlalex/foundation` in CI using `FOUNDATION_GITHUB_TOKEN`) and outputs the deployable site into `./dist`.

- **Cloudflare Pages Build Command:** `npm run build`
- **Build Output Directory:** `dist`
- **Secrets:** Configure strictly in Cloudflare Pages Encrypted Environment Variables (or via **Foundation Studio** / **Foundation Manager** with `ownedByAgency: false` isolation). See [`foundation-main/docs/CONFIGURATION_REFERENCE.md`](../foundation-main/docs/CONFIGURATION_REFERENCE.md).
