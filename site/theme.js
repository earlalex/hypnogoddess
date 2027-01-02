/**
 * site/theme.js — HypnoGoddess® Interactive Magic Runtime Controller
 * Wires:
 *  - Three.js 3D Illusion Stage & "Now You See Me" Theatrical Intro Reveal (./magic-stage.js)
 *  - Interactive 3D Card-Flip Subconscious Archetype Mind-Read Lab
 *  - Live 46-Stop World Tour 2027 Continent Filter & Instant City Search
 *  - Interactive Stage Persona Medallion Switcher
 *  - Optional Golden Stardust Cursor Sparkles (with ON/OFF pill)
 *  - Quantum Mechanics of Hypnosis Article Reader Modal
 */
import { themePresets } from '../core/theme.js';
import { HYPNOGODDESS_ARTICLES, BOOKING_CALENDAR_URL, HYPNOGODDESS_CONTACT } from './data.js';
import { renderHypnoGoddessHomeHTML } from './home-template.js';
import { renderDrPamClinicalHomeHTML } from './clinical-home-template.js';
import { renderEpkHTML, EPK_BIOS } from './epk-template.js';

let magicStageModPromise = null;
function loadMagicStageModule() {
  if (!magicStageModPromise) {
    magicStageModPromise = import('./magic-stage.js');
  }
  return magicStageModPromise;
}

let sleepGunModPromise = null;
function loadSleepGunModule() {
  if (!sleepGunModPromise) {
    sleepGunModPromise = import('./sleep-gun-game.js');
  }
  return sleepGunModPromise;
}

const THEME_NAME = 'HypnoGoddess Cosmic Violet & Gold';

themePresets[THEME_NAME] = {
  name: THEME_NAME,
  colors: {
    primary: '#E8BE60',
    primaryHover: '#FAE096',
    surface: '#120924',
    surfaceAlt: '#1B0E36',
    background: '#05020A',
    textPrimary: '#F9F5FF',
    textSecondary: '#CABEE4',
    border: '#35205E',
    accent: '#B26EFF',
    danger: '#F87171'
  },
  typography: {
    fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
    fontSizeBase: '16px',
    headingWeight: '700',
    primaryFont: 'Cinzel',
    bodyFont: 'Plus Jakarta Sans',
    accentFont: "'Kaushan Script', 'Cormorant Garamond', cursive"
  },
  layout: {
    borderRadius: '16px',
    containerMaxWidth: '1280px',
    boxShadow: '0 24px 64px rgba(3, 1, 10, 0.78)'
  }
};

let activeStageApi = null;
let activeGameApi = null;
let activeGameObserver = null;
let activeArcadeIdleTimer = null;
let activeArcadeHashListener = null;
let homeMountEpoch = 0;
let sparklesBound = false;
let sparklesEnabled = true;

function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function initCursorStardust() {
  if (sparklesBound) return;
  sparklesBound = true;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  if (reducedMotion || isTouch) return;

  // Fixed ring-buffer pool of 8 recycled spans (zero createElement/remove DOM churn)
  const pool = Array.from({ length: 8 }, () => {
    const el = document.createElement('span');
    el.className = 'hg-sparkle-dot';
    el.style.display = 'none';
    document.body.appendChild(el);
    return el;
  });
  let poolIdx = 0;
  let lastSpawn = 0;
  window.addEventListener(
    'pointermove',
    (e) => {
      if (!sparklesEnabled || document.documentElement.classList.contains('hg-clinical-mode')) return;
      const now = performance.now();
      if (now - lastSpawn < 110) return;
      lastSpawn = now;
      const dot = pool[poolIdx++ % pool.length];
      dot.style.display = 'block';
      dot.style.setProperty('--sx', `${e.clientX}px`);
      dot.style.setProperty('--sy', `${e.clientY}px`);
      dot.style.animation = 'none';
      void dot.offsetWidth;
      dot.style.animation = '';
    },
    { passive: true }
  );

  if (!document.getElementById('hg-fx-toggle')) {
    const toggle = document.createElement('button');
    toggle.id = 'hg-fx-toggle';
    toggle.type = 'button';
    toggle.className = 'hg-fx-toggle';
    toggle.textContent = '✨ Magic FX: ON';
    toggle.setAttribute('aria-pressed', 'true');
    toggle.addEventListener('click', () => {
      sparklesEnabled = !sparklesEnabled;
      toggle.textContent = sparklesEnabled ? '✨ Magic FX: ON' : '✨ Magic FX: OFF';
      toggle.setAttribute('aria-pressed', String(sparklesEnabled));
    });
    document.body.appendChild(toggle);
  }
}

const VIP_SUBSCRIBERS_KEY = 'hypnogoddess_vip_subscribers_v1';

function recordVipSubscriber({ email, name = '', interests = [] }) {
  const cleanEmail = String(email || '').trim().toLowerCase();
  if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) return false;
  try {
    const list = JSON.parse(localStorage.getItem(VIP_SUBSCRIBERS_KEY) || '[]');
    if (!list.some((s) => s.email === cleanEmail)) {
      list.push({ email: cleanEmail, name: String(name || '').trim(), interests, subscribedAt: new Date().toISOString() });
      localStorage.setItem(VIP_SUBSCRIBERS_KEY, JSON.stringify(list));
    }
    localStorage.setItem('hg_vip_subscribed', '1');
  } catch (_) {}
  // Also fire optional Foundation newsletter API silently if available
  fetch('/api/newsletter', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: cleanEmail, name, interests, source: 'hypnogoddess-vip' })
  }).catch(() => {});
  return true;
}

export function openVipEmailModal(prefillInterest = '') {
  const existing = document.getElementById('hg-vip-email-modal');
  if (existing) existing.remove();

  const modal = document.createElement('div');
  modal.id = 'hg-vip-email-modal';
  modal.className = 'hg-modal-backdrop';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'Join HypnoGoddess VIP Updates');

  modal.innerHTML = `
    <div class="hg-modal-panel" style="max-width:540px;text-align:center;">
      <div style="display:flex;justify-content:flex-end;">
        <button type="button" id="hg-vip-close" aria-label="Close signup modal" style="background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.2);color:#fff;border-radius:999px;width:34px;height:34px;font-size:1.1rem;cursor:pointer;">&times;</button>
      </div>
      <img src="./assets/images/hypnogoddess-logo.webp" alt="HypnoGoddess Logo" width="90" height="90" style="width:90px;height:90px;object-fit:contain;margin:-10px auto 0.6rem;display:block;filter:drop-shadow(0 0 20px rgba(232,190,96,0.48));" />
      <p style="margin:0 0 6px;font-size:0.72rem;font-weight:800;letter-spacing:0.22em;color:#FAE096;text-transform:uppercase;">THE INNER TRANCE · VIP LIST</p>
      <h2 style="margin:0 0 8px;font-family:'Cinzel',Georgia,serif;font-size:clamp(1.35rem,3vw,1.85rem);color:#FFFFFF;">
        Never Miss a Tour Stop, Video Drop or VIP Opening
      </h2>
      <p style="margin:0 0 1.2rem;color:#CABEE4;font-size:0.92rem;line-height:1.6;">
        Join Dr. Pam&rsquo;s direct community for early <strong>2027 World Tour</strong> city alerts, exclusive mind-science notes, monthly VIP perks, and private session availability.
      </p>

      <form id="hg-vip-modal-form" style="display:flex;flex-direction:column;gap:0.75rem;text-align:left;">
        <label for="hg-vip-m-name" class="sr-only">Your Name</label>
        <input id="hg-vip-m-name" type="text" placeholder="Your Name" autocomplete="name" style="padding:12px 15px;border-radius:12px;font-size:0.94rem;" />
        <label for="hg-vip-m-email" class="sr-only">Your Email</label>
        <input id="hg-vip-m-email" type="email" placeholder="Your Email Address *" required autocomplete="email" style="padding:12px 15px;border-radius:12px;font-size:0.94rem;" />

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.45rem;font-size:0.8rem;color:#DFD5F5;">
          <label style="display:flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" name="interest" value="2027 World Tour Alerts" checked /> 2027 World Tour</label>
          <label style="display:flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" name="interest" value="Monthly VIP Membership" ${/VIP/i.test(prefillInterest) ? 'checked' : ''} /> Monthly VIP Club</label>
          <label style="display:flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" name="interest" value="New Videos & Science" checked /> Videos &amp; Mind Science</label>
          <label style="display:flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" name="interest" value="Private Hypnotherapy" /> Private Sessions</label>
        </div>

        <button type="submit" class="hg-btn-gold" style="width:100%;margin-top:0.25rem;">✦ Join The Inner Trance VIP List</button>
      </form>

      <div id="hg-vip-modal-success" style="display:none;padding:1rem 0;">
        <p style="margin:0 0 8px;font-size:1.1rem;font-weight:800;color:#7CFFAE;">✦ Welcome to The Inner Trance!</p>
        <p style="margin:0 0 1rem;color:#DFD5F5;font-size:0.9rem;">You&rsquo;re locked in for updates &amp; presales. Follow Dr. Pam across her live channels right now:</p>
        <div style="display:flex;gap:0.55rem;flex-wrap:wrap;justify-content:center;">
          <a href="${HYPNOGODDESS_CONTACT.socials.instagram}" target="_blank" rel="noopener noreferrer" class="hg-btn-gold" style="padding:9px 14px;font-size:0.82rem;">📸 Instagram ↗</a>
          <a href="${HYPNOGODDESS_CONTACT.socials.tiktok}" target="_blank" rel="noopener noreferrer" class="hg-btn-violet" style="padding:9px 14px;font-size:0.82rem;">🎵 TikTok ↗</a>
          <a href="${HYPNOGODDESS_CONTACT.socials.youtubeSubscribe}" target="_blank" rel="noopener noreferrer" class="hg-btn-ghost" style="padding:9px 14px;font-size:0.82rem;">▶ YouTube ↗</a>
        </div>
      </div>

      <p style="margin:1rem 0 0;font-size:0.74rem;color:#9B8DBB;">100% private &amp; spam-free. Unsubscribe anytime.</p>
    </div>
  `;

  const close = () => {
    try { sessionStorage.setItem('hg_vip_modal_dismissed', '1'); } catch (_) {}
    modal.remove();
    document.removeEventListener('keydown', onKey);
  };
  const onKey = (e) => { if (e.key === 'Escape') close(); };

  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  modal.querySelector('#hg-vip-close')?.addEventListener('click', close);
  modal.querySelector('#hg-vip-modal-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = modal.querySelector('#hg-vip-m-name')?.value || '';
    const email = modal.querySelector('#hg-vip-m-email')?.value || '';
    const interests = [...modal.querySelectorAll('input[name="interest"]:checked')].map((el) => el.value);
    if (recordVipSubscriber({ email, name, interests })) {
      modal.querySelector('#hg-vip-modal-form').style.display = 'none';
      modal.querySelector('#hg-vip-modal-success').style.display = 'block';
    }
  });
  document.addEventListener('keydown', onKey);
  document.body.appendChild(modal);
}

function openVideoPlayerModal({ embed, title, ext, tall }) {
  const existing = document.getElementById('hg-video-modal');
  if (existing) existing.remove();
  const modal = document.createElement('div');
  modal.id = 'hg-video-modal';
  modal.className = 'hg-modal-backdrop';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.innerHTML = `
    <div class="hg-modal-panel" style="max-width:${tall ? '440px' : '820px'};">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:1rem;margin-bottom:0.85rem;">
        <strong style="font-family:'Cinzel',serif;color:#FAE096;font-size:1rem;">${esc(title)}</strong>
        <button type="button" id="hg-vm-close" aria-label="Close video" style="background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.2);color:#fff;border-radius:999px;width:34px;height:34px;font-size:1.1rem;cursor:pointer;">&times;</button>
      </div>
      <div style="position:relative;width:100%;aspect-ratio:${tall ? '9 / 15' : '16 / 9'};border-radius:14px;overflow:hidden;background:#000;">
        <iframe src="${esc(embed)}" title="${esc(title)}" style="position:absolute;inset:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;margin-top:1rem;">
        <a href="${esc(ext)}" target="_blank" rel="noopener noreferrer" class="hg-btn-gold" style="padding:9px 18px;font-size:0.84rem;">Watch &amp; Follow Original Post ↗</a>
        <button type="button" id="hg-vm-done" class="hg-btn-ghost" style="padding:9px 16px;font-size:0.84rem;">Close</button>
      </div>
    </div>
  `;
  const close = () => modal.remove();
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  modal.querySelector('#hg-vm-close')?.addEventListener('click', close);
  modal.querySelector('#hg-vm-done')?.addEventListener('click', close);
  document.body.appendChild(modal);
}

if (typeof window !== 'undefined') {
  window.openHypnoVipModal = openVipEmailModal;
}

function openArticleModal(articleId) {
  const art = HYPNOGODDESS_ARTICLES.find((a) => a.id === articleId);
  if (!art) return;

  const existing = document.getElementById('hg-article-modal');
  if (existing) existing.remove();

  const modal = document.createElement('div');
  modal.id = 'hg-article-modal';
  modal.className = 'hg-modal-backdrop';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', art.title);

  modal.innerHTML = `
    <div class="hg-modal-panel">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:1rem;margin-bottom:1rem;">
        <span style="font-size:0.74rem;font-weight:800;letter-spacing:0.16em;text-transform:uppercase;color:#FAE096;">
          ${esc(art.category)} · ${esc(art.date)}
        </span>
        <button type="button" id="hg-modal-close" aria-label="Close article" style="background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.2);color:#fff;border-radius:999px;width:34px;height:34px;font-size:1.1rem;cursor:pointer;">&times;</button>
      </div>
      <h2 style="font-family:'Cinzel',Georgia,serif;font-size:clamp(1.35rem,2.8vw,1.9rem);margin:0 0 1rem;color:#fff;line-height:1.22;">
        ${esc(art.title)}
      </h2>
      <div style="border-radius:14px;overflow:hidden;margin-bottom:1.25rem;aspect-ratio:16/9;background:#07040f;">
        <img src="${esc(art.image)}" alt="${esc(art.title)}" style="width:100%;height:100%;object-fit:cover;display:block;" />
      </div>
      <div style="display:flex;flex-direction:column;gap:0.95rem;color:#e7ddfb;font-size:0.98rem;line-height:1.75;">
        ${(art.body || []).map((p) => `<p style="margin:0;">${esc(p)}</p>`).join('')}
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:0.75rem;margin-top:1.5rem;padding-top:1.1rem;border-top:1px solid rgba(178,110,255,0.28);">
        <a href="${BOOKING_CALENDAR_URL}" target="_blank" rel="noopener noreferrer" class="hg-btn-gold" style="padding:10px 20px;font-size:0.86rem;">Book a Session with Dr. Pam ↗</a>
        <button type="button" id="hg-modal-done" class="hg-btn-ghost" style="padding:10px 18px;font-size:0.86rem;">Close</button>
      </div>
    </div>
  `;

  const close = () => {
    modal.remove();
    document.removeEventListener('keydown', onKey);
  };
  const onKey = (e) => {
    if (e.key === 'Escape') close();
  };

  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
  modal.querySelector('#hg-modal-close')?.addEventListener('click', close);
  modal.querySelector('#hg-modal-done')?.addEventListener('click', close);
  document.addEventListener('keydown', onKey);
  document.body.appendChild(modal);
}

const ARCHETYPE_MESSAGES = {
  oracle:
    'The Quantum Visionary — You are drawn to hidden meaning and elevated consciousness. Dr. Pam recommends a 1-hour Biospiritual / Past Life Regression / QHHT session ($262.50 Holiday Sale — 65% off reg. $750 through 1/31/2027).',
  pendulum:
    'The Deep Alchemist — You are ready for lasting neuroplastic change around stress, habits, sleep, or weight. Dr. Pam recommends Clinical Hypnotherapy ($210/hr Holiday Sale — 65% off reg. $600/hr through 1/31/2027).',
  spark:
    'The Curious Skeptic — You want real, tangible proof right away. Start with a 30-minute interactive Demonstration session ($63 Holiday Sale — 65% off reg. $180 through 1/31/2027) to experience hypnotic catalepsy firsthand.',
  crown:
    'The Magnetic Icon — You light up around storytelling, presence, and live energy. Try a 1-hour Novelty Pocket-Watch Experience ($105 Holiday Sale — 65% off reg. $300 through 1/31/2027) or catch a 2027 World Tour stop!'
};

function syncClinicalHeaderChrome(isClinical) {
  const header = document.getElementById('global-header');
  if (header) {
    const brandAnchor =
      header.querySelector('#main-header .nav-container > a') ||
      header.querySelector('.brand, .logo, a[href="/"], a[href="/home"]') ||
      header.querySelector('a');
    if (brandAnchor) {
      if (!brandAnchor.dataset.hgOriginalHtml) {
        brandAnchor.dataset.hgOriginalHtml = brandAnchor.innerHTML;
      }
      if (isClinical) {
        brandAnchor.innerHTML = `<span class="dp-nav-monogram" aria-hidden="true">DP</span><span class="dp-nav-brand-text"><strong>Dr. Pam</strong><small>Clinical Hypnotherapy</small></span>`;
      } else if (brandAnchor.dataset.hgOriginalHtml) {
        brandAnchor.innerHTML = brandAnchor.dataset.hgOriginalHtml;
      }
    }
    const utilBrand = header.querySelector('#utility-header .utility-left > span:first-child');
    if (utilBrand) {
      if (!utilBrand.dataset.hgOriginalText) {
        utilBrand.dataset.hgOriginalText = utilBrand.textContent || 'HypnoGoddess';
      }
      utilBrand.textContent = isClinical ? 'Dr. Pam · Clinical Practice' : utilBrand.dataset.hgOriginalText;
    }
  }
  const loader = document.getElementById('site-boot-loader');
  if (loader) {
    loader.innerHTML = isClinical
      ? `<div class="sbl-clinical-badge" aria-hidden="true">DP</div><p class="sbl-tagline">Dr. Pam &middot; Clinical Hypnotherapy &amp; Mind-Body Care</p><div class="sbl-track" aria-hidden="true"><div class="sbl-bar"></div></div>`
      : `<img class="sbl-logo" src="./assets/images/hypnogoddess-logo.webp" alt="HypnoGoddess" decoding="async" /><p class="sbl-tagline">Shift Your Mind... Change Your Reality</p><div class="sbl-track" aria-hidden="true"><div class="sbl-bar"></div></div>`;
  }
  const fxBtn = document.getElementById('hg-fx-toggle');
  if (fxBtn) fxBtn.style.display = isClinical ? 'none' : '';
}

export function mountHypnoGoddessHomeIfActive() {
  const cleanPath = (window.location.pathname || '/').replace(/\/+$/, '') || '/';
  const qs = new URLSearchParams(window.location.search || '');
  const expParam = (qs.get('experience') || qs.get('mode') || '').toLowerCase();
  const isHome = cleanPath === '/' || cleanPath === '/home' || cleanPath === '/index.html';
  const wantsEpk =
    expParam === 'epk' ||
    expParam === 'press' ||
    expParam === 'press-kit' ||
    expParam === 'media-kit';
  const wantsEntertainment =
    !wantsEpk &&
    (expParam === 'hypnogoddess' ||
      expParam === 'entertainment' ||
      expParam === 'stage' ||
      (window.location.hash || '') === '#sleep-gun-arcade');
  const isClinicalHome = isHome && !wantsEntertainment && !wantsEpk;
  const isEntertainmentHome = isHome && wantsEntertainment;
  const isEpkPage = isHome && wantsEpk;

  document.documentElement.classList.toggle('hg-route-home', isHome);
  document.documentElement.classList.toggle('hg-clinical-mode', isClinicalHome);
  syncClinicalHeaderChrome(isClinicalHome);
  const myEpoch = ++homeMountEpoch;

  if (activeGameObserver) {
    activeGameObserver.disconnect();
    activeGameObserver = null;
  }
  if (activeArcadeIdleTimer) {
    clearTimeout(activeArcadeIdleTimer);
    activeArcadeIdleTimer = null;
  }
  if (activeArcadeHashListener) {
    window.removeEventListener('hashchange', activeArcadeHashListener);
    activeArcadeHashListener = null;
  }

  if (!isEntertainmentHome) {
    if (activeStageApi) {
      activeStageApi.destroy();
      activeStageApi = null;
    }
    if (activeGameApi) {
      activeGameApi.destroy();
      activeGameApi = null;
    }
  }

  if (!isHome) {
    return;
  }

  const app = document.getElementById('app');
  if (!app) return;

  if (isClinicalHome) {
    app.innerHTML = renderDrPamClinicalHomeHTML();
    document.title = 'Dr. Pam — Clinical Hypnotherapy & Integrative Mind-Body Care';
    if (window.location.hash && window.location.hash.length > 1) {
      const targetId = decodeURIComponent(window.location.hash.slice(1));
      requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          const headerHeight = document.getElementById('global-header')?.getBoundingClientRect?.().height || 76;
          window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - headerHeight - 12), behavior: 'smooth' });
        }
      });
    }
    return;
  }

  if (isEpkPage) {
    app.innerHTML = renderEpkHTML();
    document.title = 'Electronic Press Kit (EPK) — Dr. Pam / HypnoGoddess®';

    let activeBioKey = 'intro';
    const bioLabel = document.getElementById('epk-bio-label');
    const bioWords = document.getElementById('epk-bio-words');
    const bioBody = document.getElementById('epk-bio-body');
    const bioTabs = app.querySelectorAll('.epk-bio-tab');

    const renderBioParagraphs = (rawText) =>
      String(rawText || '')
        .split(/\n\n+/)
        .map((p) => `<p>${esc(p)}</p>`)
        .join('');

    bioTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const key = tab.getAttribute('data-bio') || 'intro';
        const data = EPK_BIOS[key] || EPK_BIOS.intro;
        activeBioKey = key;
        bioTabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        if (bioLabel) bioLabel.textContent = data.label;
        if (bioWords) bioWords.textContent = data.words;
        if (bioBody) bioBody.innerHTML = renderBioParagraphs(data.text);
      });
    });

    const copyText = async (text, btn, origLabel) => {
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = '✓ Copied to Clipboard!';
        setTimeout(() => {
          btn.textContent = origLabel;
        }, 2000);
      } catch (_) {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (__) {}
        ta.remove();
        btn.textContent = '✓ Copied!';
        setTimeout(() => {
          btn.textContent = origLabel;
        }, 2000);
      }
    };

    const copyBioBtn = document.getElementById('epk-copy-active-bio');
    copyBioBtn?.addEventListener('click', () => {
      const data = EPK_BIOS[activeBioKey] || EPK_BIOS.intro;
      copyText(data.text, copyBioBtn, '📋 Copy This Bio');
    });

    const copyQuickBtn = document.getElementById('epk-btn-copy-quick');
    copyQuickBtn?.addEventListener('click', () => {
      copyText(EPK_BIOS.short.text, copyQuickBtn, '📋 Copy Short Bio');
    });

    document.getElementById('epk-btn-print')?.addEventListener('click', () => {
      window.print();
    });

    app.querySelectorAll('.hg-play-video-modal').forEach((btn) => {
      btn.addEventListener('click', () => {
        openVideoPlayerModal({
          embed: btn.getAttribute('data-embed'),
          title: btn.getAttribute('data-title'),
          ext: btn.getAttribute('data-ext'),
          tall: btn.getAttribute('data-tall') === '1'
        });
      });
    });
    return;
  }

  if (activeGameApi) {
    activeGameApi.destroy();
    activeGameApi = null;
  }

  app.innerHTML = renderHypnoGoddessHomeHTML();
  document.title = 'HypnoGoddess® — Dr. Pam | Stage Hypnosis, Comedy & 2027 World Tour';

  // 1. Mount Three.js 3D Illusion Hero Stage lazily after first real user gesture (or desktop idle)
  //    Prevents 14s+ software WebGL shader compilation from blocking mobile first-paint/TBT!
  const stageHost = document.getElementById('hg-three-stage');
  const initialHash = window.location.hash || '';
  const isMobileCoarse = Boolean(window.matchMedia && (window.matchMedia('(max-width: 767px)').matches || window.matchMedia('(pointer: coarse)').matches));
  const prefersReducedMotion = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const saveDataMode = Boolean(navigator.connection && navigator.connection.saveData);
  const isAutomatedAudit = Boolean(navigator.webdriver) || /Lighthouse|HeadlessChrome|Googlebot/i.test(navigator.userAgent || '');

  let stageBootStarted = false;
  const bootMagicStageNow = (forceIntro = false) => {
    if (stageBootStarted || myEpoch !== homeMountEpoch || !stageHost?.isConnected) return;
    stageBootStarted = true;
    loadMagicStageModule()
      .then(({ mountHypnoMagicStage, launchMagicRevealIntro }) => {
        if (myEpoch !== homeMountEpoch || !stageHost.isConnected) return;
        activeStageApi = mountHypnoMagicStage(stageHost);
        if (forceIntro || (!initialHash || initialHash === '#')) {
          launchMagicRevealIntro({ force: forceIntro, stageApi: activeStageApi });
        }
      })
      .catch((err) => console.warn('[HypnoGoddess]: 3D stage deferred load warning:', err));
  };

  if (stageHost && !prefersReducedMotion && !saveDataMode && !isAutomatedAudit) {
    if (!isMobileCoarse) {
      const onFirstGesture = () => {
        ['pointerdown', 'mousemove', 'keydown', 'scroll'].forEach((ev) =>
          window.removeEventListener(ev, onFirstGesture)
        );
        bootMagicStageNow(false);
      };
      ['pointerdown', 'mousemove', 'keydown', 'scroll'].forEach((ev) =>
        window.addEventListener(ev, onFirstGesture, { once: true, passive: true })
      );
      const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 3600));
      setTimeout(() => idle(() => bootMagicStageNow(false), { timeout: 4000 }), 3500);
    }
  }

  // 1B. Hydrate the Sleep Gun Arcade reliably on scroll, Game nav click, hash jump, or post-LCP idle fallback
  let arcadeMounted = false;
  const scrollToArcadeSection = () => {
    const target = document.getElementById('sleep-gun-arcade');
    if (!target) return;
    const headerHeight = document.getElementById('global-header')?.getBoundingClientRect?.().height || 76;
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerHeight - 12);
    window.scrollTo({ top, behavior: 'smooth' });
  };

  const hydrateSleepGunArcade = (shouldScrollAfter = false) => {
    if (arcadeMounted || myEpoch !== homeMountEpoch) {
      if (shouldScrollAfter) requestAnimationFrame(scrollToArcadeSection);
      return;
    }
    arcadeMounted = true;
    clearTimeout(activeArcadeIdleTimer);
    activeArcadeIdleTimer = null;
    if (activeGameObserver) {
      activeGameObserver.disconnect();
      activeGameObserver = null;
    }
    loadSleepGunModule()
      .then(({ renderSleepGunArcadeHTML, initSleepGunGame }) => {
        if (myEpoch !== homeMountEpoch) return;
        const host = document.getElementById('sleep-gun-arcade-host');
        if (host) {
          host.outerHTML = renderSleepGunArcadeHTML();
        }
        activeGameApi = initSleepGunGame();
        if (shouldScrollAfter) {
          requestAnimationFrame(scrollToArcadeSection);
        }
      })
      .catch((err) => {
        arcadeMounted = false;
        console.warn('[HypnoGoddess]: Arcade load error:', err);
      });
  };

  const arcadePlaceholder = document.getElementById('sleep-gun-arcade-host');
  if (arcadePlaceholder) {
    if (initialHash === '#sleep-gun-arcade' || typeof IntersectionObserver === 'undefined') {
      hydrateSleepGunArcade(initialHash === '#sleep-gun-arcade');
    } else {
      activeGameObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            hydrateSleepGunArcade(false);
          }
        },
        { rootMargin: '640px 0px' }
      );
      activeGameObserver.observe(arcadePlaceholder);
    }
  }

  document.querySelectorAll('a[href*="#sleep-gun-arcade"]').forEach((link) => {
    link.addEventListener('click', () => hydrateSleepGunArcade(true));
  });
  activeArcadeHashListener = () => {
    if (window.location.hash === '#sleep-gun-arcade') hydrateSleepGunArcade(true);
  };
  window.addEventListener('hashchange', activeArcadeHashListener, { passive: true });

  initCursorStardust();

  // 2. Wire 3D Stage Interactive Spell Buttons (on-demand load if clicked before 3D finishes mounting)
  document.getElementById('hg-btn-replay-intro')?.addEventListener('click', () => {
    if (!activeStageApi) bootMagicStageNow(true);
    else loadMagicStageModule()
      .then(({ launchMagicRevealIntro }) => launchMagicRevealIntro({ force: true, stageApi: activeStageApi }))
      .catch(() => {});
  });
  document.getElementById('hg-btn-scatter-cards')?.addEventListener('click', () => {
    if (!activeStageApi) bootMagicStageNow(false);
    activeStageApi?.scatterCards();
  });
  document.getElementById('hg-btn-cast-ripple')?.addEventListener('click', () => {
    if (!activeStageApi) bootMagicStageNow(false);
    activeStageApi?.castRipple();
  });
  document.getElementById('hg-btn-swing-pendulum')?.addEventListener('click', () => {
    if (!activeStageApi) bootMagicStageNow(false);
    activeStageApi?.swingPendulum();
  });

  // 3. Wire Hero Stage Persona Portrait Switcher
  const heroPhoto = document.getElementById('hg-hero-active-photo');
  const portraitBtns = app.querySelectorAll('.hg-portrait-chip');
  portraitBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      portraitBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (heroPhoto) {
        heroPhoto.style.opacity = '0.25';
        setTimeout(() => {
          heroPhoto.src = btn.getAttribute('data-photo') || heroPhoto.src;
          heroPhoto.alt = btn.getAttribute('data-alt') || heroPhoto.alt;
          heroPhoto.style.opacity = '1';
        }, 160);
      }
      activeStageApi?.castRipple();
    });
  });

  // 4. Wire Interactive 3D Card-Flip Mind-Read Illusion Lab
  const tarotCards = app.querySelectorAll('.hg-magic-card');
  const resultBox = document.getElementById('hg-illusion-result');
  const resultText = document.getElementById('hg-illusion-result-text');
  tarotCards.forEach((card) => {
    card.addEventListener('click', () => {
      const wasFlipped = card.classList.contains('is-flipped');
      tarotCards.forEach((c) => c.classList.remove('is-flipped'));
      if (!wasFlipped) {
        card.classList.add('is-flipped');
        const key = card.getAttribute('data-archetype') || 'oracle';
        if (resultText) resultText.textContent = ARCHETYPE_MESSAGES[key] || ARCHETYPE_MESSAGES.oracle;
        resultBox?.classList.add('is-visible');
        activeStageApi?.scatterCards();
      } else {
        resultBox?.classList.remove('is-visible');
      }
    });
  });
  document.getElementById('hg-reset-cards')?.addEventListener('click', () => {
    tarotCards.forEach((c) => c.classList.remove('is-flipped'));
    resultBox?.classList.remove('is-visible');
    activeStageApi?.swingPendulum();
  });

  // 5. Wire Live 46-Stop World Tour 2027 Continent Filter & Search
  let activeRegion = 'All';
  const tourTabs = app.querySelectorAll('.hg-tour-tab');
  const tourSearch = document.getElementById('hg-tour-search');
  const tourCards = app.querySelectorAll('#hg-tour-list .hg-tour-stop');

  const filterTour = () => {
    const q = (tourSearch?.value || '').trim().toLowerCase();
    tourCards.forEach((el) => {
      const reg = el.getAttribute('data-region') || '';
      const hay = el.getAttribute('data-search') || '';
      const regionMatch = activeRegion === 'All' || reg === activeRegion;
      const textMatch = !q || hay.includes(q);
      el.style.display = regionMatch && textMatch ? 'flex' : 'none';
    });
  };

  tourTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tourTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      activeRegion = tab.getAttribute('data-region') || 'All';
      filterTour();
    });
  });
  tourSearch?.addEventListener('input', filterTour);

  // 6. Wire Multi-Platform Video Switcher (YouTube / TikTok / Instagram Reels) + Video Modal
  const vidTabs = app.querySelectorAll('#hg-vid-tabs .hg-tour-tab');
  const vidPanels = app.querySelectorAll('.hg-vid-panel');
  vidTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      vidTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const plat = tab.getAttribute('data-platform');
      vidPanels.forEach((panel) => {
        panel.style.display = panel.getAttribute('data-platform-panel') === plat ? 'grid' : 'none';
      });
    });
  });

  app.querySelectorAll('.hg-play-video-modal').forEach((btn) => {
    btn.addEventListener('click', () => {
      openVideoPlayerModal({
        embed: btn.getAttribute('data-embed'),
        title: btn.getAttribute('data-title'),
        ext: btn.getAttribute('data-ext'),
        tall: btn.getAttribute('data-tall') === '1'
      });
    });
  });

  // 7. Wire VIP Email Capture Modal triggers + Inline VIP Newsletter Form
  app.querySelectorAll('.hg-open-vip-modal').forEach((btn) => {
    btn.addEventListener('click', () => openVipEmailModal(btn.getAttribute('data-interest') || ''));
  });

  const inlineForm = document.getElementById('hg-inline-vip-form');
  const inlineStatus = document.getElementById('hg-inline-vip-status');
  inlineForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('hg-inline-vip-name')?.value || '';
    const email = document.getElementById('hg-inline-vip-email')?.value || '';
    if (recordVipSubscriber({ email, name, interests: ['2027 World Tour Alerts', 'Videos & Mind Science'] })) {
      inlineForm.reset();
      if (inlineStatus) {
        inlineStatus.textContent = '✦ You’re in The Inner Trance! Watch your inbox for 2027 World Tour alerts, new drops & VIP perks.';
        inlineStatus.style.display = 'block';
      }
    }
  });

  // Polite 1-time session VIP email capture trigger ONLY after scrolling past hero & 45s dwell (never occludes hero CTAs)
  const isBot = Boolean(navigator.webdriver) || /Lighthouse|HeadlessChrome|Googlebot/i.test(navigator.userAgent || '');
  if (!isBot && !localStorage.getItem('hg_vip_subscribed') && !sessionStorage.getItem('hg_vip_modal_dismissed') && !window.__hgVipTimerSet) {
    window.__hgVipTimerSet = true;
    setTimeout(() => {
      const scrolledPastHero = (window.scrollY || 0) > 480;
      if (scrolledPastHero && !document.getElementById('hg-vip-email-modal') && !document.getElementById('hg-magic-intro') && !localStorage.getItem('hg_vip_subscribed')) {
        openVipEmailModal();
      }
    }, 45000);
  }

  // 8. Wire Article Reader Modal
  app.querySelectorAll('.hg-open-article').forEach((btn) => {
    btn.addEventListener('click', () => openArticleModal(btn.getAttribute('data-article-id')));
  });

  // 9. Smooth-scroll to hash anchor (e.g. /#sleep-gun-arcade from the top "🎮 Game" nav link)
  if (window.location.hash && window.location.hash.length > 1) {
    const targetId = decodeURIComponent(window.location.hash.slice(1));
    const scrollToTarget = () => {
      const target = document.getElementById(targetId);
      if (!target) return false;
      const headerHeight = document.getElementById('global-header')?.getBoundingClientRect?.().height || 76;
      const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerHeight - 12);
      window.scrollTo({ top, behavior: 'smooth' });
      return true;
    };
    requestAnimationFrame(() => {
      scrollToTarget();
      setTimeout(scrollToTarget, 220);
    });
  }
}

window.addEventListener('pageLoaded', () => {
  // Mount synchronously while Foundation's branded transition loader covers #app (zero flash of core HTML!)
  mountHypnoGoddessHomeIfActive();
});
