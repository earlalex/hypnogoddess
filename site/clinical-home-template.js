/**
 * site/clinical-home-template.js — Dr. Pam Clinical Hypnotherapy & Integrative Mind-Body Practice
 * Default landing page (/) designed to feel calm, trustworthy, medically credible, and
 * welcoming for traditional therapy clients, medical referrals, and faith-minded visitors —
 * while keeping the HypnoGoddess® entertainment experience one click away (/?experience=hypnogoddess).
 */
import {
  BOOKING_CALENDAR_URL,
  HOLIDAY_SALE,
  formatUsd,
  HYPNOGODDESS_CONTACT,
  HYPNOGODDESS_PRODUCTS,
  HYPNOGODDESS_TESTIMONIALS
} from './data.js';

function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const CLINICAL_FOCUS_AREAS = [
  {
    icon: '🩺',
    title: 'Anxiety, Stress & Nervous System Calm',
    desc: 'Evidence-informed clinical hypnotherapy and somatic regulation to quiet chronic worry, panic loops, and burnout.'
  },
  {
    icon: '🌙',
    title: 'Insomnia & Restorative Sleep',
    desc: 'Gentle cognitive-behavioral hypnosis techniques that help quiet racing thoughts and restore healthy sleep rhythms.'
  },
  {
    icon: '🌿',
    title: 'Smoking Cessation & Habit Change',
    desc: 'Address automatic craving triggers directly at the subconscious level rather than relying on exhausting willpower alone.'
  },
  {
    icon: '⚖️',
    title: 'Sustainable Weight & Mindful Eating',
    desc: 'Rewire emotional eating patterns, stress-driven cravings, and self-image so healthy daily habits feel natural.'
  },
  {
    icon: '🤍',
    title: 'Trauma-Informed Care & NET',
    desc: 'Compassionate Neuro-Emotional Technique (NET) and grounded clinical sessions supporting emotional resilience and recovery.'
  },
  {
    icon: '🎯',
    title: 'Executive Focus & Personal Confidence',
    desc: 'Overcome phobias, public-speaking fears, and mental blocks to step into clarity, steadiness, and peak performance.'
  }
];

const CLINICAL_SESSION_OVERRIDES = {
  'hypnotherapy-session-therapy': {
    label: 'Clinical Hypnotherapy (1 Hour)',
    tag: 'Most Requested · Clinical Care',
    image: './assets/images/clinical/naturopathic-stethoscope-herbs.jpg',
    desc: 'Confidential 1-on-1 clinical session integrating naturopathic mind-body science, neuroplasticity, and Neuro-Emotional Technique (NET) for anxiety, sleep, smoking cessation, weight management, pain relief, or habit recovery.'
  },
  'hypnotherapy-session-demonstration': {
    label: 'Introductory Consultation & Clinical Demo (30 Mins)',
    tag: 'Ideal for First-Time Clients',
    image: './assets/images/ig/ueni-47.jpg',
    desc: 'A grounded, science-first 30-minute introduction to how clinical hypnosis works on mind and body. Ask every question, experience safe focused relaxation firsthand, and build a clear plan before starting full therapy.'
  },
  'hypnotherapy-session-novelty': {
    label: 'Guided Therapeutic Relaxation Session (1 Hour)',
    tag: 'Stress Relief & Decompression',
    image: './assets/images/clinical/integrative-zen-candle.jpg',
    desc: 'A peaceful, structured 60-minute guided relaxation and restorative visualization session designed for deep nervous-system rest, mental reset, and stress decompression.'
  },
  'hypnotherapy-session-biospiritual': {
    label: 'Integrative Deep Reflection Session (1 Hour)',
    tag: 'Optional Holistic Session',
    image: './assets/images/clinical/crystal-pendulum-stones.webp',
    desc: 'An optional deeper mind-body and reflective regression session tailored respectfully to each client’s personal goals, comfort level, and worldview.'
  }
};

const CLINICAL_FAQS = [
  {
    q: 'Is clinical hypnotherapy safe — and is it compatible with my personal or Christian faith?',
    a: 'Yes. Clinical hypnotherapy is an evidence-based medical and psychological relaxation modality recognized by major health institutions including the American Psychological Association (APA). It is simply a calm state of focused attention — much like quiet prayer, reflection, or being absorbed in a meaningful book. You remain completely awake, aware of every word, and 100% in control of your mind, faith, and personal values at all times.'
  },
  {
    q: 'What can I expect during my first private session with Dr. Pam?',
    a: 'Every appointment begins with a private, unhurried clinical intake where you share your goals, health context, and comfort boundaries. Dr. Pam explains each step clearly in plain medical terms, guides you through gentle breathing and focused relaxation, and finishes with practical tools you can use in everyday life.'
  },
  {
    q: 'Are virtual (telehealth) sessions as effective as in-person Phoenix appointments?',
    a: 'Yes. Clinical hypnotherapy relies primarily on voice guidance, calm breathing, and safe focus. Many patients find that connecting from the privacy and comfort of their own home actually helps them relax even more deeply during virtual telehealth appointments.'
  },
  {
    q: 'How do I book, reschedule, or inquire about a personalized care plan?',
    a: 'Click any “Schedule a Consultation” button on this page to view Dr. Pam’s live availability on Google Calendar and reserve your time immediately, or call/text +1 (520) 477-1870 or email middlepillarhealth@gmail.com with any questions beforehand.'
  }
];

export function renderDrPamClinicalHomeHTML() {
  const isHolidaySale = HOLIDAY_SALE.isActive();
  const orderedIds = [
    'hypnotherapy-session-therapy',
    'hypnotherapy-session-demonstration',
    'hypnotherapy-session-novelty',
    'hypnotherapy-session-biospiritual'
  ];
  const clinicalSessions = orderedIds
    .map((id) => HYPNOGODDESS_PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  const clinicalTestimonials = HYPNOGODDESS_TESTIMONIALS.slice(0, 2);

  return `
    <div class="dp-clinical-home">

      <!-- Subtle Top Portal Switcher Bar -->
      <div class="dp-portal-bar" role="region" aria-label="Practice and Entertainment Portal Switcher">
        <div class="dp-container dp-portal-bar-inner">
          <span class="dp-portal-status">
            <span class="dp-status-dot" aria-hidden="true"></span>
            Dr. Pam &middot; Clinical Hypnotherapy &amp; Integrative Mind-Body Care &middot; Phoenix, AZ &amp; Virtual Worldwide
          </span>
          <a href="/?experience=hypnogoddess" data-link class="dp-portal-switch-link">
            Looking for Stage Comedy &amp; Entertainment? <strong>Visit HypnoGoddess&reg; &rarr;</strong>
          </a>
        </div>
      </div>

      <!-- =================================================================
           1. CLINICAL PRACTICE HERO (Booking-First, Calm, Medically Grounded)
           ================================================================= -->
      <section class="dp-hero" id="clinical-hero">
        <img src="./assets/images/accents/rosette-gold.png" alt="" aria-hidden="true" class="dp-hero-ornament" decoding="async" />
        <div class="dp-container">
          <div class="dp-hero-grid">
            <div class="dp-hero-visual">
              <figure class="dp-portrait-card">
                <img
                  src="./assets/images/dr-pamela-vaden-clinical.jpg"
                  alt="Dr. Pam — Doctor of Naturopathic Medicine and Clinical Hypnotherapist in white clinical coat"
                  width="963"
                  height="1200"
                  fetchpriority="high"
                  decoding="async"
                />
                <figcaption class="dp-portrait-caption">
                  <div>
                    <strong>Dr. Pam</strong>
                    <span>Doctor of Naturopathic Medicine &middot; Clinical Hypnotherapist &middot; NET Practitioner</span>
                  </div>
                  <a href="${BOOKING_CALENDAR_URL}" target="_blank" rel="noopener noreferrer" class="dp-mini-book">Book &#8599;</a>
                </figcaption>
              </figure>
            </div>

            <div class="dp-hero-copy">
              <p class="dp-eyebrow">NATUROPATHIC MEDICINE &middot; HARVARD RESEARCH TRAINING &middot; CLINICAL HYPNOTHERAPY &middot; NET</p>
              <h1 class="dp-hero-title">
                Compassionate, Evidence-Based <span class="dp-title-accent">Clinical Hypnotherapy</span> &amp; Mind-Body Care
              </h1>
              <p class="dp-hero-lead">
                Private, confidential 1-on-1 clinical sessions with <strong>Dr. Pam</strong>. Grounded in neuroscience, neuroplasticity, and <strong>Neuro-Emotional Technique (NET)</strong> &mdash; helping you relieve stress and anxiety, improve sleep, break stubborn habits, and restore peace of mind at your own pace.
              </p>

              ${
                isHolidaySale
                  ? `
              <div class="dp-rate-notice" role="note">
                <span class="dp-rate-badge">SEASONAL CLIENT RATE &middot; 65% OFF</span>
                <span>Private clinical sessions start at <strong>$63</strong> (30-min intro) and <strong>$210/hr</strong> (clinical therapy) through <strong>${HOLIDAY_SALE.endsLong}</strong>.</span>
              </div>`
                  : ''
              }

              <div class="dp-cta-row">
                <a href="${BOOKING_CALENDAR_URL}" target="_blank" rel="noopener noreferrer" class="dp-btn-primary">
                  Schedule a Clinical Session &#8599;
                </a>
                <a href="#clinical-sessions" class="dp-btn-secondary">
                  View Sessions &amp; Rates
                </a>
                <a href="${HYPNOGODDESS_CONTACT.phoneHref}" class="dp-btn-quiet">
                  Call ${HYPNOGODDESS_CONTACT.phoneDisplay}
                </a>
              </div>

              <div class="dp-trust-strip" aria-label="Clinical practice safeguards">
                <div class="dp-trust-item">
                  <strong>100% Confidential</strong>
                  <span>Private medical-grade discretion</span>
                </div>
                <div class="dp-trust-item">
                  <strong>Always In Control</strong>
                  <span>Conscious, faith-respecting focus</span>
                </div>
                <div class="dp-trust-item">
                  <strong>Phoenix &amp; Telehealth</strong>
                  <span>In-office &amp; secure video sessions</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- =================================================================
           2. AREAS OF CLINICAL FOCUS
           ================================================================= -->
      <section class="dp-section dp-section-tint" id="clinical-focus">
        <div class="dp-container">
          <div class="dp-spec-head-flex">
            <div class="dp-section-head" style="margin-bottom:0;">
              <p class="dp-eyebrow">CLINICAL SPECIALTIES</p>
              <h2 class="dp-heading">How Clinical Hypnotherapy Supports Your Health</h2>
              <p class="dp-subcopy">
                Every session is structured around practical, measurable progress &mdash; pairing calm nervous-system regulation with targeted subconscious habit reprogramming.
              </p>
            </div>
            <img
              src="./assets/images/accents/naturopathic-botanical-emblem.png"
              alt="Holistic naturopathic botanical wellness emblem"
              class="dp-botanical-accent"
              width="170"
              height="119"
              loading="lazy"
            />
          </div>

          <div class="dp-grid-3">
            ${CLINICAL_FOCUS_AREAS.map(
              (item) => `
              <article class="dp-info-card">
                <span class="dp-info-icon" aria-hidden="true">${item.icon}</span>
                <h3 class="dp-card-title">${esc(item.title)}</h3>
                <p class="dp-card-desc">${esc(item.desc)}</p>
              </article>
            `
            ).join('')}
          </div>
        </div>
      </section>

      <!-- =================================================================
           3. PRIVATE CLINICAL SESSIONS & TRANSPARENT RATES
           ================================================================= -->
      <section class="dp-section" id="clinical-sessions">
        <div class="dp-container">
          <div class="dp-section-head dp-section-head-row">
            <div>
              <p class="dp-eyebrow">APPOINTMENT OPTIONS &amp; DIRECT SCHEDULING</p>
              <h2 class="dp-heading">Private 1-on-1 Sessions &amp; Transparent Rates</h2>
              <p class="dp-subcopy">
                Book directly on Dr. Pam&rsquo;s live appointment calendar &mdash; available in Phoenix, Arizona or via private telehealth worldwide.
              </p>
            </div>
            <a href="${BOOKING_CALENDAR_URL}" target="_blank" rel="noopener noreferrer" class="dp-btn-primary">
              Open Live Calendar &#8599;
            </a>
          </div>

          <div class="dp-grid-2">
            ${clinicalSessions
              .map((item) => {
                const ov = CLINICAL_SESSION_OVERRIDES[item.id] || {};
                const saleLabel = formatUsd(item.pricing?.basePrice || 0);
                const regCents = item.pricing?.compareAtPrice;
                const regLabel = regCents ? formatUsd(regCents) : '';
                return `
                <article class="dp-session-card">
                  <div class="dp-session-media">
                    <img src="${esc(ov.image || item.image)}" alt="${esc(ov.label || item.title)}" loading="lazy" />
                    <span class="dp-session-tag">${esc(ov.tag || item.durationLabel || 'Private Session')}</span>
                  </div>
                  <div class="dp-session-body">
                    <div class="dp-session-top">
                      <h3 class="dp-card-title">${esc(ov.label || item.title)}</h3>
                      <div class="dp-price-block">
                        ${regLabel ? `<s class="dp-price-old">${regLabel}</s>` : ''}
                        <strong class="dp-price-now">${saleLabel}</strong>
                        <span class="dp-price-unit">/ ${esc(item.durationLabel || 'Session')}</span>
                      </div>
                    </div>
                    ${regCents ? `<p class="dp-sale-pill">Seasonal 65% savings active through ${HOLIDAY_SALE.endsDisplay}</p>` : ''}
                    <p class="dp-card-desc">${esc(ov.desc || item.description)}</p>
                    <div class="dp-session-actions">
                      <a href="${BOOKING_CALENDAR_URL}" target="_blank" rel="noopener noreferrer" class="dp-btn-primary dp-btn-sm">
                        Schedule This Session &#8599;
                      </a>
                      <a href="/contact?subject=${encodeURIComponent(`Clinical Inquiry: ${ov.label || item.title}`)}" data-link class="dp-btn-quiet dp-btn-sm">
                        Ask a Question
                      </a>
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
           4. WHAT TO EXPECT + MEET DR. PAM (CLINICAL CREDENTIALS)
           ================================================================= -->
      <section class="dp-section dp-section-tint" id="how-it-works">
        <div class="dp-container">
          <div class="dp-section-head">
            <p class="dp-eyebrow">CALM, STRUCTURED CARE</p>
            <h2 class="dp-heading">What to Expect in Your Appointment</h2>
          </div>

          <div class="dp-steps-grid">
            <article class="dp-step-card">
              <span class="dp-step-num">01</span>
              <h3 class="dp-card-title">Confidential Intake &amp; Alignment</h3>
              <p class="dp-card-desc">We begin with a calm conversation about your health history, goals, and boundaries &mdash; ensuring every technique honors your comfort and personal values.</p>
            </article>
            <article class="dp-step-card">
              <span class="dp-step-num">02</span>
              <h3 class="dp-card-title">Consciously Guided Relaxation</h3>
              <p class="dp-card-desc">You stay awake, lucid, and completely in control throughout. Clinical hypnosis simply quiets analytical noise so healthy cognitive and emotional patterns take root.</p>
            </article>
            <article class="dp-step-card">
              <span class="dp-step-num">03</span>
              <h3 class="dp-card-title">Practical Everyday Integration</h3>
              <p class="dp-card-desc">Leave each session feeling rested and clear, equipped with simple breathing and mindset tools you can practice at home to reinforce lasting results.</p>
            </article>
          </div>

          <!-- Dr. Pam Clinical Credentials -->
          <div class="dp-bio-panel">
            <img src="./assets/images/accents/filigree-corner-gold.png" alt="" aria-hidden="true" class="dp-filigree dp-filigree-tl" loading="lazy" />
            <img src="./assets/images/accents/filigree-corner-gold.png" alt="" aria-hidden="true" class="dp-filigree dp-filigree-br" loading="lazy" />
            <div class="dp-bio-photos dp-bio-photos-trio">
              <figure class="dp-bio-tile dp-bio-tile-lead">
                <img src="./assets/images/press/dr-pam-white-coat-ceremony.jpg" alt="Dr. Pam at her Southwest College of Naturopathic Medicine White Coat Ceremony" loading="lazy" />
                <figcaption>White Coat Ceremony &middot; SCNM</figcaption>
              </figure>
              <figure class="dp-bio-tile">
                <img src="./assets/images/press/dr-pam-graduation-portrait.jpg" alt="Dr. Pam in doctoral graduation regalia and emerald medical hood" loading="lazy" />
                <figcaption>Doctoral Graduation</figcaption>
              </figure>
              <figure class="dp-bio-tile">
                <img src="./assets/images/press/dr-pam-cream-editorial.jpg" alt="Dr. Pam warm editorial portrait" loading="lazy" />
                <figcaption>Integrative Practitioner</figcaption>
              </figure>
            </div>
            <div class="dp-bio-text">
              <p class="dp-eyebrow">MEET YOUR PRACTITIONER</p>
              <h2 class="dp-heading" style="margin-bottom:0.85rem;">Grounded Medicine Meets Compassionate Counseling</h2>
              <p class="dp-card-desc" style="margin-bottom:0.9rem;">
                Holding a <strong>Doctorate in Naturopathic Medicine</strong> with additional academic research training through <strong>Harvard University</strong>, Dr. Pam bridges molecular biology, psychoneuroimmunology, <strong>Neuro-Emotional Technique (NET)</strong>, and clinical hypnotherapy.
              </p>
              <p class="dp-card-desc" style="margin-bottom:1.25rem;">
                After personally overcoming a rare form of cancer, she dedicated her clinical practice to safe, non-invasive mind-body healing &mdash; offering warm, judgment-free care for clients in Phoenix and worldwide.
              </p>
              <div class="dp-cta-row">
                <a href="${BOOKING_CALENDAR_URL}" target="_blank" rel="noopener noreferrer" class="dp-btn-primary dp-btn-sm">Book With Dr. Pam &#8599;</a>
                <a href="/about" data-link class="dp-btn-secondary dp-btn-sm">Full Credentials &amp; Bio</a>
                <a href="/?experience=epk" data-link class="dp-btn-quiet dp-btn-sm">Media &amp; Speaking EPK</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- =================================================================
           5. CLIENT STORIES & CLINICAL FAQ
           ================================================================= -->
      <section class="dp-section" id="clinical-faq">
        <div class="dp-container">
          <div class="dp-split-2">
            <div>
              <p class="dp-eyebrow">PATIENT PERSPECTIVES</p>
              <h2 class="dp-heading">Real Client Outcomes</h2>
              <div class="dp-testimonial-stack">
                ${clinicalTestimonials
                  .map(
                    (t, idx) => `
                  <blockquote class="dp-quote-card">
                    <div class="dp-quote-head">
                      ${
                        idx === 0
                          ? `<img src="${esc(t.photo)}" alt="${esc(t.name)}" class="dp-quote-avatar" loading="lazy" />`
                          : `<span class="dp-quote-initials" aria-hidden="true">RG</span>`
                      }
                      <div>
                        <strong>${esc(t.name)}</strong>
                        <span>${esc(t.badge)}</span>
                      </div>
                    </div>
                    <p>&ldquo;${esc(t.quote)}&rdquo;</p>
                  </blockquote>
                `
                  )
                  .join('')}
              </div>
            </div>

            <div>
              <p class="dp-eyebrow">COMMON QUESTIONS</p>
              <h2 class="dp-heading">Clinical Hypnotherapy FAQ</h2>
              <div class="dp-faq-list">
                ${CLINICAL_FAQS.map(
                  (f, i) => `
                  <details class="dp-faq-item" ${i === 0 ? 'open' : ''}>
                    <summary>${esc(f.q)}</summary>
                    <p>${esc(f.a)}</p>
                  </details>
                `
                ).join('')}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- =================================================================
           6. DIRECT APPOINTMENT CTA + OPTIONAL ENTERTAINMENT PORTAL CARD
           ================================================================= -->
      <section class="dp-section dp-section-tint" id="clinical-book">
        <div class="dp-container">
          <div class="dp-closing-cta">
            <div>
              <p class="dp-eyebrow">READY TO BEGIN?</p>
              <h2 class="dp-heading" style="margin-bottom:0.5rem;">Reserve Your Private Clinical Consultation</h2>
              <p class="dp-subcopy" style="margin:0;">
                Have a question before booking? Reach Dr. Pam&rsquo;s office directly at
                <a href="${HYPNOGODDESS_CONTACT.phoneHref}" class="dp-inline-link">${HYPNOGODDESS_CONTACT.phoneDisplay}</a>
                or <a href="mailto:${HYPNOGODDESS_CONTACT.email}" class="dp-inline-link">${HYPNOGODDESS_CONTACT.email}</a>.
              </p>
            </div>
            <div class="dp-cta-row">
              <a href="${BOOKING_CALENDAR_URL}" target="_blank" rel="noopener noreferrer" class="dp-btn-primary">
                Schedule Online &#8599;
              </a>
              <a href="/contact" data-link class="dp-btn-secondary">
                Send Confidential Inquiry
              </a>
            </div>
          </div>

          <!-- Tasteful Separate Entertainment Portal Option -->
          <div class="dp-entertainment-gateway" role="region" aria-label="HypnoGoddess Entertainment Website Option">
            <div class="dp-gateway-copy">
              <p class="dp-gateway-kicker">&#10022; SEPARATE ENTERTAINMENT &amp; LIVE SHOW PORTAL</p>
              <h3>Looking for Dr. Pam&rsquo;s Stand-Up Comedy, Stage Hypnosis &amp; 2027 World Tour?</h3>
              <p>
                Beyond her clinical practice, Dr. Pam tours internationally as <strong>HypnoGoddess&reg;</strong> &mdash; featuring her 46-stop 2027 World Tour, comedy club headliners, interactive Sleep Gun arcade game, videos, and official merchandise.
              </p>
            </div>
            <div class="dp-gateway-actions">
              <a href="/?experience=hypnogoddess" data-link class="dp-btn-entertainment">
                &#10024; Enter HypnoGoddess&reg; Experience &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  `;
}
