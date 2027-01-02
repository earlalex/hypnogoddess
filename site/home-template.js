/**
 * site/home-template.js — Full-Power HypnoGoddess® Entertainment & World Tour Portal
 * Accessible at /?experience=hypnogoddess (and /hypnogoddess via redirect).
 * Preserves every signature wow-factor section (Live 3D Three.js Stage, Choose-One-Card Lab,
 * Playable 3-Stage Sleep Gun Arcade, 46-Stop World Tour Explorer, All 4 Hypnotherapy Tiers +
 * Live Bookings, All 5 Official Merch Products, Multi-Platform Videos, Stage Mosaic, Voices,
 * Mind-Science Journal, Monthly Subscriptions & Unified VIP Hub) with 100% unique photography,
 * condensed zero-double-spacing bottom flow, and layered esoteric sacred-symbol background depth.
 */
import {
  BOOKING_CALENDAR_URL,
  HOLIDAY_SALE,
  formatUsd,
  HYPNOGODDESS_CONTACT,
  HYPNOGODDESS_PRODUCTS,
  TOUR_2027_STOPS,
  HYPNOGODDESS_TESTIMONIALS,
  HYPNOGODDESS_ARTICLES,
  HYPNOGODDESS_GALLERY
} from './data.js';
import {
  YOUTUBE_FULL_VIDEOS,
  YOUTUBE_SHORTS,
  YOUTUBE_STREAMS,
  INSTAGRAM_REELS,
  TIKTOK_VIDEOS
} from './media-catalog.js';

function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// 8 completely unique live stage, comedy & studio photos (zero overlap with Hero, Sessions, Stage Cards, or Voices)
const UNIQUE_STAGE_MOSAIC = [
  { src: './assets/images/press/dr-pam-studio-white-closeup.jpg', title: 'HypnoGoddess® Official Studio Portrait' },
  { src: './assets/images/press/hypnogoddess-stage-volunteer-hd.jpg', title: 'Live Onstage Volunteer Induction' },
  { src: './assets/images/gallery/pic-2.jpg', title: 'House of Comedy — Stage Volunteers' },
  { src: './assets/images/gallery/pic-4.jpg', title: 'Unscripted Street Hypnosis Row' },
  { src: './assets/images/press/hypnogoddess-pocketwatch-clean.jpg', title: 'Classic Silver Pocket-Watch Session' },
  { src: './assets/images/gallery/pic-5.jpg', title: 'Intimate Club Comedy & Trance Set' },
  { src: './assets/images/gallery/pic-16.jpg', title: 'Stir Crazy Comedy Club Headliner' },
  { src: './assets/images/press/dr-pam-studio-white-full.jpg', title: 'Headliner Editorial Portrait' }
];

// Unique non-repeating imagery for the 4 hypnotherapy session tiers
const SESSION_UNIQUE_PHOTOS = {
  'hypnotherapy-session-therapy': './assets/images/clinical/naturopathic-stethoscope-herbs.jpg',
  'hypnotherapy-session-biospiritual': './assets/images/clinical/crystal-pendulum-stones.webp',
  'hypnotherapy-session-novelty': './assets/images/clinical/integrative-zen-candle.jpg',
  'hypnotherapy-session-demonstration': './assets/images/ig/ueni-47.jpg'
};

// Unique portrait images for the 3 voices strip (zero overlap with Hero or Mosaic)
const VOICE_UNIQUE_PHOTOS = [
  './assets/images/charlie-mac-weight-loss.jpg',
  './assets/images/gallery/pic-12.jpg',
  './assets/images/gallery/pic-6.jpg'
];

export function renderHypnoGoddessHomeHTML() {
  const sessionItems = HYPNOGODDESS_PRODUCTS.filter((p) => p.category === 'Hypnotherapy Sessions');
  const merchItems = HYPNOGODDESS_PRODUCTS.filter((p) => p.category === 'HypnoGoddess Merch');
  const stageItems = HYPNOGODDESS_PRODUCTS.filter((p) => p.category === 'Live Shows & Keynotes');
  const stageUniquePhotos = [
    './assets/images/services/comedy-hypnosis-shows.jpg',
    './assets/images/ig/ueni-41.jpg'
  ];

  const regionCounts = {
    All: TOUR_2027_STOPS.length,
    Asia: TOUR_2027_STOPS.filter((s) => s.region === 'Asia').length,
    'South America': TOUR_2027_STOPS.filter((s) => s.region === 'South America').length,
    Africa: TOUR_2027_STOPS.filter((s) => s.region === 'Africa').length,
    Australia: TOUR_2027_STOPS.filter((s) => s.region === 'Australia').length,
    'USA — Texas Leg': TOUR_2027_STOPS.filter((s) => s.region === 'USA — Texas Leg').length,
    Europe: TOUR_2027_STOPS.filter((s) => s.region === 'Europe').length
  };

  const isHolidaySale = HOLIDAY_SALE.isActive();
  const totalVideos =
    YOUTUBE_FULL_VIDEOS.length +
    YOUTUBE_SHORTS.length +
    YOUTUBE_STREAMS.length +
    TIKTOK_VIDEOS.length +
    INSTAGRAM_REELS.length;

  return `
    <div class="hg-home">
      <!-- Slim Top Switcher Back to Dr. Pam Clinical Practice -->
      <div class="hg-clinical-return-bar" role="region" aria-label="Switch to Clinical Practice">
        <div class="hg-container hg-clinical-return-inner">
          <span>&#10022; You are exploring the <strong>HypnoGoddess&reg; Entertainment &amp; World Tour</strong> portal</span>
          <a href="/" data-link class="hg-clinical-return-link">&larr; Switch to Dr. Pam&rsquo;s Clinical Practice</a>
        </div>
      </div>

      ${
        isHolidaySale
          ? `
      <!-- HOLIDAY SEASON 65% OFF PROMO RIBBON (Auto-expires after 1/31/2027) -->
      <div class="hg-holiday-ribbon" role="region" aria-label="Holiday Season Sale">
        <div class="hg-container hg-holiday-ribbon-inner">
          <span class="hg-holiday-pill">✦ HOLIDAY SEASON SALE · 65% OFF</span>
          <span class="hg-holiday-copy">Enjoy <strong>65% OFF</strong> all hypnotherapy sessions &amp; official merch now through <strong>${HOLIDAY_SALE.endsDisplay}</strong>!</span>
          <a href="/shop" data-link class="hg-holiday-cta">Shop 65% Off →</a>
        </div>
      </div>`
          : ''
      }

      <!-- =================================================================
           1. LIVE 3D THREE.JS MAGICAL HERO STAGE ("NOW YOU SEE ME" VIBES)
           ================================================================= -->
      <section class="hg-hero-stage" id="magic-hero">
        <div class="hg-three-stage" id="hg-three-stage" aria-hidden="true"></div>

        <div class="hg-container">
          <div class="hg-hero-grid">
            <div>
              <div style="display:flex;align-items:center;gap:14px;margin-bottom:0.65rem;flex-wrap:wrap;">
                <img src="./assets/images/hypnogoddess-logo.webp" alt="HypnoGoddess Official Crest" width="76" height="76" style="width:76px;height:76px;object-fit:contain;filter:drop-shadow(0 0 18px rgba(232,190,96,0.45));" fetchpriority="high" />
                <p class="hg-flyer-kicker" style="margin:0;">THE ENERGY. THE EXPERIENCE. THE GODDESS.</p>
              </div>
              <h1 class="hg-flyer-wordmark">
                <span class="hg-word-hypno">HYPNO</span>
                <span class="hg-word-goddess">Goddess</span>
              </h1>

              <div class="hg-eye-divider">
                <span>👁 WORLD TOUR 2027</span>
              </div>

              <p class="hg-hero-tagline-script">
                One Mic. Every Continent. All Energy. No Limits.
              </p>

              <p class="hg-subcopy">
                Step inside the mind-bending entertainment world of <strong>Dr. Pam</strong> — international stand-up comedian, live stage &amp; street hypnotist, and Naturopathic Doctor. Where sharp comedy meets mental&nbsp;magic.
                <span class="hg-hero-mantra">
                  <span class="hg-mantra-line">You will feel&nbsp;it.</span>
                  <span class="hg-mantra-line">You will remember&nbsp;it.</span>
                </span>
              </p>

              <div class="hg-hero-ctas">
                <a href="/events" data-link class="hg-btn-gold">
                  🌍 All ${TOUR_2027_STOPS.length} World Tour Events
                </a>
                <a href="${BOOKING_CALENDAR_URL}" target="_blank" rel="noopener noreferrer" class="hg-btn-violet">
                  ✦ Book a Session ↗
                </a>
                <a href="/?experience=epk" data-link class="hg-btn-ghost">
                  📰 Electronic Press Kit
                </a>
                <a href="/?experience=hypnogoddess#sleep-gun-arcade" class="hg-btn-ghost">
                  🎮 Play Sleep Gun Game
                </a>
              </div>

              <!-- Interactive 3D Stage Controls -->
              <div class="hg-spell-bar" role="group" aria-label="Interactive 3D magic stage controls">
                <button type="button" class="hg-spell-btn" id="hg-btn-replay-intro">✨ Replay 3D Magic Intro</button>
                <button type="button" class="hg-spell-btn" id="hg-btn-scatter-cards">🃏 Scatter 3D Cards</button>
                <button type="button" class="hg-spell-btn" id="hg-btn-cast-ripple">🌀 Cast Trance Ripple</button>
                <button type="button" class="hg-spell-btn" id="hg-btn-swing-pendulum">🕰️ Swing Pendulum</button>
              </div>
            </div>

            <!-- Interactive Magical Portrait Medallion -->
            <div class="hg-magic-medallion">
              <div class="hg-medallion-frame">
                <img
                  id="hg-hero-active-photo"
                  src="./assets/images/press/hypnogoddess-pink-suit-hd.jpg"
                  alt="HypnoGoddess — Dr. Pam live stage headliner portrait"
                  width="1170"
                  height="2080"
                  fetchpriority="high"
                  decoding="async"
                />
              </div>

              <div class="hg-portrait-switcher" role="group" aria-label="Switch HypnoGoddess stage persona">
                <button type="button" class="hg-portrait-chip active" data-photo="./assets/images/press/hypnogoddess-pink-suit-hd.jpg" data-alt="HypnoGoddess live stage glamour portrait">🎤 Headliner</button>
                <button type="button" class="hg-portrait-chip" data-photo="./assets/images/ig/ueni-38.webp" data-alt="Dr. Pam World Tour 2027 official portrait">👑 World Tour</button>
                <button type="button" class="hg-portrait-chip" data-photo="./assets/images/ig/ueni-52.webp" data-alt="HypnoGoddess holding silver pocket watch">🕰️ Pendulum</button>
                <button type="button" class="hg-portrait-chip" data-photo="./assets/images/ig/ueni-60.webp" data-alt="HypnoGoddess optical spiral illusion portrait">🌀 Illusion</button>
              </div>

              <div class="hg-hero-statbar">
                <div>
                  <strong>${TOUR_2027_STOPS.length} Stops</strong>
                  <span>2027 World Tour</span>
                </div>
                <div>
                  <strong>${isHolidaySale ? '65% OFF' : '$180–$750'}</strong>
                  <span>${isHolidaySale ? `Sale Thru ${HOLIDAY_SALE.endsDisplay}` : '4 Session Tiers'}</span>
                </div>
                <div>
                  <strong>6 Regions</strong>
                  <span>Every Continent</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- =================================================================
           2. INTERACTIVE "PICK YOUR CARD" MIND-READ ILLUSION LAB
           ================================================================= -->
      <section class="hg-section" id="illusion-lab">
        <img src="./assets/images/accents/triple-goddess-gold.png" alt="" aria-hidden="true" class="hg-eso hg-eso-triple-top" loading="lazy" />
        <div class="hg-container">
          <div class="hg-illusion-lab hg-depth-card">
            <img src="./assets/images/accents/hypnotic-eye-gold.png" alt="" aria-hidden="true" class="hg-depth-eye" loading="lazy" />
            <img src="./assets/images/accents/filigree-corner-gold.png" alt="" aria-hidden="true" class="hg-filigree hg-filigree-tl" loading="lazy" />
            <img src="./assets/images/accents/filigree-corner-gold.png" alt="" aria-hidden="true" class="hg-filigree hg-filigree-br" loading="lazy" />
            <div style="text-align:center;max-width:700px;margin:0 auto;">
              <p class="hg-eyebrow" style="justify-content:center;">✦ INTERACTIVE SUBCONSCIOUS EXPERIMENT</p>
              <h2 class="hg-heading">Choose One Card &amp; <span class="hg-script-accent">Reveal Your Trance Archetype</span></h2>
              <p class="hg-subcopy" style="margin:0 auto;">
                Let your eye lock onto the symbol pulling your attention right now, tap to flip it, and see how Dr. Pam reads your subconscious entry point.
              </p>
            </div>

            <div class="hg-tarot-grid" id="hg-tarot-grid">
              <button type="button" class="hg-magic-card" data-archetype="oracle">
                <div class="hg-magic-card-face hg-magic-card-front">
                  <span class="hg-card-glyph" aria-hidden="true">👁</span>
                  <strong style="font-family:'Cinzel',serif;color:#FAE096;letter-spacing:0.12em;">THE ALL-SEEING EYE</strong>
                  <span style="font-size:0.8rem;color:#C8B8E8;">Tap to Flip &amp; Reveal</span>
                </div>
                <div class="hg-magic-card-face hg-magic-card-back">
                  <span style="font-size:0.72rem;font-weight:800;letter-spacing:0.16em;color:#FAE096;">YOUR ARCHETYPE</span>
                  <strong style="font-family:'Cinzel',serif;font-size:1.15rem;color:#FFFFFF;">The Quantum Visionary</strong>
                  <p style="margin:0;font-size:0.84rem;color:#DFD5F5;line-height:1.5;">You notice patterns others miss and crave deep soul clarity beyond surface habits.</p>
                  <span style="font-size:0.78rem;font-weight:800;color:#FAE096;">${isHolidaySale ? 'Match: Biospiritual / QHHT ($262.50)' : 'Match: Biospiritual / QHHT ($750)'}</span>
                </div>
              </button>

              <button type="button" class="hg-magic-card" data-archetype="pendulum">
                <div class="hg-magic-card-face hg-magic-card-front">
                  <span class="hg-card-glyph" aria-hidden="true">☾</span>
                  <strong style="font-family:'Cinzel',serif;color:#FAE096;letter-spacing:0.12em;">THE CRESCENT WATCH</strong>
                  <span style="font-size:0.8rem;color:#C8B8E8;">Tap to Flip &amp; Reveal</span>
                </div>
                <div class="hg-magic-card-face hg-magic-card-back">
                  <span style="font-size:0.72rem;font-weight:800;letter-spacing:0.16em;color:#FAE096;">YOUR ARCHETYPE</span>
                  <strong style="font-family:'Cinzel',serif;font-size:1.15rem;color:#FFFFFF;">The Deep Alchemist</strong>
                  <p style="margin:0;font-size:0.84rem;color:#DFD5F5;line-height:1.5;">Ready to dissolve anxiety, old habits, or weight/craving loops at the subconscious root.</p>
                  <span style="font-size:0.78rem;font-weight:800;color:#FAE096;">${isHolidaySale ? 'Match: Clinical Therapy ($210/hr)' : 'Match: Clinical Therapy ($600/hr)'}</span>
                </div>
              </button>

              <button type="button" class="hg-magic-card" data-archetype="spark">
                <div class="hg-magic-card-face hg-magic-card-front">
                  <span class="hg-card-glyph" aria-hidden="true">✦</span>
                  <strong style="font-family:'Cinzel',serif;color:#FAE096;letter-spacing:0.12em;">THE GOLDEN SPARK</strong>
                  <span style="font-size:0.8rem;color:#C8B8E8;">Tap to Flip &amp; Reveal</span>
                </div>
                <div class="hg-magic-card-face hg-magic-card-back">
                  <span style="font-size:0.72rem;font-weight:800;letter-spacing:0.16em;color:#FAE096;">YOUR ARCHETYPE</span>
                  <strong style="font-family:'Cinzel',serif;font-size:1.15rem;color:#FFFFFF;">The Curious Skeptic</strong>
                  <p style="margin:0;font-size:0.84rem;color:#DFD5F5;line-height:1.5;">You want to feel hypnosis firsthand with real arm-levitation proof in 30 minutes.</p>
                  <span style="font-size:0.78rem;font-weight:800;color:#FAE096;">${isHolidaySale ? 'Match: Demonstration ($63)' : 'Match: Demonstration ($180)'}</span>
                </div>
              </button>

              <button type="button" class="hg-magic-card" data-archetype="crown">
                <div class="hg-magic-card-face hg-magic-card-front">
                  <span class="hg-card-glyph" aria-hidden="true">♛</span>
                  <strong style="font-family:'Cinzel',serif;color:#FAE096;letter-spacing:0.12em;">THE CROWNED LOTUS</strong>
                  <span style="font-size:0.8rem;color:#C8B8E8;">Tap to Flip &amp; Reveal</span>
                </div>
                <div class="hg-magic-card-face hg-magic-card-back">
                  <span style="font-size:0.72rem;font-weight:800;letter-spacing:0.16em;color:#FAE096;">YOUR ARCHETYPE</span>
                  <strong style="font-family:'Cinzel',serif;font-size:1.15rem;color:#FFFFFF;">The Magnetic Icon</strong>
                  <p style="margin:0;font-size:0.84rem;color:#DFD5F5;line-height:1.5;">You thrive on storytelling, creative flow, and stage energy — ready for live immersion.</p>
                  <span style="font-size:0.78rem;font-weight:800;color:#FAE096;">${isHolidaySale ? 'Match: Novelty ($105) or Live Show' : 'Match: Novelty ($300) or Live Show'}</span>
                </div>
              </button>
            </div>

            <div class="hg-illusion-result" id="hg-illusion-result" aria-live="polite">
              <div>
                <p style="margin:0 0 4px;font-size:0.74rem;font-weight:800;letter-spacing:0.16em;color:#FAE096;text-transform:uppercase;">SUBCONSCIOUS MATCH UNLOCKED</p>
                <p id="hg-illusion-result-text" style="margin:0;color:#F9F5FF;font-size:0.96rem;"></p>
              </div>
              <div style="display:flex;gap:0.65rem;flex-wrap:wrap;">
                <a href="${BOOKING_CALENDAR_URL}" target="_blank" rel="noopener noreferrer" class="hg-btn-gold" style="padding:10px 20px;font-size:0.84rem;">Book Matched Session ↗</a>
                <button type="button" id="hg-reset-cards" class="hg-btn-ghost" style="padding:10px 16px;font-size:0.84rem;">Shuffle &amp; Try Again</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- =================================================================
           2B. PLAYABLE 3-STAGE GAME: MF HYPNOGODDESS — SLEEP GUN OVERDRIVE
           ================================================================= -->
      <div id="sleep-gun-arcade-host">
        <section class="hg-section" id="sleep-gun-arcade" style="min-height: 480px; display: flex; align-items: center; justify-content: center;">
          <div class="hg-container" style="text-align: center; opacity: 0.85;">
            <p class="hg-eyebrow">✦ INTERACTIVE COSMIC ARCADE</p>
            <h2 class="hg-heading">MF HypnoGoddess: <span class="hg-script-accent">Sleep Gun Overdrive</span></h2>
            <p class="hg-subcopy" style="margin: 0.75rem auto 0;">Loading 3-stage interactive arcade experience&hellip;</p>
          </div>
        </section>
      </div>

      <!-- =================================================================
           3. WORLD TOUR 2027 INTERACTIVE EXPLORER (ALL 46 STOPS)
           ================================================================= -->
      <section class="hg-section hg-section-alt" id="tour-2027">
        <img src="./assets/images/accents/chaos-star-gold.png" alt="" aria-hidden="true" class="hg-eso hg-eso-chaos-left" loading="lazy" />
        <img src="./assets/images/accents/eye-of-horus-gold.png" alt="" aria-hidden="true" class="hg-eso hg-eso-horus-right" loading="lazy" />
        <div class="hg-container">
          <div class="hg-tour-grid">
            <div class="hg-tour-poster-wrap">
              <img
                src="./assets/images/world-tour-2027-flyer.webp"
                alt="HypnoGoddess World Tour 2027 Master Flyer — 46 stops worldwide"
                width="898"
                height="1200"
                loading="lazy"
              />
            </div>

            <div>
              <p class="hg-eyebrow">✦ ONE MIC. EVERY CONTINENT.</p>
              <h2 class="hg-heading">World Tour 2027 <span class="hg-script-accent">(${TOUR_2027_STOPS.length} Stops)</span></h2>
              <p class="hg-subcopy">
                Filter by continent or search your city below to RSVP or book Dr. Pam for your venue.
              </p>

              <div class="hg-tour-controls">
                <div class="hg-tour-tabs" id="hg-tour-tabs" role="tablist" aria-label="Filter World Tour by continent">
                  ${Object.entries(regionCounts)
                    .map(
                      ([region, count], i) => `
                    <button type="button" class="hg-tour-tab ${i === 0 ? 'active' : ''}" data-region="${esc(region)}">
                      ${esc(region)} (${count})
                    </button>
                  `
                    )
                    .join('')}
                </div>

                <label for="hg-tour-search" class="sr-only">Search World Tour cities</label>
                <input
                  type="search"
                  id="hg-tour-search"
                  class="hg-tour-search"
                  placeholder="Search city or country (Tokyo, Lagos, Houston, Paris, London)..."
                />
              </div>

              <div class="hg-tour-list" id="hg-tour-list" style="max-height: 340px;">
                ${TOUR_2027_STOPS.map(
                  (stop) => `
                  <a href="/events" data-link class="hg-tour-stop" data-region="${esc(stop.region)}" data-search="${esc((stop.city + ' ' + stop.dateDisplay + ' ' + stop.region + ' ' + stop.venueName).toLowerCase())}">
                    <span class="hg-tour-stop-date">${esc(stop.dateDisplay)}</span>
                    <span class="hg-tour-stop-city">${stop.flag} ${esc(stop.city)}</span>
                    <span class="hg-tour-stop-region">${esc(stop.region)} · ${esc(stop.venueName)}</span>
                  </a>
                `
                ).join('')}
              </div>

              <div class="hg-hero-ctas" style="margin-top: 1.15rem;">
                <a href="/events" data-link class="hg-btn-gold">All ${TOUR_2027_STOPS.length} Event Pages →</a>
                <a href="/contact" data-link class="hg-btn-ghost">Promoter &amp; Venue Inquiries</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- =================================================================
           4. HYPNOTHERAPY SESSIONS (ALL 4 TIERS) + LIVE SHOWS & KEYNOTES
           ================================================================= -->
      <section class="hg-section" id="services">
        <img src="./assets/images/accents/egyptian-djed-gold.png" alt="" aria-hidden="true" class="hg-eso hg-eso-djed-left" loading="lazy" />
        <img src="./assets/images/accents/hamsa-gold.png" alt="" aria-hidden="true" class="hg-eso hg-eso-hamsa-right" loading="lazy" />
        <div class="hg-container">
          <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:1rem;margin-bottom:1.5rem;">
            <div>
              <p class="hg-eyebrow">✦ BOOK SESSIONS, LIVE SHOWS &amp; KEYNOTES</p>
              <h2 class="hg-heading">Hypnotherapy Tiers &amp; <span class="hg-script-accent">Live Bookings</span></h2>
              <p class="hg-subcopy">Private 1-on-1 clinical &amp; biospiritual sessions (in Phoenix or worldwide) alongside stand-up comedy, stage hypnosis, and keynote speaking.</p>
            </div>
            <div style="display:flex;gap:0.65rem;flex-wrap:wrap;">
              <a href="${BOOKING_CALENDAR_URL}" target="_blank" rel="noopener noreferrer" class="hg-btn-gold" style="padding:10px 18px;font-size:0.84rem;">Open Live Calendar ↗</a>
              <a href="/" data-link class="hg-btn-ghost" style="padding:10px 16px;font-size:0.84rem;">Clinical Practice View →</a>
            </div>
          </div>

          <!-- All 4 Priced Hypnotherapy Session Tiers -->
          <div class="hg-grid-4">
            ${sessionItems
              .map((item) => {
                const saleLabel = formatUsd(item.pricing?.basePrice || 0);
                const regCents = item.pricing?.compareAtPrice;
                const regLabel = regCents ? formatUsd(regCents) : '';
                const imgSrc = SESSION_UNIQUE_PHOTOS[item.id] || item.image;
                return `
                <article class="hg-card">
                  <div class="hg-card-media" style="aspect-ratio:16/10;">
                    <img src="${esc(imgSrc)}" alt="${esc(item.title)}" loading="lazy" />
                    <span class="hg-card-badge">${regCents ? `65% OFF · ${esc(item.durationLabel || 'Session')}` : esc(item.durationLabel || 'Session')}</span>
                  </div>
                  <div class="hg-card-body" style="padding:1.05rem;">
                    <h3 class="hg-card-title" style="font-size:1rem;">${esc(item.title.replace('Hypnotherapy Session — ', ''))}</h3>
                    <p class="hg-card-price" style="font-size:1.15rem;">
                      ${regLabel ? `<s class="hg-price-compare">${regLabel}</s> ` : ''}
                      <span>${saleLabel}</span>
                      <span style="font-size:0.76rem;font-weight:600;color:#cabee4;">/ ${esc(item.durationLabel)}</span>
                    </p>
                    ${regCents ? `<p class="hg-sale-note">✦ Holiday Sale · Thru ${HOLIDAY_SALE.endsDisplay}</p>` : ''}
                    <p class="hg-card-desc" style="font-size:0.85rem;">${esc(item.description)}</p>
                    <div class="hg-card-actions" style="margin-top:auto;">
                      <a href="${BOOKING_CALENDAR_URL}" target="_blank" rel="noopener noreferrer" class="hg-btn-gold" style="padding:8px 14px;font-size:0.8rem;">Book Now ↗</a>
                      <a href="/detail?id=${encodeURIComponent(item.id)}" data-link class="hg-btn-violet" style="padding:8px 13px;font-size:0.8rem;">Details</a>
                    </div>
                  </div>
                </article>
              `;
              })
              .join('')}
          </div>

          <!-- 2 Live Stage & Keynote Booking Cards (Unique Photos incl. Dr. Pam "SLEEP!" TV Studio Shot) -->
          <div class="hg-grid-2-compact" style="margin-top:1.45rem;">
            ${stageItems
              .map(
                (item, idx) => `
                <article class="hg-card hg-card-horizontal">
                  <div class="hg-card-media">
                    <img src="${esc(stageUniquePhotos[idx] || item.image)}" alt="${esc(item.title)}" loading="lazy" />
                    <span class="hg-card-badge">Live Booking</span>
                  </div>
                  <div class="hg-card-body">
                    <h3 class="hg-card-title">${esc(item.title)}</h3>
                    <p style="margin:0;font-size:0.8rem;font-weight:700;color:#FAE096;">${esc(item.subtitle)}</p>
                    <p class="hg-card-desc">${esc(item.description)}</p>
                    <div class="hg-card-actions">
                      <a href="/contact?subject=${encodeURIComponent(item.inquirySubject || item.title)}" data-link class="hg-btn-gold" style="padding:9px 16px;font-size:0.82rem;">Request Booking Quote</a>
                    </div>
                  </div>
                </article>
              `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- =================================================================
           5. OFFICIAL HYPNOGODDESS MERCH (ALL 5 REAL PRODUCTS)
           ================================================================= -->
      <section class="hg-section hg-section-alt" id="merch">
        <img src="./assets/images/accents/open-hypnotize-gold.png" alt="" aria-hidden="true" class="hg-eso hg-eso-spiral-left" loading="lazy" />
        <img src="./assets/images/accents/eye-of-horus-gold.png" alt="" aria-hidden="true" class="hg-eso hg-eso-eye-right" loading="lazy" />
        <div class="hg-container">
          <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:1rem;margin-bottom:1.4rem;">
            <div>
              <p class="hg-eyebrow">✦ OFFICIAL HYPNOGODDESS MERCH</p>
              <h2 class="hg-heading">Wear Your <span class="hg-script-accent">Transformation</span></h2>
              <p class="hg-subcopy">MesmerPin gold spinners, statement tees, astrology sigil candles, ancestral Florida Water sprays &amp; mugs.</p>
            </div>
            <a href="/shop" data-link class="hg-btn-gold" style="padding:10px 18px;font-size:0.84rem;">Open Full Store (/shop) →</a>
          </div>

          <div class="hg-merch-grid-5">
            ${merchItems
              .map((item) => {
                const hasPrice = (item.pricing?.basePrice || 0) > 0;
                const regCents = item.pricing?.compareAtPrice;
                const saleLabel = hasPrice ? `$${(item.pricing.basePrice / 100).toFixed(2)}` : 'Custom Order';
                const regLabel = regCents ? `$${(regCents / 100).toFixed(2)}` : '';
                return `
                <article class="hg-card">
                  <div class="hg-card-media" style="aspect-ratio:4/3;">
                    <img src="${esc(item.image)}" alt="${esc(item.title)}" loading="lazy" />
                    <span class="hg-card-badge">${regCents ? '65% OFF' : 'Official Merch'}</span>
                  </div>
                  <div class="hg-card-body" style="padding:0.95rem;">
                    <h3 class="hg-card-title" style="font-size:0.92rem;">${esc(item.title)}</h3>
                    <p class="hg-card-price" style="font-size:0.98rem;">${regLabel ? `<s class="hg-price-compare">${regLabel}</s> ` : ''}${saleLabel}</p>
                    <div class="hg-card-actions" style="margin-top:auto;">
                      <a href="/detail?id=${encodeURIComponent(item.id)}" data-link class="hg-btn-violet" style="padding:8px 12px;font-size:0.78rem;width:100%;">View Item →</a>
                    </div>
                  </div>
                </article>
              `;
              })
              .join('')}
          </div>
        </div>
      </section>

      <!-- =================================================================
           6. WATCH EVERYWHERE — YOUTUBE · TIKTOK · INSTAGRAM REELS
           ================================================================= -->
      <section class="hg-section" id="watch-everywhere">
        <img src="./assets/images/accents/triple-goddess-gold.png" alt="" aria-hidden="true" class="hg-eso hg-eso-triple-top" loading="lazy" />
        <div class="hg-container">
          <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:1rem;">
            <div>
              <p class="hg-eyebrow">✦ ${totalVideos} REAL CLIPS ACROSS 3 PLATFORMS</p>
              <h2 class="hg-heading">Watch <span class="hg-script-accent">YouTube · TikTok · Instagram</span></h2>
            </div>
            <a href="/videos" data-link class="hg-btn-gold" style="padding:10px 20px;font-size:0.84rem;">Open Full ${totalVideos}-Video Portal →</a>
          </div>

          <div class="hg-tour-tabs" id="hg-vid-tabs" role="tablist" aria-label="Filter videos by platform" style="margin-top:1.1rem;">
            <button type="button" class="hg-tour-tab active" data-platform="youtube">▶ YouTube (${YOUTUBE_FULL_VIDEOS.length + YOUTUBE_SHORTS.length + YOUTUBE_STREAMS.length})</button>
            <button type="button" class="hg-tour-tab" data-platform="tiktok">🎵 TikTok (${TIKTOK_VIDEOS.length})</button>
            <button type="button" class="hg-tour-tab" data-platform="instagram">📸 Instagram Reels (${INSTAGRAM_REELS.length})</button>
          </div>

          <div class="hg-grid-3 hg-vid-panel" data-platform-panel="youtube">
            ${YOUTUBE_FULL_VIDEOS.slice(0, 3)
              .map(
                (v) => `
              <article class="hg-card">
                <div class="hg-card-media" style="aspect-ratio:16/9;">
                  <img src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt="${esc(v.title)}" loading="lazy" />
                  <span class="hg-card-badge">YouTube</span>
                </div>
                <div class="hg-card-body" style="padding:1rem;">
                  <h3 class="hg-card-title" style="font-size:0.95rem;">${esc(v.title)}</h3>
                  <div class="hg-card-actions">
                    <button type="button" class="hg-btn-gold hg-play-video-modal" data-embed="https://www.youtube-nocookie.com/embed/${esc(v.id)}?autoplay=1&rel=0" data-title="${esc(v.title)}" data-ext="https://www.youtube.com/watch?v=${esc(v.id)}" style="padding:8px 14px;font-size:0.8rem;">▶ Play</button>
                    <a href="https://www.youtube.com/watch?v=${esc(v.id)}" target="_blank" rel="noopener noreferrer" class="hg-btn-ghost" style="padding:8px 12px;font-size:0.8rem;">YouTube ↗</a>
                  </div>
                </div>
              </article>
            `
              )
              .join('')}
          </div>

          <div class="hg-grid-3 hg-vid-panel" data-platform-panel="tiktok" style="display:none;">
            ${TIKTOK_VIDEOS.slice(0, 3)
              .map(
                (v) => `
              <article class="hg-card">
                <div class="hg-card-media" style="aspect-ratio:4/5;">
                  <img src="${esc(v.thumb)}" alt="${esc(v.title)}" loading="lazy" />
                  <span class="hg-card-badge">TikTok</span>
                </div>
                <div class="hg-card-body" style="padding:1rem;">
                  <h3 class="hg-card-title" style="font-size:0.95rem;">${esc(v.title)}</h3>
                  <div class="hg-card-actions">
                    <button type="button" class="hg-btn-gold hg-play-video-modal" data-embed="https://www.tiktok.com/embed/v2/${esc(v.id)}" data-title="${esc(v.title)}" data-ext="https://www.tiktok.com/@hypnogoddessisis/video/${esc(v.id)}" data-tall="1" style="padding:8px 14px;font-size:0.8rem;">▶ Play</button>
                    <a href="https://www.tiktok.com/@hypnogoddessisis/video/${esc(v.id)}" target="_blank" rel="noopener noreferrer" class="hg-btn-ghost" style="padding:8px 12px;font-size:0.8rem;">TikTok ↗</a>
                  </div>
                </div>
              </article>
            `
              )
              .join('')}
          </div>

          <div class="hg-grid-3 hg-vid-panel" data-platform-panel="instagram" style="display:none;">
            ${INSTAGRAM_REELS.slice(0, 3)
              .map(
                (r) => `
              <article class="hg-card">
                <div class="hg-card-media" style="aspect-ratio:4/5;">
                  <img src="${esc(r.thumb)}" alt="${esc(r.title)}" loading="lazy" />
                  <span class="hg-card-badge">IG Reel</span>
                </div>
                <div class="hg-card-body" style="padding:1rem;">
                  <h3 class="hg-card-title" style="font-size:0.95rem;">${esc(r.title)}</h3>
                  <div class="hg-card-actions">
                    <a href="https://www.instagram.com/hypnogoddessisis/reel/${esc(r.code)}/" target="_blank" rel="noopener noreferrer" class="hg-btn-gold" style="padding:8px 14px;font-size:0.8rem;">▶ Watch on IG ↗</a>
                  </div>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- =================================================================
           7. LIVE STAGE & STREET PHOTO STRIP (8 100% UNIQUE PHOTOS)
           ================================================================= -->
      <section class="hg-section hg-section-alt" id="instagram-moments">
        <img src="./assets/images/accents/hamsa-gold.png" alt="" aria-hidden="true" class="hg-eso hg-eso-hamsa-right" loading="lazy" />
        <img src="./assets/images/accents/chaos-star-gold.png" alt="" aria-hidden="true" class="hg-eso hg-eso-chaos-left" loading="lazy" />
        <div class="hg-container">
          <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:1rem;">
            <div>
              <p class="hg-eyebrow">✦ ONSTAGE &amp; IN THE STREETS · @HYPNOGODDESSISIS</p>
              <h2 class="hg-heading">Inside The <span class="hg-script-accent">Live Experience</span></h2>
            </div>
            <a href="/gallery" data-link class="hg-btn-ghost" style="padding:10px 18px;font-size:0.84rem;">All ${HYPNOGODDESS_GALLERY.length} Photos →</a>
          </div>

          <div class="hg-ig-mosaic hg-ig-mosaic-compact">
            ${UNIQUE_STAGE_MOSAIC.map(
              (photo) => `
              <a href="/gallery" data-link class="hg-ig-tile" aria-label="${esc(photo.title)}">
                <img src="${esc(photo.src)}" alt="${esc(photo.title)}" loading="lazy" />
                <span class="hg-ig-tile-cap">${esc(photo.title)}</span>
              </a>
            `
            ).join('')}
          </div>
        </div>
      </section>

      <!-- =================================================================
           8. CONDENSED CLOSING HUB: VOICES · MIND SCIENCE · D.F.E.C.T. · SUBS · VIP
           ================================================================= -->
      <section class="hg-section" id="community-hub">
        <img src="./assets/images/accents/egyptian-djed-gold.png" alt="" aria-hidden="true" class="hg-eso hg-eso-djed-left" loading="lazy" />
        <img src="./assets/images/accents/hamsa-gold.png" alt="" aria-hidden="true" class="hg-eso hg-eso-hamsa-bottom" loading="lazy" />
        <div class="hg-container">
          <!-- 3 Compact Voices Cards (Unique Photos) -->
          <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:1rem;margin-bottom:1.25rem;">
            <div>
              <p class="hg-eyebrow">✦ STAGE &amp; TRANSFORMATION VOICES</p>
              <h2 class="hg-heading">You Will Feel It. <span class="hg-script-accent">You Will Remember It.</span></h2>
            </div>
            <a href="/about" data-link class="hg-btn-ghost" style="padding:9px 16px;font-size:0.82rem;">Full Bio &amp; Credits →</a>
          </div>

          <div class="hg-grid-3">
            ${HYPNOGODDESS_TESTIMONIALS.map(
              (t, idx) => `
              <article class="hg-card hg-voice-compact">
                <div class="hg-card-body" style="padding:1.2rem;">
                  <div style="display:flex;align-items:center;gap:0.85rem;margin-bottom:0.65rem;">
                    <img src="${esc(VOICE_UNIQUE_PHOTOS[idx] || t.photo)}" alt="${esc(t.name)}" width="54" height="54" loading="lazy" style="width:54px;height:54px;border-radius:50%;object-fit:cover;object-position:center top;border:1px solid rgba(232,190,96,0.55);flex-shrink:0;" />
                    <div>
                      <strong style="display:block;color:#FFFFFF;font-size:0.95rem;">${esc(t.name)}</strong>
                      <span style="font-size:0.78rem;color:#FAE096;">${esc(t.badge)}</span>
                    </div>
                  </div>
                  <p class="hg-card-desc" style="font-style:italic;color:#F2EBFF;margin:0;">&ldquo;${esc(t.quote)}&rdquo;</p>
                </div>
              </article>
            `
            ).join('')}
          </div>

          <!-- Compact 2-Column Split: Dibịa Spotlight + Complete Quantum Mind Science Journal (All 6 Articles) -->
          <div class="hg-compact-hub-grid" style="margin-top:1.75rem;">
            <div class="hg-dibia-banner" style="margin:0;">
              <div style="display:grid;grid-template-columns:minmax(0,104px) minmax(0,1fr);gap:1rem;align-items:center;">
                <div style="border-radius:12px;overflow:hidden;border:1px solid rgba(232,190,96,0.52);aspect-ratio:3/4;background:#080412;">
                  <img src="./assets/images/ig/ig-post-09.jpg" alt="Dr. Elampa Dibịa Tomèn — D.F.E.C.T. character inspired by Dr. Pam" style="width:100%;height:100%;object-fit:cover;object-position:center top;display:block;" loading="lazy" />
                </div>
                <div>
                  <p style="margin:0 0 4px;font-size:0.7rem;font-weight:800;letter-spacing:0.16em;text-transform:uppercase;color:#FAE096;">✦ SPIRIT-FI CINEMA COLLABORATION</p>
                  <h3 style="margin:0 0 6px;font-family:'Cinzel',Georgia,serif;font-size:1.05rem;color:#FFFFFF;">Inspiration for Dibịa The Oracle in D.F.E.C.T.</h3>
                  <p style="margin:0 0 10px;font-size:0.86rem;color:#E7DDFB;line-height:1.55;">
                    Dr. Elampa &ldquo;Dibịa&rdquo; Tomèn in Innertainment Media&rsquo;s <strong>D.F.E.C.T.</strong> is inspired (with permission) by Dr. Pam&rsquo;s fusion of neuroscience and mystic authority.
                  </p>
                  <div style="display:flex;flex-wrap:wrap;gap:0.55rem;">
                    <a href="https://dibiatheoracle.online/" target="_blank" rel="noopener noreferrer" class="hg-btn-gold" style="padding:7px 14px;font-size:0.78rem;">Dibịa The Oracle ↗</a>
                    <a href="https://innertainment.media/" target="_blank" rel="noopener noreferrer" class="hg-btn-ghost" style="padding:7px 14px;font-size:0.78rem;">Innertainment Media ↗</a>
                  </div>
                </div>
              </div>
            </div>

            <div class="hg-mindscience-panel">
              <p class="hg-eyebrow" style="margin-bottom:4px;">✦ QUANTUM MIND SCIENCE JOURNAL (${HYPNOGODDESS_ARTICLES.length} NOTES)</p>
              <h3 style="margin:0 0 0.75rem;font-family:'Cinzel',Georgia,serif;font-size:1.1rem;color:#FFFFFF;">Read Dr. Pam&rsquo;s Mind-Science Notes</h3>
              <div class="hg-article-compact-list">
                ${HYPNOGODDESS_ARTICLES.map(
                  (art) => `
                  <button type="button" class="hg-article-row-btn hg-open-article" data-article-id="${esc(art.id)}">
                    <span>
                      <strong>${esc(art.title.replace('The Quantum Mechanics of Hypnosis: ', ''))}</strong>
                      <small>${esc(art.category)} · ${esc(art.readTime)}</small>
                    </span>
                    <span class="hg-article-arrow">Read →</span>
                  </button>
                `
                ).join('')}
              </div>
            </div>
          </div>

          <!-- Compact Monthly Subscriptions Row (4 Platform & VIP Memberships) -->
          <div class="hg-sub-strip">
            <article class="hg-card">
              <div class="hg-card-body" style="padding:1rem;">
                <p style="margin:0;font-size:0.68rem;font-weight:800;letter-spacing:0.14em;color:#FAE096;text-transform:uppercase;">📸 INSTAGRAM VIP</p>
                <h3 class="hg-card-title" style="font-size:0.96rem;">@hypnogoddessisis</h3>
                <p class="hg-card-desc" style="font-size:0.82rem;">Close-friends Reels, backstage 2027 Tour stories &amp; Q&amp;As.</p>
                <div class="hg-card-actions" style="margin-top:auto;">
                  <a href="${HYPNOGODDESS_CONTACT.socials.instagram}" target="_blank" rel="noopener noreferrer" class="hg-btn-gold" style="padding:8px 12px;font-size:0.78rem;width:100%;">Subscribe on IG ↗</a>
                </div>
              </div>
            </article>

            <article class="hg-card">
              <div class="hg-card-body" style="padding:1rem;">
                <p style="margin:0;font-size:0.68rem;font-weight:800;letter-spacing:0.14em;color:#38F6F6;text-transform:uppercase;">🎵 TIKTOK LIVE</p>
                <h3 class="hg-card-title" style="font-size:0.96rem;">@hypnogoddessisis</h3>
                <p class="hg-card-desc" style="font-size:0.82rem;">Sub-only chat, badges &amp; priority virtual hypnosis LIVEs.</p>
                <div class="hg-card-actions" style="margin-top:auto;">
                  <a href="${HYPNOGODDESS_CONTACT.socials.tiktok}" target="_blank" rel="noopener noreferrer" class="hg-btn-gold" style="padding:8px 12px;font-size:0.78rem;width:100%;">Sub on TikTok ↗</a>
                </div>
              </div>
            </article>

            <article class="hg-card">
              <div class="hg-card-body" style="padding:1rem;">
                <p style="margin:0;font-size:0.68rem;font-weight:800;letter-spacing:0.14em;color:#FF7D98;text-transform:uppercase;">▶ YOUTUBE CHANNEL</p>
                <h3 class="hg-card-title" style="font-size:0.96rem;">@HypnoGoddess</h3>
                <p class="hg-card-desc" style="font-size:0.82rem;">Full HypnoThoughts talks, street hypnosis &amp; live replays.</p>
                <div class="hg-card-actions" style="margin-top:auto;">
                  <a href="${HYPNOGODDESS_CONTACT.socials.youtubeSubscribe}" target="_blank" rel="noopener noreferrer" class="hg-btn-gold" style="padding:8px 12px;font-size:0.78rem;width:100%;">Subscribe on YT ↗</a>
                </div>
              </div>
            </article>

            <article class="hg-card" style="border-color:rgba(232,190,96,0.58);">
              <div class="hg-card-body" style="padding:1rem;">
                <p style="margin:0;font-size:0.68rem;font-weight:800;letter-spacing:0.14em;color:#FAE096;text-transform:uppercase;">✦ INNER CIRCLE VIP</p>
                <h3 class="hg-card-title" style="font-size:0.96rem;">Direct VIP Club</h3>
                <p class="hg-card-desc" style="font-size:0.82rem;">Early 2027 World Tour presales &amp; direct VIP session drops.</p>
                <div class="hg-card-actions" style="margin-top:auto;">
                  <button type="button" class="hg-btn-violet hg-open-vip-modal" data-interest="Monthly VIP Membership" style="padding:8px 12px;font-size:0.78rem;width:100%;">Join Direct VIP ✦</button>
                </div>
              </div>
            </article>
          </div>

          <!-- Single Unified VIP & Follow Banner (Preserves Rosette Spiral Accent Cleanly at Bottom!) -->
          <div class="hg-vip-banner hg-depth-card" id="vip-updates" style="margin-top:1.75rem;">
            <img src="./assets/images/accents/rosette-gold.png" alt="" aria-hidden="true" class="hg-depth-rosette hg-depth-rosette-vip" loading="lazy" />
            <div>
              <p class="hg-eyebrow" style="margin-bottom:4px;">✦ FOLLOW EVERYWHERE &amp; JOIN THE INNER TRANCE</p>
              <h3 style="margin:0 0 6px;font-family:'Cinzel',Georgia,serif;font-size:clamp(1.2rem,2.2vw,1.65rem);color:#FFFFFF;">
                2027 World Tour Alerts, VIP Drops &amp; Official Channels
              </h3>
              <div style="display:flex;flex-wrap:wrap;gap:0.45rem;margin-top:0.8rem;">
                <a href="${HYPNOGODDESS_CONTACT.socials.instagram}" target="_blank" rel="noopener noreferrer" class="hg-social-pill">📸 IG</a>
                <a href="${HYPNOGODDESS_CONTACT.socials.tiktok}" target="_blank" rel="noopener noreferrer" class="hg-social-pill">🎵 TikTok</a>
                <a href="${HYPNOGODDESS_CONTACT.socials.youtubeSubscribe}" target="_blank" rel="noopener noreferrer" class="hg-social-pill">▶ YouTube</a>
                <a href="${HYPNOGODDESS_CONTACT.socials.threads}" target="_blank" rel="noopener noreferrer" class="hg-social-pill">🧵 Threads</a>
                <a href="${HYPNOGODDESS_CONTACT.socials.facebook}" target="_blank" rel="noopener noreferrer" class="hg-social-pill">📘 FB</a>
                <a href="${HYPNOGODDESS_CONTACT.socials.twitter}" target="_blank" rel="noopener noreferrer" class="hg-social-pill">𝕏</a>
                <a href="${HYPNOGODDESS_CONTACT.socials.linkedin}" target="_blank" rel="noopener noreferrer" class="hg-social-pill">💼 LinkedIn</a>
              </div>
            </div>
            <div>
              <form id="hg-inline-vip-form" class="hg-vip-inline-form">
                <label for="hg-inline-vip-name" class="sr-only">Your Name</label>
                <input id="hg-inline-vip-name" type="text" placeholder="Name" autocomplete="name" />
                <label for="hg-inline-vip-email" class="sr-only">Email Address</label>
                <input id="hg-inline-vip-email" type="email" placeholder="Best Email *" required autocomplete="email" />
                <button type="submit" class="hg-btn-gold" style="white-space:nowrap;">✦ Join VIP</button>
              </form>
              <p id="hg-inline-vip-status" style="margin:0.5rem 0 0;font-size:0.84rem;color:#7CFFAE;display:none;"></p>
              <div style="display:flex;gap:0.75rem;flex-wrap:wrap;margin-top:0.85rem;font-size:0.82rem;">
                <a href="${BOOKING_CALENDAR_URL}" target="_blank" rel="noopener noreferrer" style="color:#FAE096;font-weight:700;text-decoration:none;">Schedule Session ↗</a>
                <a href="/" data-link style="color:#CABEE4;text-decoration:none;">&larr; Dr. Pam Clinical Practice</a>
                <a href="${HYPNOGODDESS_CONTACT.phoneHref}" style="color:#CABEE4;text-decoration:none;">${HYPNOGODDESS_CONTACT.phoneDisplay}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  `;
}
