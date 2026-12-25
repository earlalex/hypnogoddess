/**
 * site/sleep-gun-game.js — MF HYPNOGODDESS: SLEEP GUN OVERDRIVE
 *
 * Full 3-Stage Cosmic Arcade Shooter starring HypnoGoddess (Dr. Pam)
 * as a masked MF DOOM-inspired cosmic heroine saving the universe with her Sleep Gun!
 *
 * Features:
 *  - 3 Full Stages with unique backdrops, enemy squads & multi-phase Bosses:
 *      Stage 1: Neon Phoenix & Sixth Street  -> Boss: LORD ANXIETY-BOT
 *      Stage 2: World Tour Hyper-Vortex      -> Boss: THE ALGORITHM OVERLORD
 *      Stage 3: Quantum Citadel of Entropy   -> Final Boss: DR. ENTROPY, DEVOURER OF MINDS
 *  - Controls: Arrow Keys / WASD to fly, Mouse/Click or Space/Z to fire Sleep Gun,
 *    X / Shift / Nova button for "ALL-CAPS TRANCE NOVA" screen-clearing hypnotic blast!
 *    Full mobile touch-drag + on-screen Fire & Nova controls included.
 *  - Power-Ups: Golden Pocket Watch (Spiral Rapid-Fire Overdrive), MesmerPin Shield, Lotus Heal.
 *  - Procedural Web Audio API Boom-Bap × 528 Hz Cosmic Synth SFX (zero external audio deps, muteable).
 *  - Persistent Top 10 Cosmic Leaderboard (localStorage + Hall of Fame rivals).
 */

const LEADERBOARD_KEY = 'hg_mf_sleep_gun_leaderboard_v1';

const DEFAULT_LEADERBOARD = [
  { name: 'MF_HYPNO', score: 18500, stage: 3, cleared: true, maxCombo: 14, date: '2027-01-01' },
  { name: 'DR_PAM', score: 14200, stage: 3, cleared: true, maxCombo: 11, date: '2027-01-01' },
  { name: 'ALL_CAPS', score: 11400, stage: 3, cleared: false, maxCombo: 9, date: '2027-01-01' },
  { name: 'DIBIA_528', score: 8900, stage: 2, cleared: false, maxCombo: 8, date: '2027-01-01' },
  { name: 'CAMDEN_VIP', score: 6150, stage: 2, cleared: false, maxCombo: 6, date: '2027-01-01' },
  { name: 'SIXTH_ST', score: 3800, stage: 1, cleared: false, maxCombo: 5, date: '2027-01-01' }
];

const STAGES = [
  {
    num: 1,
    name: 'STAGE 1: NEON PHOENIX & SIXTH STREET',
    subtitle: 'Put the Chaos Gremlins & Insomnia Drones to SLEEP!',
    accent: '#E8BE60',
    bgTop: '#0B041B',
    bgBottom: '#1D0A3A',
    wavesToBoss: 14,
    bossName: 'LORD ANXIETY-BOT',
    bossHp: 38,
    bossPoints: 2000,
    enemyTypes: ['gremlin', 'drone']
  },
  {
    num: 2,
    name: 'STAGE 2: WORLD TOUR HYPER-VORTEX',
    subtitle: 'Tokyo → Lagos → London → Paris — Break the Algorithm!',
    accent: '#B26EFF',
    bgTop: '#070316',
    bgBottom: '#230D4A',
    wavesToBoss: 18,
    bossName: 'THE ALGORITHM OVERLORD',
    bossHp: 56,
    bossPoints: 3500,
    enemyTypes: ['drone', 'specter', 'satellite']
  },
  {
    num: 3,
    name: 'STAGE 3: QUANTUM CITADEL OF ENTROPY',
    subtitle: 'ALL CAPS FINAL BATTLE — Save The Universe With Your Sleep Gun!',
    accent: '#38F6F6',
    bgTop: '#04010B',
    bgBottom: '#190832',
    wavesToBoss: 22,
    bossName: 'DR. ENTROPY, DEVOURER OF MINDS',
    bossHp: 78,
    bossPoints: 6000,
    enemyTypes: ['specter', 'satellite', 'automaton']
  }
];

function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function loadLeaderboard() {
  try {
    const raw = localStorage.getItem(LEADERBOARD_KEY);
    if (!raw) return [...DEFAULT_LEADERBOARD];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return [...DEFAULT_LEADERBOARD];
    return parsed.sort((a, b) => (b.score || 0) - (a.score || 0)).slice(0, 10);
  } catch (_) {
    return [...DEFAULT_LEADERBOARD];
  }
}

export function saveLeaderboardScore(entry) {
  const board = loadLeaderboard();
  board.push({
    name: String(entry.name || 'MYSTIC').toUpperCase().replace(/[^A-Z0-9_ -]/g, '').slice(0, 14) || 'MYSTIC',
    score: Math.max(0, Math.floor(Number(entry.score) || 0)),
    stage: Number(entry.stage || 1),
    cleared: Boolean(entry.cleared),
    maxCombo: Number(entry.maxCombo || 1),
    date: new Date().toISOString().slice(0, 10)
  });
  board.sort((a, b) => b.score - a.score);
  const top10 = board.slice(0, 10);
  try {
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(top10));
  } catch (_) {}
  return top10;
}

/**
 * Procedural Web Audio Synth (Boom-Bap Beat + 528 Hz Sleep Gun Zaps + Boss Alerts)
 */
class CosmicSoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.beatTimer = null;
    this.beatStep = 0;
  }

  ensureCtx() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    return this.ctx;
  }

  tone(freq, dur, type = 'triangle', gainVal = 0.08, endFreq = null) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + dur);
    g.gain.setValueAtTime(gainVal, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur);
  }

  shoot(overdrive = false) {
    this.tone(overdrive ? 741 : 528, 0.11, 'sine', 0.075, overdrive ? 396 : 264);
    this.tone(overdrive ? 1056 : 852, 0.06, 'triangle', 0.04, 420);
  }

  sleepHit() {
    this.tone(528, 0.14, 'sine', 0.085, 792);
  }

  powerup() {
    [417, 528, 639, 852].forEach((f, i) => setTimeout(() => this.tone(f, 0.13, 'triangle', 0.07), i * 55));
  }

  nova() {
    this.tone(174, 0.65, 'sawtooth', 0.11, 528);
    this.tone(528, 0.75, 'sine', 0.12, 963);
  }

  hurt() {
    this.tone(160, 0.25, 'sawtooth', 0.11, 62);
  }

  bossAlert() {
    [220, 185, 220, 185].forEach((f, i) => setTimeout(() => this.tone(f, 0.16, 'square', 0.07), i * 160));
  }

  victory() {
    [396, 528, 639, 741, 852, 963].forEach((f, i) => setTimeout(() => this.tone(f, 0.22, 'triangle', 0.09), i * 95));
  }

  startBeat() {
    this.stopBeat();
    // Dusty 90 BPM MF DOOM-inspired boom-bap groove + minor bass pulse
    const bassLine = [110, 0, 110, 130.8, 0, 98, 110, 0];
    this.beatTimer = setInterval(() => {
      if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
      const step = this.beatStep % 8;
      if (step === 0 || step === 3) this.tone(92, 0.11, 'sine', 0.09, 36); // Kick
      if (step === 2 || step === 6) this.tone(240, 0.06, 'square', 0.032, 120); // Snare click
      if (bassLine[step]) this.tone(bassLine[step], 0.15, 'triangle', 0.045); // Dusty bass
      this.beatStep++;
    }, 175);
  }

  stopBeat() {
    if (this.beatTimer) {
      clearInterval(this.beatTimer);
      this.beatTimer = null;
    }
  }
}

export function renderSleepGunArcadeHTML() {
  return `
    <section class="hg-section" id="sleep-gun-arcade">
      <div class="hg-container">
        <div class="hg-arcade-shell">
          <!-- Arcade Header & Marquee -->
          <div class="hg-arcade-header">
            <div>
              <p class="hg-eyebrow" style="margin-bottom:4px;">✦ PLAYABLE 3-STAGE COSMIC ARCADE</p>
              <h2 class="hg-heading" style="margin-bottom:6px;">
                MF HYPNOGODDESS: <span class="hg-script-accent">Sleep Gun Overdrive</span>
              </h2>
              <p class="hg-subcopy" style="max-width:68ch;">
                Step into the chrome-and-gold villain-healer mask! Pilot <strong>MF HypnoGoddess</strong> across <strong>3 Universe-Saving Stages</strong>, put Chaos Gremlins, Algorithm Drones &amp; <strong>Dr. Entropy</strong> to <em>SLEEP</em> with your hypnotic Sleep Gun, chain combos, and claim #1 on the Cosmic Leaderboard.
              </p>
            </div>
            <div style="display:flex;gap:0.6rem;flex-wrap:wrap;">
              <button type="button" id="hg-game-mute" class="hg-spell-btn">🔊 Sound: ON</button>
              <button type="button" id="hg-game-fullscreen" class="hg-spell-btn">⛶ Fullscreen</button>
            </div>
          </div>

          <div class="hg-arcade-grid">
            <!-- Left: Playable Canvas Cabinet -->
            <div class="hg-cabinet-wrap" id="hg-cabinet-wrap">
              <!-- HUD Bar -->
              <div class="hg-hud-bar" aria-live="polite">
                <div><span>SCORE</span><strong id="hg-hud-score">0</strong></div>
                <div><span>STAGE</span><strong id="hg-hud-stage">1 / 3</strong></div>
                <div><span>COMBO</span><strong id="hg-hud-combo">×1</strong></div>
                <div><span>HP</span><strong id="hg-hud-hp">♥♥♥♥♥</strong></div>
                <div><span>NOVA</span><strong id="hg-hud-nova">100%</strong></div>
              </div>

              <!-- Canvas Stage -->
              <div class="hg-canvas-frame has-overlay" id="hg-canvas-frame">
                <canvas id="hg-sleep-gun-canvas" width="900" height="540" aria-label="MF HypnoGoddess Sleep Gun Overdrive 3-Stage Arcade Game"></canvas>

                <!-- Start / Stage Clear / Game Over Overlay -->
                <div class="hg-game-overlay" id="hg-game-overlay">
                  <div class="hg-game-overlay-card" id="hg-game-overlay-card">
                    <img
                      src="./assets/images/mf-hypnogoddess-game-banner.jpg"
                      alt="MF HypnoGoddess: Sleep Gun Overdrive"
                      class="hg-game-marquee-img"
                      onerror="this.src='./assets/images/ig/ueni-54.jpg'"
                    />
                    <span class="hg-card-badge" style="position:static;display:inline-block;margin-bottom:6px;">ALL CAPS · 3 STAGES · 3 BOSSES</span>
                    <h3 class="hg-game-overlay-title">
                      SAVE THE UNIVERSE WITH THE SLEEP GUN
                    </h3>
                    <div class="hg-game-start-actions">
                      <button type="button" id="hg-game-start-btn" class="hg-btn-gold hg-game-play-cta">
                        ▶ PLAY STAGE 1 — PUT 'EM TO SLEEP
                      </button>
                      <button type="button" id="hg-game-start-fs-btn" class="hg-btn-violet hg-game-fs-cta">
                        ⛶ Play Fullscreen
                      </button>
                    </div>
                    <p class="hg-game-overlay-help">
                      <span class="hg-help-desktop"><strong>Desktop:</strong> <code>WASD</code> / Arrows or Mouse · <code>Space</code> Fire · <code>Shift</code> Trance Nova.</span>
                      <span class="hg-help-mobile"><strong>Mobile:</strong> Drag anywhere on screen to fly (Auto-Fire ON!) · Tap <strong>⚡ NOVA</strong> when 100% charged.</span>
                    </p>
                  </div>
                </div>
              </div>

              <!-- Touch / Quick Action Bar -->
              <div class="hg-game-controls-bar">
                <button type="button" id="hg-ctrl-fire" class="hg-btn-violet hg-ctrl-btn">🌀 Auto-Fire: ON</button>
                <button type="button" id="hg-ctrl-nova" class="hg-btn-gold hg-ctrl-btn">⚡ TRANCE NOVA</button>
                <button type="button" id="hg-ctrl-pause" class="hg-btn-ghost hg-ctrl-btn">⏸ Pause</button>
                <button type="button" id="hg-ctrl-fullscreen-exit" class="hg-btn-ghost hg-ctrl-btn hg-fs-exit-btn" style="display:none;">✕ Exit</button>
                <span class="hg-controls-tip">Collect 🕰️ Overdrive · 🌀 Shield · 🪷 Heal</span>
              </div>
            </div>

            <!-- Right: Cosmic Top 10 Leaderboard -->
            <aside class="hg-leaderboard-panel" aria-label="Cosmic Leaderboard">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.85rem;">
                <div>
                  <p style="margin:0;font-size:0.7rem;font-weight:800;letter-spacing:0.18em;color:#FAE096;text-transform:uppercase;">HALL OF HYPNOTIC FAME</p>
                  <h3 style="margin:2px 0 0;font-family:'Cinzel',serif;font-size:1.18rem;color:#FFFFFF;">Cosmic Leaderboard</h3>
                </div>
                <span style="font-size:1.4rem;" aria-hidden="true">🏆</span>
              </div>

              <!-- Score Submission Form (revealed after Game Over or Victory) -->
              <form id="hg-lb-form" class="hg-lb-form" style="display:none;">
                <p style="margin:0 0 6px;font-size:0.8rem;font-weight:700;color:#FAE096;" id="hg-lb-prompt">Record your score on the Leaderboard!</p>
                <div style="display:flex;gap:0.45rem;">
                  <label for="hg-lb-name" class="sr-only">Player Tag</label>
                  <input id="hg-lb-name" type="text" maxlength="14" placeholder="YOUR TAG (ALL CAPS)" required style="flex:1;padding:8px 12px;border-radius:10px;font-size:0.84rem;text-transform:uppercase;" />
                  <button type="submit" class="hg-btn-gold" style="padding:8px 14px;font-size:0.8rem;border-radius:10px;">Save</button>
                </div>
              </form>

              <ol id="hg-lb-list" class="hg-lb-list"></ol>

              <div class="hg-stage-guide">
                <p style="margin:0 0 6px;font-size:0.72rem;font-weight:800;letter-spacing:0.14em;color:#C8A6FF;text-transform:uppercase;">3-STAGE MISSION BRIEFING</p>
                <ul style="margin:0;padding-left:1.1rem;font-size:0.8rem;color:#CABEE4;line-height:1.55;">
                  <li><strong>Stage 1:</strong> Neon Phoenix → Defeat <em>Lord Anxiety-Bot</em></li>
                  <li><strong>Stage 2:</strong> World Tour Vortex → Defeat <em>The Algorithm Overlord</em></li>
                  <li><strong>Stage 3:</strong> Quantum Citadel → Defeat <em>Dr. Entropy</em> &amp; Save The Universe!</li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initSleepGunGame() {
  const canvas = document.getElementById('hg-sleep-gun-canvas');
  if (!canvas) return null;
  const ctx = canvas.getContext('2d');
  const sound = new CosmicSoundEngine();

  const hudScore = document.getElementById('hg-hud-score');
  const hudStage = document.getElementById('hg-hud-stage');
  const hudCombo = document.getElementById('hg-hud-combo');
  const hudHp = document.getElementById('hg-hud-hp');
  const hudNova = document.getElementById('hg-hud-nova');
  const overlay = document.getElementById('hg-game-overlay');
  const overlayCard = document.getElementById('hg-game-overlay-card');
  const canvasFrame = document.getElementById('hg-canvas-frame');
  const lbList = document.getElementById('hg-lb-list');
  const lbForm = document.getElementById('hg-lb-form');
  const lbNameInput = document.getElementById('hg-lb-name');
  const lbPrompt = document.getElementById('hg-lb-prompt');
  const cabinetWrap = document.getElementById('hg-cabinet-wrap');
  const fireCtrlBtn = document.getElementById('hg-ctrl-fire');
  const novaCtrlBtn = document.getElementById('hg-ctrl-nova');
  const pauseCtrlBtn = document.getElementById('hg-ctrl-pause');
  const fsExitBtn = document.getElementById('hg-ctrl-fullscreen-exit');
  const fsHeaderBtn = document.getElementById('hg-game-fullscreen');
  const isCoarseTouch =
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(pointer: coarse)').matches);
  const useCssFullscreen =
    isCoarseTouch && typeof window !== 'undefined' && window.innerWidth <= 960;
  let autoFireEnabled = Boolean(isCoarseTouch);
  let mobileFullscreen = false;
  let activeTouchId = null;
  let lastTouchCanvasPos = null;
  let hoverTarget = null;
  let stageClearing = false;
  let stageAdvanceTimer = null;

  const drawRoundRect = (x, y, w, h, r) => {
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(x, y, w, h, r);
      return;
    }
    const rad = Math.min(r, w / 2, h / 2);
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
  };

  const syncFireBtn = () => {
    if (!fireCtrlBtn) return;
    fireCtrlBtn.textContent = autoFireEnabled ? '🌀 Auto-Fire: ON' : '🌀 Fire (Tap / Auto)';
    fireCtrlBtn.classList.toggle('is-active', autoFireEnabled);
  };
  syncFireBtn();

  const setMobileFullscreen = (enabled) => {
    mobileFullscreen = Boolean(enabled);
    cabinetWrap?.classList.toggle('is-mobile-fullscreen', mobileFullscreen);
    document.body.classList.toggle('hg-game-scroll-lock', mobileFullscreen);
    if (fsExitBtn) fsExitBtn.style.display = mobileFullscreen ? 'inline-flex' : 'none';
    if (fsHeaderBtn) fsHeaderBtn.textContent = mobileFullscreen ? '✕ Exit Fullscreen' : '⛶ Fullscreen';
  };

  const W = canvas.width;
  const H = canvas.height;

  const renderLeaderboard = (highlightName = null, highlightScore = null) => {
    if (!lbList) return;
    const rows = loadLeaderboard();
    lbList.innerHTML = rows
      .map((r, i) => {
        const medal = i === 0 ? '👑' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`;
        const isNew = highlightName && r.name === highlightName && r.score === highlightScore;
        return `
          <li class="hg-lb-row ${isNew ? 'is-highlight' : ''}">
            <span class="hg-lb-rank">${medal}</span>
            <span class="hg-lb-name">${esc(r.name)} ${r.cleared ? '<small title="Saved The Universe">✦</small>' : ''}</span>
            <span class="hg-lb-stage">S${r.stage}</span>
            <strong class="hg-lb-score">${Number(r.score).toLocaleString()}</strong>
          </li>
        `;
      })
      .join('');
  };
  renderLeaderboard();

  // Persistent Stars & Stardust Background
  const stars = Array.from({ length: 85 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: 0.7 + Math.random() * 2.1,
    spd: 0.6 + Math.random() * 2.2,
    gold: Math.random() > 0.45
  }));

  // Game State
  let state = 'title'; // title | playing | stageBanner | paused | gameover | victory
  let stageIdx = 0;
  let score = 0;
  let combo = 1;
  let maxCombo = 1;
  let comboTimer = 0;
  let stageKills = 0;
  let bannerTimer = 0;
  let screenShake = 0;
  let lastSubmittedRun = null;

  const player = {
    x: 118,
    y: H / 2,
    w: 58,
    h: 58,
    hp: 5,
    maxHp: 5,
    shield: 1,
    nova: 100,
    overdriveTimer: 0,
    invulnTimer: 0,
    fireCooldown: 0
  };

  let bullets = [];
  let enemyBullets = [];
  let enemies = [];
  let boss = null;
  let powerups = [];
  let particles = [];
  let popups = [];
  let spawnTimer = 0;
  let frameTick = 0;
  let rafId = 0;

  const keys = new Set();
  let pointerActive = false;
  let pointerTarget = { x: player.x, y: player.y };

  const syncHud = () => {
    if (hudScore) hudScore.textContent = score.toLocaleString();
    if (hudStage) hudStage.textContent = `${stageIdx + 1} / 3`;
    if (hudCombo) hudCombo.textContent = `×${combo}`;
    if (hudHp) hudHp.textContent = '♥'.repeat(Math.max(0, player.hp)) + (player.shield > 0 ? ' 🛡️' : '');
    if (hudNova) hudNova.textContent = `${Math.floor(player.nova)}%`;
  };

  const addPopup = (x, y, text, color = '#FAE096', size = 16) => {
    popups.push({ x, y, text, color, size, life: 48, maxLife: 48 });
  };

  const addParticles = (x, y, color, count = 14) => {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 1.4 + Math.random() * 4.5;
      particles.push({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        r: 2 + Math.random() * 3.5,
        color,
        life: 24 + Math.random() * 20
      });
    }
  };

  const startStage = (idx) => {
    clearTimeout(stageAdvanceTimer);
    stageAdvanceTimer = null;
    stageClearing = false;
    stageIdx = idx;
    stageKills = 0;
    enemies = [];
    enemyBullets = [];
    bullets = [];
    boss = null;
    spawnTimer = 35;
    bannerTimer = 115;
    state = 'stageBanner';
    syncHud();
  };

  const startNewGame = () => {
    clearTimeout(stageAdvanceTimer);
    stageAdvanceTimer = null;
    stageClearing = false;
    keys.clear();
    pointerActive = false;
    hoverTarget = null;
    if (document.activeElement && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }
    score = 0;
    combo = 1;
    maxCombo = 1;
    comboTimer = 0;
    player.x = 118;
    player.y = H / 2;
    player.hp = 5;
    player.shield = 1;
    player.nova = 100;
    player.overdriveTimer = 0;
    player.invulnTimer = 45;
    player.fireCooldown = 0;
    powerups = [];
    particles = [];
    popups = [];
    if (overlay) overlay.style.display = 'none';
    canvasFrame?.classList.remove('has-overlay');
    if (lbForm) lbForm.style.display = 'none';
    if (pauseCtrlBtn) pauseCtrlBtn.textContent = '⏸ Pause';
    sound.ensureCtx();
    sound.startBeat();
    startStage(0);
  };

  const finishRun = (won) => {
    clearTimeout(stageAdvanceTimer);
    stageAdvanceTimer = null;
    stageClearing = false;
    keys.clear();
    pointerActive = false;
    hoverTarget = null;
    state = won ? 'victory' : 'gameover';
    sound.stopBeat();
    if (won) {
      score += player.hp * 600;
      sound.victory();
    } else {
      sound.hurt();
    }
    syncHud();
    lastSubmittedRun = { score, stage: stageIdx + 1, cleared: won, maxCombo };

    if (lbForm && lbPrompt) {
      lbPrompt.textContent = won
        ? `UNIVERSE SAVED! Final Score: ${score.toLocaleString()} — Claim your spot!`
        : `Stage ${stageIdx + 1} Run: ${score.toLocaleString()} pts — Save to Leaderboard:`;
      lbForm.style.display = 'block';
      lbNameInput?.focus();
    }

    if (overlay && overlayCard) {
      overlay.style.display = 'flex';
      canvasFrame?.classList.add('has-overlay');
      overlayCard.innerHTML = `
        <span class="hg-card-badge" style="position:static;display:inline-block;margin-bottom:6px;">
          ${won ? '✦ UNIVERSE SAVED · ALL 3 STAGES CLEARED!' : `STAGE ${stageIdx + 1} RUN COMPLETE`}
        </span>
        <h3 class="hg-game-overlay-title" style="color:${won ? '#FAE096' : '#FF94A8'};">
          ${won ? 'MF HYPNOGODDESS PUT ENTROPY TO SLEEP!' : 'THE TRANCE FADED — TRY AGAIN!'}
        </h3>
        <p style="margin:0 0 10px;font-size:1rem;color:#FFFFFF;font-weight:800;">
          FINAL SCORE: <span style="color:#FAE096;">${score.toLocaleString()}</span> · MAX COMBO: <span style="color:#D6ABFF;">×${maxCombo}</span>
        </p>
        <p style="margin:0 0 12px;color:#CABEE4;font-size:0.84rem;">
          ${won ? 'All 3 Cosmic Bosses hypnotized into deep peace. Save your tag on the Cosmic Leaderboard!' : 'Save your ALL-CAPS tag on the Leaderboard or jump right back in!'}
        </p>
        <div class="hg-game-start-actions">
          <button type="button" id="hg-game-restart-btn" class="hg-btn-gold hg-game-play-cta">↻ Play Again (Stage 1)</button>
        </div>
      `;
      document.getElementById('hg-game-restart-btn')?.addEventListener('click', startNewGame);
    }
  };

  const fireSleepGun = () => {
    if (player.fireCooldown > 0) return;
    const isOver = player.overdriveTimer > 0;
    player.fireCooldown = isOver ? 7 : 11;
    sound.shoot(isOver);

    const gunX = player.x + 34;
    const gunY = player.y + 4;
    bullets.push({ x: gunX, y: gunY, vx: 11.5, vy: 0, r: isOver ? 10 : 8, dmg: isOver ? 2 : 1, over: isOver });
    if (isOver) {
      bullets.push({ x: gunX, y: gunY - 8, vx: 11, vy: -2.1, r: 7, dmg: 1, over: true });
      bullets.push({ x: gunX, y: gunY + 8, vx: 11, vy: 2.1, r: 7, dmg: 1, over: true });
    }
  };

  const triggerTranceNova = () => {
    if (state !== 'playing' || player.nova < 100) return;
    player.nova = 0;
    screenShake = 18;
    sound.nova();
    addPopup(W / 2, H / 2 - 20, 'ALL CAPS: DEEP SLEEP NOVA!!', '#FAE096', 28);
    addParticles(player.x + 20, player.y, '#FAE096', 45);
    addParticles(W / 2, H / 2, '#B26EFF', 55);

    enemyBullets = [];
    enemies.forEach((e) => {
      score += e.points * combo;
      stageKills++;
      addPopup(e.x, e.y, 'SLEEP! Zzz', '#D6ABFF', 15);
      addParticles(e.x, e.y, '#B26EFF', 14);
    });
    enemies = [];

    if (boss) {
      boss.hp -= 12;
      addPopup(boss.x, boss.y - 30, 'HYPNOTIZED -12!', '#38F6F6', 20);
      if (boss.hp <= 0) handleBossDefeated();
    }
    syncHud();
  };

  const spawnEnemy = () => {
    const st = STAGES[stageIdx];
    const kind = st.enemyTypes[Math.floor(Math.random() * st.enemyTypes.length)];
    const y = 58 + Math.random() * (H - 116);
    const defs = {
      gremlin: { hp: 2, spd: 2.8, r: 22, points: 150, color: '#FF5E7E', label: 'STRESS' },
      drone: { hp: 3, spd: 3.3, r: 24, points: 220, color: '#FF9E44', label: 'INSOMNIA' },
      specter: { hp: 4, spd: 3.6, r: 24, points: 320, color: '#C06CFF', label: 'DOUBT' },
      satellite: { hp: 5, spd: 2.4, r: 27, points: 400, color: '#38E8F6', label: 'ALGO' },
      automaton: { hp: 6, spd: 3.1, r: 28, points: 500, color: '#FF4F9A', label: 'VOID' }
    };
    const d = defs[kind] || defs.gremlin;
    enemies.push({
      kind,
      x: W + 34,
      y,
      baseY: y,
      hp: d.hp,
      maxHp: d.hp,
      spd: d.spd + stageIdx * 0.35,
      r: d.r,
      points: d.points,
      color: d.color,
      label: d.label,
      phase: Math.random() * Math.PI * 2,
      fireCd: 55 + Math.floor(Math.random() * 65)
    });
  };

  const spawnBoss = () => {
    const st = STAGES[stageIdx];
    sound.bossAlert();
    addPopup(W / 2, H / 2, `WARNING: ${st.bossName}!`, '#FF5E7E', 24);
    boss = {
      name: st.bossName,
      x: W + 90,
      targetX: W - 135,
      y: H / 2,
      hp: st.bossHp,
      maxHp: st.bossHp,
      r: 58,
      points: st.bossPoints,
      fireCd: 45,
      phase: 0
    };
  };

  const maybeDropPowerup = (x, y) => {
    if (Math.random() > 0.24) return;
    const roll = Math.random();
    const type = roll < 0.48 ? 'watch' : roll < 0.8 ? 'shield' : 'heal';
    powerups.push({ x, y, vx: -2.2, r: 16, type });
  };

  const handleBossDefeated = () => {
    if (!boss || stageClearing) return;
    stageClearing = true;
    const pts = boss.points * Math.min(combo, 4);
    score += pts;
    screenShake = 24;
    sound.powerup();
    addParticles(boss.x, boss.y, '#FAE096', 65);
    addParticles(boss.x, boss.y, '#B26EFF', 55);
    addPopup(boss.x - 40, boss.y, `DEEP SLEEP! +${pts.toLocaleString()}`, '#FAE096', 24);
    boss = null;
    enemyBullets = [];
    syncHud();

    clearTimeout(stageAdvanceTimer);
    if (stageIdx < STAGES.length - 1) {
      stageAdvanceTimer = setTimeout(() => {
        if (state === 'playing') startStage(stageIdx + 1);
      }, 1250);
    } else {
      stageAdvanceTimer = setTimeout(() => {
        if (state === 'playing') finishRun(true);
      }, 1100);
    }
  };

  const damagePlayer = () => {
    if (player.invulnTimer > 0) return;
    screenShake = 14;
    sound.hurt();
    if (player.shield > 0) {
      player.shield--;
      player.invulnTimer = 60;
      addPopup(player.x, player.y - 26, 'MESMERPIN SHIELD BLOCKED!', '#38F6F6', 15);
      addParticles(player.x, player.y, '#38F6F6', 20);
    } else {
      player.hp--;
      combo = 1;
      player.invulnTimer = 75;
      addPopup(player.x, player.y - 26, 'OUCH!', '#FF5E7E', 18);
      addParticles(player.x, player.y, '#FF5E7E', 24);
      if (player.hp <= 0) finishRun(false);
    }
    syncHud();
  };

  // --- DRAWING HELPERS ---
  const drawMFHypnoGoddess = (p) => {
    ctx.save();
    ctx.translate(p.x, p.y);
    if (p.invulnTimer > 0 && Math.floor(frameTick / 4) % 2 === 0) ctx.globalAlpha = 0.45;

    // Flowing Royal Purple Velvet Cape (fluttering behind)
    const capeWave = Math.sin(frameTick * 0.22) * 7;
    ctx.fillStyle = '#5F1FD1';
    ctx.beginPath();
    ctx.moveTo(-8, -14);
    ctx.quadraticCurveTo(-36, -6 + capeWave, -44, 18 - capeWave * 0.6);
    ctx.lineTo(-10, 22);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#E8BE60';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Cosmic Aura Halo behind head
    const halo = ctx.createRadialGradient(0, -4, 4, 0, -4, 34);
    halo.addColorStop(0, p.overdriveTimer > 0 ? 'rgba(250,224,150,0.65)' : 'rgba(178,110,255,0.45)');
    halo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, -4, 34, 0, Math.PI * 2);
    ctx.fill();

    // Hood & Dark Flowing Hair
    ctx.fillStyle = '#15082A';
    ctx.beginPath();
    ctx.arc(-2, -6, 18, 0, Math.PI * 2);
    ctx.fill();

    // Body / Obsidian Gold-Trimmed Armor
    ctx.fillStyle = '#1C0D38';
    ctx.beginPath();
    drawRoundRect(-14, 6, 26, 22, 8);
    ctx.fill();
    ctx.strokeStyle = '#E8BE60';
    ctx.lineWidth = 2;
    ctx.stroke();

    // ICONIC MF DOOM-INSPIRED CHROME & GOLD GLADIATOR MASK!
    ctx.fillStyle = '#D9DCE8';
    ctx.beginPath();
    ctx.moveTo(-10, -16);
    ctx.lineTo(13, -16);
    ctx.lineTo(16, -2);
    ctx.lineTo(11, 8);
    ctx.lineTo(-8, 8);
    ctx.lineTo(-12, -2);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#E8BE60';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Mask brow ridge & glowing hypnotic violet eyes
    ctx.fillStyle = '#1B0E36';
    ctx.fillRect(-5, -10, 18, 5);
    ctx.fillStyle = '#38F6F6';
    ctx.fillRect(-2, -9, 5, 3);
    ctx.fillRect(6, -9, 5, 3);

    // Mask cheek vents & golden nose guard
    ctx.fillStyle = '#E8BE60';
    ctx.fillRect(3, -15, 3, 18);
    ctx.fillStyle = '#3A3E52';
    ctx.fillRect(-6, 1, 5, 4);
    ctx.fillRect(8, 1, 5, 4);

    // Golden Goddess Crown Gem on forehead
    ctx.fillStyle = '#FAE096';
    ctx.beginPath();
    ctx.moveTo(4, -23);
    ctx.lineTo(9, -16);
    ctx.lineTo(-1, -16);
    ctx.closePath();
    ctx.fill();

    // THE SLEEP GUN (Ornate Gold & Amethyst Spiral Blaster!)
    ctx.fillStyle = '#E8BE60';
    ctx.beginPath();
    drawRoundRect(10, 1, 24, 10, 4);
    ctx.fill();
    ctx.fillStyle = '#9D5CFF';
    ctx.fillRect(15, 3, 12, 6);
    // Glowing Sleep Gun Emitter Orb
    ctx.fillStyle = p.overdriveTimer > 0 ? '#38F6F6' : '#FAE096';
    ctx.beginPath();
    ctx.arc(36, 6, 5 + Math.sin(frameTick * 0.3) * 1.5, 0, Math.PI * 2);
    ctx.fill();

    // MesmerPin Shield Ring
    if (p.shield > 0) {
      ctx.strokeStyle = 'rgba(56, 246, 246, 0.72)';
      ctx.lineWidth = 2.2;
      ctx.setLineDash([7, 5]);
      ctx.beginPath();
      ctx.arc(2, 2, 36, frameTick * 0.06, frameTick * 0.06 + Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    ctx.restore();
  };

  const drawEnemy = (e) => {
    ctx.save();
    ctx.translate(e.x, e.y);

    // Outer glow
    ctx.fillStyle = e.color;
    ctx.globalAlpha = 0.22;
    ctx.beginPath();
    ctx.arc(0, 0, e.r + 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    // Enemy chassis
    ctx.fillStyle = '#180B2E';
    ctx.strokeStyle = e.color;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    if (e.kind === 'satellite' || e.kind === 'automaton') {
      ctx.rect(-e.r * 0.85, -e.r * 0.85, e.r * 1.7, e.r * 1.7);
    } else {
      ctx.arc(0, 0, e.r, 0, Math.PI * 2);
    }
    ctx.fill();
    ctx.stroke();

    // Angry eyes
    ctx.fillStyle = e.color;
    ctx.beginPath();
    ctx.arc(-7, -4, 4, 0, Math.PI * 2);
    ctx.arc(7, -4, 4, 0, Math.PI * 2);
    ctx.fill();

    // Label tag
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 9px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(e.label, 0, 12);

    // Tiny HP bar if damaged
    if (e.hp < e.maxHp) {
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.fillRect(-16, -e.r - 9, 32, 4);
      ctx.fillStyle = '#FAE096';
      ctx.fillRect(-16, -e.r - 9, 32 * (e.hp / e.maxHp), 4);
    }
    ctx.restore();
  };

  const drawBoss = (b) => {
    ctx.save();
    ctx.translate(b.x, b.y);
    const pulse = Math.sin(frameTick * 0.1) * 5;

    // Rotating cosmic chaos rings around boss
    ctx.strokeStyle = stageIdx === 2 ? '#38F6F6' : '#FF5E7E';
    ctx.lineWidth = 3;
    ctx.setLineDash([12, 8]);
    ctx.beginPath();
    ctx.arc(0, 0, b.r + 14 + pulse * 0.4, frameTick * 0.04, frameTick * 0.04 + Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Core monolith
    const bg = ctx.createRadialGradient(0, 0, 10, 0, 0, b.r);
    bg.addColorStop(0, '#3C105E');
    bg.addColorStop(1, '#120420');
    ctx.fillStyle = bg;
    ctx.strokeStyle = '#FAE096';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(0, 0, b.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Boss Glowing Cyclops/Twin Visor
    ctx.fillStyle = '#FF3864';
    ctx.beginPath();
    ctx.ellipse(-16, -8, 12, 7, 0, 0, Math.PI * 2);
    ctx.ellipse(16, -8, 12, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-16, -8, 3.5, 0, Math.PI * 2);
    ctx.arc(16, -8, 3.5, 0, Math.PI * 2);
    ctx.fill();

    // Boss Name & HP Bar at top of canvas
    ctx.restore();
    ctx.save();
    ctx.fillStyle = 'rgba(5, 2, 10, 0.85)';
    ctx.fillRect(W / 2 - 210, 14, 420, 34);
    ctx.strokeStyle = '#E8BE60';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(W / 2 - 210, 14, 420, 34);
    ctx.fillStyle = '#FAE096';
    ctx.font = 'bold 12px Cinzel, serif';
    ctx.textAlign = 'center';
    ctx.fillText(`BOSS: ${b.name}`, W / 2, 28);
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.fillRect(W / 2 - 190, 34, 380, 9);
    ctx.fillStyle = stageIdx === 2 ? '#38F6F6' : '#FF4D79';
    ctx.fillRect(W / 2 - 190, 34, Math.max(0, 380 * (b.hp / b.maxHp)), 9);
    ctx.restore();
  };

  // --- MAIN UPDATE & RENDER LOOP (60fps delta-normalized for 60/120/144/240Hz displays) ---
  let lastFrameTime = performance.now();
  const loop = (now = performance.now()) => {
    rafId = requestAnimationFrame(loop);
    const dt = Math.min(2, Math.max(0.2, (now - lastFrameTime) / 16.6667));
    lastFrameTime = now;
    frameTick += dt;

    const st = STAGES[stageIdx] || STAGES[0];

    // Background Gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0, st.bgTop);
    bgGrad.addColorStop(1, st.bgBottom);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    if (screenShake > 0) {
      ctx.translate((Math.random() - 0.5) * screenShake, (Math.random() - 0.5) * screenShake);
      screenShake *= Math.pow(0.84, dt);
      if (screenShake < 0.5) screenShake = 0;
    }

    // Golden Stardust & Stars
    for (const s of stars) {
      s.x -= s.spd * (state === 'playing' ? 1.5 : 0.6) * dt;
      if (s.x < 0) {
        s.x = W;
        s.y = Math.random() * H;
      }
      ctx.fillStyle = s.gold ? 'rgba(250, 224, 150, 0.78)' : 'rgba(186, 132, 255, 0.7)';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Giant Glowing Crescent Moon Backdrop
    ctx.save();
    ctx.strokeStyle = 'rgba(232, 190, 96, 0.14)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(W * 0.76, H * 0.48, 175, 0.55, Math.PI * 1.65);
    ctx.stroke();
    ctx.restore();

    if (state === 'stageBanner') {
      bannerTimer -= dt;
      drawMFHypnoGoddess(player);
      ctx.fillStyle = 'rgba(5, 2, 10, 0.72)';
      ctx.fillRect(0, H / 2 - 64, W, 128);
      ctx.fillStyle = st.accent;
      ctx.font = 'bold 28px Cinzel, serif';
      ctx.textAlign = 'center';
      ctx.fillText(st.name, W / 2, H / 2 - 10);
      ctx.fillStyle = '#F9F5FF';
      ctx.font = '600 16px Plus Jakarta Sans, sans-serif';
      ctx.fillText(st.subtitle, W / 2, H / 2 + 24);
      if (bannerTimer <= 0) state = 'playing';
      ctx.restore();
      return;
    }

    if (state === 'playing') {
      // Player Movement (Keyboard + Pointer/Touch)
      const moveSpd = 6.2 * dt;
      let keyMoved = false;
      if (keys.has('ArrowUp') || keys.has('KeyW')) { player.y -= moveSpd; keyMoved = true; }
      if (keys.has('ArrowDown') || keys.has('KeyS')) { player.y += moveSpd; keyMoved = true; }
      if (keys.has('ArrowLeft') || keys.has('KeyA')) { player.x -= moveSpd; keyMoved = true; }
      if (keys.has('ArrowRight') || keys.has('KeyD')) { player.x += moveSpd; keyMoved = true; }
      if (keyMoved) hoverTarget = null;

      const mouseFollow = pointerActive && activeTouchId === null ? pointerTarget : (!keyMoved ? hoverTarget : null);
      if (mouseFollow) {
        const ease = 1 - Math.pow(1 - 0.22, dt);
        player.x += (mouseFollow.x - player.x) * ease;
        player.y += (mouseFollow.y - player.y) * ease;
      }
      if ((pointerActive && activeTouchId === null) || autoFireEnabled || keys.has('Space') || keys.has('KeyZ')) {
        fireSleepGun();
      }
      if (novaCtrlBtn) {
        novaCtrlBtn.classList.toggle('is-nova-ready', player.nova >= 100);
        novaCtrlBtn.textContent = player.nova >= 100 ? '⚡ TRANCE NOVA READY!' : `⚡ NOVA ${Math.floor(player.nova)}%`;
      }

      player.x = Math.max(46, Math.min(W * 0.62, player.x));
      player.y = Math.max(44, Math.min(H - 44, player.y));
      if (player.fireCooldown > 0) player.fireCooldown = Math.max(0, player.fireCooldown - dt);
      if (player.overdriveTimer > 0) player.overdriveTimer = Math.max(0, player.overdriveTimer - dt);
      if (player.invulnTimer > 0) player.invulnTimer = Math.max(0, player.invulnTimer - dt);
      if (comboTimer > 0) {
        comboTimer = Math.max(0, comboTimer - dt);
        if (comboTimer === 0) {
          combo = 1;
          syncHud();
        }
      }

      // Spawn enemies or stage Boss (guarded against respawning during stage-clear transition)
      if (!boss && !stageClearing) {
        if (stageKills >= st.wavesToBoss && enemies.length === 0) {
          spawnBoss();
        } else if (stageKills < st.wavesToBoss) {
          spawnTimer -= dt;
          if (spawnTimer <= 0) {
            spawnEnemy();
            spawnTimer = Math.max(24, 52 - stageIdx * 9);
          }
        }
      }

      // Update Sleep Gun Spiral Bullets
      for (let i = bullets.length - 1; i >= 0; i--) {
        const b = bullets[i];
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        if (b.x > W + 30 || b.y < -20 || b.y > H + 20) {
          bullets.splice(i, 1);
          continue;
        }

        // Hit enemies
        let consumed = false;
        for (let j = enemies.length - 1; j >= 0; j--) {
          const e = enemies[j];
          if (Math.hypot(b.x - e.x, b.y - e.y) < e.r + b.r) {
            e.hp -= b.dmg;
            consumed = true;
            addParticles(b.x, b.y, '#FAE096', 5);
            if (e.hp <= 0) {
              sound.sleepHit();
              score += e.points * combo;
              combo = Math.min(8, combo + 1);
              maxCombo = Math.max(maxCombo, combo);
              comboTimer = 170;
              stageKills++;
              player.nova = Math.min(100, player.nova + 7);
              addPopup(e.x, e.y, `SLEEP! +${e.points * combo}`, '#D6ABFF', 15);
              addParticles(e.x, e.y, e.color, 16);
              maybeDropPowerup(e.x, e.y);
              enemies.splice(j, 1);
              syncHud();
            }
            break;
          }
        }
        if (consumed) {
          bullets.splice(i, 1);
          continue;
        }

        // Hit Boss
        if (boss && Math.hypot(b.x - boss.x, b.y - boss.y) < boss.r + b.r) {
          boss.hp -= b.dmg;
          bullets.splice(i, 1);
          player.nova = Math.min(100, player.nova + 2.5);
          addParticles(b.x, b.y, '#FAE096', 7);
          if (boss.hp <= 0) {
            handleBossDefeated();
          } else {
            syncHud();
          }
        }
      }

      // Update Enemies
      for (let i = enemies.length - 1; i >= 0; i--) {
        const e = enemies[i];
        e.x -= e.spd * dt;
        if (e.kind === 'specter' || e.kind === 'automaton') {
          e.y = e.baseY + Math.sin(frameTick * 0.06 + e.phase) * 52;
        }
        e.y = Math.max(36, Math.min(H - 36, e.y));

        e.fireCd -= dt;
        if (e.fireCd <= 0 && e.x < W - 40 && e.x > 160) {
          const ang = Math.atan2(player.y - e.y, player.x - e.x);
          enemyBullets.push({ x: e.x - 12, y: e.y, vx: Math.cos(ang) * (4.4 + stageIdx * 0.5), vy: Math.sin(ang) * (4.4 + stageIdx * 0.5), r: 6, color: e.color });
          e.fireCd = Math.max(62, 110 - stageIdx * 16);
        }

        if (Math.hypot(e.x - player.x, e.y - player.y) < e.r + 24) {
          enemies.splice(i, 1);
          damagePlayer();
          continue;
        }
        if (e.x < -50) enemies.splice(i, 1);
      }

      // Update Boss
      if (boss) {
        if (boss.x > boss.targetX) boss.x -= 2.4 * dt;
        boss.phase += (0.03 + stageIdx * 0.008) * dt;
        boss.y = H / 2 + Math.sin(boss.phase) * (H * 0.3);

        boss.fireCd -= dt;
        if (boss.fireCd <= 0) {
          const spread = stageIdx === 2 ? 5 : stageIdx === 1 ? 4 : 3;
          const baseAng = Math.atan2(player.y - boss.y, player.x - boss.x);
          for (let k = 0; k < spread; k++) {
            const offset = (k - (spread - 1) / 2) * 0.24;
            enemyBullets.push({
              x: boss.x - 36,
              y: boss.y,
              vx: Math.cos(baseAng + offset) * (5 + stageIdx * 0.6),
              vy: Math.sin(baseAng + offset) * (5 + stageIdx * 0.6),
              r: 8,
              color: stageIdx === 2 ? '#38F6F6' : '#FF4D79'
            });
          }
          boss.fireCd = Math.max(36, 62 - stageIdx * 10);
        }
      }

      // Update Enemy Bullets
      for (let i = enemyBullets.length - 1; i >= 0; i--) {
        const eb = enemyBullets[i];
        eb.x += eb.vx * dt;
        eb.y += eb.vy * dt;
        if (Math.hypot(eb.x - player.x, eb.y - player.y) < eb.r + 20) {
          enemyBullets.splice(i, 1);
          damagePlayer();
          continue;
        }
        if (eb.x < -20 || eb.x > W + 20 || eb.y < -20 || eb.y > H + 20) enemyBullets.splice(i, 1);
      }

      // Update Power-Ups
      for (let i = powerups.length - 1; i >= 0; i--) {
        const pw = powerups[i];
        pw.x += pw.vx * dt;
        if (Math.hypot(pw.x - player.x, pw.y - player.y) < pw.r + 26) {
          sound.powerup();
          if (pw.type === 'watch') {
            player.overdriveTimer = 360;
            addPopup(pw.x, pw.y, 'POCKET WATCH OVERDRIVE!', '#FAE096', 17);
          } else if (pw.type === 'shield') {
            player.shield = Math.min(2, player.shield + 1);
            addPopup(pw.x, pw.y, 'MESMERPIN SHIELD +1!', '#38F6F6', 17);
          } else {
            player.hp = Math.min(player.maxHp, player.hp + 1);
            addPopup(pw.x, pw.y, 'LOTUS HEAL +1 HP!', '#7CFFAE', 17);
          }
          syncHud();
          powerups.splice(i, 1);
          continue;
        }
        if (pw.x < -30) powerups.splice(i, 1);
      }
    }

    // Draw Sleep Gun Hypnotic Spiral Beams
    for (const b of bullets) {
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.fillStyle = b.over ? '#38F6F6' : '#FAE096';
      ctx.beginPath();
      ctx.arc(0, 0, b.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#B26EFF';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, b.r + 4, frameTick * 0.25, frameTick * 0.25 + Math.PI * 1.4);
      ctx.stroke();
      ctx.restore();
    }

    // Draw Enemy Bullets
    for (const eb of enemyBullets) {
      ctx.fillStyle = eb.color;
      ctx.beginPath();
      ctx.arc(eb.x, eb.y, eb.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(eb.x, eb.y, eb.r * 0.42, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw Powerups
    for (const pw of powerups) {
      ctx.save();
      ctx.translate(pw.x, pw.y + Math.sin(frameTick * 0.12) * 5);
      ctx.fillStyle = 'rgba(20, 10, 42, 0.9)';
      ctx.strokeStyle = pw.type === 'watch' ? '#FAE096' : pw.type === 'shield' ? '#38F6F6' : '#7CFFAE';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, pw.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.font = '15px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(pw.type === 'watch' ? '🕰️' : pw.type === 'shield' ? '🌀' : '🪷', 0, 1);
      ctx.restore();
    }

    // Draw Enemies, Boss & Heroine
    enemies.forEach(drawEnemy);
    if (boss) drawBoss(boss);
    drawMFHypnoGoddess(player);

    // Draw Particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.life -= dt;
      ctx.globalAlpha = Math.max(0, pt.life / 40);
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      ctx.fill();
      if (pt.life <= 0) particles.splice(i, 1);
    }
    ctx.globalAlpha = 1;

    // Draw Floating "SLEEP!" & Score Popups
    for (let i = popups.length - 1; i >= 0; i--) {
      const pop = popups[i];
      pop.y -= 1.1 * dt;
      pop.life -= dt;
      ctx.globalAlpha = Math.max(0, pop.life / pop.maxLife);
      ctx.fillStyle = pop.color;
      ctx.font = `800 ${pop.size}px Cinzel, sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(pop.text, pop.x, pop.y);
      if (pop.life <= 0) popups.splice(i, 1);
    }
    ctx.globalAlpha = 1;

    // Stage progress meter (when boss hasn't spawned yet)
    if (state === 'playing' && !boss && !stageClearing) {
      const pct = Math.min(1, stageKills / st.wavesToBoss);
      ctx.fillStyle = 'rgba(5,2,10,0.65)';
      ctx.fillRect(W - 210, 14, 194, 18);
      ctx.fillStyle = st.accent;
      ctx.fillRect(W - 208, 16, 190 * pct, 14);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`BOSS WAVE: ${stageKills}/${st.wavesToBoss}`, W - 113, 26);
    }

    if (state === 'paused') {
      ctx.fillStyle = 'rgba(5, 2, 10, 0.74)';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#FAE096';
      ctx.font = 'bold 34px Cinzel, serif';
      ctx.textAlign = 'center';
      ctx.fillText('PAUSED', W / 2, H / 2);
    }

    ctx.restore();
  };

  // --- EVENT LISTENERS ---
  const onKeyDown = (e) => {
    const tag = String(document.activeElement?.tagName || '').toUpperCase();
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (state !== 'playing' && state !== 'paused' && state !== 'stageBanner') return;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
      e.preventDefault();
    }
    keys.add(e.code);
    if (state === 'playing' && (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyE' || e.code === 'KeyX')) {
      triggerTranceNova();
    }
    if (e.code === 'KeyP' && (state === 'playing' || state === 'paused')) {
      state = state === 'playing' ? 'paused' : 'playing';
      if (pauseCtrlBtn) pauseCtrlBtn.textContent = state === 'paused' ? '▶ Resume' : '⏸ Pause';
    }
  };
  const onKeyUp = (e) => keys.delete(e.code);
  const onWindowBlur = () => {
    keys.clear();
    pointerActive = false;
    activeTouchId = null;
    lastTouchCanvasPos = null;
  };

  const canvasCoords = (e) => {
    const rect = canvas.getBoundingClientRect();
    const rw = Math.max(1, rect.width);
    const rh = Math.max(1, rect.height);
    return {
      x: ((e.clientX - rect.left) / rw) * W,
      y: ((e.clientY - rect.top) / rh) * H
    };
  };

  canvas.addEventListener('pointerdown', (e) => {
    if (state !== 'playing' && state !== 'stageBanner') return;
    e.preventDefault();
    try { canvas.setPointerCapture?.(e.pointerId); } catch (_) {}
    pointerActive = true;
    const pos = canvasCoords(e);
    if (e.pointerType === 'touch') {
      // Relative thumb drag so your finger NEVER blocks MF HypnoGoddess or incoming shots!
      activeTouchId = e.pointerId;
      lastTouchCanvasPos = pos;
      autoFireEnabled = true;
      syncFireBtn();
    } else {
      activeTouchId = null;
      pointerTarget = pos;
      hoverTarget = pos;
    }
    if (state === 'playing') fireSleepGun();
  });
  canvas.addEventListener('pointermove', (e) => {
    if (state !== 'playing' && state !== 'stageBanner') return;
    const pos = canvasCoords(e);
    if (e.pointerType === 'touch') {
      if (!pointerActive || activeTouchId !== e.pointerId || !lastTouchCanvasPos) return;
      e.preventDefault();
      const dx = (pos.x - lastTouchCanvasPos.x) * 1.28;
      const dy = (pos.y - lastTouchCanvasPos.y) * 1.28;
      player.x = Math.max(46, Math.min(W * 0.62, player.x + dx));
      player.y = Math.max(44, Math.min(H - 44, player.y + dy));
      lastTouchCanvasPos = pos;
    } else if (activeTouchId === null) {
      if (pointerActive) {
        pointerTarget = pos;
      } else {
        hoverTarget = pos;
      }
    }
  });
  canvas.addEventListener('pointerleave', () => {
    if (!pointerActive) hoverTarget = null;
  });
  const endPointer = (e) => {
    if (activeTouchId !== null && e?.pointerId !== undefined && e.pointerId !== activeTouchId) return;
    pointerActive = false;
    activeTouchId = null;
    lastTouchCanvasPos = null;
  };
  const onFullscreenChange = () => {
    const isNativeFs = document.fullscreenElement === cabinetWrap;
    if (fsExitBtn) fsExitBtn.style.display = (isNativeFs || mobileFullscreen) ? 'inline-flex' : 'none';
    if (fsHeaderBtn) fsHeaderBtn.textContent = (isNativeFs || mobileFullscreen) ? '✕ Exit Fullscreen' : '⛶ Fullscreen';
  };
  window.addEventListener('pointerup', endPointer);
  window.addEventListener('pointercancel', endPointer);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', onWindowBlur);
  document.addEventListener('fullscreenchange', onFullscreenChange);

  document.getElementById('hg-game-start-btn')?.addEventListener('click', startNewGame);
  document.getElementById('hg-game-start-fs-btn')?.addEventListener('click', () => {
    if (useCssFullscreen || !cabinetWrap?.requestFullscreen) {
      setMobileFullscreen(true);
    } else {
      cabinetWrap.requestFullscreen().catch(() => setMobileFullscreen(true));
    }
    startNewGame();
  });
  fireCtrlBtn?.addEventListener('click', () => {
    if (state === 'title' || state === 'gameover' || state === 'victory') {
      startNewGame();
      return;
    }
    autoFireEnabled = !autoFireEnabled;
    syncFireBtn();
    if (state === 'playing') fireSleepGun();
  });
  novaCtrlBtn?.addEventListener('click', triggerTranceNova);
  pauseCtrlBtn?.addEventListener('click', () => {
    if (state === 'playing') {
      state = 'paused';
      pauseCtrlBtn.textContent = '▶ Resume';
    } else if (state === 'paused') {
      state = 'playing';
      pauseCtrlBtn.textContent = '⏸ Pause';
    }
  });
  fsExitBtn?.addEventListener('click', () => {
    setMobileFullscreen(false);
    if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
  });

  const muteBtn = document.getElementById('hg-game-mute');
  muteBtn?.addEventListener('click', () => {
    sound.muted = !sound.muted;
    muteBtn.textContent = sound.muted ? '🔇 Sound: OFF' : '🔊 Sound: ON';
  });

  fsHeaderBtn?.addEventListener('click', () => {
    if (mobileFullscreen) {
      setMobileFullscreen(false);
      return;
    }
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
      return;
    }
    if (useCssFullscreen || !cabinetWrap?.requestFullscreen) {
      setMobileFullscreen(true);
      return;
    }
    cabinetWrap.requestFullscreen().catch(() => setMobileFullscreen(true));
  });

  lbForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!lastSubmittedRun) return;
    const tag = (lbNameInput?.value || 'MYSTIC').trim().toUpperCase();
    saveLeaderboardScore({ ...lastSubmittedRun, name: tag });
    renderLeaderboard(tag, lastSubmittedRun.score);
    lbForm.style.display = 'none';
    lastSubmittedRun = null;
  });

  syncHud();
  loop();

  return {
    destroy() {
      cancelAnimationFrame(rafId);
      clearTimeout(stageAdvanceTimer);
      sound.stopBeat();
      setMobileFullscreen(false);
      window.removeEventListener('pointerup', endPointer);
      window.removeEventListener('pointercancel', endPointer);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onWindowBlur);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
    }
  };
}
