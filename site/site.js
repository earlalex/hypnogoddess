/**
 * site/site.js — HypnoGoddess® (Dr. Pamela Vaden, NMD) Thin Overlay Controller for Foundation
 *
 * Ports 100% of hypnogoddess.org's real products, hypnotherapy sessions, 2027 Global Tour stops,
 * official @HypnoGoddess YouTube videos, 22 real gallery photos, bio, and Google Calendar booking
 * directly onto Foundation Framework — with ZERO fake or dummy Foundation seed items.
 */
import { addAction, addFilter } from '../core/hooks.js';
import { mountHypnoGoddessHomeIfActive } from './theme.js';
import {
  BOOKING_CALENDAR_URL,
  HYPNOGODDESS_CONTACT,
  HYPNOGODDESS_PRODUCTS,
  TOUR_2027_STOPS,
  HYPNOGODDESS_VIDEOS,
  HYPNOGODDESS_GALLERY
} from './data.js';

const LEGACY_DUMMY_PRODUCT_IDS = new Set([
  'handmade-artisan-mug',
  'sovereign-botanical-oil',
  'foundation-merch-hoodie',
  'sovereign-dev-tee',
  'architecture-starter-kit',
  'ascension-summit-pass',
  'ambient-focus-album'
]);

function isFoundationDummy(item) {
  if (!item || typeof item !== 'object') return true;
  if (LEGACY_DUMMY_PRODUCT_IDS.has(item.id)) return true;
  const hay = [item.id, item.title, item.author, item.venueName, item.location?.venueName, item.image, item.url]
    .filter(Boolean)
    .join(' ');
  return /Foundation Team|Foundation Originals|Foundation Summit|San Francisco|Zero-Build Platform Keynote|Sovereign Workspace Architecture|assets\/sample-media\/|soundhelix\.com|M7lc1UVf-VE/i.test(
    hay
  );
}

function buildYouTubeVideoRecord(v) {
  return {
    id: v.id,
    type: 'video',
    title: v.title,
    description: v.description,
    category: v.category,
    duration: v.duration,
    date: v.date,
    author: v.author,
    videoSection: 'free',
    playlistId: v.category === 'Street Hypnosis' ? 'pl-hg-street' : 'pl-hg-official',
    access: { visibility: 'public' },
    url: `https://www.youtube.com/watch?v=${v.ytId}`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${v.ytId}?rel=0`,
    thumbnail: `https://i.ytimg.com/vi/${v.ytId}/hqdefault.jpg`,
    views: 0
  };
}

export async function initSiteOverlay() {
  // 1. Mount bespoke homepage immediately if currently on / or /home
  mountHypnoGoddessHomeIfActive();

  // 2. /shop Catalog — 5 Real Merch Items + 4 Priced Hypnotherapy Tiers + 2 Live Booking Offerings
  addFilter('shop_catalog', (existing) => {
    const customAdminProducts = (existing || []).filter(
      (p) => !isFoundationDummy(p) && !HYPNOGODDESS_PRODUCTS.some((hp) => hp.id === p.id)
    );
    return [...HYPNOGODDESS_PRODUCTS, ...customAdminProducts];
  });

  // 2b. Clean price & inquiry labels on /shop for custom-order merch & event bookings (never display "$0.00 FREE" on physical shirts/candles/shows!)
  addAction('shop_after_render', () => {
    const cards = document.querySelectorAll('#shop-products-container .card');
    cards.forEach((card) => {
      const titleText = card.querySelector('h3')?.textContent?.trim() || '';
      const matched = HYPNOGODDESS_PRODUCTS.find((p) => p.title === titleText);
      if (!matched) return;

      if (matched.priceOnRequest) {
        // Swap FREE ($0.00) text to Custom Order / Inquire
        card.querySelectorAll('*').forEach((el) => {
          if (el.children.length === 0 && /FREE \(\$0\.00\)/i.test(el.textContent || '')) {
            el.textContent = matched.category === 'Live Shows & Keynotes' ? 'Custom Event Quote' : 'Custom Order / Inquire';
            el.style.color = '#F5D37F';
          }
          if (el.children.length === 0 && /Unlimited Digital/i.test(el.textContent || '')) {
            el.textContent = matched.category === 'Live Shows & Keynotes' ? '✦ Live Event / Speaking' : '✦ Official HypnoGoddess Merch';
          }
        });
        // Wire Add to Cart button -> /contact inquiry for custom-priced items
        const addBtn = card.querySelector('.add-to-cart-btn, button[data-product-id]');
        if (addBtn) {
          addBtn.textContent = matched.category === 'Live Shows & Keynotes' ? 'Request Booking Quote' : 'Inquire / Custom Order';
          addBtn.onclick = (e) => {
            e.preventDefault();
            e.stopImmediatePropagation();
            const q = encodeURIComponent(matched.inquirySubject || matched.title);
            window.history.pushState({}, '', `/contact?subject=${q}`);
            window.dispatchEvent(new PopStateEvent('popstate'));
          };
        }
      } else if (matched.category === 'Hypnotherapy Sessions') {
        card.querySelectorAll('*').forEach((el) => {
          if (el.children.length === 0 && /Unlimited Digital/i.test(el.textContent || '')) {
            el.textContent = `✦ ${matched.durationLabel || 'Private Session'} · Phoenix & Virtual`;
          }
        });
      }
    });
  });

  // 3. /events Catalog — All 12 Real 2027 Global Tour Stops (Zero Fake/Dummy Foundation Events)
  addFilter('events_catalog', (existing) => {
    const customEvents = (existing || []).filter((e) => !isFoundationDummy(e));
    const tourEvents = TOUR_2027_STOPS.map((stop) => ({
      id: stop.id,
      title: `HypnoGoddess 2027 Global Tour — ${stop.city}`,
      description: stop.description,
      date: stop.date,
      startTime: `${stop.dateDisplay} · ${stop.startTime}`,
      location: {
        type: 'in-person',
        venueName: stop.venueName,
        address: stop.address
      },
      flyerUrl: './assets/images/tour-2027-poster.webp',
      bannerUrl: './assets/images/hypnogoddess-banner-2027.webp',
      externalUrl: '/contact',
      externalCtaLabel: 'Tickets / Promoter Inquiry',
      secondaryExternalUrl: BOOKING_CALENDAR_URL,
      secondaryExternalLabel: 'Book Private Session ↗',
      tickets: [
        {
          id: `${stop.id}-rsvp`,
          name: `${stop.city} Show Alert & VIP Interest List`,
          price: 0,
          quantityAvailable: 500
        }
      ],
      lineup: {
        hosts: ['Dr. Pamela Vaden, NMD (HypnoGoddess®)'],
        headliners: ['HypnoGoddess — Live Stand-Up Comedy & Stage Hypnosis']
      }
    }));
    return [...tourEvents, ...customEvents];
  });

  addAction('events_after_render', () => {
    const heroTitle = document.getElementById('events-hero-title');
    const heroSub = document.getElementById('events-hero-subtitle');
    if (heroTitle) heroTitle.textContent = 'HypnoGoddess® — 2027 Global Tour';
    if (heroSub) {
      heroSub.textContent =
        'Live stand-up comedy, mind-bending stage hypnosis, and quantum mind-science showcases spanning Asia, South America, Africa, Europe & Australia.';
    }

    document.querySelectorAll('#app section').forEach((el) => {
      const txt = el.textContent || '';
      if (/Sovereign Developers Community Reviews/i.test(txt)) {
        el.style.display = 'none';
      } else if (/San Francisco|Ascension Avenue Summit 2026|zero-build web tech/i.test(txt)) {
        el.innerHTML = `
          <div style="max-width:1160px;margin:0 auto;padding:0 1.25rem;">
            <div class="card" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:1.75rem;align-items:center;padding:1.5rem;">
              <div style="border-radius:14px;overflow:hidden;max-width:420px;margin:0 auto;">
                <img src="./assets/images/tour-2027-poster.webp" alt="HypnoGoddess 2027 Global Tour Poster" style="width:100%;height:auto;display:block;" />
              </div>
              <div style="display:flex;flex-direction:column;gap:0.8rem;">
                <span style="align-self:flex-start;padding:5px 12px;border-radius:999px;background:rgba(229,184,87,0.16);color:#F5D37F;font-size:0.74rem;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;">2027 WORLD TOUR · MORE DATES COMING</span>
                <h2 style="margin:0;font-family:'Cinzel',Georgia,serif;font-size:clamp(1.4rem,2.8vw,2.1rem);color:#ffffff;">Beijing · Singapore · Tokyo · Osaka · Lima · Lagos · London · Nairobi · Dar es Salaam · Perth · Brisbane · Europe</h2>
                <p style="margin:0;color:#C2B8D9;line-height:1.65;">Catch Dr. Pamela Vaden (HypnoGoddess®) live across 5 continents in 2027, including a confirmed London showcase at <strong>The Camden Club (June 2, 2027)</strong> and an autumn multi-country European run (September–November 2027).</p>
                <div style="display:flex;gap:0.75rem;flex-wrap:wrap;margin-top:0.35rem;">
                  <a href="/contact" data-link class="hg-btn-gold" style="padding:11px 22px;font-size:0.88rem;">Book HypnoGoddess For Your Venue</a>
                  <a href="${BOOKING_CALENDAR_URL}" target="_blank" rel="noopener noreferrer" class="hg-btn-ghost" style="padding:11px 20px;font-size:0.88rem;">Book Private Session ↗</a>
                </div>
              </div>
            </div>
          </div>
        `;
      }
    });
  });

  // 4. /gallery — All 22 Real Local Photos (20 Stage/Street/Workshop + Tour Poster + Official Banner)
  addFilter('gallery_items', () => HYPNOGODDESS_GALLERY);

  // 5. /videos — Real Official @HypnoGoddess YouTube Videos (Zero M7lc1UVf-VE Placeholders!)
  addFilter('video_library_catalog', (existing) => {
    const customVids = (existing || []).filter((v) => !isFoundationDummy(v));
    return [...customVids, ...HYPNOGODDESS_VIDEOS.map(buildYouTubeVideoRecord)];
  });

  addFilter('video_playlists', () => [
    {
      id: 'pl-hg-official',
      title: '@HypnoGoddess — Keynotes, Comedy & Live Broadcasts',
      description: 'Official talks including The ICON Maker Method, live Q&A sessions, and comedy hypnosis highlights from Dr. Pamela Vaden.',
      section: 'free',
      accessMode: 'free',
      bundlePrice: 0,
      includedInSubscription: true,
      poster: './assets/images/hypnogoddess-banner-2027.webp'
    },
    {
      id: 'pl-hg-street',
      title: 'Street Hypnosis — SXSW & Sixth Street ATX',
      description: 'Impromptu live street hypnosis and real crowd reactions from Austin’s Sixth Street and SXSW.',
      section: 'free',
      accessMode: 'free',
      bundlePrice: 0,
      includedInSubscription: true,
      poster: './assets/images/gallery/pic-3.jpg'
    }
  ]);

  // 6. /about Page Customization — Replace Generic Foundation Pillars & Timeline with Dr. Pamela Vaden's Real Story & Policies
  addAction('about_after_render', () => {
    const setById = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    setById(
      'val-zero-build',
      'Doctorate in Naturopathic Medicine (NMD) paired with academic research training through Harvard University, uniting molecular biology, neuroscience, and holistic healing.'
    );
    setById(
      'val-data-sovereignty',
      'Neuro-Emotional Technique (NET), clinical hypnotherapy, Past Life Regression (PLT), and QHHT tailored to release anxiety, trauma imprints, addictions, and self-sabotage.'
    );
    setById(
      'val-ai-automation',
      'Kill Tony, LA Comedy Club at The STRAT, Jimmy Kimmel’s Comedy Club, SXSW, Black Women in Comedy Laff Fest, and 12 European countries — blending sharp stand-up with live hypnosis.'
    );
    setById(
      'val-modular-architecture',
      'Creator of The Quantum Mechanics of Hypnosis and The ICON Maker Method — empowering speakers, performers, youth programs, and private celebrity clients worldwide.'
    );

    // Replace generic pillar card titles & timeline with authentic Dr. Pamela Vaden career milestones + Merchant Policies
    document.querySelectorAll('#app h3, #app h4').forEach((h) => {
      const t = (h.textContent || '').trim();
      if (/Zero-Build/i.test(t)) h.textContent = 'Naturopathic & Harvard Foundation';
      else if (/Data Sovereignty/i.test(t)) h.textContent = 'Clinical & Biospiritual Hypnotherapy';
      else if (/AI Automation/i.test(t)) h.textContent = 'International Comedy & Stage Hypnosis';
      else if (/Modular Architecture/i.test(t)) h.textContent = 'ICON Maker & Mind-Science Educator';
    });

    const timeline = document.getElementById('about-timeline') || document.querySelector('#app .timeline');
    if (timeline) {
      timeline.innerHTML = `
        <div style="display:grid;gap:1rem;max-width:860px;margin:0 auto;">
          <div class="card" style="padding:1.25rem;">
            <strong style="color:#F5D37F;">Medicine &amp; Personal Resilience</strong>
            <p style="margin:6px 0 0;">Earned Doctorate in Naturopathic Medicine (NMD) with academic research training through Harvard University; after conquering a rare form of cancer, dedicated her practice to non-invasive mind-body healing and NET.</p>
          </div>
          <div class="card" style="padding:1.25rem;">
            <strong style="color:#F5D37F;">Comedy Clubs, Festivals &amp; 12 European Countries</strong>
            <p style="margin:6px 0 0;">Featured on Kill Tony, LA Comedy Club at The STRAT, Jimmy Kimmel’s Comedy Club, Planet Hollywood, SXSW, Black Women in Comedy Laff Fest, and Charlie Mac’s Laugh After Dark special — touring across 12 European countries.</p>
          </div>
          <div class="card" style="padding:1.25rem;">
            <strong style="color:#F5D37F;">HypnoThoughts Live, DMT Quest &amp; D.F.E.C.T. Collaboration</strong>
            <p style="margin:6px 0 0;">Two-time HypnoThoughts Live presenter, ICBCH &amp; DMT Quest speaker, ISHA member, creator of <em>The ICON Maker Method</em>, and real-world muse (with permission) for Dr. Elampa “Dibịa” Tomèn in Innertainment Media’s Spirit-Fi series <em>D.F.E.C.T.</em></p>
          </div>
          <div class="card" style="padding:1.25rem;" id="policies">
            <strong style="color:#F5D37F;">2027 Global Tour &amp; Merchant Policies</strong>
            <p style="margin:6px 0 0;">Expanding worldwide in 2027 across Asia, South America, Africa, Europe, and Australia (with an Antarctica expedition in planning toward all 7 continents). Official HypnoGoddess merch ships direct from Phoenix, AZ ($5.00 standard single-item shipping). For refunds, custom orders, or legal inquiries, contact <a href="mailto:${HYPNOGODDESS_CONTACT.email}" style="color:#F5D37F;">${HYPNOGODDESS_CONTACT.email}</a> or ${HYPNOGODDESS_CONTACT.phoneDisplay}.</p>
          </div>
        </div>
      `;
    }
  });

  // 7. /contact Page Enhancement — Inject Direct Google Calendar Booking Banner + Pre-fill ?subject=
  window.addEventListener('pageLoaded', () => {
    const p = (window.location.pathname || '').replace(/\/+$/, '');
    if (p !== '/contact') return;
    requestAnimationFrame(() => {
      const app = document.getElementById('app');
      if (!app || document.getElementById('hg-direct-booking-bar')) return;

      const bar = document.createElement('section');
      bar.id = 'hg-direct-booking-bar';
      bar.style.cssText = 'max-width:1180px;margin:2rem auto 0;padding:0 1.25rem;';
      bar.innerHTML = `
        <div class="card" style="padding:1.6rem;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1.25rem;border:1px solid rgba(229,184,87,0.42);">
          <div style="max-width:640px;">
            <p style="margin:0 0 6px;font-size:0.74rem;font-weight:800;letter-spacing:0.18em;text-transform:uppercase;color:#E5B857;">INSTANT SESSION SCHEDULING</p>
            <h2 style="margin:0 0 6px;font-family:'Cinzel',Georgia,serif;font-size:1.4rem;color:#FFFFFF;">Book Directly on Dr. Pamela Vaden&rsquo;s Google Calendar</h2>
            <p style="margin:0;color:#C2B8D9;font-size:0.92rem;">Choose Demonstration ($60), Novelty ($100), Clinical Therapy ($200/hr), or Biospiritual / QHHT ($250/hr) — or use the form below for Comedy Shows, Keynotes, Tour Dates, or Custom Merch Orders.</p>
          </div>
          <div style="display:flex;gap:0.75rem;flex-wrap:wrap;">
            <a href="${BOOKING_CALENDAR_URL}" target="_blank" rel="noopener noreferrer" class="hg-btn-gold">✦ Open Google Calendar Booking ↗</a>
            <a href="${HYPNOGODDESS_CONTACT.phoneHref}" class="hg-btn-ghost">${HYPNOGODDESS_CONTACT.phoneDisplay}</a>
          </div>
        </div>
      `;
      app.prepend(bar);

      // Pre-fill subject/message if routed from a merch/show inquiry button
      const qs = new URLSearchParams(window.location.search || '');
      const subjectParam = qs.get('subject');
      if (subjectParam) {
        const msgBox = app.querySelector('textarea');
        if (msgBox && !msgBox.value) {
          msgBox.value = `${subjectParam}\n\n`;
        }
      }
    });
  });

  // 8. Phoenix, Arizona Sales Tax Config
  addFilter('cart_tax_config', () => ({
    rate: 0.086,
    label: 'Estimated Tax (Phoenix, AZ 8.6%)'
  }));

  // 9. Preserve HypnoGoddess Brand Nouns Across Auto-Translation
  addFilter('i18n_preserve_terms', (terms) => [
    ...(terms || []),
    'HypnoGoddess',
    'Dr. Pamela Vaden',
    'MesmerPins',
    'ICON Maker Method',
    'The Camden Club',
    'HypnoThoughts Live',
    'Dibịa The Oracle',
    'D.F.E.C.T.'
  ]);

  console.log('[HypnoGoddess Overlay]: Cosmic Violet & Gold theme, 5 merch items, 4 session tiers, 12 tour stops, 7 YouTube videos & 22 gallery photos active.');
}
