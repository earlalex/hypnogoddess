#!/usr/bin/env node
/**
 * build.mjs — HypnoGoddess (Dr. Pamela Vaden, NMD) Thin Overlay Builder
 *
 * Pulls Foundation Core (`earlalex/foundation` in CI, or local sibling `../foundation-main` in dev)
 * and overlays HypnoGoddess's `site/`, `assets/`, `wrangler.json`, `_headers`, `_redirects`,
 * `robots.txt`, `sitemap.xml`, and `llms.txt` into `./dist`.
 */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const SITE_ROOT = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const FOUNDATION_REPO = process.env.FOUNDATION_REPO || 'https://github.com/earlalex/foundation.git';
const FOUNDATION_REF = process.env.FOUNDATION_REF || 'main';
const IS_CI = Boolean(process.env.CI || process.env.CF_PAGES);

const localCore = process.env.FOUNDATION_LOCAL_PATH || path.resolve(SITE_ROOT, '..', 'foundation-main');
let corePath = '';
let tempDir = '';

if (!IS_CI && fs.existsSync(path.join(localCore, 'scripts', 'assemble-site.mjs'))) {
  corePath = localCore;
} else {
  tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'foundation-bootstrap-'));
  const token = (process.env.FOUNDATION_GITHUB_TOKEN || process.env.GITHUB_TOKEN || '').trim();
  const cloneArgs = [];
  if (token && FOUNDATION_REPO.startsWith('https://github.com/')) {
    const basic = Buffer.from(`x-access-token:${token}`).toString('base64');
    cloneArgs.push('-c', `http.https://github.com/.extraheader=AUTHORIZATION: basic ${basic}`);
  }
  cloneArgs.push('clone', '--depth', '1', '--branch', FOUNDATION_REF, FOUNDATION_REPO, tempDir);
  try {
    execFileSync('git', cloneArgs, { stdio: 'inherit' });
  } catch (err) {
    console.error('[Foundation Build]: Failed to clone Foundation core. Ensure FOUNDATION_GITHUB_TOKEN is set as a Cloudflare Pages Encrypted Secret.');
    process.exit(1);
  }
  corePath = tempDir;
}

const HEAD_INJECT_HTML = `
  <meta name="description" content="HypnoGoddess® (Dr. Pamela Vaden, NMD) — Clinical hypnotherapy, international stand-up comedy &amp; stage hypnosis, keynote speaking, 2027 Global Tour, and official HypnoGoddess merch. Shift Your Mind... Change Your Reality." />
  <meta name="theme-color" content="#0B0616" />
  <link rel="canonical" href="https://hypnogoddess.pages.dev/" />
  <link rel="icon" type="image/x-icon" href="/favicon.ico" />
  <link rel="icon" type="image/png" sizes="32x32" href="./assets/icons/favicon-32x32.png" />
  <link rel="icon" type="image/png" sizes="16x16" href="./assets/icons/favicon-16x16.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="./assets/icons/apple-touch-icon.png" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="HypnoGoddess — Dr. Pamela Vaden, NMD" />
  <meta property="og:url" content="https://hypnogoddess.pages.dev/" />
  <meta property="og:title" content="HypnoGoddess® — Dr. Pamela Vaden, NMD | Hypnosis • Comedy • Science • Transformation" />
  <meta property="og:description" content="Shift Your Mind... Change Your Reality. Book clinical &amp; biospiritual hypnotherapy sessions, catch the 2027 Global Tour, and shop official HypnoGoddess merch." />
  <meta property="og:image" content="https://hypnogoddess.pages.dev/assets/images/hypnogoddess-og-card.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:site" content="@HypnoGoddesss" />
  <meta name="twitter:title" content="HypnoGoddess® — Dr. Pamela Vaden, NMD" />
  <meta name="twitter:description" content="Hypnosis • Comedy • Science • Transformation. Clinical hypnotherapy, 2027 Global Tour, keynote speaking &amp; official merch." />
  <meta name="twitter:image" content="https://hypnogoddess.pages.dev/assets/images/hypnogoddess-og-card.jpg" />
  <link rel="preload" as="image" href="./assets/images/hypnogoddess-logo.webp" fetchpriority="high" />
  <link rel="preload" as="image" href="./assets/images/ig/ueni-54.jpg" fetchpriority="high" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700;800&family=Cormorant+Garamond:ital,wght@0,600;1,600;1,700&family=Kaushan+Script&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" onload="this.onload=null;this.rel='stylesheet'" />
  <noscript><link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700;800&family=Cormorant+Garamond:ital,wght@0,600;1,600;1,700&family=Kaushan+Script&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" /></noscript>
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "name": "Dr. Pamela Vaden",
        "alternateName": ["HypnoGoddess", "Dr. Pam"],
        "honorificPrefix": "Dr.",
        "honorificSuffix": "NMD",
        "jobTitle": "Naturopathic Doctor, Clinical Hypnotherapist, International Comedian & Stage Hypnotist",
        "url": "https://hypnogoddess.pages.dev/",
        "image": "https://hypnogoddess.pages.dev/assets/images/dr-pamela-vaden-portrait.jpg",
        "telephone": "+1-520-477-1870",
        "email": "mailto:middlepillarhealth@gmail.com",
        "sameAs": [
          "https://hypnogoddess.org/",
          "https://www.instagram.com/hypnogoddessisis",
          "https://www.youtube.com/@HypnoGoddess",
          "https://www.tiktok.com/@hypnogoddessisis",
          "https://www.facebook.com/HypnoGoddessIsis/",
          "https://x.com/HypnoGoddesss",
          "https://www.linkedin.com/in/drpamelavaden"
        ]
      },
      {
        "@type": "LocalBusiness",
        "name": "HypnoGoddess® — Hypnotherapy & Entertainment",
        "description": "Clinical and biospiritual hypnotherapy, international stand-up comedy & stage hypnosis shows, keynote speaking, and official HypnoGoddess merchandise by Dr. Pamela Vaden, NMD.",
        "url": "https://hypnogoddess.pages.dev/",
        "logo": "https://hypnogoddess.pages.dev/assets/images/hypnogoddess-logo.webp",
        "image": "https://hypnogoddess.pages.dev/assets/images/hypnogoddess-og-card.jpg",
        "telephone": "+1-520-477-1870",
        "email": "middlepillarhealth@gmail.com",
        "priceRange": "$7.35 - $750",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Phoenix",
          "addressRegion": "AZ",
          "addressCountry": "US"
        },
        "founder": {
          "@type": "Person",
          "name": "Dr. Pamela Vaden, NMD"
        }
      },
      {
        "@type": "EventSeries",
        "name": "HypnoGoddess World Tour 2027 — One Mic. Every Continent.",
        "startDate": "2027-04-16",
        "endDate": "2027-09-25",
        "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
        "performer": {
          "@type": "Person",
          "name": "HypnoGoddess (Dr. Pamela Vaden, NMD)"
        },
        "image": "https://hypnogoddess.pages.dev/assets/images/world-tour-2027-flyer.jpg",
        "description": "46-stop HypnoGoddess World Tour 2027 across Asia (Seoul, Beijing, Singapore, Tokyo, Osaka), South America (Lima), Africa (Lagos, Nairobi, Dar es Salaam), Australia (Perth, Brisbane), USA Texas Leg (Houston, San Antonio), and 33 European dates."
      }
    ]
  }
  </script>
`;

try {
  const { assembleSite } = await import(pathToFileURL(path.join(corePath, 'scripts', 'assemble-site.mjs')).href);
  assembleSite({
    siteRoot: SITE_ROOT,
    outDir: path.join(SITE_ROOT, 'dist'),
    foundationRepo: FOUNDATION_REPO,
    foundationRef: FOUNDATION_REF,
    localFoundationPath: corePath,
    siteName: 'hypnogoddess',
    htmlTitle: 'HypnoGoddess® — Dr. Pamela Vaden, NMD | Hypnosis • Comedy • Science • Transformation',
    headInjectHtml: HEAD_INJECT_HTML
  });
} finally {
  if (tempDir) fs.rmSync(tempDir, { recursive: true, force: true });
}
