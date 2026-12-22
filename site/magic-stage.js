/**
 * site/magic-stage.js — High-Resolution PBR Three.js 3D Illusion Intro
 * & Live Interactive Hero WebGL Stage for HypnoGoddess® (Dr. Pamela Vaden, NMD).
 *
 * Self-hosted Three.js r170 (../assets/vendor/three.module.min.js) — zero third-party CDN deps.
 * Visual Architecture:
 *  - ACES Filmic tone mapping + procedural PMREM studio softbox environment for liquid-gold reflections
 *  - High-poly lathe-turned heirloom pocket-watch pendulum with sunburst dial & domed sapphire crystal
 *  - Smoothly tapered sculpted golden crescent moon + 160-segment sacred orbital rings
 *  - 8 smoothly rounded, multi-bevel obsidian & gold illusion cards with 512×768 crisp vector filigree
 *  - Fine dual-layer golden stardust & silky amethyst mist
 */
import * as THREE from '../assets/vendor/three.module.min.js';

let activeCleanup = null;

/**
 * Generates a lightweight procedural studio softbox environment map via PMREMGenerator
 * so metallic gold, bevels, and sapphire glass catch smooth realistic highlights.
 */
function buildStudioEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x070312);

  const panelGeo = new THREE.PlaneGeometry(14, 14);
  const panels = [
    // Overhead champagne-gold key softbox
    { pos: [0, 11, 3], rot: [Math.PI / 2, 0, 0], color: 0xfff0c8, scale: [1.3, 1.0, 1] },
    // Right warm gold rim softbox
    { pos: [11, 3, 5], rot: [0, -Math.PI / 2.2, 0], color: 0xffd573, scale: [1.0, 1.2, 1] },
    // Left luminous amethyst rim softbox
    { pos: [-11, 1, 5], rot: [0, Math.PI / 2.2, 0], color: 0xb77cff, scale: [1.1, 1.2, 1] },
    // Subtle front-top specular kicker
    { pos: [2, 6, 12], rot: [0, Math.PI, 0], color: 0xffe9b5, scale: [0.65, 0.45, 1] },
    // Deep violet underfill
    { pos: [0, -10, 2], rot: [-Math.PI / 2, 0, 0], color: 0x451b8a, scale: [1.5, 1.5, 1] }
  ];

  const panelMats = [];
  for (const p of panels) {
    const mat = new THREE.MeshBasicMaterial({ color: p.color, side: THREE.DoubleSide });
    panelMats.push(mat);
    const mesh = new THREE.Mesh(panelGeo, mat);
    mesh.position.set(...p.pos);
    mesh.rotation.set(...p.rot);
    mesh.scale.set(...p.scale);
    envScene.add(mesh);
  }

  const envRT = pmrem.fromScene(envScene, 0.045);
  panelGeo.dispose();
  panelMats.forEach((m) => m.dispose());
  pmrem.dispose();
  return envRT;
}

/**
 * Smooth 256×256 Gaussian starlight / mist texture (zero hard edges or blocky sprites).
 */
function createSmoothRadialTexture(stops) {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const half = size / 2;
  const g = ctx.createRadialGradient(half, half, 0, half, half, half);
  for (const [offset, color] of stops) {
    g.addColorStop(offset, color);
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Draws crisp vector mystical emblems on high-DPI canvas (replaces blurry OS emoji glyphs).
 */
function drawVectorEmblem(ctx, key, cx, cy, r) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = '#F7DC8C';
  ctx.fillStyle = '#F7DC8C';
  ctx.lineWidth = 4.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Subtle concentric halo behind every emblem
  ctx.save();
  ctx.strokeStyle = 'rgba(232, 190, 96, 0.28)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.18, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  switch (key) {
    case 'eye': {
      ctx.beginPath();
      ctx.moveTo(-r * 1.05, 0);
      ctx.quadraticCurveTo(0, -r * 0.78, r * 1.05, 0);
      ctx.quadraticCurveTo(0, r * 0.78, -r * 1.05, 0);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.34, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.14, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'crescent': {
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.78, 0.45, Math.PI * 2 - 0.45, false);
      ctx.arc(r * 0.32, 0, r * 0.62, Math.PI * 2 - 0.58, 0.58, true);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'spiral': {
      ctx.beginPath();
      const turns = 3.2;
      const steps = 140;
      for (let i = 0; i <= steps; i++) {
        const p = i / steps;
        const a = p * turns * Math.PI * 2;
        const rad = p * r * 0.92;
        const x = Math.cos(a) * rad;
        const y = Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      break;
    }
    case 'infinity': {
      ctx.beginPath();
      const steps = 120;
      for (let i = 0; i <= steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        const denom = 1 + Math.sin(a) * Math.sin(a);
        const x = (r * 0.96 * Math.cos(a)) / denom;
        const y = (r * 0.96 * Math.sin(a) * Math.cos(a)) / denom;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();
      break;
    }
    case 'star': {
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        const rad = i % 2 === 0 ? r * 0.95 : r * 0.28;
        const x = Math.cos(a) * rad;
        const y = Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'crown': {
      ctx.beginPath();
      ctx.moveTo(-r * 0.78, r * 0.42);
      ctx.lineTo(-r * 0.88, -r * 0.26);
      ctx.lineTo(-r * 0.36, r * 0.08);
      ctx.lineTo(0, -r * 0.56);
      ctx.lineTo(r * 0.36, r * 0.08);
      ctx.lineTo(r * 0.88, -r * 0.26);
      ctx.lineTo(r * 0.78, r * 0.42);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-r * 0.72, r * 0.58);
      ctx.lineTo(r * 0.72, r * 0.58);
      ctx.stroke();
      break;
    }
    case 'sun': {
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.36, 0, Math.PI * 2);
      ctx.fill();
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6;
        const r1 = r * 0.52;
        const r2 = i % 2 === 0 ? r * 0.94 : r * 0.74;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
        ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
        ctx.stroke();
      }
      break;
    }
    default: {
      // Faceted mystic diamond
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.92);
      ctx.lineTo(r * 0.68, 0);
      ctx.lineTo(0, r * 0.92);
      ctx.lineTo(-r * 0.68, 0);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.52);
      ctx.lineTo(r * 0.36, 0);
      ctx.lineTo(0, r * 0.52);
      ctx.lineTo(-r * 0.36, 0);
      ctx.closePath();
      ctx.fill();
      break;
    }
  }
  ctx.restore();
}

function drawRoundedRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/**
 * High-resolution 512×768 illusion card face texture with crisp gold filigree & vector emblem.
 */
function createIllusionCardTexture(emblemKey, title, maxAnisotropy = 4) {
  const w = 512;
  const h = 768;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');

  // Rich midnight obsidian-velvet backdrop
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#190B32');
  bg.addColorStop(0.48, '#090414');
  bg.addColorStop(1, '#1E0E3D');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Soft radial inner spotlight
  const glow = ctx.createRadialGradient(w / 2, h * 0.44, 10, w / 2, h * 0.44, 210);
  glow.addColorStop(0, 'rgba(232, 190, 96, 0.24)');
  glow.addColorStop(0.55, 'rgba(157, 107, 255, 0.12)');
  glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Double rounded gold-foil filigree borders
  drawRoundedRectPath(ctx, 24, 24, w - 48, h - 48, 28);
  ctx.strokeStyle = '#E8BE60';
  ctx.lineWidth = 4;
  ctx.stroke();

  drawRoundedRectPath(ctx, 40, 40, w - 80, h - 80, 20);
  ctx.strokeStyle = 'rgba(182, 123, 255, 0.48)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Delicate 4-point corner diamonds
  const drawMiniStar = (sx, sy, sr) => {
    ctx.save();
    ctx.translate(sx, sy);
    ctx.fillStyle = '#FAE096';
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const rad = i % 2 === 0 ? sr : sr * 0.3;
      if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
      else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };
  drawMiniStar(72, 74, 12);
  drawMiniStar(w - 72, 74, 12);
  drawMiniStar(72, h - 74, 12);
  drawMiniStar(w - 72, h - 74, 12);

  // Crisp vector mystic emblem in center
  drawVectorEmblem(ctx, emblemKey, w / 2, h * 0.43, 86);

  // Thin ornamental divider line
  ctx.strokeStyle = 'rgba(232, 190, 96, 0.5)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(120, h * 0.68);
  ctx.lineTo(w - 120, h * 0.68);
  ctx.stroke();

  // Sharp serif typography
  ctx.fillStyle = '#FAE096';
  ctx.font = '700 30px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, w / 2, h * 0.75);

  ctx.fillStyle = '#C7A4FF';
  ctx.font = 'italic 22px Georgia, "Times New Roman", serif';
  ctx.fillText('HYPNOGODDESS', w / 2, h * 0.82);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(maxAnisotropy, 8);
  tex.needsUpdate = true;
  return tex;
}

/**
 * High-resolution 512×512 sunburst pocket-watch dial texture with hypnotic golden spiral & markers.
 */
function createWatchDialTexture(maxAnisotropy = 4) {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;

  // Obsidian-violet sunburst dial
  const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, 250);
  grad.addColorStop(0, '#241145');
  grad.addColorStop(0.55, '#0F071F');
  grad.addColorStop(1, '#05020A');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Outer fine track rings
  ctx.strokeStyle = 'rgba(232, 190, 96, 0.65)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, 224, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(232, 190, 96, 0.25)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, 186, 0, Math.PI * 2);
  ctx.stroke();

  // 60 fine minute/hour ticks
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2 - Math.PI / 2;
    const isHour = i % 5 === 0;
    const rOuter = 220;
    const rInner = isHour ? 192 : 208;
    ctx.strokeStyle = isHour ? '#FAE096' : 'rgba(232, 190, 96, 0.45)';
    ctx.lineWidth = isHour ? 4.5 : 1.6;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * rInner, cy + Math.sin(a) * rInner);
    ctx.lineTo(cx + Math.cos(a) * rOuter, cy + Math.sin(a) * rOuter);
    ctx.stroke();
  }

  // Smooth golden hypnotic spiral inside the dial
  ctx.strokeStyle = 'rgba(232, 190, 96, 0.72)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  const steps = 220;
  for (let i = 0; i <= steps; i++) {
    const p = i / steps;
    const a = p * Math.PI * 8;
    const rad = 22 + p * 145;
    const x = cx + Math.cos(a) * rad;
    const y = cy + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Slender gold watch hands
  ctx.strokeStyle = '#FFF0C2';
  ctx.lineCap = 'round';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + 88, cy - 72);
  ctx.stroke();

  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx - 125, cy - 42);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(maxAnisotropy, 8);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Builds a smoothly rounded card shape for beveled ExtrudeGeometry & matching UV-mapped face planes.
 */
function createRoundedCardShape(width, height, radius) {
  const s = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  s.moveTo(x + radius, y);
  s.lineTo(x + width - radius, y);
  s.quadraticCurveTo(x + width, y, x + width, y + radius);
  s.lineTo(x + width, y + height - radius);
  s.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  s.lineTo(x + radius, y + height);
  s.quadraticCurveTo(x, y + height, x, y + height - radius);
  s.lineTo(x, y + radius);
  s.quadraticCurveTo(x, y, x + radius, y);
  return s;
}

function createRoundedCardFaceGeometry(width, height, radius) {
  const shape = createRoundedCardShape(width, height, radius);
  const geo = new THREE.ShapeGeometry(shape, 24);
  const pos = geo.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = (pos.getX(i) + width / 2) / width;
    uv[i * 2 + 1] = (pos.getY(i) + height / 2) / height;
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return geo;
}

/**
 * Builds a smoothly tapered sculpted crescent moon arc (swells at center, tapers to refined points at both tips).
 */
function createTaperedCrescentGeometry(radius = 4.35, maxTube = 0.068, arcSpan = Math.PI * 1.46, radialSegs = 144, tubularSegs = 28) {
  const positions = [];
  const normals = [];
  const indices = [];

  for (let i = 0; i <= radialSegs; i++) {
    const u = i / radialSegs;
    const theta = (u - 0.5) * arcSpan;
    // Smooth sine-bell taper from fine tips to graceful belly
    const profile = Math.pow(Math.sin(u * Math.PI), 0.72);
    const tubeR = Math.max(0.0025, maxTube * profile);

    const cx = Math.cos(theta) * radius;
    const cy = Math.sin(theta) * radius;

    const rx = Math.cos(theta);
    const ry = Math.sin(theta);

    for (let j = 0; j <= tubularSegs; j++) {
      const phi = (j / tubularSegs) * Math.PI * 2;
      const cosP = Math.cos(phi);
      const sinP = Math.sin(phi);

      const nx = rx * cosP;
      const ny = ry * cosP;
      const nz = sinP;

      positions.push(cx + nx * tubeR, cy + ny * tubeR, nz * tubeR);
      normals.push(nx, ny, nz);
    }
  }

  const stride = tubularSegs + 1;
  for (let i = 0; i < radialSegs; i++) {
    for (let j = 0; j < tubularSegs; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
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
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch (err) {
    console.warn('[HypnoMagicStage] WebGL unavailable, falling back to CSS cosmic backdrop.', err);
    return null;
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  renderer.domElement.className = 'hg-three-canvas';
  renderer.domElement.setAttribute('aria-hidden', 'true');
  renderer.domElement.style.opacity = '0';
  renderer.domElement.style.transition = 'opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1)';
  containerEl.innerHTML = '';
  containerEl.appendChild(renderer.domElement);

  const maxAniso = renderer.capabilities?.getMaxAnisotropy?.() || 4;
  const scene = new THREE.Scene();

  // Procedural studio softbox IBL for smooth liquid-gold & sapphire reflections
  const envRT = buildStudioEnvironment(renderer);
  scene.environment = envRT.texture;

  const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 120);
  camera.position.set(0, 0.15, 14.2);

  const resize = () => {
    const w = Math.max(containerEl.clientWidth || window.innerWidth, 320);
    const h = Math.max(containerEl.clientHeight || 620, 320);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();

  const disposables = [];
  const track = (obj) => {
    disposables.push(obj);
    return obj;
  };

  // Studio 3-point lighting complementing the PMREM environment
  const hemiLight = new THREE.HemisphereLight(0xf6e7ff, 0x16092e, 0.9);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xffe6a3, 2.2);
  keyLight.position.set(5, 7, 10);
  scene.add(keyLight);

  const rimViolet = new THREE.PointLight(0xb26eff, 18, 42, 1.4);
  rimViolet.position.set(-6.5, -2.5, 7.5);
  scene.add(rimViolet);

  const rimGold = new THREE.PointLight(0xffcf6e, 14, 38, 1.5);
  rimGold.position.set(6.5, 3.5, 8.5);
  scene.add(rimGold);

  const rootGroup = new THREE.Group();
  scene.add(rootGroup);

  // 1. DUAL-LAYER FINE GOLDEN STARDUST & SOFT BOKEH GLINTS
  const particleCount = window.innerWidth < 768 ? 550 : 950;
  const pPos = new Float32Array(particleCount * 3);
  const pCol = new Float32Array(particleCount * 3);
  const pBase = new Float32Array(particleCount * 3);
  const goldC = new THREE.Color('#FCE6A6');
  const amberC = new THREE.Color('#E3AA3E');
  const violetC = new THREE.Color('#C492FF');
  const whiteGoldC = new THREE.Color('#FFF8E6');

  for (let i = 0; i < particleCount; i++) {
    const arm = i % 3;
    const t = Math.random();
    const radius = 1.6 + Math.pow(t, 0.88) * 10.4;
    const angle = radius * 1.12 + (arm * Math.PI * 2) / 3 + (Math.random() - 0.5) * 0.58;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius * 0.66 + (Math.random() - 0.5) * 1.1;
    const z = (Math.random() - 0.5) * 7.2 - 1.8;

    pPos[i * 3] = x;
    pPos[i * 3 + 1] = y;
    pPos[i * 3 + 2] = z;
    pBase[i * 3] = x;
    pBase[i * 3 + 1] = y;
    pBase[i * 3 + 2] = z;

    const mix = Math.random();
    const c = mix < 0.25 ? whiteGoldC : mix < 0.6 ? goldC : mix < 0.78 ? amberC : violetC;
    pCol[i * 3] = c.r;
    pCol[i * 3 + 1] = c.g;
    pCol[i * 3 + 2] = c.b;
  }

  const particleGeo = track(new THREE.BufferGeometry());
  particleGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  particleGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));

  const fineStarTex = track(
    createSmoothRadialTexture([
      [0.0, 'rgba(255, 252, 240, 1.0)'],
      [0.16, 'rgba(255, 232, 165, 0.85)'],
      [0.42, 'rgba(232, 190, 96, 0.22)'],
      [0.75, 'rgba(178, 110, 255, 0.04)'],
      [1.0, 'rgba(0, 0, 0, 0)']
    ])
  );

  const particleMat = track(
    new THREE.PointsMaterial({
      size: 0.145,
      map: fineStarTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
  );
  const stardust = new THREE.Points(particleGeo, particleMat);
  rootGroup.add(stardust);

  // Soft outer bokeh glints (sparse, luminous, non-cluttering)
  const bokehCount = window.innerWidth < 768 ? 55 : 110;
  const bPos = new Float32Array(bokehCount * 3);
  for (let i = 0; i < bokehCount; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 3.2 + Math.random() * 8.2;
    bPos[i * 3] = Math.cos(a) * r;
    bPos[i * 3 + 1] = Math.sin(a) * r * 0.65;
    bPos[i * 3 + 2] = -2.5 - Math.random() * 4.5;
  }
  const bokehGeo = track(new THREE.BufferGeometry());
  bokehGeo.setAttribute('position', new THREE.BufferAttribute(bPos, 3));
  const bokehMat = track(
    new THREE.PointsMaterial({
      size: 0.34,
      map: fineStarTex,
      color: 0xf7dc8c,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
  );
  const bokehField = new THREE.Points(bokehGeo, bokehMat);
  rootGroup.add(bokehField);

  // 2. SILKY AMETHYST NEBULA MIST (6 subtle multi-stop atmospheric clouds)
  const smokeTex = track(
    createSmoothRadialTexture([
      [0.0, 'rgba(155, 88, 255, 0.26)'],
      [0.35, 'rgba(110, 44, 214, 0.12)'],
      [0.7, 'rgba(72, 22, 152, 0.03)'],
      [1.0, 'rgba(0, 0, 0, 0)']
    ])
  );
  const smokeGroup = new THREE.Group();
  const smokeSprites = [];
  for (let i = 0; i < 6; i++) {
    const smat = track(
      new THREE.SpriteMaterial({
        map: smokeTex,
        transparent: true,
        opacity: 0.28,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      })
    );
    const sp = new THREE.Sprite(smat);
    const scale = 6.2 + (i % 3) * 2.1;
    sp.scale.set(scale, scale, 1);
    sp.position.set(
      (i % 2 === 0 ? -1 : 1) * (3.0 + (i % 3) * 1.8),
      ((i % 3) - 1) * 1.9,
      -4.2 - (i % 3) * 1.1
    );
    sp.userData = { speed: 0.18 + i * 0.04, phase: i * 1.1, baseY: sp.position.y };
    smokeSprites.push(sp);
    smokeGroup.add(sp);
  }
  rootGroup.add(smokeGroup);

  // Shared High-Grade PBR Materials
  const polishedGoldMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xf3cc6d,
      emissive: 0x3b2404,
      emissiveIntensity: 0.45,
      metalness: 0.94,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.5
    })
  );

  const brushedGoldMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xe6bb5a,
      emissive: 0x2c1a03,
      emissiveIntensity: 0.35,
      metalness: 0.9,
      roughness: 0.22,
      clearcoat: 0.7,
      clearcoatRoughness: 0.14,
      envMapIntensity: 1.35
    })
  );

  const amethystCrystalMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xb77dff,
      emissive: 0x4b189e,
      emissiveIntensity: 0.65,
      metalness: 0.25,
      roughness: 0.09,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.6,
      transparent: true,
      opacity: 0.92
    })
  );

  // 3. SMOOTHLY TAPERED GOLDEN CRESCENT & HIGH-POLY SACRED ORBITAL RINGS
  const ringsGroup = new THREE.Group();

  const crescentGeo = track(createTaperedCrescentGeometry(4.45, 0.068, Math.PI * 1.44, 144, 28));
  const crescentRing = new THREE.Mesh(crescentGeo, polishedGoldMat);
  crescentRing.rotation.z = Math.PI * 0.32;
  ringsGroup.add(crescentRing);

  const outerHairlineGeo = track(new THREE.TorusGeometry(4.62, 0.011, 24, 160));
  const outerHairlineMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xfbe5a4,
      metalness: 0.9,
      roughness: 0.18,
      transparent: true,
      opacity: 0.48,
      envMapIntensity: 1.4
    })
  );
  const outerHairline = new THREE.Mesh(outerHairlineGeo, outerHairlineMat);
  ringsGroup.add(outerHairline);

  const innerRingGeo = track(new THREE.TorusGeometry(3.22, 0.022, 36, 160));
  const innerRing = new THREE.Mesh(innerRingGeo, amethystCrystalMat);
  innerRing.rotation.x = 0.52;
  ringsGroup.add(innerRing);

  const eyeRingGeo = track(new THREE.TorusGeometry(1.92, 0.018, 36, 144));
  const eyeRing = new THREE.Mesh(eyeRingGeo, polishedGoldMat);
  eyeRing.rotation.y = 0.42;
  ringsGroup.add(eyeRing);

  rootGroup.add(ringsGroup);

  // 4. 8 SMOOTHLY ROUNDED, MULTI-BEVEL OBSIDIAN & GOLD ILLUSION CARDS
  const cardDefs = [
    ['eye', 'THE ORACLE'],
    ['crescent', 'THE TRANCE'],
    ['star', 'THE SPARK'],
    ['infinity', 'MIND SHIFT'],
    ['crown', 'THE GODDESS'],
    ['spiral', 'QUANTUM'],
    ['diamond', 'THE MIRROR'],
    ['sun', 'AWAKEN']
  ];

  const cardW = 0.92;
  const cardH = 1.38;
  const cardR = 0.085;
  const cardDepth = 0.018;

  const cardBodyShape = createRoundedCardShape(cardW, cardH, cardR);
  const cardBodyGeo = track(
    new THREE.ExtrudeGeometry(cardBodyShape, {
      depth: cardDepth,
      bevelEnabled: true,
      bevelThickness: 0.007,
      bevelSize: 0.009,
      bevelSegments: 5,
      curveSegments: 24
    })
  );
  cardBodyGeo.center();

  const cardFaceGeo = track(createRoundedCardFaceGeometry(cardW - 0.016, cardH - 0.016, cardR * 0.9));
  const cardGroup = new THREE.Group();

  const cards = cardDefs.map(([emblemKey, label], i) => {
    const cardUnit = new THREE.Group();

    // Sculpted beveled gold-rim core
    const bodyMesh = new THREE.Mesh(cardBodyGeo, polishedGoldMat);
    cardUnit.add(bodyMesh);

    // High-DPI crisp front & back vector artwork overlays
    const faceTex = track(createIllusionCardTexture(emblemKey, label, maxAniso));
    const faceMat = track(
      new THREE.MeshPhysicalMaterial({
        map: faceTex,
        roughness: 0.24,
        metalness: 0.16,
        clearcoat: 0.85,
        clearcoatRoughness: 0.14,
        envMapIntensity: 1.15
      })
    );

    const frontFace = new THREE.Mesh(cardFaceGeo, faceMat);
    frontFace.position.z = cardDepth / 2 + 0.0078;
    cardUnit.add(frontFace);

    const backFace = new THREE.Mesh(cardFaceGeo, faceMat);
    backFace.rotation.y = Math.PI;
    backFace.position.z = -(cardDepth / 2 + 0.0078);
    cardUnit.add(backFace);

    const theta = (i / cardDefs.length) * Math.PI * 2;
    const rad = 5.35 + (i % 2) * 1.15;
    cardUnit.userData = {
      angle: theta,
      baseRad: rad,
      yOffset: ((i % 3) - 1) * 1.35,
      zOffset: -1.5 + (i % 2) * 1.0,
      spinSpeed: 0.28 + (i % 4) * 0.09
    };
    cardGroup.add(cardUnit);
    return cardUnit;
  });
  rootGroup.add(cardGroup);

  // 5. LUXURY LATHE-TURNED HEIRLOOM POCKET-WATCH PENDULUM
  const pendulumPivot = new THREE.Group();
  pendulumPivot.position.set(0, 9.2, 2.0);

  // Smooth 24-segment metallic gold chain dropping from above top frustum edge
  const chainGeo = track(new THREE.CylinderGeometry(0.012, 0.012, 12.2, 24));
  const chainMesh = new THREE.Mesh(chainGeo, brushedGoldMat);
  chainMesh.position.y = -1.65;
  pendulumPivot.add(chainMesh);

  // Watch assembly positioned at fob center (-7.75)
  const watchGroup = new THREE.Group();
  watchGroup.position.set(0, -7.75, 0);

  // Suspension bail ring + sculpted winding crown
  const bailGeo = track(new THREE.TorusGeometry(0.11, 0.017, 28, 72));
  const bailMesh = new THREE.Mesh(bailGeo, polishedGoldMat);
  bailMesh.position.set(0, 0.62, 0);
  watchGroup.add(bailMesh);

  const crownPoints = [
    new THREE.Vector2(0.0, 0.44),
    new THREE.Vector2(0.055, 0.45),
    new THREE.Vector2(0.048, 0.51),
    new THREE.Vector2(0.082, 0.54),
    new THREE.Vector2(0.088, 0.58),
    new THREE.Vector2(0.055, 0.61),
    new THREE.Vector2(0.0, 0.615)
  ];
  const crownGeo = track(new THREE.LatheGeometry(crownPoints, 48));
  const crownMesh = new THREE.Mesh(crownGeo, polishedGoldMat);
  watchGroup.add(crownMesh);

  // Smooth convex heirloom watch case via LatheGeometry (72 radial segments)
  const casePoints = [
    new THREE.Vector2(0.0, -0.095),
    new THREE.Vector2(0.24, -0.092),
    new THREE.Vector2(0.39, -0.072),
    new THREE.Vector2(0.47, -0.032),
    new THREE.Vector2(0.49, 0.0),
    new THREE.Vector2(0.47, 0.038),
    new THREE.Vector2(0.42, 0.056)
  ];
  const caseGeo = track(new THREE.LatheGeometry(casePoints, 72));
  caseGeo.rotateX(Math.PI / 2);
  const caseMesh = new THREE.Mesh(caseGeo, polishedGoldMat);
  watchGroup.add(caseMesh);

  // Polished outer bezel ring + delicate inner stepped bezel
  const bezelGeo = track(new THREE.TorusGeometry(0.462, 0.036, 36, 128));
  const bezelMesh = new THREE.Mesh(bezelGeo, polishedGoldMat);
  bezelMesh.position.z = 0.032;
  watchGroup.add(bezelMesh);

  const innerBezelGeo = track(new THREE.TorusGeometry(0.41, 0.012, 24, 96));
  const innerBezelMesh = new THREE.Mesh(innerBezelGeo, brushedGoldMat);
  innerBezelMesh.position.z = 0.05;
  watchGroup.add(innerBezelMesh);

  // High-DPI sunburst watch dial face (front & matching ornate back)
  const dialTex = track(createWatchDialTexture(maxAniso));
  const dialGeo = track(new THREE.CircleGeometry(0.415, 72));
  const dialMat = track(
    new THREE.MeshPhysicalMaterial({
      map: dialTex,
      roughness: 0.28,
      metalness: 0.25,
      clearcoat: 0.5,
      envMapIntensity: 1.1
    })
  );
  const frontDial = new THREE.Mesh(dialGeo, dialMat);
  frontDial.position.z = 0.046;
  watchGroup.add(frontDial);

  // Smooth polished amethyst center cabochon
  const cabGeo = track(new THREE.SphereGeometry(0.095, 40, 32));
  const cabMesh = new THREE.Mesh(cabGeo, amethystCrystalMat);
  cabMesh.scale.set(1, 1, 0.44);
  cabMesh.position.z = 0.054;
  watchGroup.add(cabMesh);

  // Domed sapphire crystal glass lens seated flush inside the gold bezel (rim at z=+0.048, apex at z=+0.13)
  const crystalGeo = track(new THREE.SphereGeometry(0.49, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.32));
  crystalGeo.rotateX(Math.PI / 2);
  const crystalMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.0,
      roughness: 0.04,
      transmission: 0.88,
      transparent: true,
      opacity: 0.32,
      ior: 1.52,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      envMapIntensity: 1.8
    })
  );
  const crystalMesh = new THREE.Mesh(crystalGeo, crystalMat);
  crystalMesh.scale.set(1, 1, 0.36);
  crystalMesh.position.z = -0.046;
  watchGroup.add(crystalMesh);

  pendulumPivot.add(watchGroup);
  rootGroup.add(pendulumPivot);

  // Interactive Animation State
  let targetMouseX = 0;
  let targetMouseY = 0;
  let curMouseX = 0;
  let curMouseY = 0;
  let cardBurstEnergy = 0;
  let rippleTime = -10;
  let pendulumBoost = 0.125;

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
  let isVisibleInViewport = true;
  let isTabVisible = typeof document === 'undefined' ? true : document.visibilityState !== 'hidden';
  let hasRevealed = false;

  const revealCanvas = () => {
    if (hasRevealed) return;
    hasRevealed = true;
    requestAnimationFrame(() => {
      if (!destroyed) renderer.domElement.style.opacity = '1';
    });
  };

  const animate = () => {
    if (destroyed) return;
    if (!isVisibleInViewport || !isTabVisible) {
      rafId = 0;
      return;
    }
    rafId = requestAnimationFrame(animate);

    const t = clock.getElapsedTime();
    curMouseX += (targetMouseX - curMouseX) * 0.045;
    curMouseY += (targetMouseY - curMouseY) * 0.045;

    // Silky damped parallax tilt
    rootGroup.rotation.y = curMouseX * 0.22;
    rootGroup.rotation.x = -curMouseY * 0.13;

    // Smoothly decay interactive bursts
    cardBurstEnergy *= 0.945;
    pendulumBoost = Math.max(0.11, pendulumBoost * 0.988);

    // Rotate stardust & gentle bokeh parallax + ripple wave
    stardust.rotation.z = t * 0.045;
    bokehField.rotation.z = -t * 0.02;
    const rippleAge = t - rippleTime;
    if (rippleAge >= 0 && rippleAge < 2.8) {
      const posArr = particleGeo.attributes.position.array;
      const waveRadius = rippleAge * 5.0;
      for (let i = 0; i < particleCount; i++) {
        const bx = pBase[i * 3];
        const by = pBase[i * 3 + 1];
        const bz = pBase[i * 3 + 2];
        const dist = Math.hypot(bx, by);
        const delta = Math.abs(dist - waveRadius);
        const lift = delta < 1.4 ? Math.cos((delta / 1.4) * Math.PI * 0.5) * 1.35 * (1 - rippleAge / 2.8) : 0;
        posArr[i * 3 + 2] = bz + lift;
      }
      particleGeo.attributes.position.needsUpdate = true;
    }

    // Smooth counter-rotating sacred rings
    crescentRing.rotation.z = Math.PI * 0.32 + Math.sin(t * 0.32) * 0.18;
    outerHairline.rotation.z = -t * 0.08;
    innerRing.rotation.z = -t * 0.22;
    innerRing.rotation.y = t * 0.14;
    eyeRing.rotation.x = t * 0.26;
    eyeRing.rotation.z = t * 0.18;

    // Gentle nebula drift
    for (const sp of smokeSprites) {
      sp.position.y = sp.userData.baseY + Math.sin(t * sp.userData.speed + sp.userData.phase) * 0.45;
      sp.material.opacity = 0.22 + Math.sin(t * 0.5 + sp.userData.phase) * 0.07;
    }

    // Gracefully orbiting beveled illusion cards
    for (let i = 0; i < cards.length; i++) {
      const card = cards[i];
      const u = card.userData;
      const ang = u.angle + t * (0.13 + cardBurstEnergy * 0.85);
      const rad = u.baseRad + cardBurstEnergy * 2.4;
      card.position.set(
        Math.cos(ang) * rad,
        u.yOffset + Math.sin(t * 0.78 + i) * 0.38,
        u.zOffset + Math.sin(ang) * 1.6
      );
      card.rotation.y = t * u.spinSpeed + cardBurstEnergy * 3.8;
      card.rotation.x = Math.sin(t * 0.52 + i) * 0.28;
      card.rotation.z = Math.cos(t * 0.44 + i) * 0.16;
    }

    // Hypnotic pendulum arc
    pendulumPivot.rotation.z = Math.sin(t * 1.55) * pendulumBoost;
    pendulumPivot.rotation.y = curMouseX * 0.32;

    renderer.render(scene, camera);
    revealCanvas();
  };

  const syncLoopState = () => {
    if (destroyed || reducedMotion) return;
    if (isVisibleInViewport && isTabVisible) {
      if (!rafId) animate();
    } else if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  const onVisibilityChange = () => {
    isTabVisible = document.visibilityState !== 'hidden';
    syncLoopState();
  };
  document.addEventListener('visibilitychange', onVisibilityChange, { passive: true });

  let visibilityObserver = null;
  if (typeof IntersectionObserver !== 'undefined') {
    visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisibleInViewport = entries.some((e) => e.isIntersecting);
        syncLoopState();
      },
      { threshold: 0.01 }
    );
    visibilityObserver.observe(containerEl);
  }

  if (reducedMotion) {
    renderer.render(scene, camera);
    revealCanvas();
  } else {
    animate();
  }

  const api = {
    scatterCards() {
      cardBurstEnergy = 1.4;
      rippleTime = clock.getElapsedTime();
    },
    castRipple() {
      rippleTime = clock.getElapsedTime();
    },
    swingPendulum() {
      pendulumBoost = 0.32;
    },
    destroy() {
      destroyed = true;
      cancelAnimationFrame(rafId);
      rafId = 0;
      visibilityObserver?.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', resize);
      envRT.dispose();
      disposables.forEach((d) => {
        try { d.dispose?.(); } catch (_) {}
      });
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

  const autoTimer = setTimeout(closeIntro, 4600);
}
