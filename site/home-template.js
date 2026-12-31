/**
 * site/home-template.js — Whimsical, Interactive "Now You See Me" × World Tour 2027
 * Homepage for HypnoGoddess® (Dr. Pam).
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

export function renderHypnoGoddessHomeHTML() {
  const sessionItems = HYPNOGODDESS_PRODUCTS.filter((p) => p.category === 'Hypnotherapy Sessions');
  const merchItems = HYPNOGODDESS_PRODUCTS.filter((p) => p.category === 'HypnoGoddess Merch');
  const stageItems = HYPNOGODDESS_PRODUCTS.filter((p) => p.category === 'Live Shows & Keynotes');
  const igHighlights = HYPNOGODDESS_GALLERY.slice(1, 13);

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

  return `
    <div class="hg-home">
      ${
        isHolidaySale
          ? `
      <!-- HOLIDAY SEASON 65% OFF PROMO RIBBON (Auto-expires after 1/31/2027) -->
      <div class="hg-holiday-ribbon" role="region" aria-label="Holiday Season Sale">
        <div class="hg-container hg-holiday-ribbon-inner">
          <span class="hg-holiday-pill">✦ HOLIDAY SEASON SALE · 65% OFF</span>
          <span class="hg-holiday-copy">Enjoy <strong>65% OFF</strong> all hypnotherapy sessions &amp; official merch now through <strong>${HOLIDAY_SALE.endsDisplay}</strong>!</span>
          <a href="#services" class="hg-holiday-cta">Claim 65% Off →</a>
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
                Step inside the mind-bending world of <strong>Dr. Pam</strong> — Naturopathic Doctor, Harvard-trained mind-science researcher, international stand-up comedian, and live stage hypnotist. Where clinical precision meets mental&nbsp;magic.
                <span class="hg-hero-mantra">
                  <span class="hg-mantra-line">You will feel&nbsp;it.</span>
                  <span class="hg-mantra-line">You will remember&nbsp;it.</span>
                </span>
              </p>

              <div class="hg-hero-ctas">
                <a href="${BOOKING_CALENDAR_URL}" target="_blank" rel="noopener noreferrer" class="hg-btn-gold">
                  ✦ Book Your Session ↗
                </a>
                <a href="/events" data-link class="hg-btn-violet">
                  🌍 All ${TOUR_2027_STOPS.length} World Tour Events
                </a>
                <a href="/shop" data-link class="hg-btn-ghost">
                  Shop Merch &amp; Sessions
                </a>
                <a href="#sleep-gun-arcade" class="hg-btn-ghost">
                  🎮 Play Sleep Gun Game
                </a>
                <button type="button" class="hg-btn-ghost hg-open-vip-modal">
                  ✉ Get VIP Updates
                </button>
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
                  src="./assets/images/ig/ueni-54.webp"
                  alt="HypnoGoddess — Dr. Pam live stage headliner portrait"
                  width="640"
                  height="800"
                  fetchpriority="high"
                  decoding="async"
                />
              </div>

              <div class="hg-portrait-switcher" role="group" aria-label="Switch HypnoGoddess stage persona">
                <button type="button" class="hg-portrait-chip active" data-photo="./assets/images/ig/ueni-54.webp" data-alt="HypnoGoddess live stage glamour portrait">🎤 The Headliner</button>
                <button type="button" class="hg-portrait-chip" data-photo="./assets/images/ig/ueni-38.webp" data-alt="Dr. Pam World Tour 2027 official portrait">👑 World Tour</button>
                <button type="button" class="hg-portrait-chip" data-photo="./assets/images/ig/ueni-52.webp" data-alt="HypnoGoddess holding silver pocket watch">🕰️ The Pendulum</button>
                <button type="button" class="hg-portrait-chip" data-photo="./assets/images/ig/ueni-60.webp" data-alt="HypnoGoddess optical spiral illusion portrait">🌀 The Illusion</button>
              </div>

              <div class="hg-hero-statbar">
                <div>
                  <strong>${TOUR_2027_STOPS.length} Stops</strong>
                  <span>2027 World Tour</span>
                </div>
                <div>
                  <strong>${isHolidaySale ? '65% OFF' : '$180–$750'}</strong>
                  <span>${isHolidaySale ? `Holiday Sale · Thru ${HOLIDAY_SALE.endsDisplay}` : '4 Session Tiers'}</span>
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
        <div class="hg-container">
          <div class="hg-illusion-lab">
            <div style="text-align:center;max-width:740px;margin:0 auto;">
              <p class="hg-eyebrow" style="justify-content:center;">✦ INTERACTIVE SUBCONSCIOUS EXPERIMENT</p>
              <h2 class="hg-heading">Choose One Card &amp; <span class="hg-script-accent">Reveal Your Trance Archetype</span></h2>
              <p class="hg-subcopy" style="margin:0 auto;">
                Don&rsquo;t overthink it. Let your eye lock onto the symbol pulling your attention right now, tap the card to flip it, and watch how Dr. Pam reads your subconscious entry point.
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
                  <span style="font-size:0.78rem;font-weight:800;color:#FAE096;">${isHolidaySale ? 'Best Match: Biospiritual / QHHT ($262.50 · 65% Off Reg. $750)' : 'Best Match: Biospiritual / QHHT ($750)'}</span>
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
                  <p style="margin:0;font-size:0.84rem;color:#DFD5F5;line-height:1.5;">You are ready to dissolve anxiety, old habits, or weight/craving loops at the subconscious root.</p>
                  <span style="font-size:0.78rem;font-weight:800;color:#FAE096;">${isHolidaySale ? 'Best Match: Clinical Therapy ($210/hr · 65% Off Reg. $600)' : 'Best Match: Clinical Therapy ($600/hr)'}</span>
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
                  <p style="margin:0;font-size:0.84rem;color:#DFD5F5;line-height:1.5;">You want to feel hypnosis firsthand with real arm-levitation and mind-body proof in 30 minutes.</p>
                  <span style="font-size:0.78rem;font-weight:800;color:#FAE096;">${isHolidaySale ? 'Best Match: Demonstration ($63 · 65% Off Reg. $180)' : 'Best Match: Demonstration ($180 / 30m)'}</span>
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
                  <p style="margin:0;font-size:0.84rem;color:#DFD5F5;line-height:1.5;">You thrive on storytelling, creative flow, and stage energy — ready for hypnotic immersion &amp; ICON presence.</p>
                  <span style="font-size:0.78rem;font-weight:800;color:#FAE096;">${isHolidaySale ? 'Best Match: Novelty ($105 · 65% Off Reg. $300) or Live Show' : 'Best Match: Novelty ($300) or Live Show'}</span>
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
           2B. PLAYABLE 3-STAGE GAME: MF HYPNOGODDESS — SLEEP GUN OVERDRIVE (Lazy-Hydrated on Scroll)
           ================================================================= -->
      <div id="sleep-gun-arcade-host">
        <section class="hg-section" id="sleep-gun-arcade" style="min-height: 520px; display: flex; align-items: center; justify-content: center;">
          <div class="hg-container" style="text-align: center; opacity: 0.85;">
            <p class="hg-eyebrow">✦ INTERACTIVE COSMIC ARCADE</p>
            <h2 class="hg-heading">MF HypnoGoddess: <span class="hg-script-accent">Sleep Gun Overdrive</span></h2>
            <p class="hg-subcopy" style="margin: 0.75rem auto 0;">Loading 3-stage interactive arcade experience&hellip;</p>
          </div>
        </section>
      </div>

      <!-- =================================================================
           3. WORLD TOUR 2027 INTERACTIVE EXPLORER (ALL 46 SEPARATE STOPS!)
           ================================================================= -->
      <section class="hg-section hg-section-alt" id="tour-2027">
        <div class="hg-container">
          <div class="hg-tour-grid">
            <div class="hg-tour-poster-wrap">
              <img
                src="./assets/images/world-tour-2027-flyer.webp"
                alt="HypnoGoddess World Tour 2027 Master Flyer — 46 stops across Asia, South America, Africa, Australia, USA Texas Leg and Europe"
                width="1200"
                height="1604"
                loading="lazy"
              />
            </div>

            <div>
              <p class="hg-eyebrow">✦ ONE MIC. EVERY CONTINENT.</p>
              <h2 class="hg-heading">World Tour 2027 <span class="hg-script-accent">(${TOUR_2027_STOPS.length} Stops)</span></h2>
              <p class="hg-subcopy">
                Every single stop on Dr. Pam&rsquo;s 2027 World Tour is listed as its own dedicated event across Asia, South America, Africa, Australia, the USA Texas Leg, and 33 European cities. Filter by continent or search your city below.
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
                  placeholder="Search city or country (e.g. Tokyo, Lagos, Houston, Paris, London, Amsterdam)..."
                />
              </div>

              <div class="hg-tour-list" id="hg-tour-list">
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

              <div class="hg-hero-ctas" style="margin-top: 1.4rem;">
                <a href="/events" data-link class="hg-btn-gold">Open All ${TOUR_2027_STOPS.length} Dedicated Event Pages →</a>
                <a href="/contact" data-link class="hg-btn-ghost">Promoter &amp; Venue Inquiries</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- =================================================================
           4. HYPNOTHERAPY SESSIONS ($180–$750) + COMEDY & KEYNOTES
           ================================================================= -->
      <section class="hg-section" id="services">
        <div class="hg-container">
          <p class="hg-eyebrow">✦ HYPNOTHERAPY · HEALING · SELF-MASTERY</p>
          <h2 class="hg-heading">Personalized Sessions &amp; <span class="hg-script-accent">Live Stage Magic</span></h2>
          <p class="hg-subcopy">
            Available in-person in Phoenix, Arizona and virtually worldwide — blending naturopathic medicine, neuroplasticity, NET, and subconscious reprogramming.
          </p>

          <div class="hg-grid-4">
            ${sessionItems
              .map((item) => {
                const saleLabel = formatUsd(item.pricing?.basePrice || 0);
                const regCents = item.pricing?.compareAtPrice;
                const regLabel = regCents ? formatUsd(regCents) : '';
                return `
                <article class="hg-card">
                  <div class="hg-card-media">
                    <img src="${esc(item.image)}" alt="${esc(item.title)}" loading="lazy" />
                    <span class="hg-card-badge">${regCents ? `65% OFF · ${esc(item.durationLabel || 'Session')}` : esc(item.durationLabel || 'Session')}</span>
                  </div>
                  <div class="hg-card-body">
                    <h3 class="hg-card-title">${esc(item.title.replace('Hypnotherapy Session — ', ''))}</h3>
                    <p class="hg-card-price">
                      ${regLabel ? `<s class="hg-price-compare">${regLabel}</s> ` : ''}
                      <span>${saleLabel}</span>
                      <span style="font-size:0.8rem;font-weight:600;color:#cabee4;">/ ${esc(item.durationLabel)}</span>
                    </p>
                    ${regCents ? `<p class="hg-sale-note">✦ Holiday Sale (65% Off) · Valid through ${HOLIDAY_SALE.endsDisplay}</p>` : ''}
                    <p class="hg-card-desc">${esc(item.description)}</p>
                    <div class="hg-card-actions">
                      <a href="${BOOKING_CALENDAR_URL}" target="_blank" rel="noopener noreferrer" class="hg-btn-gold" style="padding:10px 18px;font-size:0.84rem;">Book Now ↗</a>
                      <a href="/detail?id=${encodeURIComponent(item.id)}" data-link class="hg-btn-violet" style="padding:10px 16px;font-size:0.84rem;">Details</a>
                    </div>
                  </div>
                </article>
              `;
              })
              .join('')}
          </div>

          <div class="hg-grid-3" style="margin-top: 2rem;">
            ${stageItems
              .map(
                (item) => `
                <article class="hg-card">
                  <div class="hg-card-media">
                    <img src="${esc(item.image)}" alt="${esc(item.title)}" loading="lazy" />
                    <span class="hg-card-badge">Custom Booking</span>
                  </div>
                  <div class="hg-card-body">
                    <h3 class="hg-card-title">${esc(item.title)}</h3>
                    <p style="margin:0;font-size:0.82rem;font-weight:700;color:#FAE096;">${esc(item.subtitle)}</p>
                    <p class="hg-card-desc">${esc(item.description)}</p>
                    <div class="hg-card-actions">
                      <a href="/contact" data-link class="hg-btn-gold" style="padding:10px 18px;font-size:0.84rem;">Request Booking Quote</a>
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
           5. OFFICIAL HYPNOGODDESS MERCH (All 5 Real Products)
           ================================================================= -->
      <section class="hg-section hg-section-alt" id="merch">
        <div class="hg-container">
          <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:1rem;">
            <div>
              <p class="hg-eyebrow">✦ OFFICIAL HYPNOGODDESS MERCH</p>
              <h2 class="hg-heading">Wear Your <span class="hg-script-accent">Transformation</span></h2>
              <p class="hg-subcopy">MesmerPin gold fidget spinners, astrology sigil candles, ancestral Florida Water sprays, statement tees &amp; mugs.</p>
            </div>
            <a href="/shop" data-link class="hg-btn-ghost">Open Full Store (/shop) →</a>
          </div>

          <div class="hg-grid-3">
            ${merchItems
              .map((item) => {
                const hasPrice = (item.pricing?.basePrice || 0) > 0;
                const regCents = item.pricing?.compareAtPrice;
                const saleLabel = hasPrice ? `$${(item.pricing.basePrice / 100).toFixed(2)}` : 'Custom Order / Inquire';
                const regLabel = regCents ? `$${(regCents / 100).toFixed(2)}` : '';
                return `
                <article class="hg-card">
                  <div class="hg-card-media">
                    <img src="${esc(item.image)}" alt="${esc(item.title)}" loading="lazy" />
                    <span class="hg-card-badge">${regCents ? '65% OFF · Holiday Sale' : hasPrice ? 'In Stock' : 'Official Merch'}</span>
                  </div>
                  <div class="hg-card-body">
                    <h3 class="hg-card-title">${esc(item.title)}</h3>
                    <p class="hg-card-price">${regLabel ? `<s class="hg-price-compare">${regLabel}</s> ` : ''}${saleLabel}</p>
                    ${regCents ? `<p class="hg-sale-note">✦ Holiday Sale (65% Off) · Ends ${HOLIDAY_SALE.endsDisplay}</p>` : ''}
                    <p class="hg-card-desc">${esc(item.description)}</p>
                    <div class="hg-card-actions">
                      ${
                        hasPrice
                          ? `<a href="/detail?id=${encodeURIComponent(item.id)}" data-link class="hg-btn-gold" style="padding:10px 18px;font-size:0.84rem;">View Details (${saleLabel})</a>`
                          : `<a href="/detail?id=${encodeURIComponent(item.id)}" data-link class="hg-btn-violet" style="padding:10px 18px;font-size:0.84rem;">Details / Inquire</a>`
                      }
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
           5B. WATCH EVERYWHERE: YOUTUBE (58) · TIKTOK (14) · INSTAGRAM REELS (14)
           ================================================================= -->
      <section class="hg-section" id="watch-everywhere">
        <div class="hg-container">
          <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:1rem;">
            <div>
              <p class="hg-eyebrow">✦ ${YOUTUBE_FULL_VIDEOS.length + YOUTUBE_SHORTS.length + YOUTUBE_STREAMS.length + TIKTOK_VIDEOS.length + INSTAGRAM_REELS.length} REAL VIDEOS ACROSS 3 PLATFORMS</p>
              <h2 class="hg-heading">Watch <span class="hg-script-accent">YouTube · TikTok · Instagram</span></h2>
              <p class="hg-subcopy">Full HypnoThoughts Live keynotes, viral street hypnosis, Las Vegas &amp; Hollywood stage sets, TikTok LIVEs, and Instagram Reels — all in one hub.</p>
            </div>
            <a href="/videos" data-link class="hg-btn-gold" style="padding:11px 22px;font-size:0.86rem;">Open Full ${YOUTUBE_FULL_VIDEOS.length + YOUTUBE_SHORTS.length + YOUTUBE_STREAMS.length + TIKTOK_VIDEOS.length + INSTAGRAM_REELS.length}-Video Portal →</a>
          </div>

          <div class="hg-tour-tabs" id="hg-vid-tabs" role="tablist" aria-label="Filter videos by platform" style="margin-top:1.35rem;">
            <button type="button" class="hg-tour-tab active" data-platform="youtube">▶ YouTube (${YOUTUBE_FULL_VIDEOS.length + YOUTUBE_SHORTS.length + YOUTUBE_STREAMS.length})</button>
            <button type="button" class="hg-tour-tab" data-platform="tiktok">🎵 TikTok (${TIKTOK_VIDEOS.length})</button>
            <button type="button" class="hg-tour-tab" data-platform="instagram">📸 Instagram Reels (${INSTAGRAM_REELS.length})</button>
          </div>

          <!-- YouTube Featured Shelf -->
          <div class="hg-grid-3 hg-vid-panel" data-platform-panel="youtube">
            ${YOUTUBE_FULL_VIDEOS.slice(0, 6)
              .map(
                (v) => `
              <article class="hg-card">
                <div class="hg-card-media" style="aspect-ratio:16/9;">
                  <img src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt="${esc(v.title)}" loading="lazy" />
                  <span class="hg-card-badge">YouTube · @HypnoGoddess</span>
                </div>
                <div class="hg-card-body">
                  <h3 class="hg-card-title" style="font-size:1rem;">${esc(v.title)}</h3>
                  <div class="hg-card-actions">
                    <button type="button" class="hg-btn-gold hg-play-video-modal" data-embed="https://www.youtube-nocookie.com/embed/${esc(v.id)}?autoplay=1&rel=0" data-title="${esc(v.title)}" data-ext="https://www.youtube.com/watch?v=${esc(v.id)}" style="padding:9px 16px;font-size:0.82rem;">▶ Watch Here</button>
                    <a href="https://www.youtube.com/watch?v=${esc(v.id)}" target="_blank" rel="noopener noreferrer" class="hg-btn-ghost" style="padding:9px 14px;font-size:0.82rem;">YouTube ↗</a>
                  </div>
                </div>
              </article>
            `
              )
              .join('')}
          </div>

          <!-- TikTok Featured Shelf -->
          <div class="hg-grid-3 hg-vid-panel" data-platform-panel="tiktok" style="display:none;">
            ${TIKTOK_VIDEOS.slice(0, 6)
              .map(
                (v) => `
              <article class="hg-card">
                <div class="hg-card-media" style="aspect-ratio:4/5;">
                  <img src="${esc(v.thumb)}" alt="${esc(v.title)}" loading="lazy" />
                  <span class="hg-card-badge">TikTok · @hypnogoddessisis</span>
                </div>
                <div class="hg-card-body">
                  <h3 class="hg-card-title" style="font-size:1rem;">${esc(v.title)}</h3>
                  <div class="hg-card-actions">
                    <button type="button" class="hg-btn-gold hg-play-video-modal" data-embed="https://www.tiktok.com/embed/v2/${esc(v.id)}" data-title="${esc(v.title)}" data-ext="https://www.tiktok.com/@hypnogoddessisis/video/${esc(v.id)}" data-tall="1" style="padding:9px 16px;font-size:0.82rem;">▶ Play TikTok</button>
                    <a href="https://www.tiktok.com/@hypnogoddessisis/video/${esc(v.id)}" target="_blank" rel="noopener noreferrer" class="hg-btn-ghost" style="padding:9px 14px;font-size:0.82rem;">Open App ↗</a>
                  </div>
                </div>
              </article>
            `
              )
              .join('')}
          </div>

          <!-- Instagram Reels Featured Shelf -->
          <div class="hg-grid-3 hg-vid-panel" data-platform-panel="instagram" style="display:none;">
            ${INSTAGRAM_REELS.slice(0, 6)
              .map(
                (r) => `
              <article class="hg-card">
                <div class="hg-card-media" style="aspect-ratio:4/5;">
                  <img src="${esc(r.thumb)}" alt="${esc(r.title)}" loading="lazy" />
                  <span class="hg-card-badge">IG Reel · @hypnogoddessisis</span>
                </div>
                <div class="hg-card-body">
                  <h3 class="hg-card-title" style="font-size:1rem;">${esc(r.title)}</h3>
                  <div class="hg-card-actions">
                    <a href="https://www.instagram.com/hypnogoddessisis/reel/${esc(r.code)}/" target="_blank" rel="noopener noreferrer" class="hg-btn-gold" style="padding:9px 16px;font-size:0.82rem;">▶ Watch Reel on IG ↗</a>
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
           5C. MONTHLY SOCIAL SUBSCRIPTIONS & FOLLOW THE GODDESS HUB
           ================================================================= -->
      <section class="hg-section hg-section-alt" id="follow-subscribe">
        <div class="hg-container">
          <div style="text-align:center;max-width:780px;margin:0 auto;">
            <p class="hg-eyebrow" style="justify-content:center;">✦ MONTHLY MEMBERSHIPS &amp; OFFICIAL CHANNELS</p>
            <h2 class="hg-heading">Subscribe Monthly &amp; <span class="hg-script-accent">Follow Everywhere</span></h2>
            <p class="hg-subcopy" style="margin:0 auto;">
              Lock in subscriber-only livestreams, close-friends tour dispatches, priority TikTok LIVE hypnosis spots, and direct VIP mind-science drops across every platform.
            </p>
          </div>

          <div class="hg-grid-4">
            <article class="hg-card">
              <div class="hg-card-body">
                <span style="font-size:1.55rem;" aria-hidden="true">📸</span>
                <p style="margin:0;font-size:0.72rem;font-weight:800;letter-spacing:0.14em;color:#FAE096;text-transform:uppercase;">INSTAGRAM SUBSCRIPTION</p>
                <h3 class="hg-card-title">@hypnogoddessisis</h3>
                <p class="hg-card-desc">Follow &amp; tap Subscribe on Instagram for close-friends Reels, behind-the-scenes 2027 World Tour stories, and subscriber-only Q&amp;As.</p>
                <div class="hg-card-actions">
                  <a href="${HYPNOGODDESS_CONTACT.socials.instagram}" target="_blank" rel="noopener noreferrer" class="hg-btn-gold" style="padding:10px 16px;font-size:0.82rem;width:100%;">Follow &amp; Subscribe on IG ↗</a>
                </div>
              </div>
            </article>

            <article class="hg-card">
              <div class="hg-card-body">
                <span style="font-size:1.55rem;" aria-hidden="true">🎵</span>
                <p style="margin:0;font-size:0.72rem;font-weight:800;letter-spacing:0.14em;color:#38F6F6;text-transform:uppercase;">TIKTOK LIVE / SUPER FAN</p>
                <h3 class="hg-card-title">@hypnogoddessisis</h3>
                <p class="hg-card-desc">Subscribe monthly on TikTok for subscriber badges, custom emotes, sub-only chat, and priority virtual hypnosis during LIVE shows.</p>
                <div class="hg-card-actions">
                  <a href="${HYPNOGODDESS_CONTACT.socials.tiktok}" target="_blank" rel="noopener noreferrer" class="hg-btn-gold" style="padding:10px 16px;font-size:0.82rem;width:100%;">Follow &amp; Sub on TikTok ↗</a>
                </div>
              </div>
            </article>

            <article class="hg-card">
              <div class="hg-card-body">
                <span style="font-size:1.55rem;" aria-hidden="true">▶</span>
                <p style="margin:0;font-size:0.72rem;font-weight:800;letter-spacing:0.14em;color:#FF7D98;text-transform:uppercase;">YOUTUBE CHANNEL &amp; BELL</p>
                <h3 class="hg-card-title">@HypnoGoddess</h3>
                <p class="hg-card-desc">Subscribe on YouTube and turn on the notification bell for full HypnoThoughts Live talks, street hypnosis, and live replays.</p>
                <div class="hg-card-actions">
                  <a href="${HYPNOGODDESS_CONTACT.socials.youtubeSubscribe}" target="_blank" rel="noopener noreferrer" class="hg-btn-gold" style="padding:10px 16px;font-size:0.82rem;width:100%;">Subscribe on YouTube ↗</a>
                </div>
              </div>
            </article>

            <article class="hg-card" style="border-color:rgba(232,190,96,0.58);">
              <div class="hg-card-body">
                <span style="font-size:1.55rem;" aria-hidden="true">✦</span>
                <p style="margin:0;font-size:0.72rem;font-weight:800;letter-spacing:0.14em;color:#FAE096;text-transform:uppercase;">DIRECT INNER CIRCLE VIP</p>
                <h3 class="hg-card-title">Monthly VIP Club</h3>
                <p class="hg-card-desc">Join directly on HypnoGoddess’s own site for early 2027 World Tour presales, exclusive mind-science drops &amp; VIP session openings.</p>
                <div class="hg-card-actions">
                  <button type="button" class="hg-btn-violet hg-open-vip-modal" data-interest="Monthly VIP Membership" style="padding:10px 16px;font-size:0.82rem;width:100%;">Join Direct VIP List ✦</button>
                </div>
              </div>
            </article>
          </div>

          <!-- Follow All 7 Official Accounts Strip -->
          <div class="hg-social-strip" aria-label="Official HypnoGoddess social media accounts">
            <span style="font-size:0.76rem;font-weight:800;letter-spacing:0.16em;text-transform:uppercase;color:#FAE096;">FOLLOW ALL OFFICIAL ACCOUNTS:</span>
            <a href="${HYPNOGODDESS_CONTACT.socials.instagram}" target="_blank" rel="noopener noreferrer" class="hg-social-pill">📸 Instagram</a>
            <a href="${HYPNOGODDESS_CONTACT.socials.tiktok}" target="_blank" rel="noopener noreferrer" class="hg-social-pill">🎵 TikTok</a>
            <a href="${HYPNOGODDESS_CONTACT.socials.youtubeSubscribe}" target="_blank" rel="noopener noreferrer" class="hg-social-pill">▶ YouTube</a>
            <a href="${HYPNOGODDESS_CONTACT.socials.threads}" target="_blank" rel="noopener noreferrer" class="hg-social-pill">🧵 Threads</a>
            <a href="${HYPNOGODDESS_CONTACT.socials.facebook}" target="_blank" rel="noopener noreferrer" class="hg-social-pill">📘 Facebook</a>
            <a href="${HYPNOGODDESS_CONTACT.socials.twitter}" target="_blank" rel="noopener noreferrer" class="hg-social-pill">𝕏 Twitter</a>
            <a href="${HYPNOGODDESS_CONTACT.socials.linkedin}" target="_blank" rel="noopener noreferrer" class="hg-social-pill">💼 LinkedIn</a>
          </div>

          <!-- Inline VIP Email Capture Banner -->
          <div class="hg-vip-banner" id="vip-updates">
            <div>
              <p class="hg-eyebrow" style="margin-bottom:4px;">✦ ENTER THE INNER TRANCE</p>
              <h3 style="margin:0 0 6px;font-family:'Cinzel',Georgia,serif;font-size:clamp(1.3rem,2.4vw,1.8rem);color:#FFFFFF;">
                Get 2027 World Tour Alerts, New Videos &amp; VIP Drops First
              </h3>
              <p style="margin:0;color:#CABEE4;font-size:0.92rem;max-width:56ch;">
                No spam — only high-vibration tour city announcements, exclusive subconscious mastery notes, monthly VIP invites, and early ticket access straight from Dr. Pam.
              </p>
            </div>
            <form id="hg-inline-vip-form" class="hg-vip-inline-form">
              <label for="hg-inline-vip-name" class="sr-only">Your Name</label>
              <input id="hg-inline-vip-name" type="text" placeholder="Your Name (optional)" autocomplete="name" />
              <label for="hg-inline-vip-email" class="sr-only">Email Address</label>
              <input id="hg-inline-vip-email" type="email" placeholder="Your Best Email *" required autocomplete="email" />
              <button type="submit" class="hg-btn-gold" style="white-space:nowrap;">✦ Unlock VIP Updates</button>
            </form>
            <p id="hg-inline-vip-status" style="margin:0;grid-column:1/-1;font-size:0.88rem;color:#7CFFAE;display:none;"></p>
          </div>
        </div>
      </section>

      <!-- =================================================================
           6. INSTAGRAM @HYPNOGODDESSISIS & STAGE PHOTO MOSAIC
           ================================================================= -->
      <section class="hg-section" id="instagram-moments">
        <div class="hg-container">
          <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:1rem;">
            <div>
              <p class="hg-eyebrow">✦ FOLLOW THE JOURNEY · @HYPNOGODDESSISIS</p>
              <h2 class="hg-heading">Inside The <span class="hg-script-accent">Experience</span></h2>
              <p class="hg-subcopy">Fresh snapshots from Instagram, Laugh Factory Hollywood, The Space Las Vegas, House of Comedy, street hypnosis, and illusions.</p>
            </div>
            <div style="display:flex;gap:0.7rem;flex-wrap:wrap;">
              <a href="${HYPNOGODDESS_CONTACT.socials.instagram}" target="_blank" rel="noopener noreferrer" class="hg-btn-gold" style="padding:10px 20px;font-size:0.85rem;">Follow @HypnoGoddessisis ↗</a>
              <a href="/gallery" data-link class="hg-btn-ghost" style="padding:10px 20px;font-size:0.85rem;">All ${HYPNOGODDESS_GALLERY.length} Photos →</a>
            </div>
          </div>

          <div class="hg-ig-mosaic">
            ${igHighlights
              .map(
                (photo) => `
                <a href="/gallery" data-link class="hg-ig-tile" aria-label="${esc(photo.title)}">
                  <img src="${esc(photo.src)}" alt="${esc(photo.title)}" loading="lazy" />
                  <span class="hg-ig-tile-cap">${esc(photo.title)}</span>
                </a>
              `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- =================================================================
           7. SUCCESS STORIES + DR. PAM BIO + D.F.E.C.T. TIE-IN
           ================================================================= -->
      <section class="hg-section hg-section-alt" id="testimonials">
        <div class="hg-container">
          <p class="hg-eyebrow">✦ REAL RESULTS · STAGE &amp; CLINICAL</p>
          <h2 class="hg-heading">Success <span class="hg-script-accent">Stories</span></h2>
          <div class="hg-grid-3">
            ${HYPNOGODDESS_TESTIMONIALS.map(
              (t) => `
              <article class="hg-card">
                <div class="hg-card-media">
                  <img src="${esc(t.photo)}" alt="${esc(t.name)} — ${esc(t.badge)}" loading="lazy" />
                  <span class="hg-card-badge">${esc(t.badge)}</span>
                </div>
                <div class="hg-card-body">
                  <p style="color:#FAE096;margin:0;letter-spacing:2px;" aria-label="5 out of 5 stars">★★★★★</p>
                  <p class="hg-card-desc" style="font-style:italic;color:#F9F5FF;">&ldquo;${esc(t.quote)}&rdquo;</p>
                  <div style="padding-top:0.65rem;border-top:1px solid rgba(178,110,255,0.22);">
                    <strong style="display:block;color:#FFFFFF;font-size:0.95rem;">${esc(t.name)}</strong>
                    <span style="font-size:0.8rem;color:#CABEE4;">${esc(t.role)}</span>
                  </div>
                </div>
              </article>
            `
            ).join('')}
          </div>

          <!-- Meet Dr. Pam -->
          <div class="hg-bio-grid" style="margin-top: 4rem;">
            <div style="display:grid;gap:1rem;">
              <div class="hg-bio-photo">
                <img src="./assets/images/ig/ueni-38.jpg" alt="Dr. Pam — HypnoGoddess World Tour portrait" loading="lazy" />
              </div>
              <div class="hg-bio-photo">
                <img src="./assets/images/ig/ueni-44.jpg" alt="Dr. Pam clinical portrait" loading="lazy" />
              </div>
            </div>

            <div>
              <p class="hg-eyebrow">✦ MEET THE FOUNDER</p>
              <h2 class="hg-heading">Meet <span class="hg-script-accent">Dr. Pam</span></h2>
              <p class="hg-subcopy" style="margin-bottom: 1rem;">
                Professionally known as <strong>HypnoGoddess®</strong>, Dr. Pam holds a <strong>Doctorate in Naturopathic Medicine</strong> with academic research training through <strong>Harvard University</strong>, practicing <strong>Neuro-Emotional Technique (NET)</strong> alongside clinical &amp; stage hypnosis and international stand-up comedy.
              </p>
              <p class="hg-subcopy" style="margin-bottom: 1rem;">
                After conquering a rare form of cancer, she devoted her career to non-invasive mind-body healing. On stage at just 5&rsquo;1&rdquo;, she has lit up <strong>Kill Tony</strong>, <strong>Laugh Factory Hollywood</strong>, <strong>LA Comedy Club at The STRAT</strong>, <strong>Jimmy Kimmel&rsquo;s Comedy Club</strong>, <strong>The Space Las Vegas</strong>, <strong>SXSW</strong>, and <strong>12+ European countries</strong>, while presenting twice at <strong>HypnoThoughts Live</strong>, <strong>ICBCH</strong>, and <strong>DMT Quest</strong>.
              </p>

              <div class="hg-dibia-banner">
                <div style="display:grid;grid-template-columns:minmax(0,118px) minmax(0,1fr);gap:1.15rem;align-items:center;">
                  <div style="border-radius:14px;overflow:hidden;border:1px solid rgba(232,190,96,0.52);aspect-ratio:3/4;background:#080412;">
                    <img src="./assets/images/ig/ig-post-09.jpg" alt="Dr. Elampa Dibịa Tomèn — D.F.E.C.T. character inspired by Dr. Pam" style="width:100%;height:100%;object-fit:cover;object-position:center top;display:block;" loading="lazy" />
                  </div>
                  <div>
                    <p style="margin:0 0 6px;font-size:0.72rem;font-weight:800;letter-spacing:0.18em;text-transform:uppercase;color:#FAE096;">✦ SPIRIT-FI CINEMA COLLABORATION</p>
                    <h3 style="margin:0 0 8px;font-family:'Cinzel',Georgia,serif;font-size:1.15rem;color:#FFFFFF;">Real-World Inspiration for Dibịa The Oracle in D.F.E.C.T.</h3>
                    <p style="margin:0 0 12px;font-size:0.9rem;color:#E7DDFB;line-height:1.6;">
                      With Dr. Pam&rsquo;s permission and creative partnership, <strong>Dr. Elampa &ldquo;Dibịa&rdquo; Tomèn</strong> in Innertainment Media&rsquo;s Spirit-Fi series <strong>D.F.E.C.T.</strong> is inspired by HypnoGoddess&rsquo;s signature fusion of clinical neuroscience, hypnotic wisdom, and luminous presence.
                    </p>
                    <div style="display:flex;flex-wrap:wrap;gap:0.7rem;">
                      <a href="https://dibiatheoracle.online/" target="_blank" rel="noopener noreferrer" class="hg-btn-gold" style="padding:9px 18px;font-size:0.84rem;">Visit Dibịa The Oracle ↗</a>
                      <a href="https://innertainment.media/" target="_blank" rel="noopener noreferrer" class="hg-btn-ghost" style="padding:9px 18px;font-size:0.84rem;">Explore Innertainment Media ↗</a>
                    </div>
                  </div>
                </div>
              </div>

              <div class="hg-hero-ctas" style="margin-top: 1.35rem;">
                <a href="/about" data-link class="hg-btn-violet">Full Bio &amp; Credits</a>
                <a href="/videos" data-link class="hg-btn-ghost">Watch @HypnoGoddess Videos</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- =================================================================
           8. QUANTUM MECHANICS OF HYPNOSIS JOURNAL
           ================================================================= -->
      <section class="hg-section" id="journal">
        <div class="hg-container">
          <p class="hg-eyebrow">✦ MIND SCIENCE · CONSCIOUSNESS · TRANSFORMATION</p>
          <h2 class="hg-heading">The Quantum Mechanics of <span class="hg-script-accent">Hypnosis</span></h2>
          <div class="hg-grid-3">
            ${HYPNOGODDESS_ARTICLES.map(
              (art) => `
              <article class="hg-card">
                <div class="hg-card-media">
                  <img src="${esc(art.image)}" alt="${esc(art.title)}" loading="lazy" />
                  <span class="hg-card-badge">${esc(art.category)}</span>
                </div>
                <div class="hg-card-body">
                  <span style="font-size:0.76rem;color:#FAE096;font-weight:700;">${esc(art.date)} · ${esc(art.readTime)}</span>
                  <h3 class="hg-card-title">${esc(art.title)}</h3>
                  <p class="hg-card-desc">${esc(art.excerpt)}</p>
                  <div class="hg-card-actions">
                    <button type="button" class="hg-btn-violet hg-open-article" data-article-id="${esc(art.id)}" style="padding:9px 16px;font-size:0.84rem;">
                      Read Full Article
                    </button>
                  </div>
                </div>
              </article>
            `
            ).join('')}
          </div>
        </div>
      </section>

      <!-- =================================================================
           9. FINALE CTA ("YOU WILL FEEL IT. YOU WILL REMEMBER IT.")
           ================================================================= -->
      <section class="hg-section hg-section-alt" style="text-align:center;">
        <div class="hg-container" style="max-width:780px;">
          <img src="./assets/images/hypnogoddess-logo.webp" alt="HypnoGoddess Logo" width="120" height="120" loading="lazy" style="width:120px;height:120px;object-fit:contain;margin:0 auto 1rem;display:block;filter:drop-shadow(0 0 24px rgba(232,190,96,0.42));" />
          <p class="hg-eyebrow" style="justify-content:center;">✦ LIVE · LOVE · LAUGH · MEDICINE</p>
          <h2 class="hg-heading hg-two-line-mantra">
            <span class="hg-mantra-line">You Will Feel&nbsp;It.</span>
            <span class="hg-mantra-line hg-script-accent">You Will Remember&nbsp;It.</span>
          </h2>
          <p class="hg-subcopy" style="margin:0 auto 1.8rem;">
            Ready to book your private hypnotherapy session, bring HypnoGoddess to your stage or festival, or lock in a 2027 World Tour venue?
          </p>
          <div class="hg-hero-ctas" style="justify-content:center;">
            <a href="${BOOKING_CALENDAR_URL}" target="_blank" rel="noopener noreferrer" class="hg-btn-gold">✦ Schedule on Google Calendar ↗</a>
            <a href="/contact" data-link class="hg-btn-violet">Send Direct Inquiry</a>
            <a href="${HYPNOGODDESS_CONTACT.phoneHref}" class="hg-btn-ghost">Call ${HYPNOGODDESS_CONTACT.phoneDisplay}</a>
          </div>
        </div>
      </section>

    </div>
  `;
}
