/**
 * site/home-template.js — Bespoke Editorial Homepage for HypnoGoddess® (Dr. Pamela Vaden, NMD)
 * Built directly from her uploaded 2027 Global Tour Poster, Official Widescreen Banner,
 * and 100% real services, merch, testimonials, gallery, and articles from hypnogoddess.org.
 */
import {
  BOOKING_CALENDAR_URL,
  HYPNOGODDESS_CONTACT,
  HYPNOGODDESS_PRODUCTS,
  TOUR_2027_STOPS,
  HYPNOGODDESS_TESTIMONIALS,
  HYPNOGODDESS_ARTICLES,
  HYPNOGODDESS_GALLERY
} from './data.js';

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
  const galleryPreview = HYPNOGODDESS_GALLERY.slice(2, 10);

  return `
    <div class="hg-home">

      <!-- =================================================================
           1. COSMIC DUAL-IDENTITY HERO (Official Banner + Portrait + CTAs)
           ================================================================= -->
      <section class="hg-hero">
        <div class="hg-container">
          <div class="hg-banner-frame">
            <img
              src="./assets/images/hypnogoddess-banner-2027.webp"
              alt="HypnoGoddess — Dr. Pamela Vaden, NMD: Hypnosis, Comedy, Science, Transformation — Shift Your Mind, Change Your Reality"
              class="hg-banner-img"
              width="1920"
              height="320"
              fetchpriority="high"
            />
          </div>

          <div class="hg-hero-grid">
            <div>
              <p class="hg-eyebrow">✦ DOCTOR · HYPNOTIST · COMEDIAN · ICONMAKER</p>
              <h1 class="hg-hero-title">HypnoGoddess®</h1>
              <p class="hg-hero-script">&ldquo;Shift Your Mind... Change Your Reality.&rdquo;</p>
              <p class="hg-subcopy">
                <strong>Dr. Pamela Vaden, NMD</strong> bridges Doctorate-level naturopathic medicine, Harvard academic research training, neuropsychology, and razor-sharp international stand-up comedy — delivering <strong>hypnosis that heals</strong>, comedy that connects, and subconscious transformation that lasts.
              </p>

              <div class="hg-hero-ctas">
                <a href="${BOOKING_CALENDAR_URL}" target="_blank" rel="noopener noreferrer" class="hg-btn-gold">
                  ✦ Book Your Session ↗
                </a>
                <a href="/events" data-link class="hg-btn-violet">
                  🌍 2027 Global Tour Dates
                </a>
                <a href="/shop" data-link class="hg-btn-ghost">
                  Shop Merch &amp; Sessions
                </a>
              </div>

              <div class="hg-cred-strip" aria-label="Credentials and highlights">
                <span class="hg-cred-pill">Doctorate of Naturopathic Medicine</span>
                <span class="hg-cred-pill">Harvard Research Training</span>
                <span class="hg-cred-pill">NET Practitioner</span>
                <span class="hg-cred-pill">Kill Tony &amp; SXSW</span>
                <span class="hg-cred-pill">12 European Countries</span>
                <span class="hg-cred-pill">ISHA Member</span>
              </div>
            </div>

            <div class="hg-hero-card">
              <img
                src="./assets/images/hypnogoddess-hero-portrait.webp"
                alt="Dr. Pamela Vaden — HypnoGoddess"
                class="hg-hero-portrait"
                width="640"
                height="640"
                loading="eager"
              />
              <div class="hg-hero-statbar">
                <div>
                  <strong>4 Tiers</strong>
                  <span>$60–$250 Sessions</span>
                </div>
                <div>
                  <strong>12+ Stops</strong>
                  <span>2027 World Tour</span>
                </div>
                <div>
                  <strong>Phoenix</strong>
                  <span>&amp; Worldwide</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- =================================================================
           2. 2027 GLOBAL TOUR SPOTLIGHT (Uploaded Tour Poster + 12 Stops)
           ================================================================= -->
      <section class="hg-section hg-section-alt" id="tour-2027">
        <div class="hg-container">
          <div class="hg-tour-grid">
            <div class="hg-tour-poster-wrap">
              <img
                src="./assets/images/tour-2027-poster.webp"
                alt="HypnoGoddess 2027 Global Tour Poster — Beijing, Singapore, Tokyo, Osaka, Lima, Lagos, London, Nairobi, Dar es Salaam, Perth, Brisbane & Europe"
                width="1100"
                height="1468"
                loading="lazy"
              />
            </div>

            <div>
              <p class="hg-eyebrow">✦ ON THE ROAD · ALL 7 CONTINENTS MISSION</p>
              <h2 class="hg-heading">2027 Global Tour</h2>
              <p class="hg-subcopy">
                Bringing high-energy stand-up comedy, live stage hypnosis, and quantum mind-science activations across Asia, South America, Africa, Europe, and Australia — building toward performances across all seven continents.
              </p>

              <div class="hg-tour-list">
                ${TOUR_2027_STOPS.map(
                  (stop) => `
                  <article class="hg-tour-stop">
                    <span class="hg-tour-stop-city">${stop.flag} ${esc(stop.city)}</span>
                    <span class="hg-tour-stop-date">${esc(stop.dateDisplay)}</span>
                    <span class="hg-tour-stop-venue">${esc(stop.venueName)}</span>
                  </article>
                `
                ).join('')}
              </div>

              <div class="hg-hero-ctas" style="margin-top: 1.6rem;">
                <a href="/events" data-link class="hg-btn-gold">View Full Tour Schedule &amp; Details</a>
                <a href="/contact" data-link class="hg-btn-ghost">Promoter &amp; Venue Booking Inquiry</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- =================================================================
           3. HYPNOTHERAPY SESSIONS ($60 / $100 / $200 / $250) + SHOWS
           ================================================================= -->
      <section class="hg-section" id="services">
        <div class="hg-container">
          <p class="hg-eyebrow">✦ HYPNOTHERAPY: HEALING &amp; SELF-MASTERY</p>
          <h2 class="hg-heading">Personalized Hypnotherapy Sessions</h2>
          <p class="hg-subcopy">
            Each session is a grounded laboratory of the mind — integrating neuroplasticity, psychoneuroimmunology, naturopathic medicine, and Neuro-Emotional Technique (NET) in Phoenix or virtually worldwide.
          </p>

          <div class="hg-grid-4">
            ${sessionItems
              .map((item) => {
                const dollars = ((item.pricing?.basePrice || 0) / 100).toFixed(0);
                return `
                <article class="hg-card">
                  <div class="hg-card-media">
                    <img src="${esc(item.image)}" alt="${esc(item.title)}" loading="lazy" />
                    <span class="hg-card-badge">${esc(item.durationLabel || 'Session')}</span>
                  </div>
                  <div class="hg-card-body">
                    <h3 class="hg-card-title">${esc(item.title.replace('Hypnotherapy Session — ', ''))}</h3>
                    <p class="hg-card-price">$${dollars} <span style="font-size:0.8rem;font-weight:600;color:#c2b8d9;">/ ${esc(item.durationLabel)}</span></p>
                    <p class="hg-card-desc">${esc(item.description)}</p>
                    <div class="hg-card-actions">
                      <a href="${BOOKING_CALENDAR_URL}" target="_blank" rel="noopener noreferrer" class="hg-btn-gold" style="padding:10px 18px;font-size:0.84rem;">Book Now ↗</a>
                      <a href="/shop" data-link class="hg-btn-violet" style="padding:10px 16px;font-size:0.84rem;">Details</a>
                    </div>
                  </div>
                </article>
              `;
              })
              .join('')}
          </div>

          <!-- Live Comedy Shows & Keynote Speaking -->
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
                    <p style="margin:0;font-size:0.82rem;font-weight:700;color:#e5b857;">${esc(item.subtitle)}</p>
                    <p class="hg-card-desc">${esc(item.description)}</p>
                    <div class="hg-card-actions">
                      <a href="/contact" data-link class="hg-btn-gold" style="padding:10px 18px;font-size:0.84rem;">Request Event Booking</a>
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
           4. OFFICIAL HYPNOGODDESS MERCH (All 5 Real Products from hypnogoddess.org)
           ================================================================= -->
      <section class="hg-section hg-section-alt" id="merch">
        <div class="hg-container">
          <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:1rem;">
            <div>
              <p class="hg-eyebrow">✦ OFFICIAL HYPNOGODDESS MERCH</p>
              <h2 class="hg-heading">Wear Your Transformation</h2>
              <p class="hg-subcopy">
                Ritual tools, gold spinner pins, statement apparel, and ancestral blends crafted to anchor focus, clarity, and subconscious change.
              </p>
            </div>
            <a href="/shop" data-link class="hg-btn-ghost">Open Full Store (/shop) →</a>
          </div>

          <div class="hg-grid-3">
            ${merchItems
              .map((item) => {
                const hasPrice = (item.pricing?.basePrice || 0) > 0;
                const priceLabel = hasPrice ? `$${(item.pricing.basePrice / 100).toFixed(2)}` : 'Custom Order / Inquire';
                return `
                <article class="hg-card">
                  <div class="hg-card-media">
                    <img src="${esc(item.image)}" alt="${esc(item.title)}" loading="lazy" />
                    <span class="hg-card-badge">${hasPrice ? 'In Stock' : 'Official Merch'}</span>
                  </div>
                  <div class="hg-card-body">
                    <h3 class="hg-card-title">${esc(item.title)}</h3>
                    <p class="hg-card-price">${priceLabel}</p>
                    <p class="hg-card-desc">${esc(item.description)}</p>
                    <div class="hg-card-actions">
                      ${
                        hasPrice
                          ? `<a href="/shop" data-link class="hg-btn-gold" style="padding:10px 18px;font-size:0.84rem;">Shop Now ($${(item.pricing.basePrice / 100).toFixed(2)})</a>`
                          : `<a href="/contact" data-link class="hg-btn-violet" style="padding:10px 18px;font-size:0.84rem;">Inquire / Order</a>`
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
           5. VERIFIED SUCCESS STORIES
           ================================================================= -->
      <section class="hg-section" id="testimonials">
        <div class="hg-container">
          <p class="hg-eyebrow">✦ REAL RESULTS · STAGE &amp; CLINICAL</p>
          <h2 class="hg-heading">Success Stories</h2>

          <div class="hg-grid-3">
            ${HYPNOGODDESS_TESTIMONIALS.map(
              (t) => `
              <article class="hg-card">
                ${
                  t.photo
                    ? `<div class="hg-card-media"><img src="${esc(t.photo)}" alt="${esc(t.name)} — ${esc(t.badge)}" loading="lazy" /><span class="hg-card-badge">${esc(t.badge)}</span></div>`
                    : ''
                }
                <div class="hg-card-body">
                  ${!t.photo ? `<span style="align-self:flex-start;padding:4px 10px;border-radius:999px;font-size:0.72rem;font-weight:800;background:rgba(229,184,87,0.14);color:#f5d37f;">${esc(t.badge)}</span>` : ''}
                  <p style="color:#f5d37f;margin:0;letter-spacing:2px;" aria-label="5 out of 5 stars">★★★★★</p>
                  <p class="hg-card-desc" style="font-style:italic;color:#f6f2ff;">&ldquo;${esc(t.quote)}&rdquo;</p>
                  <div style="padding-top:0.65rem;border-top:1px solid rgba(157,107,255,0.2);">
                    <strong style="display:block;color:#ffffff;font-size:0.95rem;">${esc(t.name)}</strong>
                    <span style="font-size:0.8rem;color:#c2b8d9;">${esc(t.role)}</span>
                  </div>
                </div>
              </article>
            `
            ).join('')}
          </div>
        </div>
      </section>

      <!-- =================================================================
           6. MEET DR. PAMELA VADEN, NMD + D.F.E.C.T. / DIBỊA COLLABORATION
           ================================================================= -->
      <section class="hg-section hg-section-alt" id="about-dr-pam">
        <div class="hg-container">
          <div class="hg-bio-grid">
            <div>
              <div class="hg-bio-photo">
                <img src="./assets/images/dr-pamela-vaden-clinical.jpg" alt="Dr. Pamela Vaden, NMD — Founder of HypnoGoddess" loading="lazy" />
              </div>
              <div class="hg-bio-photo" style="margin-top:1rem;">
                <img src="./assets/images/dr-pamela-vaden-portrait.jpg" alt="Dr. Pamela Vaden portrait" loading="lazy" />
              </div>
            </div>

            <div>
              <p class="hg-eyebrow">✦ MEET THE FOUNDER</p>
              <h2 class="hg-heading">Dr. Pamela Vaden, NMD</h2>
              <p class="hg-subcopy" style="margin-bottom: 1rem;">
                Professionally known as <strong>HypnoGoddess®</strong>, Dr. Pamela Vaden is a Naturopathic Doctor with academic research training through <strong>Harvard University</strong>, a <strong>Neuro-Emotional Technique (NET)</strong> practitioner, international stand-up comedian, and professional hypnotist whose career unites clinical science, human psychology, and magnetic stage comedy.
              </p>
              <p class="hg-subcopy" style="margin-bottom: 1rem;">
                A survivor of a rare form of cancer, Dr. Pam dedicated her practice to non-invasive mind-body healing. On stage at just 5&rsquo;1&rdquo;, she has appeared on <strong>Kill Tony</strong>, <strong>LA Comedy Club at The STRAT</strong>, <strong>Jimmy Kimmel&rsquo;s Comedy Club</strong>, <strong>Planet Hollywood Casino</strong>, <strong>SXSW</strong>, and <strong>Black Women in Comedy Laff Fest</strong>, performed across <strong>12 European countries</strong>, and presented twice at <strong>HypnoThoughts Live</strong> alongside <strong>DMT Quest</strong> and the <strong>ICBCH Winter HypnoConference</strong>.
              </p>
              <p class="hg-subcopy">
                Creator of <em>The Quantum Mechanics of Hypnosis</em> and <em>The ICON Maker Method</em>, she coaches private and celebrity clients in subconscious reprogramming, visibility, and peak performance — while bringing youth and family programs to schools and recovery centers.
              </p>

              <div class="hg-dibia-banner">
                <p style="margin:0 0 6px;font-size:0.72rem;font-weight:800;letter-spacing:0.16em;text-transform:uppercase;color:#f5d37f;">✦ SPIRIT-FI CINEMA COLLABORATION</p>
                <h3 style="margin:0 0 8px;font-family:'Cinzel',Georgia,serif;font-size:1.15rem;color:#ffffff;">Real-World Inspiration for Dibịa The Oracle in D.F.E.C.T.</h3>
                <p style="margin:0 0 12px;font-size:0.9rem;color:#dfd7f3;line-height:1.6;">
                  With Dr. Pamela Vaden&rsquo;s blessing and creative partnership, the character <strong>Dr. Elampa &ldquo;Dibịa&rdquo; Tomèn</strong> in Innertainment Media&rsquo;s upcoming Spirit-Fi series <strong>D.F.E.C.T.</strong> (premiering New Year&rsquo;s Day 2027) is directly inspired by HypnoGoddess&rsquo;s real-world fusion of neuropsychology, holistic healing, and radiant mystic authority.
                </p>
                <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
                  <a href="https://dibiatheoracle.online/" target="_blank" rel="noopener noreferrer" class="hg-btn-gold" style="padding:9px 18px;font-size:0.84rem;">Visit Dibịa The Oracle ↗</a>
                  <a href="https://innertainment.media/" target="_blank" rel="noopener noreferrer" class="hg-btn-ghost" style="padding:9px 18px;font-size:0.84rem;">Explore Innertainment Media ↗</a>
                </div>
              </div>

              <div class="hg-hero-ctas" style="margin-top: 1.4rem;">
                <a href="/about" data-link class="hg-btn-violet">Read Full Bio &amp; Credits</a>
                <a href="/videos" data-link class="hg-btn-ghost">Watch @HypnoGoddess Videos</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- =================================================================
           7. THE QUANTUM MECHANICS OF HYPNOSIS — JOURNAL (All 6 Real Articles)
           ================================================================= -->
      <section class="hg-section" id="journal">
        <div class="hg-container">
          <p class="hg-eyebrow">✦ SCIENCE · CONSCIOUSNESS · MIND MASTERY</p>
          <h2 class="hg-heading">The Quantum Mechanics of Hypnosis Journal</h2>
          <p class="hg-subcopy">
            Explore Dr. Pam&rsquo;s writings on piezoelectricity, neurotransmitter filters, subconscious wake words, smoking cessation, and weight-loss hypnotherapy.
          </p>

          <div class="hg-grid-3">
            ${HYPNOGODDESS_ARTICLES.map(
              (art) => `
              <article class="hg-card">
                <div class="hg-card-media">
                  <img src="${esc(art.image)}" alt="${esc(art.title)}" loading="lazy" />
                  <span class="hg-card-badge">${esc(art.category)}</span>
                </div>
                <div class="hg-card-body">
                  <span style="font-size:0.76rem;color:#e5b857;font-weight:700;">${esc(art.date)} · ${esc(art.readTime)}</span>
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
           8. STAGE & STREET HYPNOSIS GALLERY PREVIEW
           ================================================================= -->
      <section class="hg-section hg-section-alt" id="gallery-preview">
        <div class="hg-container">
          <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:1rem;">
            <div>
              <p class="hg-eyebrow">✦ ON &amp; OFF STAGE</p>
              <h2 class="hg-heading">Gallery &amp; Live Moments</h2>
              <p class="hg-subcopy">Stage hypnosis, stand-up comedy clubs, Las Vegas Strip &amp; Sixth Street hypnosis, and workshops.</p>
            </div>
            <div style="display:flex;gap:0.7rem;flex-wrap:wrap;">
              <a href="/gallery" data-link class="hg-btn-gold" style="padding:10px 20px;font-size:0.86rem;">Full 22-Photo Gallery</a>
              <a href="/videos" data-link class="hg-btn-ghost" style="padding:10px 20px;font-size:0.86rem;">Watch Official Videos</a>
            </div>
          </div>

          <div class="hg-gallery-strip">
            ${galleryPreview
              .map(
                (photo) => `
                <a href="/gallery" data-link class="hg-gallery-tile" aria-label="${esc(photo.title)}">
                  <img src="${esc(photo.src)}" alt="${esc(photo.title)}" loading="lazy" />
                </a>
              `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- =================================================================
           9. BEGIN YOUR TRANSFORMATION CTA
           ================================================================= -->
      <section class="hg-section" style="text-align:center;">
        <div class="hg-container" style="max-width:780px;">
          <p class="hg-eyebrow" style="justify-content:center;">✦ LIVE · LOVE · LAUGH · MEDICINE</p>
          <h2 class="hg-heading">Let&rsquo;s Make Something Extraordinary Happen</h2>
          <p class="hg-subcopy" style="margin:0 auto 1.8rem;">
            Ready to book a private hypnotherapy session, bring HypnoGoddess to your comedy club, casino, campus, or corporate retreat, or collaborate on the 2027 Global Tour?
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
