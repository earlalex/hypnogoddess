/**
 * site/data.js — Single Source of Truth for HypnoGoddess® (Dr. Pamela Vaden, NMD)
 * - ALL 46 Separate 2027 World Tour Stops (every single date from the official World Tour 2027 flyer
 *   + London The Camden Club Preview)
 * - All 5 Real Merch Products + 4 Priced Hypnotherapy Tiers + Live Comedy & Keynote Bookings
 * - Expanded 48-Photo Gallery combining @hypnogoddessisis Instagram posts, curated stage/glamour/illusion
 *   photos, and 2027 World Tour key art
 * - 7 Real Official @HypnoGoddess YouTube Videos & 6 Real Articles
 */

export const BOOKING_CALENDAR_URL =
  'https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ29p7kV0iy55b_yN88QXWl_-oH-38a445InBaDNxWfRv2cPdFa-mjmfxYt6iB0hP11pBCKrGGZi';

export const HOLIDAY_SALE = {
  percentOff: 65,
  multiplier: 0.35,
  label: 'HOLIDAY SEASON SALE · 65% OFF',
  endsDisplay: '1/31/2027',
  endsLong: 'January 31, 2027',
  endsIso: '2027-01-31T23:59:59-07:00',
  isActive() {
    return Date.now() <= Date.parse(this.endsIso);
  }
};

function salePriceCents(regularCents) {
  return HOLIDAY_SALE.isActive() ? Math.round(regularCents * HOLIDAY_SALE.multiplier) : regularCents;
}

export function formatUsd(cents) {
  const dollars = Number(cents || 0) / 100;
  return Number.isInteger(dollars) ? `$${dollars}` : `$${dollars.toFixed(2)}`;
}

export const HYPNOGODDESS_CONTACT = {
  brand: 'HypnoGoddess®',
  founder: 'Dr. Pamela Vaden, NMD',
  email: 'middlepillarhealth@gmail.com',
  phoneDisplay: '+1 (520) 477-1870',
  phoneHref: 'tel:+15204771870',
  location: 'Phoenix, Arizona (Touring Worldwide)',
  socials: {
    instagram: 'https://www.instagram.com/hypnogoddessisis/',
    youtube: 'https://www.youtube.com/@HypnoGoddess',
    youtubeSubscribe: 'https://www.youtube.com/@HypnoGoddess?sub_confirmation=1',
    tiktok: 'https://www.tiktok.com/@hypnogoddessisis',
    threads: 'https://www.threads.com/@hypnogoddessisis',
    facebook: 'https://www.facebook.com/HypnoGoddessIsis/',
    twitter: 'https://x.com/HypnoGoddesss',
    linkedin: 'https://www.linkedin.com/in/drpamelavaden'
  }
};

export const HYPNOGODDESS_PRODUCTS = [
  {
    id: 'hypnogoddess-tarot-78-card-collectors-deck',
    title: 'HypnoGoddess® Tarot — 78-Card Alchemical Collector’s Edition',
    subtitle: '78 Custom Cards + Companion Guidebook · 22 Hermetic Alchemical Sigils · 330gsm Black-Core',
    description:
      'Created by Dr. Pamela Vaden, NMD (HypnoGoddess®). A complete 78-card Afro-royal luxury tarot deck uniting neuro-hypnotic consciousness, Hermetic Alchemy (22 unique Major Arcana sigils culminating in the Philosopher’s Stone on XXI Awakening), and four modern elemental suits — Blunts (Fire), Potions (Water), Guns (Air), and Bags (Earth). Includes the official HypnoGoddess® Companion Guidebook featuring the Trataka Meditation Ritual, Spine-to-Kabbalah Map, Hypnotic Spiral Spread, and Nsibidi Compendium. Printed to order at 300 DPI on 330gsm black-core tarot stock.',
    category: 'HypnoGoddess Merch',
    pricing: { basePrice: 6800, currency: 'USD' },
    isPhysicalProduct: true,
    fulfillmentMode: 'print-to-order',
    fulfillmentProvider: 'qpmn',
    inventory: { stockQuantity: 999, lowStockThreshold: 5, trackInventory: false },
    tags: ['Tarot', 'Collector-Edition', '78-Cards', 'Alchemy', 'Guidebook', 'Print-To-Order'],
    rating: 5.0,
    date: '2026-12-22',
    image: './assets/images/tarot/tarot-deck-hero-spread.jpg',
    secondaryImage: './assets/images/tarot/03_major_02_hypnogoddess.jpg'
  },
  {
    id: 'mesmerpins-hypnotic-gold-spinner',
    title: 'MesmerPins — Hypnotic Gold Spinner',
    subtitle: 'Solid Brass Core · Mirror-Finish Gold Plating · Lapel Fidget Spinner',
    description:
      'Turn heads and quiet minds. The MesmerPin is a statement piece and a secret stress-relief tool in one: a heavy, gold-plated fidget spinner built right into a sleek lapel pin. Solid brass core with mirror-finish gold plating and balanced ball-bearing mechanism for a silent, hypnotic whirl.',
    category: 'HypnoGoddess Merch',
    pricing: { basePrice: salePriceCents(2100), compareAtPrice: HOLIDAY_SALE.isActive() ? 2100 : null, regularPrice: 2100, currency: 'USD' },
    isPhysicalProduct: true,
    fulfillmentMode: 'physical',
    inventory: { stockQuantity: 100, lowStockThreshold: 5, trackInventory: false },
    tags: ['Merch', 'Hypnosis', 'Gold-Spinner', 'Lapel-Pin'],
    rating: 5.0,
    date: '2026-12-15',
    image: './assets/images/products/mesmerpin-gold-spinner.jpg',
    secondaryImage: './assets/images/ig/ueni-65.jpg'
  },
  {
    id: 'i-got-hypnotized-by-hypnogoddess-shirt',
    title: '“I Got Hypnotized by HypnoGoddess” Shirts',
    subtitle: 'Premium Statement Apparel · Minimalist Iconic HypnoGoddess Branding',
    description:
      'Step into the world of transformation, humor, and empowerment with the “I Got Hypnotized by HypnoGoddess” shirt. Crafted from premium materials for comfort and durability, featuring a sleek minimalist design that celebrates your commitment to mindset shift and self-mastery.',
    category: 'HypnoGoddess Merch',
    pricing: { basePrice: 0, currency: 'USD', priceOnRequest: true },
    priceOnRequest: true,
    inquirySubject: 'Order Inquiry: “I Got Hypnotized by HypnoGoddess” Shirt',
    isPhysicalProduct: true,
    fulfillmentMode: 'print-to-order',
    inventory: { stockQuantity: 999, lowStockThreshold: 0, trackInventory: false },
    tags: ['Merch', 'Apparel', 'Statement-Tee'],
    rating: 5.0,
    date: '2026-12-10',
    image: './assets/images/products/hypnotized-shirt.jpg'
  },
  {
    id: 'astrology-hypno-sigil-candles',
    title: 'Astrology / Hypno Sigil Candles',
    subtitle: 'Natural Wax · Astrological Sigils & Hypnotic Intention Symbols',
    description:
      'Ignite your inner power with the Astrology/Hypno Sigil Candles — an enchanting fusion of celestial energy and transformative hypnosis. Blended with premium natural waxes and infused with astrological sigils and hypnotic symbols to support meditation and subconscious alignment.',
    category: 'HypnoGoddess Merch',
    pricing: { basePrice: 0, currency: 'USD', priceOnRequest: true },
    priceOnRequest: true,
    inquirySubject: 'Order Inquiry: Astrology / Hypno Sigil Candles',
    isPhysicalProduct: true,
    fulfillmentMode: 'print-to-order',
    inventory: { stockQuantity: 999, lowStockThreshold: 0, trackInventory: false },
    tags: ['Merch', 'Ritual', 'Astrology', 'Candles'],
    rating: 5.0,
    date: '2026-12-10',
    image: './assets/images/products/astrology-sigil-candles.jpg'
  },
  {
    id: 'florida-water-ancestral-spray-blends',
    title: 'Florida Water / Ancestral Spray Blends',
    subtitle: 'All-Natural Botanical Clearing Elixir · Space & Spirit Purification',
    description:
      'Cleanse, refresh, and invoke the wisdom of your ancestors with Florida Water/Ancestral Spray Blends — an all-natural botanical ritual spray designed to clear stagnation, balance energy, and create a sacred environment for meditation, healing, and personal growth.',
    category: 'HypnoGoddess Merch',
    pricing: { basePrice: 0, currency: 'USD', priceOnRequest: true },
    priceOnRequest: true,
    inquirySubject: 'Order Inquiry: Florida Water / Ancestral Spray Blends',
    isPhysicalProduct: true,
    fulfillmentMode: 'print-to-order',
    inventory: { stockQuantity: 999, lowStockThreshold: 0, trackInventory: false },
    tags: ['Merch', 'Apothecary', 'Ancestral', 'Florida-Water'],
    rating: 5.0,
    date: '2026-12-10',
    image: './assets/images/products/florida-water-spray.jpg'
  },
  {
    id: 'dont-look-me-in-the-eye-mug',
    title: '“Don’t Look Me In the Eye Unless You’re Ready to Change” Mugs',
    subtitle: 'Bold Ceramic Statement Mug · Daily Transformation Reminder',
    description:
      'Sip your favorite coffee or tea with confidence and power in the “Don’t Look Me In the Eye Unless You’re Ready to Change” mug. Sleek, durable ceramic featuring HypnoGoddess’s iconic quote — a daily reminder that transformation is a mindset.',
    category: 'HypnoGoddess Merch',
    pricing: { basePrice: 0, currency: 'USD', priceOnRequest: true },
    priceOnRequest: true,
    inquirySubject: 'Order Inquiry: “Don’t Look Me In the Eye” Mug',
    isPhysicalProduct: true,
    fulfillmentMode: 'print-to-order',
    inventory: { stockQuantity: 999, lowStockThreshold: 0, trackInventory: false },
    tags: ['Merch', 'Mug', 'Mindset'],
    rating: 5.0,
    date: '2026-12-10',
    image: './assets/images/products/ready-to-change-mug.jpg'
  },
  {
    id: 'hypnotherapy-session-therapy',
    title: 'Hypnotherapy Session — Therapy (1 Hour)',
    subtitle: HOLIDAY_SALE.isActive()
      ? 'Clinical & Subconscious Healing · Holiday Sale $210/hr (65% Off · Reg. $600 · Ends 1/31/2027)'
      : 'Clinical & Subconscious Healing · $600.00 Per Hour',
    description:
      'Personalized 1-on-1 hypnotherapy focused on healing mind, body, and emotions. Supports anxiety, stress, depression, insomnia, addiction, smoking cessation, weight loss, phobias, PTSD recovery, pain management, and peak performance. Integrates neuroplasticity, psychoneuroimmunology, and NET.',
    category: 'Hypnotherapy Sessions',
    durationLabel: '1 Hour',
    pricing: { basePrice: salePriceCents(60000), compareAtPrice: HOLIDAY_SALE.isActive() ? 60000 : null, regularPrice: 60000, currency: 'USD' },
    bookingUrl: BOOKING_CALENDAR_URL,
    inventory: { stockQuantity: 999, lowStockThreshold: 0, trackInventory: false },
    tags: ['Hypnotherapy', 'Clinical', '1-Hour', 'Healing'],
    rating: 5.0,
    date: '2026-12-18',
    image: './assets/images/ig/ueni-46.jpg'
  },
  {
    id: 'hypnotherapy-session-biospiritual',
    title: 'Hypnotherapy Session — Biospiritual (1 Hour)',
    subtitle: HOLIDAY_SALE.isActive()
      ? 'Past Life Regression (PLT) · QHHT · Holiday Sale $262.50/hr (65% Off · Reg. $750 · Ends 1/31/2027)'
      : 'Past Life Regression (PLT) · Memory Regression · QHHT · $750.00 Per Hour',
    description:
      'A profound spiritual journey using hypnosis for self-discovery, soul exploration, and deep clarity. Integrates Past Life Therapy (PLT) Regression, Memory Regression, and Quantum Healing Hypnosis Technique (QHHT) to bridge science and soul.',
    category: 'Hypnotherapy Sessions',
    durationLabel: '1 Hour',
    pricing: { basePrice: salePriceCents(75000), compareAtPrice: HOLIDAY_SALE.isActive() ? 75000 : null, regularPrice: 75000, currency: 'USD' },
    bookingUrl: BOOKING_CALENDAR_URL,
    inventory: { stockQuantity: 999, lowStockThreshold: 0, trackInventory: false },
    tags: ['Hypnotherapy', 'Biospiritual', 'QHHT', 'Past-Life'],
    rating: 5.0,
    date: '2026-12-18',
    image: './assets/images/services/hypnotherapy-biospiritual.jpg'
  },
  {
    id: 'hypnotherapy-session-novelty',
    title: 'Hypnotherapy Session — Novelty Experience (1 Hour)',
    subtitle: HOLIDAY_SALE.isActive()
      ? 'Classic Pocket Watch & Pendulum Induction · Holiday Sale $105 (65% Off · Reg. $300 · Ends 1/31/2027)'
      : 'Classic Pocket Watch & Pendulum Induction · Guided Storytelling · $300.00',
    description:
      'Lighthearted, immersive hypnotic experience celebrating the classic traditions of hypnosis — pocket watch or pendulum induction paired with vivid guided hypnotic storytelling. Ideal for private experiences, events, team-building, or exploring altered states safely.',
    category: 'Hypnotherapy Sessions',
    durationLabel: '1 Hour',
    pricing: { basePrice: salePriceCents(30000), compareAtPrice: HOLIDAY_SALE.isActive() ? 30000 : null, regularPrice: 30000, currency: 'USD' },
    bookingUrl: BOOKING_CALENDAR_URL,
    inventory: { stockQuantity: 999, lowStockThreshold: 0, trackInventory: false },
    tags: ['Hypnotherapy', 'Novelty', 'Pendulum', '1-Hour'],
    rating: 5.0,
    date: '2026-12-18',
    image: './assets/images/ig/ueni-52.jpg'
  },
  {
    id: 'hypnotherapy-session-demonstration',
    title: 'Hypnotherapy Session — Demonstration (30 Mins)',
    subtitle: HOLIDAY_SALE.isActive()
      ? 'Interactive Subconscious Exploration & Catalepsy Demo · Holiday Sale $63 (65% Off · Reg. $180 · Ends 1/31/2027)'
      : 'Interactive Subconscious Exploration & Catalepsy Demo · $180.00',
    description:
      'A 30-minute interactive introduction to how hypnosis works and directly influences mind and body. Experience safe catalepsy demonstrations (arm levitation or rigidity) and discover how hypnosis applies to personal healing and self-mastery.',
    category: 'Hypnotherapy Sessions',
    durationLabel: '30 Mins',
    pricing: { basePrice: salePriceCents(18000), compareAtPrice: HOLIDAY_SALE.isActive() ? 18000 : null, regularPrice: 18000, currency: 'USD' },
    bookingUrl: BOOKING_CALENDAR_URL,
    inventory: { stockQuantity: 999, lowStockThreshold: 0, trackInventory: false },
    tags: ['Hypnotherapy', 'Intro', '30-Mins', 'First-Time'],
    rating: 5.0,
    date: '2026-12-18',
    image: './assets/images/ig/ueni-60.jpg'
  },
  {
    id: 'booking-standup-comedy-hypnosis-show',
    title: 'Stand-Up Comedy & Stage Hypnosis Show Booking',
    subtitle: 'Clubs · Casinos · Corporate Events · Schools & Colleges · Private Shows',
    description:
      'An unforgettable fusion of sharp stand-up comedy and mind-bending interactive stage hypnosis tailored to your audience — from clean family, youth, school, and corporate shows to unfiltered adult late-night club & casino headliners.',
    category: 'Live Shows & Keynotes',
    pricing: { basePrice: 0, currency: 'USD', priceOnRequest: true },
    priceOnRequest: true,
    inquirySubject: 'Event Booking: Stand-Up Comedy & Stage Hypnosis Show',
    inventory: { stockQuantity: 999, lowStockThreshold: 0, trackInventory: false },
    tags: ['Comedy', 'Stage-Hypnosis', 'Live-Booking', 'Corporate'],
    rating: 5.0,
    date: '2026-12-18',
    image: './assets/images/ig/ueni-42.jpg'
  },
  {
    id: 'booking-keynote-speaking-workshops',
    title: 'Keynote Speaking & Mind-Science Workshops',
    subtitle: 'Conferences · Wellness Retreats · Universities · ICON Maker Method',
    description:
      'Dr. Pamela Vaden blends her Doctorate in Naturopathic Medicine, Harvard research training, neuropsychology, and Quantum Mechanics of Hypnosis into unforgettable keynotes and workshops including The ICON Maker Method and The Role of Humor in Hypnosis.',
    category: 'Live Shows & Keynotes',
    pricing: { basePrice: 0, currency: 'USD', priceOnRequest: true },
    priceOnRequest: true,
    inquirySubject: 'Booking Inquiry: Keynote Speaking & Workshop',
    inventory: { stockQuantity: 999, lowStockThreshold: 0, trackInventory: false },
    tags: ['Keynote', 'Workshop', 'Mind-Science', 'ICON-Maker'],
    rating: 5.0,
    date: '2026-12-18',
    image: './assets/images/ig/ueni-49.jpg'
  },
  {
    id: 'sub-instagram-monthly-vip',
    title: 'Instagram Monthly Subscription — @hypnogoddessisis',
    subtitle: 'Subscriber-Only Stories · Close-Friends Reels · Backstage World Tour Drops',
    description:
      'Support HypnoGoddess monthly directly on Instagram (@hypnogoddessisis) for subscriber-only badges, backstage 2027 World Tour dispatches, close-friends Q&As, and early announcements.',
    category: 'VIP Subscriptions',
    pricing: { basePrice: 0, currency: 'USD', priceOnRequest: true },
    priceOnRequest: true,
    externalSubscribeUrl: 'https://www.instagram.com/hypnogoddessisis/',
    subscribeCtaLabel: 'Subscribe on Instagram ↗',
    inventory: { stockQuantity: 999, lowStockThreshold: 0, trackInventory: false },
    tags: ['Subscription', 'Instagram', 'Monthly', 'VIP'],
    rating: 5.0,
    date: '2026-12-20',
    image: './assets/images/ig/ueni-54.jpg'
  },
  {
    id: 'sub-tiktok-monthly-live',
    title: 'TikTok LIVE / Super Fan Monthly Subscription — @hypnogoddessisis',
    subtitle: 'Subscriber Badges · Custom Emotes · Priority Virtual Hypnosis LIVEs',
    description:
      'Join HypnoGoddess’s TikTok monthly community (@hypnogoddessisis) for subscriber-only chat during virtual hypnosis LIVE broadcasts, custom badges, and priority volunteer selection.',
    category: 'VIP Subscriptions',
    pricing: { basePrice: 0, currency: 'USD', priceOnRequest: true },
    priceOnRequest: true,
    externalSubscribeUrl: 'https://www.tiktok.com/@hypnogoddessisis',
    subscribeCtaLabel: 'Subscribe on TikTok ↗',
    inventory: { stockQuantity: 999, lowStockThreshold: 0, trackInventory: false },
    tags: ['Subscription', 'TikTok-LIVE', 'Monthly', 'VIP'],
    rating: 5.0,
    date: '2026-12-20',
    image: './assets/images/social-thumbs/tt-7721276519330385182.jpg'
  },
  {
    id: 'sub-youtube-channel-membership',
    title: 'YouTube Channel Subscription & VIP Alerts — @HypnoGoddess',
    subtitle: 'Full Keynotes · Street Hypnosis Drops · Live Broadcast Replays',
    description:
      'Subscribe to @HypnoGoddess on YouTube and tap the notification bell for full HypnoThoughts Live talks, ICON Maker Method lessons, street hypnosis drops, and live broadcasts.',
    category: 'VIP Subscriptions',
    pricing: { basePrice: 0, currency: 'USD', priceOnRequest: true },
    priceOnRequest: true,
    externalSubscribeUrl: 'https://www.youtube.com/@HypnoGoddess?sub_confirmation=1',
    subscribeCtaLabel: 'Subscribe on YouTube ↗',
    inventory: { stockQuantity: 999, lowStockThreshold: 0, trackInventory: false },
    tags: ['Subscription', 'YouTube', 'Keynotes', 'Live'],
    rating: 5.0,
    date: '2026-12-20',
    image: './assets/images/ig/ueni-42.jpg'
  },
  {
    id: 'sub-direct-inner-circle',
    title: 'HypnoGoddess Inner Circle — Direct Monthly VIP Club',
    subtitle: 'Direct Website Membership · Guided Audio Trances · Tour Presales',
    description:
      'Join Dr. Pamela Vaden’s direct-to-fan Inner Circle for monthly subconscious reprogramming notes, early 2027 World Tour ticket access, private Q&A invites, and member-only merch drops.',
    category: 'VIP Subscriptions',
    pricing: { basePrice: 0, currency: 'USD', priceOnRequest: true },
    priceOnRequest: true,
    openVipModal: true,
    subscribeCtaLabel: 'Join Inner Circle VIP ✦',
    inventory: { stockQuantity: 999, lowStockThreshold: 0, trackInventory: false },
    tags: ['Subscription', 'Inner-Circle', 'Monthly', 'Direct-VIP'],
    rating: 5.0,
    date: '2026-12-20',
    image: './assets/images/ig/ueni-60.jpg'
  }
];

/**
 * ALL 46 SEPARATE WORLD TOUR 2027 STOPS
 * Transcribed verbatim from the official HypnoGoddess World Tour 2027 Flyer
 * (Asia 5 · South America 1 · Africa 3 · Australia 2 · USA Texas Leg 2 · Europe 32 + London Camden Club Jun 2 Preview)
 */
const RAW_TOUR_STOPS = [
  // ASIA (5)
  ['seoul', '🇰🇷', 'Seoul, South Korea', 'April 16–17, 2027', '2027-04-16', '8:00 PM KST', 'Asia', 'Seoul Two-Night World Tour Kickoff (Venue TBA)'],
  ['beijing', '🇨🇳', 'Beijing, China', 'April 24, 2027', '2027-04-24', '8:00 PM CST', 'Asia', 'Beijing Live Showcase (Venue TBA)'],
  ['singapore', '🇸🇬', 'Singapore, Singapore', 'April 30, 2027', '2027-04-30', '8:00 PM SGT', 'Asia', 'Singapore Live Showcase (Venue TBA)'],
  ['tokyo', '🇯🇵', 'Tokyo, Japan', 'May 7, 2027', '2027-05-07', '8:00 PM JST', 'Asia', 'Tokyo Live Showcase (Venue TBA)'],
  ['osaka', '🇯🇵', 'Osaka, Japan', 'May 8, 2027', '2027-05-08', '8:00 PM JST', 'Asia', 'Osaka Live Showcase (Venue TBA)'],

  // SOUTH AMERICA (1)
  ['lima', '🇵🇪', 'Lima, Peru', 'May 22, 2027', '2027-05-22', '8:00 PM PET', 'South America', 'Lima South America Premiere (Venue TBA)'],

  // AFRICA (3)
  ['lagos', '🇳🇬', 'Lagos, Nigeria', 'May 28–29, 2027', '2027-05-28', '8:00 PM WAT', 'Africa', 'Lagos Two-Night Experience (Venue TBA)'],
  ['london-camden', '🇬🇧', 'London, UK (Camden Preview)', 'June 2, 2027', '2027-06-02', '7:30 PM BST', 'Europe', 'The Camden Club · 72–73 Chalk Farm Rd, London'],
  ['nairobi', '🇰🇪', 'Nairobi, Kenya', 'June 3, 2027', '2027-06-03', '7:30 PM EAT', 'Africa', 'Loresho Showcase · Nairobi, Kenya'],
  ['dar-es-salaam', '🇹🇿', 'Dar es Salaam, Tanzania', 'June 4–5, 2027', '2027-06-04', '7:30 PM EAT', 'Africa', 'Dar es Salaam Two-Night Showcase'],

  // AUSTRALIA (2)
  ['perth', '🇦🇺', 'Perth, Australia', 'June 10, 2027', '2027-06-10', '8:00 PM AWST', 'Australia', 'Perth Live Showcase (Venue TBA)'],
  ['brisbane', '🇦🇺', 'Brisbane, Australia', 'June 12, 2027', '2027-06-12', '8:00 PM AEST', 'Australia', 'Brisbane Live Showcase (Venue TBA)'],

  // USA — TEXAS LEG (2)
  ['houston', '🇺🇸', 'Houston, TX', 'July 10–11, 2027', '2027-07-10', '8:00 PM CDT', 'USA — Texas Leg', 'Houston Two-Night Texas Leg Showcase'],
  ['san-antonio', '🇺🇸', 'San Antonio, TX', 'July 16–17, 2027', '2027-07-16', '8:00 PM CDT', 'USA — Texas Leg', 'San Antonio Two-Night Texas Leg Showcase'],

  // EUROPE — AUGUST LEG (17)
  ['stockholm', '🇸🇪', 'Stockholm, Sweden', 'August 5, 2027', '2027-08-05', '8:00 PM CEST', 'Europe', 'Stockholm Live Showcase'],
  ['copenhagen', '🇩🇰', 'Copenhagen, Denmark', 'August 6, 2027', '2027-08-06', '8:00 PM CEST', 'Europe', 'Copenhagen Live Showcase'],
  ['hamburg', '🇩🇪', 'Hamburg, Germany', 'August 7, 2027', '2027-08-07', '8:00 PM CEST', 'Europe', 'Hamburg Live Showcase'],
  ['berlin', '🇩🇪', 'Berlin, Germany', 'August 8, 2027', '2027-08-08', '8:00 PM CEST', 'Europe', 'Berlin Live Showcase'],
  ['antwerp', '🇧🇪', 'Antwerp, Belgium', 'August 12, 2027', '2027-08-12', '8:00 PM CEST', 'Europe', 'Antwerp Live Showcase'],
  ['brussels', '🇧🇪', 'Brussels, Belgium', 'August 13, 2027', '2027-08-13', '8:00 PM CEST', 'Europe', 'Brussels Live Showcase'],
  ['paris', '🇫🇷', 'Paris, France', 'August 14, 2027', '2027-08-14', '8:00 PM CEST', 'Europe', 'Paris Live Showcase'],
  ['prague', '🇨🇿', 'Prague, Czech Republic', 'August 15, 2027', '2027-08-15', '8:00 PM CEST', 'Europe', 'Prague Live Showcase'],
  ['edinburgh', '🏴󠁧󠁢󠁳󠁣󠁴󠁿', 'Edinburgh, Scotland', 'August 16–18, 2027', '2027-08-16', '8:00 PM BST', 'Europe', 'Edinburgh Three-Night Festival Run'],
  ['london-aug', '🇬🇧', 'London, England', 'August 19, 2027', '2027-08-19', '8:00 PM BST', 'Europe', 'London August Tour Headliner'],
  ['manchester', '🇬🇧', 'Manchester, England', 'August 20, 2027', '2027-08-20', '8:00 PM BST', 'Europe', 'Manchester Live Showcase'],
  ['dublin', '🇮🇪', 'Dublin, Ireland', 'August 21, 2027', '2027-08-21', '8:00 PM IST', 'Europe', 'Dublin Live Showcase'],
  ['krakow', '🇵🇱', 'Krakow, Poland', 'August 22, 2027', '2027-08-22', '8:00 PM CEST', 'Europe', 'Krakow Live Showcase'],
  ['munich', '🇩🇪', 'Munich, Germany', 'August 26, 2027', '2027-08-26', '8:00 PM CEST', 'Europe', 'Munich Live Showcase'],
  ['zurich', '🇨🇭', 'Zurich, Switzerland', 'August 27, 2027', '2027-08-27', '8:00 PM CEST', 'Europe', 'Zurich Live Showcase'],
  ['vienna', '🇦🇹', 'Vienna, Austria', 'August 28, 2027', '2027-08-28', '8:00 PM CEST', 'Europe', 'Vienna Live Showcase'],
  ['budapest', '🇭🇺', 'Budapest, Hungary', 'August 29, 2027', '2027-08-29', '8:00 PM CEST', 'Europe', 'Budapest Live Showcase'],

  // EUROPE — SEPTEMBER LEG (15)
  ['luxembourg', '🇱🇺', 'Luxembourg City, Luxembourg', 'September 2, 2027', '2027-09-02', '8:00 PM CEST', 'Europe', 'Luxembourg City Live Showcase'],
  ['milan', '🇮🇹', 'Milan, Italy', 'September 3, 2027', '2027-09-03', '8:00 PM CEST', 'Europe', 'Milan Live Showcase'],
  ['rome', '🇮🇹', 'Rome, Italy', 'September 4, 2027', '2027-09-04', '8:00 PM CEST', 'Europe', 'Rome Live Showcase'],
  ['sofia', '🇧🇬', 'Sofia, Bulgaria', 'September 5, 2027', '2027-09-05', '8:00 PM EEST', 'Europe', 'Sofia Live Showcase'],
  ['barcelona', '🇪🇸', 'Barcelona, Spain', 'September 9, 2027', '2027-09-09', '8:00 PM CEST', 'Europe', 'Barcelona Live Showcase'],
  ['madrid', '🇪🇸', 'Madrid, Spain', 'September 10, 2027', '2027-09-10', '8:00 PM CEST', 'Europe', 'Madrid Live Showcase'],
  ['lisbon', '🇵🇹', 'Lisbon, Portugal', 'September 11, 2027', '2027-09-11', '8:00 PM WEST', 'Europe', 'Lisbon Live Showcase'],
  ['bucharest', '🇷🇴', 'Bucharest, Romania', 'September 12, 2027', '2027-09-12', '8:00 PM EEST', 'Europe', 'Bucharest Live Showcase'],
  ['athens', '🇬🇷', 'Athens, Greece', 'September 16, 2027', '2027-09-16', '8:00 PM EEST', 'Europe', 'Athens Live Showcase'],
  ['skopje', '🇲🇰', 'Skopje, North Macedonia', 'September 17, 2027', '2027-09-17', '8:00 PM CEST', 'Europe', 'Skopje Live Showcase'],
  ['belgrade', '🇷🇸', 'Belgrade, Serbia', 'September 18, 2027', '2027-09-18', '8:00 PM CEST', 'Europe', 'Belgrade Live Showcase'],
  ['warsaw', '🇵🇱', 'Warsaw, Poland', 'September 19, 2027', '2027-09-19', '8:00 PM CEST', 'Europe', 'Warsaw Live Showcase'],
  ['tallinn', '🇪🇪', 'Tallinn, Estonia', 'September 23, 2027', '2027-09-23', '8:00 PM EEST', 'Europe', 'Tallinn Live Showcase'],
  ['rotterdam', '🇳🇱', 'Rotterdam, Netherlands', 'September 24, 2027', '2027-09-24', '8:00 PM CEST', 'Europe', 'Rotterdam Live Showcase'],
  ['amsterdam', '🇳🇱', 'Amsterdam, Netherlands', 'September 25, 2027', '2027-09-25', '8:00 PM CEST', 'Europe', 'Amsterdam European Tour Finale']
];

// Rotate authentic HypnoGoddess stage, illusion & flyer photos across tour events for rich visual variety
const TOUR_EVENT_IMAGES = [
  './assets/images/world-tour-2027-flyer.webp',
  './assets/images/ig/ueni-54.jpg',
  './assets/images/ig/ueni-60.jpg',
  './assets/images/ig/ig-post-07.jpg',
  './assets/images/ig/ueni-42.jpg',
  './assets/images/ig/ueni-52.jpg',
  './assets/images/ig/ueni-38.jpg',
  './assets/images/ig/ueni-51.jpg',
  './assets/images/ig/ig-post-04.jpg',
  './assets/images/ig/ueni-40.jpg',
  './assets/images/tour-2027-poster.webp'
];

export const TOUR_2027_STOPS = RAW_TOUR_STOPS.map(([slug, flag, city, dateDisplay, isoDate, startTime, region, venueName], idx) => ({
  id: `hg-tour-2027-${slug}`,
  flag,
  city,
  dateDisplay,
  date: isoDate,
  startTime,
  region,
  venueName,
  address: city,
  image: idx === 0 ? './assets/images/world-tour-2027-flyer.webp' : TOUR_EVENT_IMAGES[idx % TOUR_EVENT_IMAGES.length],
  description: `HypnoGoddess® World Tour 2027 live in ${city} (${dateDisplay}). One Mic. Every Continent. All Energy. No Limits — sharp stand-up comedy fused with mind-bending interactive stage hypnosis. You will feel it. You will remember it.`
}));

export const HYPNOGODDESS_TESTIMONIALS = [
  {
    name: 'Charlie Mac',
    role: 'Author & Kill Tony Golden Ticket Comedian',
    quote: 'HypnoGoddess is amazing — she made me lose 160 pounds in less than a year. I highly recommend.',
    photo: './assets/images/charlie-mac-weight-loss.jpg',
    badge: '160 lb Transformation'
  },
  {
    name: 'Rich Gifted',
    role: 'Hypnotherapy Client',
    quote:
      "I've been winning a lot & I attribute a lot of my success to Dr. Pam. One thing I liked most about working with HypnoGoddess is I didn't feel judged. I bared my soul, she cradled it & helped heal it. She's not shy about serving up that tough pill/love. I expect & respect experts that hold one accountable.",
    photo: './assets/images/ig/ig-post-07.jpg',
    badge: 'Clinical Hypnotherapy'
  },
  {
    name: 'Miss Noni Shaney',
    role: 'Stage Producer',
    quote: "Cheering you on!! You're absolutely one of my favorite comedians to work with.",
    photo: './assets/images/ig/ueni-54.jpg',
    badge: 'Live Stage Comedy'
  }
];

export const HYPNOGODDESS_ARTICLES = [
  {
    id: 'quantum-crystal-mind-piezoelectricity',
    title: 'The Quantum Mechanics of Hypnosis: The Crystal Mind — Piezoelectricity',
    date: 'January 24, 2025',
    readTime: '4 min feature',
    category: 'Quantum Mind Science',
    image: './assets/images/services/hypnotherapy-biospiritual.jpg',
    excerpt:
      'Dr. Pam explores the connection between hypnosis, biological magnetite crystals in the brain, and piezoelectricity — where subtle pressure generates electrical signal.',
    body: [
      'In this mind-expanding installment of The Quantum Mechanics of Hypnosis, Dr. Pamela Vaden (HypnoGoddess) investigates the bridge between piezoelectricity, biological crystals inside the human brain, and altered states of hypnotic focus.',
      'Piezoelectricity is the physical phenomenon where mechanical pressure creates an electrical charge inside crystalline structures. Research into biogenic magnetite and pineal microcrystals invites a deeper question: how do subtle shifts in breath, sound vibration, and focused attention influence the bio-electrical field of consciousness?',
      'Hypnosis taps directly into this receptive state — quieting analytical static so the nervous system can reorganize habits, sharpen perception, and unlock dormant cognitive potential.'
    ]
  },
  {
    id: 'quantum-chemical-veils',
    title: 'The Quantum Mechanics of Hypnosis: Chemical Veils',
    date: 'December 15, 2024',
    readTime: '3 min feature',
    category: 'Neuropsychology',
    image: './assets/images/ig/ueni-60.jpg',
    excerpt:
      'How neurotransmitters like serotonin and dopamine act as perceptual filters — and how hypnosis shifts brainwave states to dissolve everyday “chemical veils.”',
    body: [
      'Every waking second, neurotransmitters such as serotonin, dopamine, and cortisol shape what your brain filters in and filters out. Dr. Pam refers to these baseline neurochemical filters as the brain’s “chemical veils.”',
      'While those filters keep us grounded in daily survival routines, they can also lock us inside repetitive stress loops, phobias, and self-sabotage. Clinical hypnosis gently shifts brainwave activity from high-beta tension into calm alpha and theta states, creating neuroplastic openings where new emotional and behavioral pathways take root.',
      'By resonating with deeper patterns in our neural networks, hypnosis opens access to clarity, emotional regulation, and lasting personal transformation.'
    ]
  },
  {
    id: 'quantum-alexa-vs-subconscious',
    title: 'The Quantum Mechanics of Hypnosis: Alexa vs. The Subconscious',
    date: 'December 12, 2024',
    readTime: '2 min feature',
    category: 'Subconscious Programming',
    image: './assets/images/ig/ueni-52.jpg',
    excerpt:
      'Discover how a hypnotic trigger operates just like a smart speaker’s wake word — instantly activating subconscious programs for calm, focus, and change.',
    body: [
      'When you say a wake word to a voice assistant like Alexa, an entire command architecture springs to life instantaneously. Your subconscious mind runs on a remarkably similar trigger-and-response architecture — except far more sophisticated.',
      'Throughout life, unintentional wake words (a stressful tone of voice, a craving cue, an old memory) fire automatic emotional and physical programs before your conscious mind even notices. In hypnotherapy, Dr. Pam helps you intentionally install empowering triggers — breath anchors, words, and somatic cues that immediately recall calm, confidence, and disciplined action.',
      'Understanding how your internal wake words operate turns subconscious programming from an unseen obstacle into your greatest ally.'
    ]
  },
  {
    id: 'best-hypnotherapist-phoenix',
    title: 'Clinical Hypnotherapy in Phoenix & Worldwide Online',
    date: 'Practice Spotlight',
    readTime: '2 min read',
    category: 'Clinical Practice',
    image: './assets/images/ig/ueni-44.jpg',
    excerpt:
      'At HypnoGoddess in Phoenix, Arizona (and online worldwide), Dr. Pam blends naturopathic medicine, NET, and hypnotherapy for weight loss, smoking cessation, anxiety, and phobias.',
    body: [
      'At HypnoGoddess in Phoenix, Arizona — and remotely for private clients around the world — Dr. Pamela Vaden, NMD works with clients navigating a wide range of mental, emotional, and physical challenges.',
      'From weight loss, smoking cessation, anxiety, and insomnia to deep-seated phobias, trauma imprints, chronic tension, and peak athletic or executive performance, every session is customized as a grounded laboratory of the mind.',
      'Ready to explore your options? Book directly online via Google Calendar or call +1 (520) 477-1870.'
    ]
  },
  {
    id: 'hypnotherapy-smoking-cessation',
    title: 'Struggling to Give Up Smoking?',
    date: 'Wellness Guide',
    readTime: '2 min read',
    category: 'Habit Change',
    image: './assets/images/ig/ueni-46.jpg',
    excerpt:
      'Why willpower alone fades against subconscious craving loops — and how targeted hypnotherapy rewires the root habit for good.',
    body: [
      'When it comes to giving up smoking, white-knuckling cravings with conscious willpower alone often turns every stressful day into an uphill battle. That is because nicotine habits are anchored in subconscious emotional triggers and automatic motor loops.',
      'Hypnotherapy works directly at the subconscious root — dismantling the stress-to-craving association, calming nervous-system agitation, and reinforcing your identity as someone who breathes freely.',
      'With transparent, accessible session pricing and personalized guidance from Dr. Pam, lasting freedom from smoking is well within reach.'
    ]
  },
  {
    id: 'hypnotherapy-weight-loss',
    title: 'How Hypnotherapy Accelerates Sustainable Weight Loss',
    date: 'Wellness Guide',
    readTime: '2 min read',
    category: 'Transformation',
    image: './assets/images/ig/ueni-68.jpg',
    excerpt:
      'Maintaining a healthy weight begins with rewiring emotional eating patterns and subconscious identity — as seen in Charlie Mac’s 160-pound transformation.',
    body: [
      'Maintaining a healthy weight can feel like a lifelong struggle when crash diets fight against subconscious comfort patterns, stress hormones, and outdated self-image.',
      'Guided clinical hypnotherapy aligns your subconscious motivation with your conscious health goals — reducing emotional eating impulses, strengthening consistency, and helping clients like comedian Charlie Mac achieve extraordinary breakthroughs (losing 160 pounds in under a year).',
      'Whether you have a little or a lot to lose, safe, evidence-informed hypnotherapy equips your mind and body to work on the same team.'
    ]
  }
];

export const HYPNOGODDESS_VIDEOS = [
  {
    id: 'hg-yt-icon-maker',
    ytId: 'h9UeQEqjHQI',
    title: 'ICON MAKER METHOD — Hypnotic Branding for Performers, Healers & Creatives',
    description:
      'Dr. Pamela Vaden breaks down The ICON Maker Method — hypnotic identity development and presence coaching for performers, healers, founders, and creatives.',
    category: 'Keynotes & Mind Science',
    duration: 'Featured Talk',
    date: '2026-08-12',
    author: 'HypnoGoddess · @HypnoGoddess'
  },
  {
    id: 'hg-yt-sxsw-1',
    ytId: 'kf1sNhmCs54',
    title: 'Street Hypnosis @ SXSW — HypnoGoddess Live',
    description: 'Live impromptu street hypnosis in Austin during SXSW with Dr. Pamela Vaden (HypnoGoddess).',
    category: 'Street Hypnosis',
    duration: 'Live Clip',
    date: '2026-06-21',
    author: 'HypnoGoddess · Austin, TX'
  },
  {
    id: 'hg-yt-sxsw-2',
    ytId: 'TsXJZmzPgw0',
    title: 'Street Hypnosis @ SXSW (Part II) — HypnoGoddess',
    description: 'More real-time subconscious inductions and crowd reactions on the streets of SXSW.',
    category: 'Street Hypnosis',
    duration: 'Live Clip',
    date: '2026-06-21',
    author: 'HypnoGoddess · Austin, TX'
  },
  {
    id: 'hg-yt-sixth-street',
    ytId: 'cTT6FrOePtc',
    title: 'What Am I Doing To Jake? — Sixth Street ATX Street Hypnosis',
    description: 'Unscripted Sixth Street Austin street hypnosis and comedy featuring HypnoGoddess.',
    category: 'Street Hypnosis',
    duration: 'Live Clip',
    date: '2026-08-13',
    author: 'HypnoGoddess · ATX Sixth Street'
  },
  {
    id: 'hg-yt-wifi-woman',
    ytId: 'g-4zxuebzJY',
    title: 'Wifi Woman — HypnoGoddess Comedy & Street Hypnosis',
    description: 'Hilarious live hypnotic comedy moment with HypnoGoddess & AmirTheAmiracle.',
    category: 'Comedy & Hypnosis',
    duration: 'Short',
    date: '2026-08-13',
    author: 'HypnoGoddess · @HypnoGoddess'
  },
  {
    id: 'hg-yt-hypnotic-hotty',
    ytId: 'ZRiWGZAEY5Q',
    title: 'Hypnotic Hotty — Live Street Comedy & Induction',
    description: 'Music, laughter, and hypnotic playfulness live on location with HypnoGoddess.',
    category: 'Comedy & Hypnosis',
    duration: 'Short',
    date: '2026-06-21',
    author: 'HypnoGoddess · @HypnoGoddess'
  },
  {
    id: 'hg-yt-live-session',
    ytId: 'zZYBQz5bBa4',
    title: 'HypnoGoddess (Dr. Pamela Vaden) — Live Q&A & Mind Science Broadcast',
    description: 'Recorded livestream with Dr. Pamela Vaden covering hypnosis, transformation, upcoming world tour dates, and audience questions.',
    category: 'Keynotes & Mind Science',
    duration: 'Livestream Replay',
    date: '2026-08-18',
    author: 'HypnoGoddess · @HypnoGoddess'
  }
];

/**
 * EXPANDED 48-PHOTO GALLERY — Instagram @hypnogoddessisis + Curated Stage/Magic/Glamour + 2027 Flyers
 */
const FEATURED_IG_AND_MAGIC_PHOTOS = [
  ['./assets/images/tarot/tarot-deck-hero-spread.jpg', 'HypnoGoddess® Tarot — 78-Card Collector’s Edition Spread', 'HypnoGoddess Tarot', 'Official 78-card Alchemical Tarot Deck by Dr. Pamela Vaden, NMD — featuring 22 custom Hermetic Major Arcana sigils & 4 elemental suits.'],
  ['./assets/images/tarot/00_card_back.jpg', 'Official Card Back — HypnoGoddess® Tarot', 'HypnoGoddess Tarot', 'Signature gold-and-velvet Art Deco card back designed for commercial 330gsm black-core printing.'],
  ['./assets/images/tarot/01_major_00_the_subconscious.jpg', '0 · The Subconscious (Mercury)', 'HypnoGoddess Tarot', 'Major Arcana 0 — Fluid limitless mind, pure potential, and the bridge between conscious and subconscious states.'],
  ['./assets/images/tarot/02_major_01_the_hypnotist.jpg', 'I · The Hypnotist (Sulfur)', 'HypnoGoddess Tarot', 'Major Arcana I — Focused will, active consciousness, and the power to initiate deep transformation.'],
  ['./assets/images/tarot/03_major_02_hypnogoddess.jpg', 'II · HypnoGoddess (Silver / Luna)', 'HypnoGoddess Tarot', 'Major Arcana II — The High Priestess reimagined as HypnoGoddess: intuition, sacred mystery, and lunar mastery.'],
  ['./assets/images/tarot/06_major_05_the_hierophant.jpg', 'V · The Hierophant (Salt)', 'HypnoGoddess Tarot', 'Major Arcana V — Ancestral wisdom, sacred spiritual structure, and sovereign guardianship.'],
  ['./assets/images/tarot/11_major_10_vortex_of_destiny.jpg', 'X · Vortex of Destiny (Circulation)', 'HypnoGoddess Tarot', 'Major Arcana X — The golden hypnotic wheel of cycles, fate, and energetic circulation.'],
  ['./assets/images/tarot/15_major_14_pillar_of_equilibrium.jpg', 'XIV · Pillar of Equilibrium (Recombination)', 'HypnoGoddess Tarot', 'Major Arcana XIV — Integration of opposites, nervous-system balance, and illuminated alignment.'],
  ['./assets/images/tarot/22_major_21_awakening.jpg', 'XXI · Awakening (Philosopher’s Stone)', 'HypnoGoddess Tarot', 'Major Arcana XXI — The deck’s crowning alchemical synthesis: wholeness, global consciousness, and mastery.'],
  ['./assets/images/tarot/33_blunts_11_princess.jpg', 'Princess of Blunts (Fire)', 'HypnoGoddess Tarot', 'Suit of Blunts — Creative spark, artistic vision, and luminous inspired ideas rising into form.'],
  ['./assets/images/tarot/35_blunts_13_queen.jpg', 'Queen of Blunts (Fire)', 'HypnoGoddess Tarot', 'Suit of Blunts — Radiant charisma, botanical sovereignty, and bold magnetic presence.'],
  ['./assets/images/tarot/49_potions_13_queen.jpg', 'Queen of Potions (Water)', 'HypnoGoddess Tarot', 'Suit of Potions — Emotional alchemy, deep empathy, and intuitive mastery.'],
  ['./assets/images/tarot/78_bags_14_king.jpg', 'King of Bags (Earth)', 'HypnoGoddess Tarot', 'Suit of Bags — Material mastery, generational abundance, and grounded self-reflection.'],
  ['./assets/images/world-tour-2027-flyer.webp', 'World Tour 2027 Official Master Flyer', 'Tour & Travel', 'One Mic. Every Continent. All Energy. No Limits — 45+ stops across Asia, South America, Africa, Australia, Texas & Europe.'],
  ['./assets/images/ig/ueni-54.jpg', 'Stage Glamour Spotlight', 'Stage & Comedy', 'Dr. Pamela Vaden backstage before taking the live comedy & hypnosis stage.'],
  ['./assets/images/ig/ueni-60.jpg', 'Hypnotic Spiral Illusion Portrait', 'Instagram Highlights', 'Optical illusion spiral portrait with silver pocket watch — step inside the trance.'],
  ['./assets/images/ig/ueni-52.jpg', 'Watch The Pendulum — Classic Induction', 'Instagram Highlights', 'Signature HypnoGoddess pocket-watch portrait — Shift Your Mind, Change Your Reality.'],
  ['./assets/images/ig/ig-post-07.jpg', 'Editorial Studio Portrait — Dr. Pamela Vaden', 'Instagram Highlights', 'Off-stage editorial portrait from @hypnogoddessisis.'],
  ['./assets/images/ig/ueni-38.jpg', 'World Tour 2027 Official Portrait', 'Tour & Travel', 'Featured look from the HypnoGoddess World Tour 2027 campaign.'],
  ['./assets/images/ig/ig-post-04.jpg', 'Back at The Space Las Vegas — He Forgot His Own Name', 'Instagram Highlights', 'Live Las Vegas stage hypnosis at The Space from @hypnogoddessisis.'],
  ['./assets/images/ig/ig-post-02.jpg', 'I Made Her Forget Her Name — Street Hypnosis', 'Street Hypnosis', 'Live street hypnosis induction captured on @hypnogoddessisis.'],
  ['./assets/images/ig/ig-post-05.jpg', 'Late-Night Street Hypnosis', 'Street Hypnosis', 'Unscripted nighttime crowd induction from @hypnogoddessisis.'],
  ['./assets/images/ig/ig-post-03.jpg', 'Stand-Up Comedy Spotlight — Sweet Charmin', 'Stage & Comedy', 'Unfiltered stand-up comedy clip highlight from @hypnogoddessisis.'],
  ['./assets/images/ig/ig-post-06.jpg', 'Laugh Factory Hollywood Appearance', 'Stage & Comedy', '“Hey Mom, I’m in Hollywood!” — Laugh Factory showcase from @hypnogoddessisis.'],
  ['./assets/images/ig/ig-post-08.jpg', 'Sunset Rooftop • Hollywood — LA Said What?!', 'Instagram Highlights', 'Behind-the-scenes Hollywood rooftop showcase reactions from @hypnogoddessisis.'],
  ['./assets/images/ig/ig-post-10.jpg', 'Backstage Hollywood Comedy Vibes', 'Instagram Highlights', 'Backstage moments with fellow comics & creators from @hypnogoddessisis.'],
  ['./assets/images/ig/ueni-42.jpg', 'Rick Bronson’s House of Comedy Stage Hypnosis', 'Stage & Comedy', 'Interactive audience hypnosis live at Rick Bronson’s House of Comedy.'],
  ['./assets/images/ig/ueni-40.jpg', 'Las Vegas Live Comedy Club Headliner', 'Stage & Comedy', 'Commanding the microphone at Las Vegas Live Comedy Club.'],
  ['./assets/images/ig/ueni-41.jpg', 'SLEEP! — Live Television Hypnosis Appearance', 'Stage & Comedy', 'TV studio appearance demonstrating instant hypnotic suggestion.'],
  ['./assets/images/ig/ueni-51.jpg', 'Live Stage Induction — Row of Volunteers', 'Stage & Comedy', 'Audience volunteers entering deep hypnotic focus live onstage.'],
  ['./assets/images/ig/ueni-49.jpg', 'Keynote Speaking — Packed Conference Hall', 'Education & Keynotes', 'Dr. Pam presenting on mind science, neuropsychology, and hypnosis.'],
  ['./assets/images/ig/ueni-44.jpg', 'Dr. Pamela Vaden, NMD — Clinical Portrait', 'Clinical Practice', 'Naturopathic Doctor & clinical hypnotherapist in Phoenix, Arizona.'],
  ['./assets/images/ig/ueni-46.jpg', 'Private 1-on-1 Clinical Hypnotherapy', 'Clinical Practice', 'Safe, deeply restorative subconscious healing session with Dr. Pam.'],
  ['./assets/images/ig/ueni-47.jpg', 'In-Studio Subconscious Activation', 'Clinical Practice', 'Personalized hypnotherapy induction inside the studio.'],
  ['./assets/images/ig/ueni-65.jpg', 'MesmerPin — Hypnotic Gold Spinner Close-Up', 'Merch & Collabs', HOLIDAY_SALE.isActive() ? 'Official mirror-finish gold-plated lapel fidget spinner — Holiday Sale $7.35 (65% off reg. $21.00 through 1/31/2027).' : 'Official mirror-finish gold-plated lapel fidget spinner ($21.00).'],
  ['./assets/images/ig/ueni-68.jpg', 'Charlie Mac — QHHT & 160-lb Weight Loss Journey', 'Clinical Practice', 'Kill Tony Golden Ticket winner Charlie Mac sharing his hypnotherapy breakthrough.'],
  ['./assets/images/ig/ueni-69.jpg', 'HypnoGoddess × Arizona Long Drive Partnership', 'Merch & Collabs', 'Official peak-performance hypnotherapy collaboration for Arizona Long Drive golfers.'],
  ['./assets/images/tour-2027-poster.webp', '2027 Global Tour Cosmic Spiral Edition', 'Tour & Travel', 'Alternate cosmic spiral poster for the 2027 World Tour.'],
  ['./assets/images/hypnogoddess-banner-2027.webp', 'HypnoGoddess — Dual Identity Banner', 'Tour & Travel', 'Doctor of Naturopathic Medicine meets HypnoGoddess: Hypnosis • Comedy • Science • Transformation.']
];

const EXTRA_STAGE_GALLERY = [
  'Stage Hypnosis Spotlight',
  'Stand-Up Comedy Set',
  'Live Performance Highlight',
  'Street Hypnosis in Action',
  'Comedy Club Headliner',
  'Mind-Science Workshop',
  'Backstage & Live Show Moments',
  'Keynote & Education Session',
  'Live Audience Induction',
  'Comedy & Crowd Connection',
  'Live Showcase Moment',
  'Street Hypnosis Reaction',
  'Live Comedy Spotlight',
  'Interactive Seminar',
  'International Tour Moments',
  'Workshop Demonstration',
  'Street Hypnosis Experience',
  'Wellness & Mind Coaching',
  'Comedy & Hypnosis Fusion',
  'Encore & Audience Applause'
].map((title, idx) => ({
  id: `hg-gal-pic-${idx}`,
  src: `./assets/images/gallery/pic-${idx}.jpg`,
  title,
  caption: 'Captured live onstage and off with HypnoGoddess (Dr. Pamela Vaden, NMD).',
  author: 'HypnoGoddess · @hypnogoddessisis',
  authorAvatar: './assets/images/dr-pamela-vaden-portrait.jpg',
  date: '2026-12-01',
  category: idx % 3 === 0 ? 'Stage & Comedy' : idx % 3 === 1 ? 'Street Hypnosis' : 'Education & Keynotes',
  likes: 0,
  views: 0
}));

export const HYPNOGODDESS_GALLERY = [
  ...FEATURED_IG_AND_MAGIC_PHOTOS.map(([src, title, category, caption], i) => ({
    id: `hg-gal-feat-${i + 1}`,
    src,
    title,
    caption,
    author: 'HypnoGoddess · @hypnogoddessisis',
    authorAvatar: './assets/images/dr-pamela-vaden-portrait.jpg',
    date: '2026-12-20',
    category,
    likes: 0,
    views: 0
  })),
  ...EXTRA_STAGE_GALLERY
];
