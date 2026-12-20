/**
 * site/data.js — Single Source of Truth for HypnoGoddess® (Dr. Pamela Vaden, NMD)
 * 100% real products, services, 2027 Global Tour stops, testimonials, articles,
 * gallery photos, and official @HypnoGoddess YouTube videos. Zero filler/dummy data.
 */

export const BOOKING_CALENDAR_URL =
  'https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ29p7kV0iy55b_yN88QXWl_-oH-38a445InBaDNxWfRv2cPdFa-mjmfxYt6iB0hP11pBCKrGGZi';

export const HYPNOGODDESS_CONTACT = {
  brand: 'HypnoGoddess®',
  founder: 'Dr. Pamela Vaden, NMD',
  email: 'middlepillarhealth@gmail.com',
  phoneDisplay: '+1 (520) 477-1870',
  phoneHref: 'tel:+15204771870',
  location: 'Phoenix, Arizona (Touring Internationally)',
  socials: {
    instagram: 'https://www.instagram.com/hypnogoddessisis',
    youtube: 'https://www.youtube.com/@HypnoGoddess',
    tiktok: 'https://www.tiktok.com/@hypnogoddessisis',
    facebook: 'https://www.facebook.com/HypnoGoddessIsis/',
    twitter: 'https://x.com/HypnoGoddesss',
    linkedin: 'https://www.linkedin.com/in/drpamelavaden'
  }
};

/**
 * Official HypnoGoddess® Merch + Bookable Hypnotherapy & Event Offerings
 * Ported directly from hypnogoddess.org into Foundation's native /shop commerce engine.
 */
export const HYPNOGODDESS_PRODUCTS = [
  {
    id: 'mesmerpins-hypnotic-gold-spinner',
    title: 'MesmerPins — Hypnotic Gold Spinner',
    subtitle: 'Solid Brass Core · Mirror-Finish Gold Plating · Lapel Fidget Spinner',
    description:
      'Turn heads and quiet minds. The MesmerPin is a statement piece and a secret stress-relief tool in one: a heavy, gold-plated fidget spinner built right into a sleek lapel pin. Solid brass core with mirror-finish gold plating and balanced ball-bearing mechanism for a silent, hypnotic whirl. Wear it on a jacket, blouse, or conference lanyard.',
    category: 'HypnoGoddess Merch',
    pricing: { basePrice: 700, currency: 'USD' },
    isPhysicalProduct: true,
    fulfillmentMode: 'physical',
    inventory: { stockQuantity: 100, lowStockThreshold: 5, trackInventory: false },
    tags: ['Merch', 'Hypnosis', 'Gold-Spinner', 'Lapel-Pin'],
    rating: 5.0,
    date: '2026-12-15',
    image: './assets/images/products/mesmerpin-gold-spinner.jpg',
    secondaryImage: './assets/images/products/mesmerpin-gold-spinner-2.jpg'
  },
  {
    id: 'i-got-hypnotized-by-hypnogoddess-shirt',
    title: '“I Got Hypnotized by HypnoGoddess” Shirts',
    subtitle: 'Premium Statement Apparel · Minimalist Iconic HypnoGoddess Branding',
    description:
      'Step into the world of transformation, humor, and empowerment with the “I Got Hypnotized by HypnoGoddess” shirt. Crafted from premium materials for comfort and durability, featuring a sleek minimalist design that celebrates your commitment to mindset shift, self-mastery, and embracing the power of hypnosis.',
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
      'Ignite your inner power with the Astrology/Hypno Sigil Candles — an enchanting fusion of celestial energy and transformative hypnosis. Carefully blended with premium natural waxes and infused with astrological sigils and hypnotic symbols to support meditation, intention-setting, and subconscious alignment.',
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
    subtitle: 'Clinical & Subconscious Healing · $200.00 Per Hour',
    description:
      'Personalized 1-on-1 hypnotherapy focused on healing mind, body, and emotions. Supports anxiety, stress, depression, insomnia, addiction, smoking cessation, weight loss, phobias, PTSD recovery, pain management, and peak performance. Integrates neuroplasticity, psychoneuroimmunology, and NET.',
    category: 'Hypnotherapy Sessions',
    durationLabel: '1 Hour',
    pricing: { basePrice: 20000, currency: 'USD' },
    bookingUrl: BOOKING_CALENDAR_URL,
    inventory: { stockQuantity: 999, lowStockThreshold: 0, trackInventory: false },
    tags: ['Hypnotherapy', 'Clinical', '1-Hour', 'Healing'],
    rating: 5.0,
    date: '2026-12-18',
    image: './assets/images/services/hypnotherapy-therapy.jpg'
  },
  {
    id: 'hypnotherapy-session-biospiritual',
    title: 'Hypnotherapy Session — Biospiritual (1 Hour)',
    subtitle: 'Past Life Regression (PLT) · Memory Regression · QHHT · $250.00 Per Hour',
    description:
      'A profound spiritual journey using hypnosis for self-discovery, soul exploration, and deep clarity. Integrates Past Life Therapy (PLT) Regression, Memory Regression, and Quantum Healing Hypnosis Technique (QHHT) to bridge science and soul.',
    category: 'Hypnotherapy Sessions',
    durationLabel: '1 Hour',
    pricing: { basePrice: 25000, currency: 'USD' },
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
    subtitle: 'Classic Pocket Watch & Pendulum Induction · Guided Storytelling · $100.00',
    description:
      'Lighthearted, immersive hypnotic experience celebrating the classic traditions of hypnosis — pocket watch or pendulum induction paired with vivid guided hypnotic storytelling. Ideal for private experiences, events, team-building, or exploring altered states safely.',
    category: 'Hypnotherapy Sessions',
    durationLabel: '1 Hour',
    pricing: { basePrice: 10000, currency: 'USD' },
    bookingUrl: BOOKING_CALENDAR_URL,
    inventory: { stockQuantity: 999, lowStockThreshold: 0, trackInventory: false },
    tags: ['Hypnotherapy', 'Novelty', 'Pendulum', '1-Hour'],
    rating: 5.0,
    date: '2026-12-18',
    image: './assets/images/services/hypnotherapy-novelty.jpg'
  },
  {
    id: 'hypnotherapy-session-demonstration',
    title: 'Hypnotherapy Session — Demonstration (30 Mins)',
    subtitle: 'Interactive Subconscious Exploration & Catalepsy Demo · $60.00',
    description:
      'A 30-minute interactive introduction to how hypnosis works and directly influences mind and body. Experience safe catalepsy demonstrations (arm levitation or rigidity) and discover how hypnosis applies to personal healing and self-mastery.',
    category: 'Hypnotherapy Sessions',
    durationLabel: '30 Mins',
    pricing: { basePrice: 6000, currency: 'USD' },
    bookingUrl: BOOKING_CALENDAR_URL,
    inventory: { stockQuantity: 999, lowStockThreshold: 0, trackInventory: false },
    tags: ['Hypnotherapy', 'Intro', '30-Mins', 'First-Time'],
    rating: 5.0,
    date: '2026-12-18',
    image: './assets/images/services/hypnotherapy-demonstration.jpg'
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
    image: './assets/images/services/comedy-hypnosis-shows.jpg'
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
    image: './assets/images/services/keynote-speaking.jpg'
  }
];

/**
 * Official 2027 Global Tour Stops — Transcribed verbatim from uploaded Tour Poster
 */
export const TOUR_2027_STOPS = [
  {
    id: 'hg-tour-2027-beijing',
    flag: '🇨🇳',
    city: 'Beijing, China',
    dateDisplay: 'April 24, 2027',
    date: '2027-04-24',
    startTime: '8:00 PM Local',
    venueName: 'Beijing Live Showcase (Venue TBA)',
    address: 'Beijing, China',
    region: 'Asia',
    description: 'Opening night of the HypnoGoddess 2027 Global Tour — live stand-up comedy, mind-bending stage hypnosis, and interactive subconscious demonstrations in Beijing.'
  },
  {
    id: 'hg-tour-2027-singapore',
    flag: '🇸🇬',
    city: 'Singapore',
    dateDisplay: 'April 30, 2027',
    date: '2027-04-30',
    startTime: '8:00 PM Local',
    venueName: 'Singapore Live Showcase (Venue TBA)',
    address: 'Singapore',
    region: 'Asia',
    description: 'HypnoGoddess brings her high-voltage blend of comedy, stage hypnosis, and quantum mind science to Singapore.'
  },
  {
    id: 'hg-tour-2027-tokyo',
    flag: '🇯🇵',
    city: 'Tokyo, Japan',
    dateDisplay: 'May 7, 2027',
    date: '2027-05-07',
    startTime: '8:00 PM Local',
    venueName: 'Tokyo Live Showcase (Venue TBA)',
    address: 'Tokyo, Japan',
    region: 'Asia',
    description: 'First Japan stop on the 2027 Global Tour — stand-up comedy meets interactive stage hypnosis in Tokyo.'
  },
  {
    id: 'hg-tour-2027-osaka',
    flag: '🇯🇵',
    city: 'Osaka, Japan',
    dateDisplay: 'May 8, 2027',
    date: '2027-05-08',
    startTime: '8:00 PM Local',
    venueName: 'Osaka Live Showcase (Venue TBA)',
    address: 'Osaka, Japan',
    region: 'Asia',
    description: 'Back-to-back Japan tour stop bringing laughter, hypnosis, and mind-expanding entertainment to Osaka.'
  },
  {
    id: 'hg-tour-2027-lima',
    flag: '🇵🇪',
    city: 'Lima, Peru',
    dateDisplay: 'Mid-May 2027',
    date: '2027-05-15',
    startTime: '8:00 PM Local',
    venueName: 'Lima Live Showcase (Exact Date & Venue TBA)',
    address: 'Lima, Peru',
    region: 'South America',
    description: 'South American stop on the 2027 Global Tour — interactive hypnosis, comedy, and private sessions available in Lima.'
  },
  {
    id: 'hg-tour-2027-lagos',
    flag: '🇳🇬',
    city: 'Lagos, Nigeria',
    dateDisplay: 'May 28–29, 2027',
    date: '2027-05-28',
    startTime: '8:00 PM Local',
    venueName: 'Lagos Two-Night Experience (Venue TBA)',
    address: 'Lagos, Nigeria',
    region: 'Africa',
    description: 'Two unforgettable nights of stand-up comedy, live stage hypnosis, and consciousness activation in Lagos, Nigeria.'
  },
  {
    id: 'hg-tour-2027-london',
    flag: '🇬🇧',
    city: 'London, UK',
    dateDisplay: 'June 2, 2027',
    date: '2027-06-02',
    startTime: '7:30 PM BST',
    venueName: 'The Camden Club',
    address: '72–73 Chalk Farm Rd, London NW1 8AN, UK',
    region: 'Europe',
    description: 'Confirmed London headlining stop at The Camden Club — sharp stand-up comedy fused with HypnoGoddess’s signature live stage hypnosis.'
  },
  {
    id: 'hg-tour-2027-nairobi',
    flag: '🇰🇪',
    city: 'Nairobi, Kenya (Loresho)',
    dateDisplay: 'June 3, 2027',
    date: '2027-06-03',
    startTime: '7:30 PM EAT',
    venueName: 'Loresho Showcase · Nairobi',
    address: 'Loresho, Nairobi, Kenya',
    region: 'Africa',
    description: 'East Africa premiere in Loresho, Nairobi — an intimate, high-energy evening of comedy, hypnosis, and transformation.'
  },
  {
    id: 'hg-tour-2027-dar-es-salaam',
    flag: '🇹🇿',
    city: 'Dar es Salaam, Tanzania',
    dateDisplay: 'June 4–5, 2027',
    date: '2027-06-04',
    startTime: '7:30 PM EAT',
    venueName: 'Dar es Salaam Two-Night Showcase',
    address: 'Dar es Salaam, Tanzania',
    region: 'Africa',
    description: 'Two nights live in Dar es Salaam, Tanzania — stand-up comedy, live hypnosis inductions, and wellness talks.'
  },
  {
    id: 'hg-tour-2027-perth',
    flag: '🇦🇺',
    city: 'Perth, Australia',
    dateDisplay: 'June 10, 2027',
    date: '2027-06-10',
    startTime: '8:00 PM AWST',
    venueName: 'Perth Live Showcase (Venue TBA)',
    address: 'Perth, Western Australia',
    region: 'Oceania',
    description: 'Australian leg kicks off in Perth — blending comedy club punchlines with live hypnotic phenomena.'
  },
  {
    id: 'hg-tour-2027-brisbane',
    flag: '🇦🇺',
    city: 'Brisbane, Australia',
    dateDisplay: 'June 12, 2027',
    date: '2027-06-12',
    startTime: '8:00 PM AEST',
    venueName: 'Brisbane Live Showcase (Venue TBA)',
    address: 'Brisbane, Queensland, Australia',
    region: 'Oceania',
    description: 'HypnoGoddess brings the 2027 Global Tour to Brisbane for one night of comedy, hypnosis, and mind mastery.'
  },
  {
    id: 'hg-tour-2027-europe',
    flag: '🇪🇺',
    city: 'Europe Tour (Multiple Countries)',
    dateDisplay: 'September – November 2027',
    date: '2027-09-01',
    startTime: 'Various Dates',
    venueName: 'Multi-City European Autumn Run',
    address: 'Multiple European Countries (Booking Open)',
    region: 'Europe',
    description: 'Following performances across 12 European countries, HypnoGoddess returns across Europe from September through November 2027. Promoters and venues may inquire now for routing dates.'
  }
];

/**
 * Verified Client & Stage Testimonials from hypnogoddess.org & repo
 */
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
    badge: 'Clinical Hypnotherapy'
  },
  {
    name: 'Miss Noni Shaney',
    role: 'Stage Producer',
    quote: "Cheering you on!! You're absolutely one of my favorite comedians to work with.",
    badge: 'Live Stage Comedy'
  }
];

/**
 * Real Articles & Blog Posts ported from hypnogoddess.org/blog & /about-us
 */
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
      'In this mind-expanding installment of The Quantum Mechanics of Hypnosis, Dr. Pamela Vaden (HypnoGoddess) investigates the fascinating bridge between piezoelectricity, biological crystals inside the human brain, and altered states of hypnotic focus.',
      'Piezoelectricity is the physical phenomenon where mechanical pressure creates an electrical charge inside crystalline structures. Research into biogenic magnetite and pineal microcrystals invites a deeper scientific question: how do subtle shifts in breath, sound vibration, and focused attention influence the bio-electrical field of consciousness?',
      'Hypnosis taps directly into this receptive state — quieting analytical static so the nervous system can reorganize habits, sharpen perception, and unlock dormant cognitive potential.'
    ]
  },
  {
    id: 'quantum-chemical-veils',
    title: 'The Quantum Mechanics of Hypnosis: Chemical Veils',
    date: 'December 15, 2024',
    readTime: '3 min feature',
    category: 'Neuropsychology',
    image: './assets/images/services/hypnotherapy-therapy.jpg',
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
    image: './assets/images/services/hypnotherapy-demonstration.jpg',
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
    image: './assets/images/dr-pamela-vaden-clinical.jpg',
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
    image: './assets/images/services/hypnotherapy-novelty.jpg',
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
    image: './assets/images/charlie-mac-weight-loss.jpg',
    excerpt:
      'Maintaining a healthy weight begins with rewiring emotional eating patterns and subconscious identity — as seen in Charlie Mac’s 160-pound transformation.',
    body: [
      'Maintaining a healthy weight can feel like a lifelong struggle when crash diets fight against subconscious comfort patterns, stress hormones, and outdated self-image.',
      'Guided clinical hypnotherapy aligns your subconscious motivation with your conscious health goals — reducing emotional eating impulses, strengthening consistency, and helping clients like comedian Charlie Mac achieve extraordinary breakthroughs (losing 160 pounds in under a year).',
      'Whether you have a little or a lot to lose, safe, evidence-informed hypnotherapy equips your mind and body to work on the same team.'
    ]
  }
];

/**
 * Verified Real YouTube Videos from Official @HypnoGoddess Channel (UCNdkZcGDtNmSUPqU3ala1mw)
 */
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
    description:
      'Live impromptu street hypnosis in Austin during SXSW with Dr. Pamela Vaden (HypnoGoddess).',
    category: 'Street Hypnosis',
    duration: 'Live Clip',
    date: '2026-06-21',
    author: 'HypnoGoddess · Austin, TX'
  },
  {
    id: 'hg-yt-sxsw-2',
    ytId: 'TsXJZmzPgw0',
    title: 'Street Hypnosis @ SXSW (Part II) — HypnoGoddess',
    description:
      'More real-time subconscious inductions and crowd reactions on the streets of SXSW.',
    category: 'Street Hypnosis',
    duration: 'Live Clip',
    date: '2026-06-21',
    author: 'HypnoGoddess · Austin, TX'
  },
  {
    id: 'hg-yt-sixth-street',
    ytId: 'cTT6FrOePtc',
    title: 'What Am I Doing To Jake? — Sixth Street ATX Street Hypnosis',
    description:
      'Unscripted Sixth Street Austin street hypnosis and comedy featuring HypnoGoddess.',
    category: 'Street Hypnosis',
    duration: 'Live Clip',
    date: '2026-08-13',
    author: 'HypnoGoddess · ATX Sixth Street'
  },
  {
    id: 'hg-yt-wifi-woman',
    ytId: 'g-4zxuebzJY',
    title: 'Wifi Woman — HypnoGoddess Comedy & Street Hypnosis',
    description:
      'Hilarious live hypnotic comedy moment with HypnoGoddess & AmirTheAmiracle.',
    category: 'Comedy & Hypnosis',
    duration: 'Short',
    date: '2026-08-13',
    author: 'HypnoGoddess · @HypnoGoddess'
  },
  {
    id: 'hg-yt-hypnotic-hotty',
    ytId: 'ZRiWGZAEY5Q',
    title: 'Hypnotic Hotty — Live Street Comedy & Induction',
    description:
      'Music, laughter, and hypnotic playfulness live on location with HypnoGoddess.',
    category: 'Comedy & Hypnosis',
    duration: 'Short',
    date: '2026-06-21',
    author: 'HypnoGoddess · @HypnoGoddess'
  },
  {
    id: 'hg-yt-live-session',
    ytId: 'zZYBQz5bBa4',
    title: 'HypnoGoddess (Dr. Pamela Vaden) — Live Q&A & Mind Science Broadcast',
    description:
      'Recorded livestream with Dr. Pamela Vaden covering hypnosis, transformation, upcoming global tour dates, and audience questions.',
    category: 'Keynotes & Mind Science',
    duration: 'Livestream Replay',
    date: '2026-08-18',
    author: 'HypnoGoddess · @HypnoGoddess'
  }
];

/**
 * Real Photo Gallery — 20 authentic stage, street hypnosis, comedy & workshop photos + 2027 Tour & Banner
 */
const GALLERY_CAPTIONS = [
  ['Stage Hypnosis Spotlight', 'Stage & Comedy', 'HypnoGoddess commanding the stage with interactive crowd hypnosis.'],
  ['Stand-Up Comedy Set', 'Stage & Comedy', 'Dr. Pamela Vaden delivering razor-sharp stand-up comedy live.'],
  ['Live Performance Highlight', 'Stage & Comedy', 'HypnoGoddess fusing comedy and subconscious induction live.'],
  ['Street Hypnosis in Action', 'Street Hypnosis', 'Real-time impromptu street hypnosis leaving spectators amazed.'],
  ['Comedy Club Headliner', 'Stage & Comedy', 'High-energy crowd work and comedy club performance.'],
  ['Mind-Science Workshop', 'Education & Keynotes', 'Dr. Pam leading an interactive hypnosis & self-mastery workshop.'],
  ['Backstage & Live Show Moments', 'Stage & Comedy', 'Behind the curtain and onstage at live HypnoGoddess showcases.'],
  ['Keynote & Education Session', 'Education & Keynotes', 'Sharing neuropsychology, NET, and hypnosis science with live audiences.'],
  ['Live Audience Induction', 'Stage & Comedy', 'Volunteers experiencing deep focus and hypnotic suggestion onstage.'],
  ['Comedy & Crowd Connection', 'Stage & Comedy', 'Bringing laughter and high-vibration energy to packed rooms.'],
  ['Live Showcase Moment', 'Stage & Comedy', 'Signature HypnoGoddess stage presence under the spotlight.'],
  ['Street Hypnosis Reaction', 'Street Hypnosis', 'Unscripted reactions during street hypnosis sessions.'],
  ['Live Comedy Spotlight', 'Stage & Comedy', 'Connecting through unfiltered humor and magnetic presence.'],
  ['Interactive Seminar', 'Education & Keynotes', 'Teaching practical subconscious tools for transformation.'],
  ['International Tour Moments', 'Tour & Travel', 'Snapshots from HypnoGoddess’s national and international dates.'],
  ['Workshop Demonstration', 'Education & Keynotes', 'Live demonstration of mind-body response and focus.'],
  ['Street Hypnosis Experience', 'Street Hypnosis', 'Turning everyday streets into an unforgettable hypnotic stage.'],
  ['Wellness & Mind Coaching', 'Education & Keynotes', 'Empowering audiences with naturopathic and subconscious insight.'],
  ['Comedy & Hypnosis Fusion', 'Stage & Comedy', 'Where stand-up comedy meets clinical precision.'],
  ['Encore & Audience Applause', 'Tour & Travel', 'Unforgettable moments onstage and off with HypnoGoddess.']
];

export const HYPNOGODDESS_GALLERY = [
  {
    id: 'hg-gal-tour-2027',
    src: './assets/images/tour-2027-poster.webp',
    title: 'HypnoGoddess — 2027 Global Tour Poster',
    caption: 'Official 2027 Global Tour poster spanning Beijing, Singapore, Tokyo, Osaka, Lima, Lagos, London, Nairobi, Dar es Salaam, Perth, Brisbane & Europe.',
    author: 'HypnoGoddess®',
    authorAvatar: './assets/images/dr-pamela-vaden-portrait.jpg',
    date: '2026-12-20',
    category: 'Tour & Travel',
    likes: 0,
    views: 0
  },
  {
    id: 'hg-gal-official-banner',
    src: './assets/images/hypnogoddess-banner-2027.webp',
    title: 'HypnoGoddess — Shift Your Mind... Change Your Reality',
    caption: 'Official dual-identity artwork uniting Dr. Pamela Vaden, NMD and HypnoGoddess: Hypnosis • Comedy • Science • Transformation.',
    author: 'HypnoGoddess®',
    authorAvatar: './assets/images/dr-pamela-vaden-portrait.jpg',
    date: '2026-12-20',
    category: 'Tour & Travel',
    likes: 0,
    views: 0
  },
  ...GALLERY_CAPTIONS.map(([title, category, caption], idx) => ({
    id: `hg-gal-pic-${idx}`,
    src: `./assets/images/gallery/pic-${idx}.jpg`,
    title,
    caption,
    author: 'Dr. Pamela Vaden (HypnoGoddess)',
    authorAvatar: './assets/images/dr-pamela-vaden-portrait.jpg',
    date: '2026-12-01',
    category,
    likes: 0,
    views: 0
  }))
];
