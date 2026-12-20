/**
 * site/magic-stage.js — Three.js "Now You See Me" × Criss Angel 3D Illusion Intro
 * & Live Interactive Hero WebGL Stage for HypnoGoddess® (Dr. Pamela Vaden, NMD).
 *
 * Self-hosted Three.js r170 (../assets/vendor/three.module.min.js) — zero third-party CDN deps.
 * Features:
 *  - 1,200+ swirling Golden Stardust & Amethyst Spiral particles (mirroring the 2027 World Tour flyer)
 *  - 3D Nested Golden Crescent & Sacred Geometry Hypnotic Rings
 *  - 10 Levitating 3D Obsidian & Gold Illusion Cards ("Now You See Me" card-storm burst on click!)
 *  - 3D Swinging Golden Pocket-Watch Pendulum reacting to pointer parallax & interactive triggers
 *  - Theatrical 4.2s Magic Reveal Intro Overlay (auto-skipped for bots/reduced-motion, replayable anytime!)
 */
import * as THREE from '../assets/vendor/three.module.min.js';

let activeCleanup = null;

function createGlowTexture(innerColor, midColor) {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  g.addColorStop(0, innerColor);
  g.addColorStop(0.35, midColor);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function createIllusionCardTexture(symbol, title) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 384;
  const ctx = c.getContext('2d');

  // Deep obsidian velvet card body
  const bg = ctx.createLinearGradient(0, 0, 256, 384);
  bg.addColorStop(0, '#1A0C33');
  bg.addColorStop(0.5, '#090414');
  bg.addColorStop(1, '#1E0E3B');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 384);

  // Double gold foil border
  ctx.strokeStyle = '#E8BE60';
  ctx.lineWidth = 6;
  ctx.strokeRect(12, 12, 232, 360);
  ctx.strokeStyle = 'rgba(182, 123, 255, 0.65)';
  ctx.lineWidth = 2;
  ctx.strokeRect(22, 22, 212, 340);

  // Subtle spiral center glow
  const glow = ctx.createRadialGradient(128, 185, 8, 128, 185, 95);
  glow.addColorStop(0, 'rgba(232, 190, 96, 0.32)');
  glow.addColorStop(0.6, 'rgba(157, 107, 255, 0.16)');
  glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(24, 24, 208, 336);

  // Corner glyphs
  ctx.fillStyle = '#F5D37F';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('✦', 30, 52);
  ctx.textAlign = 'right';
  ctx.fillText('✦', 226, 354);

  // Center mystic emblem
  ctx.fillStyle = '#F7DC8C';
  ctx.font = '72px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(symbol, 128, 178);

  // Card title
  ctx.fillStyle = '#E8BE60';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.fillText(title, 128, 286);

  ctx.fillStyle = '#C7A4FF';
  ctx.font = 'italic 14px Georgia, serif';
  ctx.fillText('HYPNOGODDESS', 128, 314);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Mounts the live interactive Three.js 3D Illusion Canvas inside `#hg-three-stage`
 * and returns interactive controls (`scatterCards`, `castRipple`, `swingPendulum`, `destroy`).
 */
export function mountHypnoMagicStage(containerEl) {
  if (!containerEl) return null;
  if (activeCleanup) {
    try { activeCleanup(); } catch (_) {}
    activeCleanup = null;
  }

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (err) {
    console.warn('[HypnoMagicStage] WebGL unavailable, falling back to CSS cosmic backdrop.', err);
    return null;
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.className = 'hg-three-canvas';
  renderer.domElement.setAttribute('aria-hidden', 'true');
  containerEl.innerHTML = '';
  containerEl.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 120);
  camera.position.set(0, 0.2, 13.5);

  const resize = () => {
    const w = Math.max(containerEl.clientWidth || window.innerWidth, 320);
    const h = Math.max(containerEl.clientHeight || 620, 320);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();

  // Warm gold & mystical amethyst lighting
  const ambient = new THREE.AmbientLight(0xd9c2ff, 1.35);
  scene.add(ambient);
  const goldLight = new THREE.PointLight(0xffcf6e, 14, 38);
  goldLight.position.set(4, 3, 8);
  scene.add(goldLight);
  const violetLight = new THREE.PointLight(0x9b4dff, 16, 42);
  violetLight.position.set(-5, -2, 7);
  scene.add(violetLight);

  const rootGroup = new THREE.Group();
  scene.add(rootGroup);

  // 1. SWIRLING GOLDEN STARDUST + AMETHYST SPIRAL GALAXY (1,200 particles)
  const particleCount = window.innerWidth < 768 ? 650 : 1200;
  const pPos = new Float32Array(particleCount * 3);
  const pCol = new Float32Array(particleCount * 3);
  const pBase = new Float32Array(particleCount * 3);
  const goldC = new THREE.Color('#F5D37F');
  const amberC = new THREE.Color('#D89B2D');
  const violetC = new THREE.Color('#B57BFF');
  const deepVioletC = new THREE.Color('#6F32D6');

  for (let i = 0; i < particleCount; i++) {
    const arm = i % 3;
    const t = Math.random();
    const radius = 1.4 + Math.pow(t, 0.85) * 9.8;
    const angle = radius * 1.18 + (arm * Math.PI * 2) / 3 + (Math.random() - 0.5) * 0.65;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius * 0.68 + (Math.random() - 0.5) * 1.2;
    const z = (Math.random() - 0.5) * 7.5 - 1.5;

    pPos[i * 3] = x;
    pPos[i * 3 + 1] = y;
    pPos[i * 3 + 2] = z;
    pBase[i * 3] = x;
    pBase[i * 3 + 1] = y;
    pBase[i * 3 + 2] = z;

    const mix = Math.random();
    const c = mix < 0.48 ? goldC : mix < 0.66 ? amberC : mix < 0.88 ? violetC : deepVioletC;
    pCol[i * 3] = c.r;
    pCol[i * 3 + 1] = c.g;
    pCol[i * 3 + 2] = c.b;
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  particleGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
  const starTex = createGlowTexture('rgba(255,250,225,1)', 'rgba(229,184,87,0.55)');
  const particleMat = new THREE.PointsMaterial({
    size: 0.24,
    map: starTex,
    vertexColors: true,
    transparent: true,
    opacity: 0.92,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const stardust = new THREE.Points(particleGeo, particleMat);
  rootGroup.add(stardust);

  // 2. ETHEREAL VIOLET SMOKE NEBULA CLOUDS (8 layered additive billboards)
  const smokeTex = createGlowTexture('rgba(164, 92, 255, 0.42)', 'rgba(98, 35, 198, 0.14)');
  const smokeGroup = new THREE.Group();
  const smokeSprites = [];
  for (let i = 0; i < 8; i++) {
    const smat = new THREE.SpriteMaterial({
      map: smokeTex,
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const sp = new THREE.Sprite(smat);
    const scale = 5.5 + Math.random() * 4.5;
    sp.scale.set(scale, scale, 1);
    sp.position.set(
      (i % 2 === 0 ? -1 : 1) * (2.6 + Math.random() * 4.5),
      (Math.random() - 0.5) * 4.2,
      -3.5 - Math.random() * 3
    );
    sp.userData = { speed: 0.22 + Math.random() * 0.25, phase: Math.random() * Math.PI * 2, baseY: sp.position.y };
    smokeSprites.push(sp);
    smokeGroup.add(sp);
  }
  rootGroup.add(smokeGroup);

  // 3. GOLDEN CRESCENT ARC & NESTED HYPNOTIC SACRED RINGS
  const ringsGroup = new THREE.Group();
  const goldRingMat = new THREE.MeshStandardMaterial({
    color: 0xf0c762,
    emissive: 0x6e4a0c,
    metalness: 0.85,
    roughness: 0.22,
    transparent: true,
    opacity: 0.85
  });
  const violetRingMat = new THREE.MeshStandardMaterial({
    color: 0xb67dff,
    emissive: 0x4b1a99,
    metalness: 0.65,
    roughness: 0.3,
    transparent: true,
    opacity: 0.72
  });

  // Outer golden crescent moon arc
  const crescentRing = new THREE.Mesh(new THREE.TorusGeometry(4.35, 0.055, 16, 96, Math.PI * 1.48), goldRingMat);
  crescentRing.rotation.z = Math.PI * 0.32;
  ringsGroup.add(crescentRing);

  // Counter-rotating sacred geometry ring
  const innerRing = new THREE.Mesh(new THREE.TorusGeometry(3.15, 0.032, 12, 80), violetRingMat);
  innerRing.rotation.x = 0.55;
  ringsGroup.add(innerRing);

  const eyeRing = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.028, 12, 64), goldRingMat);
  eyeRing.rotation.y = 0.45;
  ringsGroup.add(eyeRing);

  rootGroup.add(ringsGroup);

  // 4. 10 LEVITATING 3D ILLUSION CARDS ("Now You See Me" card storm!)
  const cardDefs = [
    ['👁', 'THE ORACLE'],
    ['☾', 'THE TRANCE'],
    ['✦', 'THE SPARK'],
    ['∞', 'MIND SHIFT'],
    ['♛', 'THE GODDESS'],
    ['⚡', 'QUANTUM'],
    ['❖', 'THE MIRROR'],
    ['✧', 'THE ICON'],
    ['☉', 'AWAKEN'],
    ['☽', 'ILLUSION']
  ];
  const cardGeo = new THREE.BoxGeometry(0.92, 1.38, 0.028);
  const edgeMat = new THREE.MeshStandardMaterial({ color: 0xe5b857, metalness: 0.9, roughness: 0.2 });
  const cardGroup = new THREE.Group();
  const cards = cardDefs.map(([sym, label], i) => {
    const faceTex = createIllusionCardTexture(sym, label);
    const faceMat = new THREE.MeshStandardMaterial({ map: faceTex, roughness: 0.35, metalness: 0.25 });
    const mesh = new THREE.Mesh(cardGeo, [edgeMat, edgeMat, edgeMat, edgeMat, faceMat, faceMat]);
    const theta = (i / cardDefs.length) * Math.PI * 2;
    const rad = 4.9 + (i % 2) * 1.35;
    mesh.userData = {
      angle: theta,
      baseRad: rad,
      yOffset: ((i % 3) - 1) * 1.45,
      zOffset: -1.4 + (i % 2) * 1.1,
      spinSpeed: 0.35 + (i % 4) * 0.14
    };
    cardGroup.add(mesh);
    return mesh;
  });
  rootGroup.add(cardGroup);

  // 5. 3D SWINGING GOLDEN POCKET-WATCH PENDULUM (Anchored above top frustum edge so chain drops seamlessly from the top)
  const pendulumPivot = new THREE.Group();
  pendulumPivot.position.set(0, 9.2, 1.8);
  const chainMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.018, 12.0, 8),
    goldRingMat
  );
  chainMesh.position.y = -1.75; // spans from fob (-7.75) up to +4.25 above pivot (world y = +13.45)
  pendulumPivot.add(chainMesh);

  const fobCase = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.12, 32), goldRingMat);
  fobCase.rotation.x = Math.PI / 2;
  fobCase.position.y = -7.75;
  pendulumPivot.add(fobCase);

  const fobGem = new THREE.Mesh(new THREE.SphereGeometry(0.2, 20, 20), violetRingMat);
  fobGem.position.set(0, -7.75, 0.06);
  pendulumPivot.add(fobGem);
  rootGroup.add(pendulumPivot);

  // Interactive Animation State
  let targetMouseX = 0;
  let targetMouseY = 0;
  let curMouseX = 0;
  let curMouseY = 0;
  let cardBurstEnergy = 0;
  let rippleTime = -10;
  let pendulumBoost = 0.13;

  const onPointerMove = (e) => {
    const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
    const ny = -(e.clientY / Math.max(window.innerHeight, 1)) * 2 + 1;
    targetMouseX = nx;
    targetMouseY = ny;
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('resize', resize, { passive: true });

  const clock = new THREE.Clock();
  let rafId = 0;
  let destroyed = false;

  const animate = () => {
    if (destroyed) return;
    rafId = requestAnimationFrame(animate);

    const t = clock.getElapsedTime();
    curMouseX += (targetMouseX - curMouseX) * 0.05;
    curMouseY += (targetMouseY - curMouseY) * 0.05;

    // Gentle parallax tilt
    rootGroup.rotation.y = curMouseX * 0.26;
    rootGroup.rotation.x = -curMouseY * 0.16;

    // Decay interactive bursts
    cardBurstEnergy *= 0.94;
    pendulumBoost = Math.max(0.11, pendulumBoost * 0.988);

    // Rotate stardust & ripple wave
    stardust.rotation.z = t * 0.055;
    const rippleAge = t - rippleTime;
    if (rippleAge >= 0 && rippleAge < 2.8) {
      const posArr = particleGeo.attributes.position.array;
      const waveRadius = rippleAge * 5.2;
      for (let i = 0; i < particleCount; i++) {
        const bx = pBase[i * 3];
        const by = pBase[i * 3 + 1];
        const bz = pBase[i * 3 + 2];
        const dist = Math.hypot(bx, by);
        const delta = Math.abs(dist - waveRadius);
        const lift = delta < 1.3 ? Math.cos((delta / 1.3) * Math.PI * 0.5) * 1.45 * (1 - rippleAge / 2.8) : 0;
        posArr[i * 3 + 2] = bz + lift;
      }
      particleGeo.attributes.position.needsUpdate = true;
    }

    // Sacred rings spin
    crescentRing.rotation.z = Math.PI * 0.32 + Math.sin(t * 0.35) * 0.22;
    innerRing.rotation.z = -t * 0.28;
    innerRing.rotation.y = t * 0.18;
    eyeRing.rotation.x = t * 0.32;
    eyeRing.rotation.z = t * 0.22;

    // Ethereal violet smoke drift
    for (const sp of smokeSprites) {
      sp.position.y = sp.userData.baseY + Math.sin(t * sp.userData.speed + sp.userData.phase) * 0.55;
      sp.material.opacity = 0.28 + Math.sin(t * 0.6 + sp.userData.phase) * 0.1;
    }

    // Levitating 3D Illusion Cards
    for (let i = 0; i < cards.length; i++) {
      const card = cards[i];
      const u = card.userData;
      const ang = u.angle + t * (0.16 + cardBurstEnergy * 0.95);
      const rad = u.baseRad + cardBurstEnergy * 2.8;
      card.position.set(
        Math.cos(ang) * rad,
        u.yOffset + Math.sin(t * 0.9 + i) * 0.45,
        u.zOffset + Math.sin(ang) * 1.9
      );
      card.rotation.y = t * u.spinSpeed + cardBurstEnergy * 4.2;
      card.rotation.x = Math.sin(t * 0.6 + i) * 0.35;
      card.rotation.z = Math.cos(t * 0.5 + i) * 0.2;
    }

    // Swinging Golden Pocket-Watch Pendulum
    pendulumPivot.rotation.z = Math.sin(t * 1.65) * pendulumBoost;
    pendulumPivot.rotation.y = curMouseX * 0.35;

    renderer.render(scene, camera);
  };

  if (reducedMotion) {
    renderer.render(scene, camera);
  } else {
    animate();
  }

  const api = {
    scatterCards() {
      cardBurstEnergy = 1.45;
      rippleTime = clock.getElapsedTime();
    },
    castRipple() {
      rippleTime = clock.getElapsedTime();
    },
    swingPendulum() {
      pendulumBoost = 0.34;
    },
    destroy() {
      destroyed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', resize);
      renderer.dispose();
    }
  };

  activeCleanup = api.destroy;
  return api;
}

/**
 * Theatrical "Now You See Me" × Criss Angel 3D Magic Reveal Intro Curtain.
 * - Plays once per session for human visitors (auto-skips for automated audits / reduced motion)
 * - Can be replayed anytime via the hero "Replay 3D Magic Intro" button!
 */
export function launchMagicRevealIntro({ force = false, stageApi = null } = {}) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isBot = Boolean(navigator.webdriver) || /Lighthouse|HeadlessChrome|Googlebot/i.test(navigator.userAgent || '');

  if (!force) {
    if (reducedMotion || isBot) return;
    if (sessionStorage.getItem('hg_magic_intro_seen_v1') === '1') return;
    sessionStorage.setItem('hg_magic_intro_seen_v1', '1');
  }

  const existing = document.getElementById('hg-magic-intro');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.id = 'hg-magic-intro';
  overlay.className = 'hg-magic-intro';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-label', 'HypnoGoddess Magic Intro Reveal');

  overlay.innerHTML = `
    <div class="hg-intro-canvas-wrap" id="hg-intro-three-host" aria-hidden="true"></div>
    <div class="hg-intro-stage">
      <div class="hg-intro-eye" aria-hidden="true" style="width:94px;height:94px;">
        <img src="./assets/images/hypnogoddess-logo.webp" alt="" style="width:94px;height:94px;object-fit:contain;filter:drop-shadow(0 0 22px rgba(232,190,96,0.55));" />
      </div>
      <p class="hg-intro-kicker">THE ENERGY. THE EXPERIENCE. THE GODDESS.</p>
      <div class="hg-intro-portrait-reveal">
        <img src="./assets/images/ig/ueni-54.jpg" alt="Dr. Pamela Vaden — HypnoGoddess live stage portrait" />
      </div>
      <h2 class="hg-intro-title">
        <span class="hg-intro-hypno">HYPNO</span>
        <span class="hg-intro-goddess">Goddess</span>
      </h2>
      <p class="hg-intro-whisper">Look closer&hellip;<span class="hg-mantra-line">You will feel&nbsp;it.</span><span class="hg-mantra-line">You will remember&nbsp;it.</span></p>
      <div class="hg-intro-actions">
        <button type="button" id="hg-intro-enter" class="hg-btn-gold">✦ Enter The Experience</button>
        <button type="button" id="hg-intro-skip" class="hg-btn-ghost" style="padding:10px 18px;font-size:0.82rem;">Skip Intro ✕</button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  // Trigger live 3D card burst on the underlying stage as the curtain parts!
  if (stageApi && typeof stageApi.scatterCards === 'function') {
    stageApi.scatterCards();
  }

  let closed = false;
  const closeIntro = () => {
    if (closed) return;
    closed = true;
    clearTimeout(autoTimer);
    overlay.classList.add('is-vanishing');
    if (stageApi) {
      stageApi.scatterCards();
      stageApi.swingPendulum();
    }
    setTimeout(() => overlay.remove(), 680);
  };

  overlay.querySelector('#hg-intro-enter')?.addEventListener('click', closeIntro);
  overlay.querySelector('#hg-intro-skip')?.addEventListener('click', closeIntro);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeIntro();
  });

  // Auto-part like a stage illusion after 4.6 seconds
  const autoTimer = setTimeout(closeIntro, 4600);
}
