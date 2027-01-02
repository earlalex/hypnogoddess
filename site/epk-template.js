/**
 * site/epk-template.js — Official Electronic Press Kit (EPK) for Dr. Pam / HypnoGoddess®
 * Accessible at /?experience=epk (and /epk, /press, /press-kit, /media-kit via redirect).
 * Features copy-paste approved bios, verified stage/media/keynote credits, playable press reels,
 * 1-click high-res downloadable press photos & logo, stage/tech rider, and Print-to-PDF One-Sheet.
 */
import {
  BOOKING_CALENDAR_URL,
  HYPNOGODDESS_CONTACT,
  HYPNOGODDESS_TESTIMONIALS,
  TOUR_2027_STOPS
} from './data.js';

function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export const EPK_BIOS = {
  intro: {
    label: '60-Sec Stage / MC Intro',
    words: '58 words',
    text: 'Please welcome a true one-of-a-kind force in comedy and mind science: holding a Doctorate in Naturopathic Medicine with Harvard academic research training, she has lit up Kill Tony, Laugh Factory Hollywood, Jimmy Kimmel’s Comedy Club, SXSW, and stages across more than 12 countries. Blending sharp stand-up comedy with mind-bending live hypnosis — make some noise for Dr. Pam, the HypnoGoddess!'
  },
  short: {
    label: 'Short Press & Podcast Bio',
    words: '112 words',
    text: 'Dr. Pam — known internationally as HypnoGoddess® — is a Doctor of Naturopathic Medicine with Harvard academic research training, a certified clinical hypnotherapist, Neuro-Emotional Technique (NET) practitioner, international stand-up comedian, and live stage hypnotist based in Phoenix, Arizona. Standing 5’1” with undeniable stage command, she seamlessly bridges neuroscience, comedy, and subconscious transformation across comedy clubs, casinos, universities, and conferences worldwide. Featured on Kill Tony, Laugh Factory Hollywood, LA Comedy Club at The STRAT, Jimmy Kimmel’s Comedy Club, The Space Las Vegas, SXSW, and HypnoThoughts Live, Dr. Pam launches her 46-stop World Tour 2027 spanning six continents while continuing private clinical hypnotherapy in Phoenix and virtually worldwide.'
  },
  full: {
    label: 'Full Keynote & Media Bio',
    words: '238 words',
    text: 'Dr. Pam — professionally known worldwide as HypnoGoddess® — operates at the rare intersection of medicine, neuroscience, stand-up comedy, and human transformation. Holding a Doctorate in Naturopathic Medicine with additional academic research training through Harvard University, Dr. Pam integrates molecular biology, psychoneuroimmunology, Neuro-Emotional Technique (NET), and clinical hypnotherapy — dedicating her life to non-invasive mind-body healing after personally overcoming a rare form of cancer.\n\nOn stage, her rare multi-dimensional range has earned comparisons to Bo Jackson. Her stand-up comedy and live hypnosis credits include Kill Tony, Laugh Factory Hollywood, LA Comedy Club at The STRAT, Jimmy Kimmel’s Comedy Club, Planet Hollywood Casino, Rick Bronson’s House of Comedy, Stir Crazy Comedy Club, The Space Las Vegas, SXSW, Budsapalooza, the Black Women in Comedy Laff Fest in New York City, and performances across more than 12 European countries. She has opened for Blaq Ron, Slink Johnson, Marcella Arguello (Abbott Elementary), Tony Tripoli, You Know Maaarcus, and Ken Ivory, appeared in Charlie Mac’s Laugh After Dark special, and hypnotized Adam Hunter and former UFC/MMA fighter Mayhem Miller.\n\nAs an educator and keynote speaker, Dr. Pam has presented twice at HypnoThoughts Live (The Role of Humor in Hypnosis and The ICON Maker Method), Dr. Richard Nongard’s ICBCH Winter HypnoConference, DMT Quest, and Arizona Long Drive. A member of the International Stage Hypnotists Association (ISHA), she is featured in an upcoming scientific documentary on consciousness and serves as the real-world creative inspiration for Dibịa The Oracle in Innertainment Media’s Spirit-Fi series D.F.E.C.T.'
  }
};

const EPK_PRESS_REELS = [
  {
    ytId: 'h9UeQEqjHQI',
    tag: 'Keynote & Mind Science',
    title: 'The ICON Maker Method — Hypnotic Presence & Leadership',
    desc: 'Dr. Pam breaks down hypnotic branding, subconscious presence, and peak performance for creatives, speakers, and founders.'
  },
  {
    ytId: 'kf1sNhmCs54',
    tag: 'Festival / Live Crowd',
    title: 'Street Hypnosis Live at SXSW — Austin, TX',
    desc: 'Unscripted rapid street inductions and live audience reactions captured during SXSW in Austin.'
  },
  {
    ytId: 'cTT6FrOePtc',
    tag: 'Comedy & Stage Energy',
    title: 'Sixth Street ATX — Unscripted Street Hypnosis & Comedy',
    desc: 'High-energy crowd work combining sharp comedic timing with instant hypnotic suggestion.'
  }
];

const EPK_PRESS_PHOTOS = [
  {
    src: './assets/images/dr-pamela-vaden-clinical.jpg',
    filename: 'DrPam-Clinical-WhiteCoat-Portrait.jpg',
    title: 'Dr. Pam — Clinical White-Coat Portrait',
    usage: 'Medical · Keynotes · Podcasts',
    dims: '1170 × 1458 px'
  },
  {
    src: './assets/images/press/dr-pam-cream-editorial.jpg',
    filename: 'DrPam-Warm-Editorial-Portrait.jpg',
    title: 'Dr. Pam — Warm Editorial Portrait',
    usage: 'Podcasts · Press Features · Profiles',
    dims: '837 × 1130 px'
  },
  {
    src: './assets/images/press/dr-pam-white-coat-ceremony.jpg',
    filename: 'DrPam-SCNM-White-Coat-Ceremony.jpg',
    title: 'Dr. Pam — SCNM White Coat Ceremony',
    usage: 'Medical Press · University Keynotes',
    dims: '2016 × 1512 px'
  },
  {
    src: './assets/images/press/dr-pam-graduation-portrait.jpg',
    filename: 'DrPam-Doctorate-Graduation-Portrait.jpg',
    title: 'Dr. Pam — Doctoral Graduation Portrait',
    usage: 'Academic Features · Keynote Bios',
    dims: '828 × 828 px'
  },
  {
    src: './assets/images/press/hypnogoddess-pink-suit-hd.jpg',
    filename: 'HypnoGoddess-Stage-Headliner-HD.jpg',
    title: 'HypnoGoddess® — Stage Headliner (HD)',
    usage: 'Comedy Clubs · Flyers · Posters',
    dims: '1170 × 2080 px'
  },
  {
    src: './assets/images/press/dr-pam-studio-white-closeup.jpg',
    filename: 'HypnoGoddess-Studio-Portrait-CloseUp.jpg',
    title: 'Official Studio Portrait (Close-Up)',
    usage: 'Magazine · Press Releases · Marquees',
    dims: '1170 × 1415 px'
  },
  {
    src: './assets/images/press/dr-pam-studio-white-full.jpg',
    filename: 'HypnoGoddess-Studio-Portrait-Full.jpg',
    title: 'Official Studio Portrait (Full Length)',
    usage: 'Posters · Tour Billboards · Promo',
    dims: '1170 × 1409 px'
  },
  {
    src: './assets/images/press/hypnogoddess-pocketwatch-clean.jpg',
    filename: 'HypnoGoddess-PocketWatch-Studio.jpg',
    title: 'Classic Pocket-Watch Studio Shot',
    usage: 'Stage Hypnosis · Editorial',
    dims: '1148 × 1354 px'
  },
  {
    src: './assets/images/press/hypnogoddess-stage-volunteer-hd.jpg',
    filename: 'HypnoGoddess-Live-Stage-Induction-HD.jpg',
    title: 'Live Stage Hypnosis Induction (HD)',
    usage: 'Action Stage Shot · Promoters',
    dims: '1536 × 2048 px'
  },
  {
    src: './assets/images/ig/ueni-49.jpg',
    filename: 'DrPam-Keynote-Conference-Hall.jpg',
    title: 'Keynote Speaking — Conference Hall',
    usage: 'Corporate · Academic · Summits',
    dims: '904 × 1200 px'
  },
  {
    src: './assets/images/press/hypnogoddess-wordmark-banner.jpg',
    filename: 'HypnoGoddess-Official-Wordmark-Banner.jpg',
    title: 'Official HypnoGoddess® Wordmark Banner',
    usage: 'Web Banners · Stage Screens · Sponsors',
    dims: '1715 × 1152 px'
  },
  {
    src: './assets/images/hypnogoddess-logo.webp',
    filename: 'HypnoGoddess-Official-Logo-Transparent.webp',
    title: 'Official Transparent Brand Crest',
    usage: 'Flyer Overlay · Sponsors · Press',
    dims: '512 × 512 px (Transparent)'
  },
  {
    src: './assets/images/world-tour-2027-flyer.jpg',
    filename: 'HypnoGoddess-WorldTour2027-MasterFlyer.jpg',
    title: 'World Tour 2027 Master Flyer',
    usage: '46 Global Stops · Tour Promo',
    dims: '898 × 1200 px'
  },
  {
    src: './assets/images/press/hypnogoddess-social-banner.png',
    filename: 'HypnoGoddess-Dual-Identity-Social-Banner.png',
    title: 'Dual-Identity Wide Social Banner',
    usage: 'X / Eventbrite / Press Headers',
    dims: '1500 × 500 px'
  }
];

export function renderEpkHTML() {
  return `
    <div class="epk-page">

      <!-- Top Utility Action Bar (Hidden in Print) -->
      <div class="epk-topbar epk-no-print" role="region" aria-label="Press Kit Quick Actions">
        <div class="epk-container epk-topbar-inner">
          <span class="epk-topbar-label">
            <span class="epk-dot" aria-hidden="true"></span>
            OFFICIAL ELECTRONIC PRESS KIT (EPK) &middot; DR. PAM / HYPNOGODDESS&reg; &middot; 2027
          </span>
          <div class="epk-topbar-actions">
            <button type="button" id="epk-btn-print" class="epk-chip-btn epk-chip-gold">&#128424; Print / Save PDF One-Sheet</button>
            <button type="button" id="epk-btn-copy-quick" class="epk-chip-btn">&#128203; Copy Short Bio</button>
            <a href="/" data-link class="epk-chip-link">&larr; Clinical Practice</a>
            <a href="/?experience=hypnogoddess" data-link class="epk-chip-link">&#10024; HypnoGoddess&reg;</a>
          </div>
        </div>
      </div>

      <!-- =================================================================
           1. EXECUTIVE EPK HERO & FAST-FACT SHEET
           ================================================================= -->
      <section class="epk-hero">
        <img src="./assets/images/accents/rosette-gold.png" alt="" aria-hidden="true" class="epk-hero-rosette epk-no-print" decoding="async" />
        <div class="epk-container">
          <div class="epk-hero-grid">
            <div>
              <p class="epk-eyebrow">MEDIA &middot; PROMOTERS &middot; CONFERENCES &middot; PODCASTS &middot; FESTIVALS</p>
              <h1 class="epk-title">
                Dr. Pam <span class="epk-title-divider">/</span> <span class="epk-title-gold">HypnoGoddess&reg;</span>
              </h1>
              <p class="epk-tagline">
                Doctor of Naturopathic Medicine &middot; Harvard Research Training &middot; Clinical &amp; Stage Hypnotist &middot; International Stand-Up Comedian
              </p>
              <p class="epk-lead">
                Everything booking agents, comedy clubs, conference organizers, journalists, and podcast hosts need in one place: verified performance &amp; medical credentials, copy-paste approved bios, stage reels, downloadable high-resolution press photos, and technical specifications.
              </p>

              <div class="epk-track-pills">
                <div class="epk-track-pill">
                  <strong>Track 1 &middot; Live Stage &amp; Comedy</strong>
                  <span>Stand-Up &middot; Interactive Stage Hypnosis &middot; 46-Stop 2027 World Tour</span>
                </div>
                <div class="epk-track-pill epk-track-clinical">
                  <strong>Track 2 &middot; Keynotes &amp; Clinical Media</strong>
                  <span>Mind-Science Keynotes &middot; Corporate Wellness &middot; TV / Podcast Expert</span>
                </div>
              </div>

              <div class="epk-cta-row epk-no-print">
                <a href="/contact?subject=${encodeURIComponent('EPK Booking / Media Inquiry — Dr. Pam / HypnoGoddess')}" data-link class="epk-btn-gold">
                  Request Booking / Press Interview
                </a>
                <a href="mailto:${HYPNOGODDESS_CONTACT.email}?subject=${encodeURIComponent('Press / Booking Inquiry — Dr. Pam (HypnoGoddess)')}" class="epk-btn-outline">
                  Email ${HYPNOGODDESS_CONTACT.email}
                </a>
                <a href="${HYPNOGODDESS_CONTACT.phoneHref}" class="epk-btn-ghost">
                  Call ${HYPNOGODDESS_CONTACT.phoneDisplay}
                </a>
              </div>
            </div>

            <div class="epk-hero-portraits">
              <figure class="epk-portrait-tile">
                <img src="./assets/images/dr-pamela-vaden-clinical.jpg" alt="Dr. Pam clinical keynote portrait" width="1170" height="1458" fetchpriority="high" />
                <figcaption>Dr. Pam &middot; Clinical &amp; Keynote</figcaption>
              </figure>
              <figure class="epk-portrait-tile">
                <img src="./assets/images/press/hypnogoddess-pink-suit-hd.jpg" alt="HypnoGoddess stage headliner portrait" width="1170" height="2080" fetchpriority="high" />
                <figcaption>HypnoGoddess&reg; &middot; Live Stage</figcaption>
              </figure>
            </div>
          </div>

          <!-- Fast Fact Strip -->
          <dl class="epk-fact-strip">
            <div>
              <dt>Home Base</dt>
              <dd>Phoenix, AZ (Global Touring)</dd>
            </div>
            <div>
              <dt>2027 World Tour</dt>
              <dd>${TOUR_2027_STOPS.length} Stops &middot; 6 Regions</dd>
            </div>
            <div>
              <dt>Audience Formats</dt>
              <dd>Clean / Corporate &middot; College &middot; Club 18+</dd>
            </div>
            <div>
              <dt>Credentials</dt>
              <dd>Naturopathic Med &middot; Harvard Research &middot; NET &middot; ISHA</dd>
            </div>
            <div>
              <dt>Direct Line</dt>
              <dd>${HYPNOGODDESS_CONTACT.phoneDisplay}</dd>
            </div>
          </dl>
        </div>
      </section>

      <!-- =================================================================
           2. COPY-PASTE APPROVED BIOS (MC INTRO · SHORT PRESS · FULL KEYNOTE)
           ================================================================= -->
      <section class="epk-section epk-section-alt" id="epk-bios">
        <div class="epk-container">
          <div class="epk-head-row">
            <div>
              <p class="epk-eyebrow">APPROVED PRESS COPY</p>
              <h2 class="epk-heading">Official Biographies (Ready to Paste)</h2>
            </div>
            <div class="epk-bio-tabs epk-no-print" role="tablist" aria-label="Select bio length">
              <button type="button" class="epk-bio-tab active" data-bio="intro">60-Sec MC Intro</button>
              <button type="button" class="epk-bio-tab" data-bio="short">Short Press Bio</button>
              <button type="button" class="epk-bio-tab" data-bio="full">Full Keynote Bio</button>
            </div>
          </div>

          <div class="epk-bio-card">
            <div class="epk-bio-card-bar">
              <div>
                <strong id="epk-bio-label">${esc(EPK_BIOS.intro.label)}</strong>
                <span id="epk-bio-words">${esc(EPK_BIOS.intro.words)}</span>
              </div>
              <button type="button" id="epk-copy-active-bio" class="epk-btn-gold epk-btn-sm epk-no-print">
                &#128203; Copy This Bio
              </button>
            </div>
            <div id="epk-bio-body" class="epk-bio-body">
              <p>${esc(EPK_BIOS.intro.text)}</p>
            </div>
            <!-- Print-only full bio fallback so PDF one-sheet includes the complete story -->
            <div class="epk-print-only">
              <p><strong>Short Press Bio:</strong> ${esc(EPK_BIOS.short.text)}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- =================================================================
           3. VERIFIED CREDITS, VENUES, FESTIVALS & SPEAKING APPEARANCES
           ================================================================= -->
      <section class="epk-section" id="epk-credits">
        <div class="epk-container">
          <p class="epk-eyebrow">VERIFIED TRACK RECORD</p>
          <h2 class="epk-heading">Credits, Notable Venues &amp; Speaking</h2>

          <div class="epk-grid-3">
            <article class="epk-card">
              <h3 class="epk-card-title">&#127908; Comedy Clubs &amp; Casinos</h3>
              <ul class="epk-list">
                <li><strong>Kill Tony</strong> (Featured Appearance)</li>
                <li><strong>Laugh Factory Hollywood</strong></li>
                <li><strong>LA Comedy Club at The STRAT</strong> (Las Vegas)</li>
                <li><strong>Jimmy Kimmel&rsquo;s Comedy Club</strong> (Las Vegas)</li>
                <li><strong>Planet Hollywood Casino</strong> &amp; <strong>The Space Las Vegas</strong></li>
                <li><strong>Rick Bronson&rsquo;s House of Comedy</strong> &amp; <strong>Stir Crazy</strong></li>
                <li><strong>12+ European Countries</strong> (London, Spain, Berlin, Vienna &amp; more)</li>
              </ul>
            </article>

            <article class="epk-card">
              <h3 class="epk-card-title">&#127775; Festivals, Specials &amp; Collaborations</h3>
              <ul class="epk-list">
                <li><strong>SXSW</strong> (Austin, TX — Live Street &amp; Stage Hypnosis)</li>
                <li><strong>Black Women in Comedy Laff Fest</strong> (New York City)</li>
                <li><strong>Budsapalooza</strong> Festival</li>
                <li><strong>Charlie Mac&rsquo;s Laugh After Dark</strong> Comedy Special</li>
                <li>Opened for <strong>Blaq Ron, Slink Johnson, Marcella Arguello</strong> (<em>Abbott Elementary</em>), <strong>Tony Tripoli, You Know Maaarcus</strong> &amp; <strong>Ken Ivory</strong></li>
                <li>Hypnotized <strong>Adam Hunter</strong> &amp; former UFC/MMA fighter <strong>Mayhem Miller</strong></li>
              </ul>
            </article>

            <article class="epk-card">
              <h3 class="epk-card-title">&#129658; Keynotes, Science &amp; Media</h3>
              <ul class="epk-list">
                <li><strong>HypnoThoughts Live</strong> (2&times; Presenter: <em>The Role of Humor in Hypnosis</em> &amp; <em>The ICON Maker Method</em>)</li>
                <li><strong>Dr. Richard Nongard&rsquo;s ICBCH</strong> Winter HypnoConference</li>
                <li><strong>DMT Quest</strong> &amp; <strong>Mic Drop Think &amp; Drink</strong></li>
                <li><strong>Arizona Long Drive</strong> Peak Performance Program</li>
                <li>Member, <strong>International Stage Hypnotists Association (ISHA)</strong></li>
                <li>Upcoming <strong>Scientific Documentary on Consciousness</strong> &amp; real-world muse for <em>Dib&#7883;a The Oracle</em> in <strong>D.F.E.C.T.</strong></li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <!-- =================================================================
           4. BOOKABLE SHOW & KEYNOTE FORMATS
           ================================================================= -->
      <section class="epk-section epk-section-alt" id="epk-formats">
        <div class="epk-container">
          <p class="epk-eyebrow">BOOKING FORMATS</p>
          <h2 class="epk-heading">Live Shows, Keynotes &amp; Media Appearances</h2>

          <div class="epk-grid-4">
            <article class="epk-card">
              <span class="epk-card-tag">60–90 MIN LIVE SHOW</span>
              <h3 class="epk-card-title">Comedy &amp; Stage Hypnosis Headliner</h3>
              <p class="epk-card-desc">Razor-sharp stand-up fused with jaw-dropping, volunteer-driven stage hypnosis. Customizable from 100% clean corporate, university, and youth shows to late-night club headliners.</p>
            </article>
            <article class="epk-card">
              <span class="epk-card-tag">45–90 MIN KEYNOTE</span>
              <h3 class="epk-card-title">Mind-Science &amp; Wellness Keynotes</h3>
              <p class="epk-card-desc">Signature talks including <em>The ICON Maker Method</em>, <em>The Quantum Mechanics of Hypnosis</em>, and <em>The Role of Humor in Hypnosis</em> — blending Harvard-trained rigor with memorable crowd demonstrations.</p>
            </article>
            <article class="epk-card">
              <span class="epk-card-tag">FESTIVALS &amp; VIP</span>
              <h3 class="epk-card-title">Roving Street Hypnosis &amp; Private Galas</h3>
              <p class="epk-card-desc">High-shareability experiential activations for festivals, VIP receptions, executive retreats, and brand launches where guests experience instant mind-body hypnosis up close.</p>
            </article>
            <article class="epk-card">
              <span class="epk-card-tag">TV &middot; RADIO &middot; PODCAST</span>
              <h3 class="epk-card-title">Expert Interviews &amp; Live On-Air Demos</h3>
              <p class="epk-card-desc">Articulate, charismatic medical &amp; comedy guest able to unpack neuroplasticity, stress/sleep science, cancer resilience, or perform safe live on-air hypnotic demonstrations.</p>
            </article>
          </div>
        </div>
      </section>

      <!-- =================================================================
           5. OFFICIAL PRESS REELS & LIVE CLIPS
           ================================================================= -->
      <section class="epk-section epk-no-print" id="epk-reels">
        <div class="epk-container">
          <div class="epk-head-row">
            <div>
              <p class="epk-eyebrow">VIDEO SHOWREEL</p>
              <h2 class="epk-heading">Featured Stage, Festival &amp; Keynote Clips</h2>
            </div>
            <a href="/videos" data-link class="epk-btn-outline epk-btn-sm">Browse All 86 Official Clips &rarr;</a>
          </div>

          <div class="epk-grid-3">
            ${EPK_PRESS_REELS.map(
              (v) => `
              <article class="epk-card epk-video-card">
                <div class="epk-video-thumb">
                  <img src="https://i.ytimg.com/vi/${esc(v.ytId)}/hqdefault.jpg" alt="${esc(v.title)}" loading="lazy" />
                  <span class="epk-card-tag epk-thumb-badge">${esc(v.tag)}</span>
                </div>
                <div class="epk-video-body">
                  <h3 class="epk-card-title">${esc(v.title)}</h3>
                  <p class="epk-card-desc">${esc(v.desc)}</p>
                  <div class="epk-video-actions">
                    <button type="button" class="epk-btn-gold epk-btn-sm hg-play-video-modal" data-embed="https://www.youtube-nocookie.com/embed/${esc(v.ytId)}?autoplay=1&rel=0" data-title="${esc(v.title)}" data-ext="https://www.youtube.com/watch?v=${esc(v.ytId)}">&#9654; Play Clip</button>
                    <a href="https://www.youtube.com/watch?v=${esc(v.ytId)}" target="_blank" rel="noopener noreferrer" class="epk-btn-ghost epk-btn-sm">YouTube &#8599;</a>
                  </div>
                </div>
              </article>
            `
            ).join('')}
          </div>
        </div>
      </section>

      <!-- =================================================================
           6. HIGH-RES DOWNLOADABLE PRESS PHOTOS & BRAND LOGO
           ================================================================= -->
      <section class="epk-section epk-section-alt epk-no-print" id="epk-photos">
        <div class="epk-container">
          <div class="epk-head-row">
            <div>
              <p class="epk-eyebrow">PRINT &amp; DIGITAL MEDIA ASSETS</p>
              <h2 class="epk-heading">Approved High-Res Press Photos &amp; Logo</h2>
              <p class="epk-subcopy">Cleared for editorial features, event flyers, venue marquees, podcast cover art, and promotional posters with credit to Dr. Pam / HypnoGoddess&reg;.</p>
            </div>
            <a href="/gallery" data-link class="epk-btn-outline epk-btn-sm">Open Full Photo Gallery &rarr;</a>
          </div>

          <div class="epk-photo-grid">
            ${EPK_PRESS_PHOTOS.map(
              (p) => `
              <article class="epk-photo-card">
                <div class="epk-photo-media">
                  <img src="${esc(p.src)}" alt="${esc(p.title)}" loading="lazy" />
                </div>
                <div class="epk-photo-meta">
                  <strong>${esc(p.title)}</strong>
                  <span>${esc(p.usage)} &middot; ${esc(p.dims)}</span>
                  <a href="${esc(p.src)}" download="${esc(p.filename)}" class="epk-download-btn">&#11015; Download Full-Res</a>
                </div>
              </article>
            `
            ).join('')}
          </div>
        </div>
      </section>

      <!-- =================================================================
           7. PRESS QUOTES + TECHNICAL RIDER SNAPSHOT + DIRECT CONTACT
           ================================================================= -->
      <section class="epk-section" id="epk-rider-contact">
        <div class="epk-container">
          <div class="epk-split-2">
            <div>
              <p class="epk-eyebrow">TESTIMONIALS &amp; STAGE IMPACT</p>
              <h2 class="epk-heading">What Producers &amp; Clients Say</h2>
              <div class="epk-quotes">
                ${HYPNOGODDESS_TESTIMONIALS.map(
                  (t) => `
                  <blockquote class="epk-quote">
                    <p>&ldquo;${esc(t.quote)}&rdquo;</p>
                    <footer><strong>${esc(t.name)}</strong> &middot; <span>${esc(t.role)}</span></footer>
                  </blockquote>
                `
                ).join('')}
              </div>
            </div>

            <div>
              <p class="epk-eyebrow">PRODUCTION &amp; HOSPITALITY</p>
              <h2 class="epk-heading">Stage &amp; Technical Rider Snapshot</h2>
              <div class="epk-card" style="margin-bottom:1.25rem;">
                <ul class="epk-list">
                  <li><strong>Audio:</strong> 1 wireless handheld microphone + straight mic stand (or lapel/headset mic for keynotes) + house PA playback input (3.5mm / Bluetooth / DJ cue).</li>
                  <li><strong>Stage Seating (Hypnosis Shows):</strong> 8&ndash;12 sturdy, armless, non-folding chairs arranged in a clean semicircle facing the audience with safe front clearance.</li>
                  <li><strong>Lighting:</strong> Standard warm stage wash illuminating both Dr. Pam and seated volunteers clearly (plus dimmable house lights for crowd interaction).</li>
                  <li><strong>Hospitality:</strong> Private quiet green room or holding area 30 minutes prior to showtime, room-temperature bottled water, and standard venue security escort if needed.</li>
                </ul>
              </div>

              <div class="epk-contact-box">
                <p class="epk-eyebrow" style="margin-bottom:4px;">DIRECT BOOKING &amp; PRESS DESK</p>
                <h3 class="epk-card-title" style="font-size:1.2rem;">Book Dr. Pam / HypnoGoddess&reg;</h3>
                <p class="epk-card-desc" style="margin-bottom:0.9rem;">
                  <strong>Email:</strong> <a href="mailto:${HYPNOGODDESS_CONTACT.email}" style="color:#FAE096;">${HYPNOGODDESS_CONTACT.email}</a><br/>
                  <strong>Phone / WhatsApp:</strong> <a href="${HYPNOGODDESS_CONTACT.phoneHref}" style="color:#FAE096;">${HYPNOGODDESS_CONTACT.phoneDisplay}</a><br/>
                  <strong>Location:</strong> Phoenix, Arizona &middot; Worldwide Touring &amp; Virtual<br/>
                  <strong>Official Handles:</strong> IG/TikTok/Threads <code>@hypnogoddessisis</code> &middot; YouTube <code>@HypnoGoddess</code> &middot; X <code>@HypnoGoddesss</code>
                </p>
                <div class="epk-cta-row epk-no-print">
                  <a href="/contact?subject=${encodeURIComponent('EPK Booking / Media Inquiry')}" data-link class="epk-btn-gold epk-btn-sm">Send Booking Inquiry</a>
                  <a href="${BOOKING_CALENDAR_URL}" target="_blank" rel="noopener noreferrer" class="epk-btn-outline epk-btn-sm">Schedule Call / Session &#8599;</a>
                  <a href="/events" data-link class="epk-btn-ghost epk-btn-sm">2027 World Tour (${TOUR_2027_STOPS.length} Stops)</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  `;
}
