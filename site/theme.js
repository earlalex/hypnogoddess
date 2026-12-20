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
import { HYPNOGODDESS_ARTICLES, BOOKING_CALENDAR_URL } from './data.js';
import { renderHypnoGoddessHomeHTML } from './home-template.js';
import { mountHypnoMagicStage, launchMagicRevealIntro } from './magic-stage.js';
import { initSleepGunGame } from './sleep-gun-game.js';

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

  let lastSpawn = 0;
  window.addEventListener(
    'pointermove',
    (e) => {
      if (!sparklesEnabled) return;
      const now = performance.now();
      if (now - lastSpawn < 55) return;
      lastSpawn = now;
      const dot = document.createElement('span');
      dot.className = 'hg-sparkle-dot';
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
      document.body.appendChild(dot);
      setTimeout(() => dot.remove(), 760);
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
    'The Quantum Visionary — You are drawn to hidden meaning and elevated consciousness. Dr. Pam recommends a 1-hour Biospiritual / Past Life Regression / QHHT session ($250).',
  pendulum:
    'The Deep Alchemist — You are ready for lasting neuroplastic change around stress, habits, sleep, or weight. Dr. Pam recommends Clinical Hypnotherapy ($200/hr).',
  spark:
    'The Curious Skeptic — You want real, tangible proof right away. Start with a 30-minute interactive Demonstration session ($60) to experience hypnotic catalepsy firsthand.',
  crown:
    'The Magnetic Icon — You light up around storytelling, presence, and live energy. Try a 1-hour Novelty Pocket-Watch Experience ($100) or catch a 2027 World Tour stop!'
};

export function mountHypnoGoddessHomeIfActive() {
  const cleanPath = (window.location.pathname || '/').replace(/\/+$/, '') || '/';
  const isHome = cleanPath === '/' || cleanPath === '/home' || cleanPath === '/index.html';
  document.documentElement.classList.toggle('hg-route-home', isHome);

  if (!isHome) {
    if (activeStageApi) {
      activeStageApi.destroy();
      activeStageApi = null;
    }
    if (activeGameApi) {
      activeGameApi.destroy();
      activeGameApi = null;
    }
    return;
  }

  const app = document.getElementById('app');
  if (!app) return;

  if (activeGameApi) {
    activeGameApi.destroy();
    activeGameApi = null;
  }

  app.innerHTML = renderHypnoGoddessHomeHTML();

  // 1. Mount Three.js 3D Illusion Hero Stage & Optional One-Time Magic Reveal Intro
  const stageHost = document.getElementById('hg-three-stage');
  activeStageApi = mountHypnoMagicStage(stageHost);
  activeGameApi = initSleepGunGame();
  launchMagicRevealIntro({ force: false, stageApi: activeStageApi });
  initCursorStardust();

  // 2. Wire 3D Stage Interactive Spell Buttons
  document.getElementById('hg-btn-replay-intro')?.addEventListener('click', () => {
    launchMagicRevealIntro({ force: true, stageApi: activeStageApi });
  });
  document.getElementById('hg-btn-scatter-cards')?.addEventListener('click', () => {
    activeStageApi?.scatterCards();
  });
  document.getElementById('hg-btn-cast-ripple')?.addEventListener('click', () => {
    activeStageApi?.castRipple();
  });
  document.getElementById('hg-btn-swing-pendulum')?.addEventListener('click', () => {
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

  // 6. Wire Article Reader Modal
  app.querySelectorAll('.hg-open-article').forEach((btn) => {
    btn.addEventListener('click', () => openArticleModal(btn.getAttribute('data-article-id')));
  });
}

window.addEventListener('pageLoaded', () => {
  requestAnimationFrame(mountHypnoGoddessHomeIfActive);
});
