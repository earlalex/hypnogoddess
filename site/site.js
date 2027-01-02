/**
 * site/site.js — HypnoGoddess® (Dr. Pam) Thin Overlay Controller for Foundation
 *
 * Wires ALL 46 separate 2027 World Tour stops onto /events, all 5 real merch items + 4 priced
 * hypnotherapy sessions onto /shop, all 47 real Instagram/stage/magic photos onto /gallery,
 * and 7 official @HypnoGoddess YouTube videos onto /videos — with ZERO filler/dummy items.
 */
import { addAction, addFilter } from '../core/hooks.js';
import { configManager } from '../core/config.js';
import { mountHypnoGoddessHomeIfActive } from './theme.js';
import {
  BOOKING_CALENDAR_URL,
  HOLIDAY_SALE,
  formatUsd,
  HYPNOGODDESS_CONTACT,
  HYPNOGODDESS_PRODUCTS,
  HYPNOGODDESS_TESTIMONIALS,
  TOUR_2027_STOPS,
  HYPNOGODDESS_GALLERY
} from './data.js';
import {
  YOUTUBE_FULL_VIDEOS,
  YOUTUBE_SHORTS,
  YOUTUBE_STREAMS,
  INSTAGRAM_REELS,
  TIKTOK_VIDEOS
} from './media-catalog.js';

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
  // 0. Ensure transparent WebP logo appears cleanly in global footer + clean page titles
  const enhanceChrome = () => {
    const isClinical = document.documentElement.classList.contains('hg-clinical-mode');
    const footerBrand = document.querySelector('#global-footer h3, #global-footer .footer-brand');
    if (footerBrand && !isClinical && !document.getElementById('hg-footer-logo-crest')) {
      const img = document.createElement('img');
      img.id = 'hg-footer-logo-crest';
      img.src = './assets/images/hypnogoddess-logo.webp';
      img.alt = 'HypnoGoddess Official Logo';
      img.width = 88;
      img.height = 88;
      img.loading = 'lazy';
      img.style.cssText = 'width:88px;height:88px;object-fit:contain;display:block;margin-bottom:0.65rem;filter:drop-shadow(0 0 18px rgba(232,190,96,0.42));';
      footerBrand.parentElement?.insertBefore(img, footerBrand);
    }
    if (/Artisanal Shop/i.test(document.title || '')) {
      document.title = 'Official Store & Sessions | HypnoGoddess®';
    }
  };
  window.addEventListener('pageLoaded', () => requestAnimationFrame(enhanceChrome));
  requestAnimationFrame(enhanceChrome);

  // 1. Mount interactive homepage only if router already rendered #app; otherwise let pageLoaded mount once (zero double-boot!)
  if (document.getElementById('app')?.children?.length > 0) {
    mountHypnoGoddessHomeIfActive();
  }

  // 2. /shop Catalog — 5 Real Merch Items + 4 Priced Hypnotherapy Tiers + 2 Live Booking Offerings
  addFilter('shop_catalog', (existing) => {
    const customAdminProducts = (existing || []).filter(
      (p) => !isFoundationDummy(p) && !HYPNOGODDESS_PRODUCTS.some((hp) => hp.id === p.id)
    );
    return [...HYPNOGODDESS_PRODUCTS, ...customAdminProducts];
  });

  addAction('shop_after_render', () => {
    const cards = document.querySelectorAll('#shop-products-container .card');
    cards.forEach((card) => {
      const titleText = card.querySelector('h3')?.textContent?.trim() || '';
      const matched = HYPNOGODDESS_PRODUCTS.find((p) => p.title === titleText);
      if (!matched) return;

      if (matched.priceOnRequest) {
        card.querySelectorAll('*').forEach((el) => {
          if (el.children.length === 0 && /FREE \(\$0\.00\)/i.test(el.textContent || '')) {
            el.textContent =
              matched.category === 'VIP Subscriptions'
                ? 'Monthly Social / VIP'
                : matched.category === 'Live Shows & Keynotes'
                  ? 'Custom Event Quote'
                  : 'Custom Order / Inquire';
            el.style.color = '#FAE096';
          }
          if (el.children.length === 0 && /Unlimited Digital/i.test(el.textContent || '')) {
            el.textContent =
              matched.category === 'VIP Subscriptions'
                ? '✦ Monthly Member Access'
                : matched.category === 'Live Shows & Keynotes'
                  ? '✦ Live Event / Speaking'
                  : '✦ Official HypnoGoddess Merch';
          }
        });
        const addBtn = card.querySelector('.btn-add-product-cart, .add-to-cart-btn, button[data-product-id]');
        if (addBtn) {
          addBtn.textContent =
            matched.subscribeCtaLabel ||
            (matched.category === 'Live Shows & Keynotes' ? 'Request Booking Quote' : 'Inquire / Custom Order');
          addBtn.onclick = (e) => {
            e.preventDefault();
            e.stopImmediatePropagation();
            if (matched.externalSubscribeUrl) {
              window.open(matched.externalSubscribeUrl, '_blank', 'noopener,noreferrer');
            } else if (matched.openVipModal && typeof window.openHypnoVipModal === 'function') {
              window.openHypnoVipModal('Monthly VIP Membership');
            } else {
              const q = encodeURIComponent(matched.inquirySubject || matched.title);
              window.history.pushState({}, '', `/contact?subject=${q}`);
              window.dispatchEvent(new PopStateEvent('popstate'));
            }
          };
        }
      } else {
        if (matched.category === 'Hypnotherapy Sessions') {
          card.querySelectorAll('*').forEach((el) => {
            if (el.children.length === 0 && /Unlimited Digital/i.test(el.textContent || '')) {
              el.textContent = `✦ ${matched.durationLabel || 'Private Session'} · Phoenix & Virtual`;
            }
          });
        }
        if (HOLIDAY_SALE.isActive() && matched.pricing?.compareAtPrice && !card.querySelector('.hg-shop-sale-tag')) {
          const salePriceStr = `$${(matched.pricing.basePrice / 100).toFixed(2)}`;
          const regPriceStr = `$${(matched.pricing.compareAtPrice / 100).toFixed(2)}`;
          card.querySelectorAll('*').forEach((el) => {
            if (el.children.length === 0 && el.textContent?.trim() === salePriceStr) {
              el.innerHTML = `<s class="hg-price-compare">${regPriceStr}</s> <span style="color:#FAE096;font-weight:900;">${salePriceStr}</span> <span class="hg-shop-sale-tag">65% OFF · THRU ${HOLIDAY_SALE.endsDisplay}</span>`;
            }
          });
        }
      }
    });
  });

  // 3. /events Catalog — ALL 46 SEPARATE WORLD TOUR 2027 EVENTS!
  addFilter('events_catalog', (existing) => {
    const customEvents = (existing || []).filter((e) => !isFoundationDummy(e));
    const tourEvents = TOUR_2027_STOPS.map((stop) => ({
      id: stop.id,
      title: `${stop.flag} ${stop.city} — HypnoGoddess World Tour 2027`,
      description: stop.description,
      date: stop.date,
      startTime: `${stop.dateDisplay} · ${stop.startTime}`,
      region: stop.region,
      location: {
        type: 'in-person',
        venueName: stop.venueName,
        address: stop.address
      },
      flyerUrl: stop.image,
      bannerUrl: './assets/images/world-tour-2027-flyer.webp',
      externalUrl: `/contact?subject=${encodeURIComponent(`2027 World Tour Inquiry: ${stop.city} (${stop.dateDisplay})`)}`,
      externalCtaLabel: 'Tickets / Venue Inquiry',
      secondaryExternalUrl: BOOKING_CALENDAR_URL,
      secondaryExternalLabel: 'Book Private Session ↗',
      tickets: [
        {
          id: `${stop.id}-rsvp`,
          name: `${stop.city} (${stop.dateDisplay}) — VIP Alert & Interest RSVP`,
          price: 0,
          quantityAvailable: 500
        }
      ],
      lineup: {
        hosts: ['Dr. Pam (HypnoGoddess®)'],
        headliners: [`HypnoGoddess World Tour 2027 · ${stop.region} Leg`]
      }
    }));
    return [...tourEvents, ...customEvents];
  });

  addAction('events_after_render', () => {
    const heroTitle = document.getElementById('events-hero-title');
    const heroSub = document.getElementById('events-hero-subtitle');
    if (heroTitle) heroTitle.textContent = `HypnoGoddess® World Tour 2027 (${TOUR_2027_STOPS.length} Stops)`;
    if (heroSub) {
      heroSub.textContent =
        'One Mic. Every Continent. All Energy. No Limits. Every individual stop across Asia, South America, Africa, Australia, USA (Texas Leg) & Europe — You Will Feel It. You Will Remember It.';
    }

    document.querySelectorAll('#app section').forEach((el) => {
      const txt = el.textContent || '';
      if (/Sovereign Developers Community Reviews/i.test(txt)) {
        el.style.display = 'none';
      } else if (/San Francisco|Ascension Avenue Summit 2026|zero-build web tech/i.test(txt)) {
        el.innerHTML = `
          <div style="max-width:1180px;margin:0 auto;padding:0 1.25rem;">
            <div class="card" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:1.75rem;align-items:center;padding:1.5rem;border:1px solid rgba(232,190,96,0.45);">
              <div style="border-radius:16px;overflow:hidden;max-width:440px;margin:0 auto;">
                <img src="./assets/images/world-tour-2027-flyer.webp" alt="HypnoGoddess World Tour 2027 Official Master Flyer" style="width:100%;height:auto;display:block;" />
              </div>
              <div style="display:flex;flex-direction:column;gap:0.85rem;">
                <span style="align-self:flex-start;padding:5px 12px;border-radius:999px;background:rgba(232,190,96,0.16);color:#FAE096;font-size:0.74rem;font-weight:800;letter-spacing:0.14em;text-transform:uppercase;">THE ENERGY. THE EXPERIENCE. THE GODDESS.</span>
                <h2 style="margin:0;font-family:'Cinzel',Georgia,serif;font-size:clamp(1.45rem,2.8vw,2.15rem);color:#ffffff;">${TOUR_2027_STOPS.length} Individual World Tour 2027 Shows</h2>
                <p style="margin:0;color:#CABEE4;line-height:1.68;">From Seoul, Beijing, Singapore, Tokyo, Osaka, and Lima to Lagos, Nairobi, Dar es Salaam, Perth, Brisbane, Houston, San Antonio, and 33 European cities spanning Stockholm to Amsterdam — scroll below to RSVP or inquire for any individual city stop.</p>
                <div style="display:flex;gap:0.75rem;flex-wrap:wrap;margin-top:0.35rem;">
                  <a href="/contact" data-link class="hg-btn-gold" style="padding:11px 22px;font-size:0.88rem;">Book HypnoGoddess For Your City</a>
                  <a href="${BOOKING_CALENDAR_URL}" target="_blank" rel="noopener noreferrer" class="hg-btn-ghost" style="padding:11px 20px;font-size:0.88rem;">Book Private Session ↗</a>
                </div>
              </div>
            </div>
          </div>
        `;
      }
    });
  });

  // 4. /gallery — Curated HypnoGoddess Collections
  addFilter('gallery_collections', () => ({
    'Tour & Travel': {
      eyebrow: 'Global Tour Campaign',
      title: 'World Tour 2027 & Key Art',
      description: 'Official 2027 World Tour master flyers, cosmic spiral posters, and campaign portraits.',
      order: 1
    },
    'Stage & Comedy': {
      eyebrow: 'Headlining Shows',
      title: 'Live Stage & Stand-Up Comedy',
      description: 'Laugh Factory Hollywood, Rick Bronson’s House of Comedy, Las Vegas Live, and onstage hypnosis.',
      order: 2
    },
    'Instagram Highlights': {
      eyebrow: '@hypnogoddessisis',
      title: 'Portraits & Illusion Highlights',
      description: 'Signature pendulum portraits, spiral illusions, and behind-the-scenes Hollywood moments.',
      order: 4
    },
    'Street Hypnosis': {
      eyebrow: 'Unscripted Magic',
      title: 'Street Hypnosis & Crowd Inductions',
      description: 'Live, spontaneous crowd inductions and unforgettable street hypnosis reactions.',
      order: 4
    },
    'Clinical Practice': {
      eyebrow: 'Dr. Pam',
      title: 'Clinical & Biospiritual Hypnotherapy',
      description: 'Private 1-on-1 clinical sessions, QHHT breakthroughs, and naturopathic mind-body healing.',
      order: 5
    },
    'Education & Keynotes': {
      eyebrow: 'Speaking & Education',
      title: 'Keynotes, Workshops & Mind Science',
      description: 'Conference halls, interactive seminars, and neuropsychology workshops worldwide.',
      order: 6
    },
    'Merch & Collabs': {
      eyebrow: 'Official Merch & Partners',
      title: 'MesmerPins & Collaborations',
      description: 'Official mirror-finish gold MesmerPins and peak-performance partnerships like Arizona Long Drive.',
      order: 7
    }
  }));

  addFilter('gallery_items', () => HYPNOGODDESS_GALLERY);

  // 5. /videos — ALL 86 REAL MULTI-PLATFORM VIDEOS (YouTube Full, YouTube Shorts, Livestreams, TikTok & Instagram Reels)
  addFilter('video_library_catalog', (existing) => {
    const customVids = (existing || []).filter((v) => !isFoundationDummy(v));
    const ytFull = YOUTUBE_FULL_VIDEOS.map((v) =>
      buildYouTubeVideoRecord({
        id: `hg-yt-full-${v.id}`,
        ytId: v.id,
        title: v.title,
        description: `Official YouTube upload from @HypnoGoddess (Dr. Pam).`,
        category: 'YouTube Videos',
        duration: 'YouTube',
        date: '2026-12-01',
        author: 'HypnoGoddess · YouTube'
      })
    ).map((r) => ({ ...r, playlistId: 'pl-hg-yt-full' }));

    const ytShorts = YOUTUBE_SHORTS.map((v) =>
      buildYouTubeVideoRecord({
        id: `hg-yt-short-${v.id}`,
        ytId: v.id,
        title: v.title,
        description: `Official YouTube Short from @HypnoGoddess.`,
        category: 'YouTube Shorts',
        duration: 'Short',
        date: '2026-12-01',
        author: 'HypnoGoddess · YouTube Shorts'
      })
    ).map((r) => ({ ...r, playlistId: 'pl-hg-yt-shorts' }));

    const ytStreams = YOUTUBE_STREAMS.map((v) =>
      buildYouTubeVideoRecord({
        id: `hg-yt-stream-${v.id}`,
        ytId: v.id,
        title: v.title,
        description: `Recorded YouTube Livestream with Dr. Pam (HypnoGoddess).`,
        category: 'YouTube Livestreams',
        duration: 'Livestream',
        date: '2026-08-18',
        author: 'HypnoGoddess · YouTube Live'
      })
    ).map((r) => ({ ...r, playlistId: 'pl-hg-yt-streams' }));

    const tiktokList = TIKTOK_VIDEOS.map((v) => ({
      id: `hg-tt-${v.id}`,
      type: 'video',
      title: v.title,
      description: `Official TikTok video from @hypnogoddessisis — Street hypnosis, Las Vegas & Hollywood stage clips.`,
      category: 'TikTok (@hypnogoddessisis)',
      duration: 'TikTok',
      date: '2026-12-19',
      author: 'HypnoGoddess · TikTok',
      videoSection: 'free',
      playlistId: 'pl-hg-tiktok',
      access: { visibility: 'public' },
      url: `https://www.tiktok.com/@hypnogoddessisis/video/${v.id}`,
      embedUrl: `https://www.tiktok.com/embed/v2/${v.id}`,
      thumbnail: v.thumb,
      views: 0
    }));

    const igReelList = INSTAGRAM_REELS.map((r) => ({
      id: `hg-ig-reel-${r.code}`,
      type: 'video',
      title: r.title,
      description: `Official Instagram Reel from @hypnogoddessisis — follow on Instagram for live clips & monthly VIP stories.`,
      category: 'Instagram Reels',
      duration: 'IG Reel',
      date: '2026-12-19',
      author: 'HypnoGoddess · Instagram',
      videoSection: 'free',
      playlistId: 'pl-hg-ig-reels',
      access: { visibility: 'public' },
      url: `https://www.instagram.com/hypnogoddessisis/reel/${r.code}/`,
      embedUrl: `https://www.instagram.com/reel/${r.code}/embed`,
      thumbnail: r.thumb,
      views: 0
    }));

    return [...customVids, ...ytFull, ...tiktokList, ...igReelList, ...ytShorts, ...ytStreams];
  });

  addFilter('video_playlists', () => [
    {
      id: 'pl-hg-yt-full',
      title: `YouTube Full Videos & Keynotes (${YOUTUBE_FULL_VIDEOS.length})`,
      description: 'Official full-length uploads from @HypnoGoddess — ICON Maker Method, Mayhem Miller, Berlin Boat Show, Vienna, Vegas & SXSW.',
      section: 'free',
      accessMode: 'free',
      bundlePrice: 0,
      includedInSubscription: true,
      poster: './assets/images/ig/ueni-42.jpg'
    },
    {
      id: 'pl-hg-tiktok',
      title: `TikTok Highlights — @hypnogoddessisis (${TIKTOK_VIDEOS.length})`,
      description: 'Viral street hypnosis, Laugh Factory Hollywood, The Space Las Vegas, and Hypno Files clips straight from TikTok.',
      section: 'free',
      accessMode: 'free',
      bundlePrice: 0,
      includedInSubscription: true,
      poster: './assets/images/social-thumbs/tt-7721276519330385182.jpg'
    },
    {
      id: 'pl-hg-ig-reels',
      title: `Instagram Reels — @hypnogoddessisis (${INSTAGRAM_REELS.length})`,
      description: 'Official Reels from @hypnogoddessisis covering comedy clubs, street inductions, and tour life.',
      section: 'free',
      accessMode: 'free',
      bundlePrice: 0,
      includedInSubscription: true,
      poster: './assets/images/ig/ueni-54.jpg'
    },
    {
      id: 'pl-hg-yt-shorts',
      title: `YouTube Shorts — @HypnoGoddess (${YOUTUBE_SHORTS.length})`,
      description: 'Fast-paced hypnotic moments, HypnoThoughts Live clips, Charlie Mac QHHT, and stand-up punchlines.',
      section: 'free',
      accessMode: 'free',
      bundlePrice: 0,
      includedInSubscription: true,
      poster: './assets/images/ig/ueni-60.jpg'
    },
    {
      id: 'pl-hg-yt-streams',
      title: `YouTube Livestreams (${YOUTUBE_STREAMS.length})`,
      description: 'Live Q&A and virtual hypnosis replays with Dr. Pam.',
      section: 'free',
      accessMode: 'free',
      bundlePrice: 0,
      includedInSubscription: true,
      poster: './assets/images/world-tour-2027-flyer.webp'
    }
  ]);

  // 6. /about Page — Handled by bespoke pages/about/about.html (zero Foundation defaults)
  addAction('about_after_render', () => {
    document.title = 'Dr. Pamela Vaden | About HypnoGoddess®';
  });

  // 7. /contact Page — Direct Google Calendar Booking Banner + ?subject= Pre-fill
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
        <div class="card" style="padding:1.6rem;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1.25rem;border:1px solid rgba(232,190,96,0.48);">
          <div style="display:flex;align-items:center;gap:1.15rem;max-width:660px;flex-wrap:wrap;">
            <img src="./assets/images/hypnogoddess-logo.webp" alt="HypnoGoddess Logo" width="76" height="76" style="width:76px;height:76px;object-fit:contain;filter:drop-shadow(0 0 16px rgba(232,190,96,0.42));" />
            <div style="flex:1;min-width:240px;">
              <p style="margin:0 0 6px;font-size:0.74rem;font-weight:800;letter-spacing:0.18em;text-transform:uppercase;color:#FAE096;">${HOLIDAY_SALE.isActive() ? `✦ HOLIDAY SEASON SALE · 65% OFF THROUGH ${HOLIDAY_SALE.endsDisplay}` : 'INSTANT SESSION SCHEDULING'}</p>
              <h2 style="margin:0 0 6px;font-family:'Cinzel',Georgia,serif;font-size:1.4rem;color:#FFFFFF;">Book Directly with Dr. Pam</h2>
              <p style="margin:0;color:#CABEE4;font-size:0.92rem;">${
                HOLIDAY_SALE.isActive()
                  ? `Holiday Season 65% OFF rates through ${HOLIDAY_SALE.endsDisplay}: Demonstration $63 (reg. $180), Novelty $105 (reg. $300), Clinical Therapy $210/hr (reg. $600), or Biospiritual / QHHT $262.50/hr (reg. $750) — or inquire below for World Tour 2027 cities, Comedy Shows, Keynotes, or Merch.`
                  : 'Choose Demonstration ($180), Novelty ($300), Clinical Therapy ($600/hr), or Biospiritual / QHHT ($750/hr) — or use the form below for World Tour 2027 cities, Comedy Shows, Keynotes, or Merch Orders.'
              }</p>
            </div>
          </div>
          <div style="display:flex;gap:0.75rem;flex-wrap:wrap;">
            <a href="${BOOKING_CALENDAR_URL}" target="_blank" rel="noopener noreferrer" class="hg-btn-gold">✦ Schedule Your Session ↗</a>
            <a href="${HYPNOGODDESS_CONTACT.phoneHref}" class="hg-btn-ghost">${HYPNOGODDESS_CONTACT.phoneDisplay}</a>
          </div>
        </div>
      `;
      app.prepend(bar);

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

  // 7B. Gallery Page Header — Authentic HypnoGoddess Editorial Copy
  addAction('gallery_after_render', () => {
    const eyebrow = document.getElementById('gallery-eyebrow');
    const title = document.getElementById('gallery-title');
    const sub = document.getElementById('gallery-subtitle');
    if (eyebrow) {
      eyebrow.textContent = '✦ OFFICIAL PHOTO GALLERY';
      eyebrow.style.background = 'rgba(229, 184, 87, 0.14)';
      eyebrow.style.color = '#FAE096';
      eyebrow.style.border = '1px solid rgba(229, 184, 87, 0.35)';
    }
    if (title) {
      title.textContent = 'HypnoGoddess® Gallery';
      title.style.fontFamily = "'Cinzel', Georgia, serif";
      title.style.color = '#FFFFFF';
    }
    if (sub) {
      sub.textContent =
        'Stage hypnosis, stand-up comedy, 2027 World Tour key art, and behind-the-scenes portraits of Dr. Pam.';
      sub.style.color = '#C2B8D9';
    }
    document.title = 'Photo Gallery | HypnoGoddess®';
  });

  // 8. Phoenix, Arizona Sales Tax & Dual-Adapter Shipping Config ($5 U.S. Flat Rate + Shippo International)
  addFilter('cart_tax_config', () => ({
    rate: 0.086,
    label: 'Estimated Tax (Phoenix, AZ 8.6%)'
  }));

  addFilter('cart_shipping_config', (base) => ({
    ...(base || {}),
    provider: 'shippo',
    domesticCountries: ['US'],
    domesticFlatRateCents: 500,
    domesticFlatRateLabel: 'U.S. Flat-Rate Standard Shipping (America Only)',
    internationalEnabled: true,
    originAddress: {
      name: 'HypnoGoddess Official Store',
      street1: '100 N Central Ave',
      city: 'Phoenix',
      state: 'AZ',
      zip: '85004',
      country: 'US',
      email: HYPNOGODDESS_CONTACT.email,
      phone: '+15204771870'
    },
    notifyEmailOnTracking: true,
    notifySmsOnTracking: true
  }));

  addFilter('cart_promo_config', () => ({
    activeSaleLabel: HOLIDAY_SALE.isActive() ? `✦ Holiday Sale (65% OFF · Thru ${HOLIDAY_SALE.endsDisplay})` : '',
    activeSaleEnds: HOLIDAY_SALE.endsDisplay,
    percentOff: HOLIDAY_SALE.isActive() ? HOLIDAY_SALE.percentOff : 0,
    codes: HOLIDAY_SALE.isActive()
      ? [
          {
            code: 'HOLIDAY65',
            alreadyAppliedAutomatically: true,
            message: `✦ HOLIDAY65 confirmed — 65% OFF Holiday Season Discount is already automatically applied through ${HOLIDAY_SALE.endsDisplay}!`
          },
          {
            code: 'GODDESS65',
            alreadyAppliedAutomatically: true,
            message: `✦ GODDESS65 confirmed — 65% OFF Holiday Season Discount is already automatically applied through ${HOLIDAY_SALE.endsDisplay}!`
          }
        ]
      : []
  }));

  // 9. Preserve HypnoGoddess Brand Nouns Across Auto-Translation
  addFilter('i18n_preserve_terms', (terms) => [
    ...(terms || []),
    'HypnoGoddess',
    'HypnoGoddess®',
    'Dr. Pamela Vaden',
    'Dr. Pam',
    'QHHT',
    'MesmerPins',
    'ICON Maker Method',
    'The Camden Club',
    'HypnoThoughts Live',
    'World Tour 2027',
    'Arizona Long Drive',
    'Dibịa The Oracle',
    'D.F.E.C.T.'
  ]);

  // 10. Resolve HypnoGoddess shop items cleanly on /detail?id=...
  addFilter('detail_content_item', (item, contentId) => {
    if (item) return item;
    const match = HYPNOGODDESS_PRODUCTS.find((p) => String(p.id) === String(contentId));
    return match ? { ...match, type: 'product' } : item;
  });

  // 11. Render real HypnoGoddess client testimonials on /contact instead of empty Google Reviews block
  addFilter('contact_testimonials_html', () => `
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1.25rem;margin-top:0.5rem;">
      ${HYPNOGODDESS_TESTIMONIALS.map((t) => `
        <blockquote style="margin:0;padding:1.35rem;border-radius:14px;background:rgba(24,14,48,0.85);border:1px solid rgba(232,190,96,0.28);display:flex;flex-direction:column;justify-content:space-between;gap:0.85rem;">
          <p style="margin:0;font-size:0.92rem;line-height:1.6;color:#E6DFF7;font-style:italic;">“${t.quote}”</p>
          <footer style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;font-size:0.8rem;">
            <strong style="color:#FAE096;">${t.name}</strong>
            <span style="color:#B4A5D8;">${t.role}</span>
          </footer>
        </blockquote>
      `).join('')}
    </div>
  `);

  // 12. Strip any stale cached "NMD" / "Dr. Pamela Vaden" outside /about from synced config
  const sanitizeDrPamConfig = () => {
    const cfg = configManager?.current;
    if (!cfg) return;
    if (cfg.authorProfile) {
      if (/\bNMD\b|Pamela Vaden/i.test(cfg.authorProfile.name || '')) {
        cfg.authorProfile.name = 'Dr. Pam';
      }
      if (/\bNMD\b|Pamela Vaden/i.test(cfg.authorProfile.bio || '')) {
        cfg.authorProfile.bio = String(cfg.authorProfile.bio)
          .replace(/Dr\.\s*Pamela\s+Vaden\s*,?\s*NMD/gi, 'Dr. Pam')
          .replace(/,?\s*\bNMD\b/g, '');
      }
    }
    if (Array.isArray(cfg.calendarBooking?.providers)) {
      cfg.calendarBooking.providers.forEach((prov) => {
        if (prov && /\bNMD\b|Pamela Vaden/i.test(prov.name || '')) {
          prov.name = 'Dr. Pam (HypnoGoddess)';
        }
      });
    }
  };
  sanitizeDrPamConfig();
  if (typeof window !== 'undefined') {
    window.addEventListener('configUpdated', sanitizeDrPamConfig);
  }

  console.log(`[HypnoGoddess Overlay]: 3D Three.js Magic Stage, ${TOUR_2027_STOPS.length} separate World Tour 2027 events, ${HYPNOGODDESS_GALLERY.length} photos & ${HYPNOGODDESS_PRODUCTS.length} store offerings active.`);
}
