/**
 * site/preload.js — Synchronous Pre-Boot Hydrator for HypnoGoddess® (Dr. Pam)
 *
 * Seeds the Cosmic Obsidian × Hypnotic Violet × Royal Gold theme, full HypnoGoddess identity,
 * Google Calendar booking services, and AI concierge before Foundation Core boots.
 * Client-owned analytics: zero personal RUM tokens pre-injected; Dr. Pam can connect
 * her own GA4, GTM, Cloudflare, Clarity, Meta, or TikTok IDs anytime in /admin#tab=seo or Foundation Studio.
 */
(function hydrateHypnoGoddess() {
  try {
    if (typeof window === 'undefined' || typeof localStorage === 'undefined') return;

    const SEED_KEY = 'hypnogoddess_overlay_hydrated_v11';
    const HANDOFF_GUARD_KEY = 'foundation_handoff_clean_mode';

    const params = new URLSearchParams(window.location.search || '');
    if (params.get('fresh') === '1' || sessionStorage.getItem(HANDOFF_GUARD_KEY) === 'true') {
      document.documentElement.removeAttribute('data-foundation-theme');
      return;
    }

    const BOOKING_URL =
      'https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ29p7kV0iy55b_yN88QXWl_-oH-38a445InBaDNxWfRv2cPdFa-mjmfxYt6iB0hP11pBCKrGGZi';

    const HYPNOGODDESS_THEME = {
      name: 'HypnoGoddess Cosmic Violet & Gold',
      colors: {
        primary: '#E5B857',
        primaryHover: '#F5D37F',
        surface: '#120B24',
        surfaceAlt: '#1A1134',
        background: '#07040F',
        textPrimary: '#F6F2FF',
        textSecondary: '#C2B8D9',
        border: '#2D1E4E',
        accent: '#9D6BFF',
        danger: '#F87171'
      },
      typography: {
        fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        fontSizeBase: '16px',
        headingWeight: '700',
        primaryFont: 'Cinzel',
        bodyFont: 'Plus Jakarta Sans',
        accentFont: "'Cormorant Garamond', Georgia, serif"
      },
      layout: {
        borderRadius: '14px',
        containerMaxWidth: '1280px',
        boxShadow: '0 24px 64px rgba(4, 1, 14, 0.72)'
      }
    };

    const HYPNOGODDESS_CONFIG = {
      siteTitle: 'HypnoGoddess',
      siteTagline: 'Hypnosis • Comedy • Science • Transformation',
      siteDomain: window.location.origin,
      isInstalled: true,
      adminEmails: ['middlepillarhealth@gmail.com'],
      siteLogo: {
        src: './assets/images/hypnogoddess-logo.webp',
        alt: ''
      },
      sectionWizards: {
        section1: true,
        section2: false,
        section3: false,
        section4: false
      },
      site: {
        isConfigured: true,
        companyName: 'HypnoGoddess',
        siteName: 'HypnoGoddess'
      },
      navigation: [
        { label: 'Clinical Practice', url: '/', target: '_self', requiredRole: 'public' },
        { label: 'Sessions & Store', url: '/shop', target: '_self', requiredRole: 'public' },
        { label: 'Dr. Pam', url: '/about', target: '_self', requiredRole: 'public' },
        { label: 'Press Kit', url: '/?experience=epk', target: '_self', requiredRole: 'public' },
        { label: 'Videos', url: '/videos', target: '_self', requiredRole: 'public' },
        { label: '2027 Tour', url: '/events', target: '_self', requiredRole: 'public' },
        { label: 'Book / Contact', url: '/contact', target: '_self', requiredRole: 'public' },
        { label: '✨ HypnoGoddess®', url: '/?experience=hypnogoddess', target: '_self', requiredRole: 'public' }
      ],
      chatbot: {
        enabled: true,
        name: 'HypnoGoddess Concierge',
        systemPrompt:
          'You are the official booking & wellness concierge for HypnoGoddess® (Dr. Pam) in Phoenix, Arizona and touring worldwide. HOLIDAY SEASON SALE ACTIVE THROUGH 1/31/2027: All sessions and official merch are 65% OFF! Help visitors book Clinical Hypnotherapy Therapy ($210/hr Holiday Sale — 65% off reg. $600/hr), Demonstration ($63 / 30 mins — 65% off reg. $180), Novelty ($105/hr — 65% off reg. $300/hr), or Biospiritual Past Life / QHHT sessions ($262.50/hr — 65% off reg. $750/hr) via her direct booking link, explore ALL 46 individual stops of her World Tour 2027 across Asia (Seoul, Beijing, Singapore, Tokyo, Osaka), South America (Lima), Africa (Lagos, Nairobi, Dar es Salaam), Australia (Perth, Brisbane), USA Texas Leg (Houston, San Antonio), and 33 European cities (Stockholm through Amsterdam), shop official HypnoGoddess Merch (MesmerPins $7.35 Holiday Sale — 65% off reg. $21, Shirts, Astrology/Hypno Sigil Candles, Florida Water/Ancestral Spray Blends, and Mugs — $5.00 flat shipping within the United States only; international shipping quoted separately), or book Stand-Up Comedy & Stage Hypnosis Shows and Keynote Speaking. Direct contact: middlepillarhealth@gmail.com or +1 (520) 477-1870. Dr. Pam is also the real-world inspiration (with permission) for Dr. Elampa "Dibịa" Tomèn in D.F.E.C.T. (dibiatheoracle.online / innertainment.media).',
        welcomeMessage:
          'Welcome to HypnoGoddess® — Shift Your Mind... Change Your Reality. Holiday Season Sale: Enjoy 65% OFF all hypnotherapy sessions ($63–$262.50, reg. $180–$750) & official merch through 1/31/2027!'
      },
      calendarBooking: {
        timeZone: 'America/Phoenix',
        providerLabel: 'Practitioner',
        allowAnyProvider: false,
        slotStepMin: 30,
        defaultDurationMin: 60,
        directBookingUrl: BOOKING_URL,
        services: [
          { id: 'svc-demo', title: 'Hypnotherapy — Demonstration (30 Mins · 65% Off Thru 1/31/27)', durationMin: 30, price: 63, onlinePrice: 63, regularPrice: 180 },
          { id: 'svc-novelty', title: 'Hypnotherapy — Novelty Experience (1 Hour · 65% Off Thru 1/31/27)', durationMin: 60, price: 105, onlinePrice: 105, regularPrice: 300 },
          { id: 'svc-therapy', title: 'Hypnotherapy — Clinical Therapy (1 Hour · 65% Off Thru 1/31/27)', durationMin: 60, price: 210, onlinePrice: 210, regularPrice: 600 },
          { id: 'svc-biospiritual', title: 'Hypnotherapy — Biospiritual / PLT / QHHT (1 Hour · 65% Off Thru 1/31/27)', durationMin: 60, price: 262.5, onlinePrice: 262.5, regularPrice: 750 }
        ],
        providers: [
          {
            id: 'dr-pamela-vaden',
            name: 'Dr. Pam (HypnoGoddess)',
            role: 'Doctor of Naturopathic Medicine · Clinical Hypnotherapist · NET Practitioner',
            specialty: 'Clinical Hypnotherapy, Biospiritual QHHT, NET & Peak Performance',
            calendarId: 'middlepillarhealth@gmail.com',
            bookingUrl: BOOKING_URL,
            startHour: 9,
            endHour: 18,
            daysOff: [],
            active: true
          }
        ]
      },
      appointments: {
        operatingDays: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'],
        operatingHours: { start: '09:00', end: '18:00' },
        duration: 60,
        buffer: 15,
        directBookingUrl: BOOKING_URL
      },
      features: {
        shop: true,
        events: true,
        education: false,
        podcast: false,
        docs: false,
        videoPortal: true,
        liveStreaming: false,
        photoGallery: true,
        webRadioPlayer: false,
        chatWidget: true,
        aiSparkAgent: true,
        imagenAiGenerator: true,
        dummyDataGenerator: false,
        googleReviews: false,
        adSenseUnits: false,
        web3CryptoCheckout: false,
        vaHub: false,
        marketingWorkflows: true,
        securityScanners: false,
        telephony: false
      },
      businessProfile: {
        isConfigured: true,
        legalName: 'HypnoGoddess',
        dba: 'HypnoGoddess® — Hypnotherapy & Entertainment',
        entityType: 'llc',
        address: 'Phoenix Metro Practice & International Touring',
        city: 'Phoenix',
        state: 'AZ',
        country: 'USA',
        supportEmail: 'middlepillarhealth@gmail.com',
        email: 'middlepillarhealth@gmail.com',
        phone: '+1 (520) 477-1870',
        website: 'https://hypnogoddess.org',
        tagline: 'Hypnosis • Comedy • Science • Transformation — Shift Your Mind... Change Your Reality.'
      },
      shipping: {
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
          email: 'middlepillarhealth@gmail.com',
          phone: '+15204771870'
        },
        defaultParcel: {
          length: '8',
          width: '6',
          height: '3',
          distanceUnit: 'in',
          weight: '8',
          massUnit: 'oz'
        },
        notifyEmailOnTracking: true,
        notifySmsOnTracking: true
      },
      footer: {
        showPoweredBy: false,
        brand: {
          show: true,
          title: 'HypnoGoddess®',
          tagline: 'Doctor | Hypnotist | Comedian — Hypnosis that heals, connecting through laughter, and transforming your story into success.'
        },
        customColumns: [
          {
            title: 'Connect & Socials',
            links: [
              { label: 'Instagram (@hypnogoddessisis)', url: 'https://www.instagram.com/hypnogoddessisis', external: true },
              { label: 'YouTube (@HypnoGoddess)', url: 'https://www.youtube.com/@HypnoGoddess', external: true },
              { label: 'TikTok (@hypnogoddessisis)', url: 'https://www.tiktok.com/@hypnogoddessisis', external: true },
              { label: 'Facebook (HypnoGoddessIsis)', url: 'https://www.facebook.com/HypnoGoddessIsis/', external: true },
              { label: 'X / Twitter (@HypnoGoddesss)', url: 'https://x.com/HypnoGoddesss', external: true },
              { label: 'LinkedIn (Dr. Pam)', url: 'https://www.linkedin.com/in/drpamelavaden', external: true }
            ]
          },
          {
            title: 'Booking & Press',
            links: [
              { label: 'Book a Private Session', url: BOOKING_URL, external: true },
              { label: 'Electronic Press Kit (EPK)', url: '/?experience=epk', external: false },
              { label: 'Dibịa The Oracle (D.F.E.C.T. Muse)', url: 'https://dibiatheoracle.online/', external: true },
              { label: 'Innertainment Media (Spirit-Fi)', url: 'https://innertainment.media/', external: true }
            ]
          }
        ]
      },
      authorProfile: {
        name: 'Dr. Pam',
        role: 'Founder · HypnoGoddess® | Naturopathic Doctor, Clinical Hypnotherapist & International Comedian',
        bio: 'Dr. Pam — professionally known as HypnoGoddess® — is a Doctor of Naturopathic Medicine with academic research training through Harvard University, a Neuro-Emotional Technique (NET) practitioner, international stand-up comedian, and professional stage & clinical hypnotist bridging medicine, comedy, and consciousness.',
        avatar: './assets/images/dr-pamela-vaden-portrait.jpg',
        avatarUrl: './assets/images/dr-pamela-vaden-portrait.jpg',
        website: 'https://hypnogoddess.org',
        socials: {
          linkedin: 'https://www.linkedin.com/in/drpamelavaden',
          twitter: 'https://x.com/HypnoGoddesss'
        }
      }
    };

    document.documentElement.setAttribute('data-foundation-theme', 'hypnogoddess');

    const cleanPath = (window.location.pathname || '/').replace(/\/+$/, '') || '/';
    const expParam = (params.get('experience') || params.get('mode') || '').toLowerCase();
    const isHomeRoute = cleanPath === '/' || cleanPath === '/home' || cleanPath === '/index.html';
    const wantsEpk =
      expParam === 'epk' || expParam === 'press' || expParam === 'press-kit' || expParam === 'media-kit';
    const wantsEntertainment =
      !wantsEpk &&
      (expParam === 'hypnogoddess' ||
        expParam === 'entertainment' ||
        expParam === 'stage' ||
        (window.location.hash || '') === '#sleep-gun-arcade');
    const isClinicalLanding = isHomeRoute && !wantsEntertainment && !wantsEpk;
    if (isHomeRoute) {
      document.documentElement.classList.add('hg-route-home');
    }
    if (isClinicalLanding) {
      document.documentElement.classList.add('hg-clinical-mode');
    }

    const existingThemeRaw = localStorage.getItem('foundation_theme_config');
    if (!existingThemeRaw || existingThemeRaw.includes('Foundation Default') || !localStorage.getItem(SEED_KEY)) {
      localStorage.setItem('foundation_theme_config', JSON.stringify(HYPNOGODDESS_THEME));
    }

    if (!localStorage.getItem(SEED_KEY)) {
      let existingCfg = {};
      try { existingCfg = JSON.parse(localStorage.getItem('foundation_config') || '{}'); } catch (_) {}
      const merged = {
        ...existingCfg,
        ...HYPNOGODDESS_CONFIG,
        features: { ...(existingCfg.features || {}), ...HYPNOGODDESS_CONFIG.features },
        chatbot: { ...(existingCfg.chatbot || {}), ...HYPNOGODDESS_CONFIG.chatbot },
        businessProfile: { ...(existingCfg.businessProfile || {}), ...HYPNOGODDESS_CONFIG.businessProfile },
        calendarBooking: {
          ...(existingCfg.calendarBooking || {}),
          ...HYPNOGODDESS_CONFIG.calendarBooking,
          providers: HYPNOGODDESS_CONFIG.calendarBooking.providers
        },
        authorProfile: {
          ...(existingCfg.authorProfile || {}),
          ...HYPNOGODDESS_CONFIG.authorProfile,
          name: 'Dr. Pam'
        }
      };
      localStorage.setItem('foundation_config', JSON.stringify(merged));
      localStorage.setItem(SEED_KEY, 'true');
      if ('caches' in window) {
        caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k)))).catch(() => {});
      }
    }

    mountSiteBootLoader();
  } catch (err) {
    console.warn('[HypnoGoddess Preload]: Hydrator warning:', err);
  }

  function mountSiteBootLoader() {
    if (typeof document === 'undefined' || document.getElementById('site-boot-loader')) return;

    const BOOT_MIN_DISPLAY_MS = 60;
    const NAV_MIN_DISPLAY_MS = 50;
    const BOOT_MAX_WAIT_MS = 4500;
    const NAV_MAX_WAIT_MS = 2800;

    document.documentElement.classList.add('site-booting');
    document.documentElement.setAttribute('aria-busy', 'true');

    const isClinicalBoot = document.documentElement.classList.contains('hg-clinical-mode');
    const styleEl = document.createElement('style');
    styleEl.id = 'site-boot-loader-style';
    styleEl.textContent = `
      html.site-booting, html.site-transitioning { background: #07040F !important; overflow: hidden !important; }
      html.hg-clinical-mode.site-booting, html.hg-clinical-mode.site-transitioning { background: #0D061B !important; }
      html.site-booting > body { opacity: 0 !important; pointer-events: none !important; }
      html.site-transitioning #app { opacity: 0 !important; transition: none !important; }
      #site-boot-loader {
        position: fixed; inset: 0; z-index: 2147483647;
        display: flex; flex-direction: column; align-items: center; justify-content: center;
        gap: 1.05rem; padding: 2rem;
        background: radial-gradient(circle at 50% 42%, #241046 0%, #0F0820 52%, #07040F 100%);
        color: #F6F2FF;
        font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
        text-align: center; opacity: 1; visibility: visible;
        transition: opacity 0.24s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.24s ease;
      }
      html.hg-clinical-mode #site-boot-loader {
        background: radial-gradient(circle at 50% 38%, #281048 0%, #140826 55%, #0D061B 100%);
        color: #FAF6FF;
      }
      #site-boot-loader .sbl-clinical-badge {
        width: 72px; height: 72px; border-radius: 50%;
        display: flex; align-items: center; justify-content: center;
        background: linear-gradient(135deg, #F3A8CF 0%, #FAE096 100%); color: #160926;
        font-family: 'Cormorant Garamond', Georgia, serif;
        font-size: 1.65rem; font-weight: 800; letter-spacing: 0.06em;
        box-shadow: 0 12px 32px rgba(232, 121, 184, 0.34);
      }
      html.hg-clinical-mode #site-boot-loader .sbl-tagline { color: #FAE096; font-style: normal; font-size: 1.05rem; font-weight: 600; }
      html.hg-clinical-mode #site-boot-loader .sbl-track { background: rgba(246, 242, 255, 0.14); }
      html.hg-clinical-mode #site-boot-loader .sbl-bar { background: linear-gradient(90deg, transparent, #F3A8CF, #FAE096, transparent); }
      #site-boot-loader.is-instant { transition: none !important; }
      #site-boot-loader.is-dismissed { opacity: 0; visibility: hidden; pointer-events: none; }
      #site-boot-loader .sbl-logo {
        height: 112px; width: 112px; object-fit: contain;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.14) 52%, transparent 72%);
        filter: drop-shadow(0 0 2.5px rgba(255, 255, 255, 0.94)) drop-shadow(0 0 8px rgba(255, 255, 255, 0.62)) drop-shadow(0 0 16px rgba(255, 255, 255, 0.24)) drop-shadow(0 0 24px rgba(232, 190, 96, 0.4));
      }
      #site-boot-loader .sbl-tagline {
        font-family: 'Cormorant Garamond', Georgia, serif;
        font-style: italic; font-size: 1.1rem; letter-spacing: 0.04em;
        color: #E5B857; margin: 0;
      }
      #site-boot-loader .sbl-track {
        width: min(210px, 56vw); height: 2px; border-radius: 999px;
        background: rgba(246, 242, 255, 0.14); overflow: hidden; position: relative;
      }
      #site-boot-loader .sbl-bar {
        position: absolute; inset: 0 auto 0 0; width: 44%; border-radius: 999px;
        background: linear-gradient(90deg, transparent, #9D6BFF, #E5B857, transparent);
        animation: sbl-sweep 1.25s cubic-bezier(0.4, 0, 0.2, 1) infinite;
      }
      @keyframes sbl-sweep {
        0% { transform: translateX(-110%); }
        100% { transform: translateX(250%); }
      }
      @media (prefers-reduced-motion: reduce) {
        #site-boot-loader { transition: opacity 0.15s ease, visibility 0.15s ease; }
        #site-boot-loader .sbl-bar { animation: none; width: 100%; background: #E5B857; opacity: 0.85; }
      }
    `;
    (document.head || document.documentElement).appendChild(styleEl);

    const loader = document.createElement('div');
    loader.id = 'site-boot-loader';
    loader.setAttribute('role', 'status');
    loader.setAttribute('aria-live', 'polite');
    loader.setAttribute('aria-label', isClinicalBoot ? 'Loading Dr. Pam Clinical Practice' : 'Loading HypnoGoddess');
    loader.innerHTML = isClinicalBoot
      ? `
      <div class="sbl-clinical-badge" aria-hidden="true">DP</div>
      <p class="sbl-tagline">Dr. Pam &middot; Clinical Hypnotherapy &amp; Mind-Body Care</p>
      <div class="sbl-track" aria-hidden="true"><div class="sbl-bar"></div></div>
    `
      : `
      <img class="sbl-logo" src="./assets/images/hypnogoddess-logo.webp" alt="HypnoGoddess" decoding="async" fetchpriority="high" />
      <p class="sbl-tagline">Shift Your Mind... Change Your Reality</p>
      <div class="sbl-track" aria-hidden="true"><div class="sbl-bar"></div></div>
    `;
    document.documentElement.appendChild(loader);

    let activeToken = 1;
    let shownAt = Date.now();
    let isBootCycle = true;
    let failsafeTimer = null;

    const armFailsafe = (token, ms) => {
      clearTimeout(failsafeTimer);
      failsafeTimer = setTimeout(() => {
        if (token === activeToken) hide({ token, force: true });
      }, ms);
    };

    const show = ({ instant = true, maxWaitMs = NAV_MAX_WAIT_MS } = {}) => {
      activeToken += 1;
      const myToken = activeToken;
      shownAt = Date.now();
      isBootCycle = false;
      document.documentElement.classList.add('site-transitioning');
      document.documentElement.setAttribute('aria-busy', 'true');
      if (instant) loader.classList.add('is-instant');
      loader.classList.remove('is-dismissed');
      if (instant) {
        void loader.offsetWidth;
        loader.classList.remove('is-instant');
      }
      armFailsafe(myToken, maxWaitMs);
      return myToken;
    };

    const hide = ({ token = null, minDisplayMs = null, force = false } = {}) => {
      if (token !== null && token !== activeToken && !force) return;
      clearTimeout(failsafeTimer);
      const minMs = minDisplayMs ?? (isBootCycle ? BOOT_MIN_DISPLAY_MS : NAV_MIN_DISPLAY_MS);
      const wait = force ? 0 : Math.max(0, minMs - (Date.now() - shownAt));
      const myToken = activeToken;
      isBootCycle = false;
      setTimeout(() => {
        if (myToken !== activeToken && !force) return;
        document.documentElement.classList.remove('site-booting', 'site-transitioning');
        document.documentElement.removeAttribute('aria-busy');
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            if (myToken === activeToken || force) {
              loader.classList.add('is-dismissed');
            }
          });
        });
      }, wait);
    };

    window.__FOUNDATION_LOADER__ = {
      show,
      hide,
      getActiveToken: () => activeToken,
    };

    armFailsafe(activeToken, BOOT_MAX_WAIT_MS);
  }
})();
