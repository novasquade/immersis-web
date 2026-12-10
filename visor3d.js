/**
 * IMMERSIS — Modèle 3D procédural des lunettes futuristes (Three.js r169)
 * Inspiré directement de assets/lunette-model.png & assets/eclated-view.png
 * 9 ensembles physiques séparables (§7.1) + Hologramme usine + HUD dynamique
 */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { SITE_CONTENT } from './content.js';

/** Détection de capacité WebGL et niveau d'appareil (§9.1) */
export function getDeviceCapabilities() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.innerWidth < 860 || /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
  let webglAvailable = false;
  try {
    const c = document.createElement('canvas');
    webglAvailable = !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    webglAvailable = false;
  }
  const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 2);
  return { reducedMotion, isMobile, webglAvailable, dpr };
}

/** Courbe une géométrie plate le long d'un cylindre vertical (visière enveloppante) */
function bendGeometryCylindrical(geom, radius, zOffset = 0) {
  const pos = geom.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const theta = x / radius;
    const r = radius + z;
    const nx = Math.sin(theta) * r;
    const nz = Math.cos(theta) * r - radius + zOffset;
    pos.setXYZ(i, nx, y, nz);
  }
  pos.needsUpdate = true;
  geom.computeVertexNormals();
  return geom;
}

/** Crée la silhouette panoramique avec découpe nasale ergonomique (lunette-model.png) */
function createVisorShape(scaleX = 1, scaleY = 1) {
  const s = new THREE.Shape();
  const w = 0.88 * scaleX;
  const topY = 0.24 * scaleY;
  const botY = -0.25 * scaleY;
  const noseW = 0.15 * scaleX;
  const noseTopY = -0.04 * scaleY;

  s.moveTo(-w + 0.08, topY);
  // Courbe supérieure aérodynamique
  s.bezierCurveTo(-w * 0.4, topY + 0.035, w * 0.4, topY + 0.035, w - 0.08, topY);
  // Coin supérieur droit
  s.quadraticCurveTo(w + 0.02, topY - 0.01, w + 0.01, topY - 0.14);
  // Bord extérieur droit
  s.bezierCurveTo(w, -0.05, w - 0.04, botY + 0.04, w - 0.18, botY);
  // Bas droit vers arche nasale
  s.bezierCurveTo(w * 0.48, botY - 0.03, noseW + 0.06, botY + 0.02, noseW, botY + 0.09);
  // Arche nasale centrale ergonomique
  s.bezierCurveTo(noseW * 0.65, noseTopY + 0.03, -noseW * 0.65, noseTopY + 0.03, -noseW, botY + 0.09);
  // Bas gauche
  s.bezierCurveTo(-noseW - 0.06, botY + 0.02, -w * 0.48, botY - 0.03, -w + 0.18, botY);
  // Bord extérieur gauche
  s.bezierCurveTo(-w + 0.04, botY + 0.04, -w, -0.05, -w - 0.01, topY - 0.14);
  s.quadraticCurveTo(-w - 0.02, topY - 0.01, -w + 0.08, topY);
  return s;
}

/** Texture gravure IMMERSIS discrète pour la branche latérale */
function createEngravingTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, c.width, c.height);
  ctx.fillStyle = '#AEBFCC';
  ctx.font = '700 44px Orbitron, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('I M M E R S I S', 256, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 4;
  return tex;
}

/** Texture HUD dynamique affichée sur les micro-écrans internes */
function createHudTextureController() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');
  const texture = new THREE.CanvasTexture(c);
  let mode = 'twin';

  function draw(t = 0) {
    ctx.clearRect(0, 0, 512, 256);
    // Fond translucide lumineux Ice Blue / Steel Blue
    const grad = ctx.createLinearGradient(0, 0, 512, 256);
    grad.addColorStop(0, mode === 'twin' ? 'rgba(102,139,170,0.28)' : 'rgba(0,229,240,0.22)');
    grad.addColorStop(1, mode === 'twin' ? 'rgba(141,131,200,0.28)' : 'rgba(184,232,255,0.24)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    // Cadre réticule fin
    ctx.strokeStyle = mode === 'twin' ? 'rgba(184,232,255,0.85)' : 'rgba(101,221,245,0.92)';
    ctx.lineWidth = 2;
    ctx.strokeRect(14, 14, 484, 228);

    // En-tête HUD
    ctx.fillStyle = '#E8F6FF';
    ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillText(mode === 'twin' ? 'IMMERSIS TWIN // AUTO-MAINTENANCE' : 'IMMERSIS VISION // QUALITÉ & HYGIÈNE', 28, 44);

    // Grille nettoyage à gauche
    const cols = 6, rows = 4;
    const sweep = (Math.sin(t * 1.1) + 1) * 0.5;
    for (let r = 0; r < rows; r++) {
      for (let col = 0; col < cols; col++) {
        const idx = (r * cols + col) / (cols * rows);
        const clean = idx <= sweep + 0.12;
        ctx.fillStyle = clean ? 'rgba(39,155,114,0.58)' : 'rgba(214,92,105,0.45)';
        ctx.fillRect(28 + col * 30, 68 + r * 30, 24, 24);
      }
    }
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '500 15px "JetBrains Mono", monospace';
    ctx.fillText(`NETTOYAGE: ${Math.min(100, Math.round((sweep + 0.12) * 100))}%`, 28, 212);

    // Encadré droit : Qualité ou Auto-maintenance
    ctx.strokeStyle = '#65DDF5';
    ctx.strokeRect(245, 68, 234, 150);
    if (mode === 'twin') {
      ctx.fillStyle = '#D7D0FF';
      ctx.font = '600 16px "JetBrains Mono", monospace';
      ctx.fillText('NIVEAU: DÉBUTANT', 260, 96);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '400 14px Inter, sans-serif';
      ctx.fillText('1. Vérifier capteur C-04', 260, 126);
      ctx.fillText('2. Nettoyer optique', 260, 150);
      ctx.fillText('3. Tester signal alignement', 260, 174);
      ctx.fillStyle = '#8CF5D0';
      ctx.font = '600 13px "JetBrains Mono", monospace';
      ctx.fillText('HISTORIQUE: 3 CAS SIMILAIRES', 260, 204);
    } else {
      ctx.fillStyle = '#8CF5D0';
      ctx.font = '600 17px "JetBrains Mono", monospace';
      ctx.fillText('CONTRÔLE QUALITÉ: OK', 260, 102);
      ctx.strokeStyle = '#279B72';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(272, 120, 180, 74);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '500 14px "JetBrains Mono", monospace';
      ctx.fillText('SURFACE CONFORME', 286, 162);
    }

    texture.needsUpdate = true;
  }

  draw(0);
  return {
    texture,
    setMode(nextMode) {
      mode = nextMode;
      draw(0.5);
    },
    update(t) {
      draw(t);
    },
  };
}

/** Crée l'hologramme filaire d'usine (rappel du logo IMMERSIS) */
function createFactoryHologram() {
  const group = new THREE.Group();
  group.name = 'hologram';
  const mat = new THREE.LineBasicMaterial({
    color: 0x65ddf5,
    transparent: true,
    opacity: 0.58,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  // 3 silos industriels en filaire
  const siloSpecs = [
    { x: -0.22, r: 0.045, h: 0.18 },
    { x: -0.12, r: 0.055, h: 0.24 },
    { x: -0.01, r: 0.042, h: 0.16 },
  ];
  siloSpecs.forEach(({ x, r, h }) => {
    const cyl = new THREE.CylinderGeometry(r, r, h, 10, 1, true);
    const edges = new THREE.EdgesGeometry(cyl);
    const line = new THREE.LineSegments(edges, mat);
    line.position.set(x, -0.09 + h / 2, 0);
    group.add(line);
  });

  // Bâtiment d'usine + convoyeur
  const bldg = new THREE.BoxGeometry(0.24, 0.11, 0.08);
  const bldgLine = new THREE.LineSegments(new THREE.EdgesGeometry(bldg), mat);
  bldgLine.position.set(0.18, -0.035, 0);
  group.add(bldgLine);

  // Ligne de base holographique
  const basePts = [
    new THREE.Vector3(-0.34, -0.09, 0.02),
    new THREE.Vector3(0.36, -0.09, 0.02),
  ];
  const baseLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints(basePts), mat);
  group.add(baseLine);

  group.position.set(0, 0.02, 0.42);
  return { group, material: mat };
}

/**
 * Construit le modèle 3D complet des lunettes IMMERSIS (9 ensembles physiques + hologramme)
 * Palette produit §6.1 : Graphite #202630, Deep Slate #222C38, Steel Blue #668BAA,
 * Ice Blue #B8E8FF, Cyan #65DDF5, Violet #8D83C8, Argent #AEBFCC
 */
export function buildImmersisVisor({ isMobile = false } = {}) {
  const root = new THREE.Group();
  root.name = 'immersis_visor_root';

  // Matériaux partagés
  const matGraphite = new THREE.MeshStandardMaterial({
    color: 0x202630,
    roughness: 0.34,
    metalness: 0.38,
  });
  const matSlateMatte = new THREE.MeshStandardMaterial({
    color: 0x181e27,
    roughness: 0.72,
    metalness: 0.12,
  });
  const matAluminum = new THREE.MeshStandardMaterial({
    color: 0xaebfcc,
    roughness: 0.24,
    metalness: 0.85,
  });
  const matVisor = new THREE.MeshPhysicalMaterial({
    color: 0x2f4d78,
    metalness: 0.14,
    roughness: 0.06,
    transmission: isMobile ? 0.0 : 0.48,
    transparent: true,
    opacity: isMobile ? 0.84 : 0.9,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    iridescence: 1.0,
    iridescenceIOR: 1.52,
    iridescenceThicknessRange: [200, 560],
    reflectivity: 0.95,
    side: THREE.DoubleSide,
  });
  const matLed = new THREE.MeshStandardMaterial({
    color: 0x65ddf5,
    emissive: 0x35d8f8,
    emissiveIntensity: 2.1,
    roughness: 0.2,
    metalness: 0.1,
  });
  const matLens = new THREE.MeshPhysicalMaterial({
    color: 0xb8e8ff,
    metalness: 0.05,
    roughness: 0.05,
    transmission: isMobile ? 0.0 : 0.82,
    transparent: true,
    opacity: isMobile ? 0.55 : 0.92,
    ior: 1.5,
    thickness: 0.25,
    clearcoat: 1.0,
  });
  const matPcb = new THREE.MeshStandardMaterial({
    color: 0x1b344d,
    roughness: 0.42,
    metalness: 0.45,
  });
  const matCopper = new THREE.MeshStandardMaterial({
    color: 0x668baa,
    roughness: 0.25,
    metalness: 0.85,
  });
  const matStrap = new THREE.MeshStandardMaterial({
    color: 0x1c2129,
    roughness: 0.88,
    metalness: 0.05,
  });

  const hudCtrl = createHudTextureController();
  const parts = {};

  const R = 1.55; // Rayon de courbure panoramique

  // ==================== 1. front_glass (Visière panoramique + Hologramme attaché) ====================
  const frontGlass = new THREE.Group();
  frontGlass.name = 'front_glass';
  const visorShape = createVisorShape(1.0, 1.0);
  const visorGeo = new THREE.ExtrudeGeometry(visorShape, {
    depth: 0.026,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 3,
    curveSegments: isMobile ? 16 : 30,
  });
  visorGeo.translate(0, 0, -0.013);
  bendGeometryCylindrical(visorGeo, R, 0.50);
  const visorMesh = new THREE.Mesh(visorGeo, matVisor);
  frontGlass.add(visorMesh);

  // Hologramme attaché à front_glass (§7.1)
  const holo = createFactoryHologram();
  frontGlass.add(holo.group);

  root.add(frontGlass);
  parts.front_glass = frontGlass;

  // ==================== 2. sensor_array (Caméras latérales + capteur de profondeur) ====================
  const sensorArray = new THREE.Group();
  sensorArray.name = 'sensor_array';
  const matCamLens = new THREE.MeshPhysicalMaterial({
    color: 0x142654,
    roughness: 0.05,
    metalness: 0.3,
    clearcoat: 1.0,
    iridescence: 0.8,
  });

  [-1, 1].forEach((side) => {
    const pod = new THREE.Group();
    const ang = side * 0.48;
    pod.position.set(Math.sin(ang) * (R + 0.02), 0.08, Math.cos(ang) * (R + 0.02) - R + 0.50);
    pod.rotation.y = ang;

    const housing = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.20, 0.075), matGraphite);
    pod.add(housing);

    // Caméra principale
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.044, 0.009, 10, 20), matAluminum);
    ring.position.set(0, 0.036, 0.038);
    pod.add(ring);

    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.02, 18), matCamLens);
    lens.rotation.x = Math.PI / 2;
    lens.position.set(0, 0.036, 0.032);
    pod.add(lens);

    // 2 micro-capteurs profondeur sous la caméra (fidèle à lunette-model.png)
    [-0.028, 0.028].forEach((dx) => {
      const micro = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.015, 12), matCamLens);
      micro.rotation.x = Math.PI / 2;
      micro.position.set(dx, -0.048, 0.036);
      pod.add(micro);
    });

    sensorArray.add(pod);
  });

  // Capteur central discret au sommet de la monture
  const centerSensor = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.032, 0.04), matAluminum);
  centerSensor.position.set(0, 0.255, 0.49);
  sensorArray.add(centerSensor);

  root.add(sensorArray);
  parts.sensor_array = sensorArray;

  // ==================== 3. led_bar (Signature lumineuse cyan inférieure & latérale) ====================
  const ledBar = new THREE.Group();
  ledBar.name = 'led_bar';

  // Bandes LED courbes le long des bords inférieurs gauche et droit (comme sur lunette-model.png)
  [-1, 1].forEach((side) => {
    const pts = [];
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      const x = side * (0.20 + t * 0.68);
      const y = -0.245 + Math.pow(t, 2.2) * 0.18;
      const theta = x / R;
      const r = R + 0.018;
      pts.push(new THREE.Vector3(Math.sin(theta) * r, y, Math.cos(theta) * r - R + 0.50));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 20, 0.011, 8, false), matLed);
    ledBar.add(tube);

    // Accent LED supérieur court près de la caméra
    const topPts = [];
    for (let i = 0; i <= 6; i++) {
      const t = i / 6;
      const x = side * (0.46 + t * 0.24);
      const theta = x / R;
      const r = R + 0.02;
      topPts.push(new THREE.Vector3(Math.sin(theta) * r, 0.255, Math.cos(theta) * r - R + 0.495));
    }
    const topTube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(topPts), 10, 0.0085, 8, false), matLed);
    ledBar.add(topTube);

    // Ligne LED latérale le long de la branche
    const sideLed = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.016, 0.34), matLed);
    sideLed.position.set(side * 0.905, 0.06, -0.18);
    ledBar.add(sideLed);
  });

  root.add(ledBar);
  parts.led_bar = ledBar;

  // ==================== 4. frame (Monture structurelle graphite + zone nasale) ====================
  const frame = new THREE.Group();
  frame.name = 'frame';

  // Barre frontale supérieure incurvée
  const browPts = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    const x = -0.92 + t * 1.84;
    const theta = x / R;
    const r = R - 0.01;
    const y = 0.255 + Math.cos((t - 0.5) * Math.PI) * 0.022;
    browPts.push(new THREE.Vector3(Math.sin(theta) * r, y, Math.cos(theta) * r - R + 0.47));
  }
  const browCurve = new THREE.CatmullRomCurve3(browPts);
  const browMesh = new THREE.Mesh(new THREE.TubeGeometry(browCurve, 32, 0.052, 12, false), matGraphite);
  browMesh.scale.set(1, 0.65, 1.35);
  frame.add(browMesh);

  // Liseré aluminium supérieur discret
  const trimMesh = new THREE.Mesh(new THREE.TubeGeometry(browCurve, 28, 0.014, 8, false), matAluminum);
  trimMesh.position.set(0, 0.028, 0.02);
  frame.add(trimMesh);

  // Renforts latéraux aux coins de la monture
  [-1, 1].forEach((side) => {
    const corner = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.32, 0.16), matGraphite);
    const ang = side * 0.56;
    corner.position.set(Math.sin(ang) * R, 0.05, Math.cos(ang) * R - R + 0.43);
    corner.rotation.y = ang;
    frame.add(corner);
  });

  // Pont nasal & 2 plaquettes nasales ergonomiques (fidèle à lunette-model.png)
  const bridgePts = [
    new THREE.Vector3(-0.15, -0.18, 0.46),
    new THREE.Vector3(-0.08, -0.05, 0.48),
    new THREE.Vector3(0.0, -0.02, 0.485),
    new THREE.Vector3(0.08, -0.05, 0.48),
    new THREE.Vector3(0.15, -0.18, 0.46),
  ];
  const bridge = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(bridgePts), 16, 0.018, 8, false), matGraphite);
  frame.add(bridge);

  [-1, 1].forEach((side) => {
    const pad = new THREE.Mesh(new THREE.CapsuleGeometry(0.026, 0.085, 6, 12), matSlateMatte);
    pad.position.set(side * 0.11, -0.14, 0.40);
    pad.rotation.z = side * -0.28;
    pad.rotation.x = 0.25;
    frame.add(pad);
  });

  root.add(frame);
  parts.frame = frame;

  // ==================== 5. displays (2 Micro-écrans HUD internes) ====================
  const displays = new THREE.Group();
  displays.name = 'displays';
  const matHud = new THREE.MeshBasicMaterial({
    map: hudCtrl.texture,
    transparent: true,
    opacity: 0.92,
    side: THREE.DoubleSide,
  });

  [-1, 1].forEach((side) => {
    const mod = new THREE.Group();
    mod.position.set(side * 0.34, 0.03, 0.27);
    mod.rotation.y = side * 0.16;

    const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.24, 0.03), matGraphite);
    mod.add(bezel);

    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.20), matHud);
    screen.position.z = 0.017;
    mod.add(screen);

    const backFrame = new THREE.Mesh(new THREE.BoxGeometry(0.47, 0.25, 0.008), matAluminum);
    backFrame.position.z = -0.014;
    mod.add(backFrame);

    displays.add(mod);
  });

  root.add(displays);
  parts.displays = displays;

  // ==================== 6. lenses (2 Lentilles optiques internes — inspiré de eclated-view.png) ====================
  const lenses = new THREE.Group();
  lenses.name = 'lenses';

  [-1, 1].forEach((side) => {
    const lensGrp = new THREE.Group();
    lensGrp.position.set(side * 0.33, 0.01, 0.12);
    lensGrp.rotation.y = side * 0.14;

    // Bloc optique prismatique translucide
    const prism = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.22, 0.055), matLens);
    lensGrp.add(prism);

    // Cadre fin aluminium autour de l'optique
    const rim = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.24, 0.022), matAluminum);
    rim.position.z = -0.02;
    lensGrp.add(rim);

    lenses.add(lensGrp);
  });

  root.add(lenses);
  parts.lenses = lenses;

  // ==================== 7. compute_left & compute_right (Modules informatiques latéraux) ====================
  const computeLeft = new THREE.Group();
  computeLeft.name = 'compute_left';
  const computeRight = new THREE.Group();
  computeRight.name = 'compute_right';

  function buildComputeModule(side) {
    const g = new THREE.Group();
    const pcb = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.11, 0.56), matPcb);
    pcb.position.set(side * 0.85, 0.07, -0.22);
    g.add(pcb);

    // Processeur & puces embarquées
    for (let i = 0; i < 3; i++) {
      const chip = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.055, 0.09), i === 1 ? matAluminum : matSlateMatte);
      chip.position.set(side * 0.855, 0.07, -0.04 - i * 0.17);
      g.add(chip);
    }

    // Radiateur métallique fin
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.075, 0.42), matCopper);
    fin.position.set(side * 0.87, 0.07, -0.22);
    g.add(fin);
    return g;
  }

  computeLeft.add(buildComputeModule(-1));
  computeRight.add(buildComputeModule(1));
  root.add(computeLeft, computeRight);
  parts.compute_left = computeLeft;
  parts.compute_right = computeRight;

  // ==================== 8. temples (Branches latérales ergonomiques + gravure IMMERSIS) ====================
  const templesLeft = new THREE.Group();
  templesLeft.name = 'temples_left';
  const templesRight = new THREE.Group();
  templesRight.name = 'temples_right';

  const engraveTex = createEngravingTexture();
  const matEngrave = new THREE.MeshBasicMaterial({ map: engraveTex, transparent: true, opacity: 0.85 });

  function buildTemple(side) {
    const g = new THREE.Group();
    const pts = [
      new THREE.Vector3(side * 0.86, 0.07, 0.24),
      new THREE.Vector3(side * 0.90, 0.07, -0.18),
      new THREE.Vector3(side * 0.89, 0.06, -0.68),
      new THREE.Vector3(side * 0.82, 0.01, -1.08),
      new THREE.Vector3(side * 0.72, -0.09, -1.28),
    ];
    const curve = new THREE.CatmullRomCurve3(pts);
    const arm = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.055, 10, false), matGraphite);
    arm.scale.set(0.55, 1.35, 1.0);
    // Remettre l'offset X compensé par le scale
    arm.position.x = side * 0.39;
    g.add(arm);

    // Charnière métallique argentée
    const hinge = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.11, 0.08), matAluminum);
    hinge.position.set(side * 0.88, 0.08, 0.14);
    g.add(hinge);

    // Embout caoutchouc texturé ergonomique
    const tip = new THREE.Mesh(new THREE.CapsuleGeometry(0.036, 0.24, 6, 10), matSlateMatte);
    tip.position.set(side * 0.80, -0.02, -1.12);
    tip.rotation.x = 1.25;
    tip.rotation.z = side * 0.22;
    g.add(tip);

    // Gravure IMMERSIS sur la branche droite
    if (side === 1) {
      const labelPlane = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.085), matEngrave);
      labelPlane.position.set(0.925, 0.095, -0.32);
      labelPlane.rotation.y = Math.PI / 2;
      g.add(labelPlane);
    }

    // Petit bouton tactile discret
    const btn = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.024, 0.08), matAluminum);
    btn.position.set(side * 0.91, 0.12, -0.02);
    g.add(btn);

    return g;
  }

  templesLeft.add(buildTemple(-1));
  templesRight.add(buildTemple(1));
  root.add(templesLeft, templesRight);
  parts.temples_left = templesLeft;
  parts.temples_right = templesRight;

  // ==================== 9. rear_strap (Bandeau arrière souple noir + boucle centrale) ====================
  const rearStrap = new THREE.Group();
  rearStrap.name = 'rear_strap';

  const strapPts = [
    new THREE.Vector3(-0.83, 0.06, -0.96),
    new THREE.Vector3(-0.82, 0.10, -1.35),
    new THREE.Vector3(-0.56, 0.14, -1.66),
    new THREE.Vector3(0.0, 0.15, -1.78),
    new THREE.Vector3(0.56, 0.14, -1.66),
    new THREE.Vector3(0.82, 0.10, -1.35),
    new THREE.Vector3(0.83, 0.06, -0.96),
  ];
  const strapCurve = new THREE.CatmullRomCurve3(strapPts);
  const strapMesh = new THREE.Mesh(new THREE.TubeGeometry(strapCurve, 36, 0.036, 10, false), matStrap);
  strapMesh.scale.set(1, 1.45, 1);
  rearStrap.add(strapMesh);

  // Boucle de réglage centrale arrière (fidèle à lunette-model.png)
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 0.055), matGraphite);
  buckle.position.set(0, 0.215, -1.78);
  rearStrap.add(buckle);

  const bucklePin = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.12, 0.065), matAluminum);
  bucklePin.position.set(0, 0.215, -1.78);
  rearStrap.add(bucklePin);

  // Attaches latérales aux branches
  [-1, 1].forEach((side) => {
    const clip = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.11, 0.09), matGraphite);
    clip.position.set(side * 0.835, 0.08, -0.96);
    rearStrap.add(clip);
  });

  root.add(rearStrap);
  parts.rear_strap = rearStrap;

  // ==================== MÉTHODES D'ANIMATION ====================
  /** Applique l'état d'éclatement progress ∈ [0, 1] avec décalage étagé (§7.1) */
  function setExplode(progress) {
    const clamp = (v) => Math.max(0, Math.min(1, v));
    const ease = (t) => 1 - Math.pow(1 - clamp(t), 3);

    const p1 = ease(progress * 1.35);
    const p2 = ease((progress - 0.05) * 1.35);
    const p3 = ease((progress - 0.10) * 1.35);
    const p5 = ease((progress - 0.14) * 1.35);
    const p6 = ease((progress - 0.18) * 1.35);
    const p7 = ease((progress - 0.22) * 1.35);
    const p8 = ease((progress - 0.26) * 1.35);
    const p9 = ease((progress - 0.30) * 1.35);

    parts.front_glass.position.set(0, 0.04 * p1, 1.08 * p1);
    parts.sensor_array.position.set(0, 0.32 * p2, 0.78 * p2);
    parts.led_bar.position.set(0, -0.32 * p3, 0.52 * p3);
    parts.frame.position.set(0, 0, 0);
    parts.displays.position.set(0, 0.06 * p5, -0.48 * p5);
    parts.lenses.position.set(0, -0.05 * p6, -0.92 * p6);
    parts.compute_left.position.set(-0.78 * p7, 0.02 * p7, -0.18 * p7);
    parts.compute_right.position.set(0.78 * p7, 0.02 * p7, -0.18 * p7);
    parts.temples_left.position.set(-0.42 * p8, 0.08 * p8, -0.62 * p8);
    parts.temples_right.position.set(0.42 * p8, 0.08 * p8, -0.62 * p8);
    parts.rear_strap.position.set(0, 0.34 * p9, -1.25 * p9);
  }

  /** Bascule visuelle entre IMMERSIS Vision (cyan) et IMMERSIS Twin (Steel Blue / Violet) */
  function setOfferMode(mode) {
    hudCtrl.setMode(mode);
    if (mode === 'vision') {
      matLed.color.setHex(0x65ddf5);
      matLed.emissive.setHex(0x00d4f0);
      matLed.emissiveIntensity = 2.2;
      holo.material.color.setHex(0x65ddf5);
    } else {
      matLed.color.setHex(0xa8c8df);
      matLed.emissive.setHex(0x7c74cc);
      matLed.emissiveIntensity = 2.0;
      holo.material.color.setHex(0x8d83c8);
    }
  }

  /** Points d'ancrage 3D monde des 9 pièces pour les étiquettes de la vue éclatée */
  function getPartWorldCenter(partId) {
    const v = new THREE.Vector3();
    const map = {
      front_glass: () => parts.front_glass.localToWorld(v.set(0.1, 0.05, 0.52)),
      sensor_array: () => parts.sensor_array.localToWorld(v.set(-0.75, 0.14, 0.45)),
      led_bar: () => parts.led_bar.localToWorld(v.set(-0.55, -0.22, 0.44)),
      frame: () => parts.frame.localToWorld(v.set(0.0, 0.25, 0.48)),
      displays: () => parts.displays.localToWorld(v.set(0.36, 0.06, 0.28)),
      lenses: () => parts.lenses.localToWorld(v.set(-0.34, 0.02, 0.12)),
      compute: () => parts.compute_right.localToWorld(v.set(0.86, 0.07, -0.22)),
      temples: () => parts.temples_left.localToWorld(v.set(-0.88, 0.07, -0.45)),
      rear_strap: () => parts.rear_strap.localToWorld(v.set(0.0, 0.22, -1.78)),
    };
    return map[partId] ? map[partId]() : v;
  }

  return {
    root,
    parts,
    holo,
    hudCtrl,
    matLed,
    setExplode,
    setOfferMode,
    getPartWorldCenter,
  };
}

/** Crée une ombre de contact douce au sol (évite le shadowMap coûteux sur fond clair) */
function createContactShadow() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 16, 128, 128, 124);
  g.addColorStop(0, 'rgba(34, 44, 56, 0.18)');
  g.addColorStop(0.55, 'rgba(102, 139, 170, 0.09)');
  g.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(3.4, 3.0),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(0, -0.68, -0.35);
  return mesh;
}

/** Prépare un renderer studio lumineux Arctic Futurism partagé */
function createStudioStage(container, { dpr }) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, container.clientWidth / Math.max(container.clientHeight, 1), 0.1, 40);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(dpr);
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement);

  // Environnement HDRI studio clair procédural (RoomEnvironment)
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  pmrem.dispose();

  // Éclairage studio principal diffus + lumières de contour Steel Blue & Ice Blue (§6.6)
  const hemi = new THREE.HemisphereLight(0xffffff, 0xdce5ed, 1.1);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
  keyLight.position.set(3.5, 4.5, 4.0);
  scene.add(keyLight);

  const rimSteel = new THREE.DirectionalLight(0x668baa, 1.35);
  rimSteel.position.set(-4.0, 2.2, -2.5);
  scene.add(rimSteel);

  const rimIce = new THREE.DirectionalLight(0xb8e8ff, 1.2);
  rimIce.position.set(3.0, -1.2, 2.5);
  scene.add(rimIce);

  scene.add(createContactShadow());

  // Gestion du redimensionnement
  const ro = new ResizeObserver(() => {
    const w = container.clientWidth;
    const h = Math.max(container.clientHeight, 1);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
  ro.observe(container);

  // Pause automatique quand hors écran ou onglet inactif (§9.2)
  let inView = true;
  const io = new IntersectionObserver(
    (entries) => {
      inView = entries[0].isIntersecting;
    },
    { threshold: 0.05 }
  );
  io.observe(container);

  return {
    scene,
    camera,
    renderer,
    isActive: () => inView && !document.hidden,
  };
}

/* ==========================================================================
   SCÈNE 1 : HERO (Lévitation + Parallaxe souris + Hologramme d'usine)
   ========================================================================== */
export function initHeroScene(container, posterEl) {
  const caps = getDeviceCapabilities();
  if (!caps.webglAvailable) return null;

  const stage = createStudioStage(container, caps);
  const visor = buildImmersisVisor(caps);
  visor.root.position.set(0, 0.04, 0.3);
  visor.root.rotation.set(0.14, -0.42, 0.02);
  stage.scene.add(visor.root);
  stage.camera.position.set(0.1, 0.45, 4.15);
  stage.camera.lookAt(0, 0.02, -0.2);

  let targetRx = 0.14;
  let targetRy = -0.42;

  if (!caps.isMobile && !caps.reducedMotion) {
    window.addEventListener('pointermove', (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      targetRy = -0.42 + nx * 0.24; // ±14° doux
      targetRx = 0.14 + ny * 0.14;
    }, { passive: true });
  }

  const clock = new THREE.Clock();
  let lastHud = 0;

  function animate() {
    requestAnimationFrame(animate);
    if (!stage.isActive()) return;
    const t = clock.getElapsedTime();

    if (!caps.reducedMotion) {
      visor.root.position.y = 0.04 + Math.sin(t * 1.45) * 0.06;
      visor.root.rotation.y += (targetRy + Math.sin(t * 0.55) * 0.12 - visor.root.rotation.y) * 0.06;
      visor.root.rotation.x += (targetRx - visor.root.rotation.x) * 0.06;
      visor.holo.group.rotation.y = Math.sin(t * 0.8) * 0.12;
      if (t - lastHud > 0.18) {
        visor.hudCtrl.update(t);
        lastHud = t;
      }
    }
    stage.renderer.render(stage.scene, stage.camera);
  }

  animate();
  if (posterEl) posterEl.classList.add('is-hidden');
  return { visor, stage };
}

/* ==========================================================================
   SCÈNE 2 : ANATOMIE — EXPLODED VIEW PILOTÉ AU SCROLL (S3)
   ========================================================================== */
export function initAnatomyScene(container, posterEl, svgEl, labelsHost, onPartSelect) {
  const caps = getDeviceCapabilities();
  if (!caps.webglAvailable) return null;

  const stage = createStudioStage(container, caps);
  const visor = buildImmersisVisor(caps);
  visor.root.position.set(0, 0.02, 0.25);
  stage.scene.add(visor.root);
  stage.camera.position.set(1.6, 1.05, 4.4);
  stage.camera.lookAt(0, 0, -0.2);

  // Création des étiquettes HTML + lignes SVG pour les 9 pièces
  const labelSlots = [
    { id: 'front_glass', xPct: 78, yPct: 18 },
    { id: 'sensor_array', xPct: 22, yPct: 14 },
    { id: 'led_bar', xPct: 22, yPct: 84 },
    { id: 'frame', xPct: 50, yPct: 10 },
    { id: 'displays', xPct: 80, yPct: 44 },
    { id: 'lenses', xPct: 18, yPct: 46 },
    { id: 'compute', xPct: 81, yPct: 76 },
    { id: 'temples', xPct: 19, yPct: 67 },
    { id: 'rear_strap', xPct: 54, yPct: 88 },
  ];

  const labelEls = new Map();
  const lineEls = new Map();
  const dotEls = new Map();

  SITE_CONTENT.visorParts.forEach((part) => {
    const slot = labelSlots.find((s) => s.id === part.id) || { xPct: 50, yPct: 50 };
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'explode-label';
    btn.style.left = `${slot.xPct}%`;
    btn.style.top = `${slot.yPct}%`;
    btn.innerHTML = `<span class="explode-label__idx">0${part.order}</span><span class="explode-label__title">${part.name}</span>`;
    btn.addEventListener('click', () => onPartSelect && onPartSelect(part));
    labelsHost.appendChild(btn);
    labelEls.set(part.id, { el: btn, slot, order: part.order });

    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('stroke', 'rgba(102,139,170,0.55)');
    line.setAttribute('stroke-width', '1.25');
    line.setAttribute('stroke-dasharray', '4 3');
    line.setAttribute('opacity', '0');
    svgEl.appendChild(line);
    lineEls.set(part.id, line);

    const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    dot.setAttribute('r', '3.5');
    dot.setAttribute('fill', '#436685');
    dot.setAttribute('opacity', '0');
    svgEl.appendChild(dot);
    dotEls.set(part.id, dot);
  });

  let timelineProgress = 0; // 0..1 global (0-10 assemblé, 10-55 éclatement, 55-75 pause orbite, 75-95 réassemblage, 95-100 allumage)
  let needsUpdate = true;

  function applyTimeline(p) {
    timelineProgress = Math.max(0, Math.min(1, p));
    let explodeFactor = 0;
    let rotY = -0.45;
    let camRadius = 4.65;

    if (timelineProgress < 0.10) {
      explodeFactor = 0;
      rotY = -0.45 + (timelineProgress / 0.10) * 0.15;
    } else if (timelineProgress < 0.55) {
      const k = (timelineProgress - 0.10) / 0.45;
      explodeFactor = k;
      rotY = -0.30 + k * 0.85;
      camRadius = 4.65 + k * 1.1;
    } else if (timelineProgress < 0.75) {
      const k = (timelineProgress - 0.55) / 0.20;
      explodeFactor = 1;
      rotY = 0.55 + k * 0.45; // lente orbite pendant lecture des étiquettes
      camRadius = 5.75;
    } else if (timelineProgress < 0.95) {
      const k = (timelineProgress - 0.75) / 0.20;
      explodeFactor = 1 - k;
      rotY = 1.00 - k * 1.35;
      camRadius = 5.75 - k * 1.1;
    } else {
      explodeFactor = 0;
      rotY = -0.35;
      camRadius = 4.5;
    }

    visor.setExplode(explodeFactor);
    visor.root.rotation.y = rotY;
    visor.root.rotation.x = 0.18 + explodeFactor * 0.10;
    stage.camera.position.set(Math.sin(0.35) * camRadius, 1.05 + explodeFactor * 0.25, Math.cos(0.35) * camRadius);
    stage.camera.lookAt(0, 0.02, -0.25);

    // Intensité LED allumée en fin de séquence
    visor.matLed.emissiveIntensity = timelineProgress >= 0.92 ? 3.0 : 1.6 + explodeFactor * 0.6;
    needsUpdate = true;
    updateOverlays(explodeFactor);
  }

  function updateOverlays(explodeFactor) {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (w < 640) {
      // Sur mobile, les étiquettes sont lues dans la bande inférieure
      labelEls.forEach(({ el }) => el.classList.remove('is-visible'));
      lineEls.forEach((l) => l.setAttribute('opacity', '0'));
      dotEls.forEach((d) => d.setAttribute('opacity', '0'));
      return;
    }

    visor.root.updateMatrixWorld(true);
    SITE_CONTENT.visorParts.forEach((part) => {
      const entry = labelEls.get(part.id);
      const line = lineEls.get(part.id);
      const dot = dotEls.get(part.id);
      const show = explodeFactor > part.order / 12;

      if (show) {
        const worldPos = visor.getPartWorldCenter(part.id);
        worldPos.project(stage.camera);
        const px = (worldPos.x * 0.5 + 0.5) * w;
        const py = (-worldPos.y * 0.5 + 0.5) * h;
        const lx = (entry.slot.xPct / 100) * w;
        const ly = (entry.slot.yPct / 100) * h;

        entry.el.classList.add('is-visible');
        line.setAttribute('x1', px.toFixed(1));
        line.setAttribute('y1', py.toFixed(1));
        line.setAttribute('x2', lx.toFixed(1));
        line.setAttribute('y2', ly.toFixed(1));
        line.setAttribute('opacity', '1');
        dot.setAttribute('cx', px.toFixed(1));
        dot.setAttribute('cy', py.toFixed(1));
        dot.setAttribute('opacity', '1');
      } else {
        entry.el.classList.remove('is-visible');
        line.setAttribute('opacity', '0');
        dot.setAttribute('opacity', '0');
      }
    });
  }

  function animate() {
    requestAnimationFrame(animate);
    if (!stage.isActive() && !needsUpdate) return;
    if (needsUpdate) {
      stage.renderer.render(stage.scene, stage.camera);
      needsUpdate = false;
    }
  }

  applyTimeline(caps.reducedMotion ? 0.62 : 0.0);
  animate();
  if (posterEl) posterEl.classList.add('is-hidden');

  return {
    setProgress: applyTimeline,
    visor,
    stage,
  };
}

/* ==========================================================================
   SCÈNE 3 : EXPLORER — VIEWER 3D INTERACTIF + 7 HOTSPOTS (S4)
   ========================================================================== */
export function initExplorerScene(container, posterEl, hotspotsLayer, onSelectHotspot) {
  const caps = getDeviceCapabilities();
  if (!caps.webglAvailable) return null;

  const stage = createStudioStage(container, caps);
  const visor = buildImmersisVisor(caps);
  visor.root.position.set(0, 0.02, 0.28);
  stage.scene.add(visor.root);

  const defaultCamPos = new THREE.Vector3(1.55, 0.72, 3.85);
  const defaultTarget = new THREE.Vector3(0, 0.02, -0.2);
  stage.camera.position.copy(defaultCamPos);

  const controls = new OrbitControls(stage.camera, stage.renderer.domElement);
  controls.target.copy(defaultTarget);
  controls.enablePan = false;
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.minDistance = 2.6;
  controls.maxDistance = 6.8;
  controls.minPolarAngle = 0.65;
  controls.maxPolarAngle = 2.25;
  controls.autoRotate = !caps.reducedMotion;
  controls.autoRotateSpeed = 0.75;

  let idleTimer = null;
  function pauseAutoRotate() {
    controls.autoRotate = false;
    clearTimeout(idleTimer);
    if (!caps.reducedMotion) {
      idleTimer = setTimeout(() => {
        controls.autoRotate = true;
      }, 4000);
    }
  }
  controls.addEventListener('start', pauseAutoRotate);

  // Double-clic = recentrer (§7.2)
  stage.renderer.domElement.addEventListener('dblclick', () => resetView());

  // Création des 7 boutons Hotspots accessibles au clavier
  const pinMap = new Map();
  let currentOfferMode = 'twin';
  let explodedState = false;
  let explodedVal = 0;

  SITE_CONTENT.hotspots.forEach((hs) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hotspot-pin';
    btn.dataset.hotspotId = hs.id;
    btn.dataset.twinOnly = hs.offers.length === 1 && hs.offers[0] === 'twin' ? 'true' : 'false';
    btn.setAttribute('aria-label', `${hs.title} (${hs.badge})`);
    btn.innerHTML = `<span class="hotspot-pin__core"></span><span class="hotspot-pin__tooltip">${hs.title}</span>`;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      focusHotspot(hs);
    });
    hotspotsLayer.appendChild(btn);
    pinMap.set(hs.id, { btn, hs });
  });

  function focusHotspot(hs) {
    pauseAutoRotate();
    pinMap.forEach(({ btn }) => btn.classList.remove('is-selected'));
    const item = pinMap.get(hs.id);
    if (item) item.btn.classList.add('is-selected');

    if (window.gsap && !caps.reducedMotion) {
      window.gsap.to(stage.camera.position, {
        x: hs.cameraPos[0],
        y: hs.cameraPos[1],
        z: hs.cameraPos[2],
        duration: 0.9,
        ease: 'power3.out',
      });
      window.gsap.to(controls.target, {
        x: hs.target[0],
        y: hs.target[1],
        z: hs.target[2],
        duration: 0.9,
        ease: 'power3.out',
      });
    } else {
      stage.camera.position.set(...hs.cameraPos);
      controls.target.set(...hs.target);
    }
    onSelectHotspot && onSelectHotspot(hs);
  }

  function resetView() {
    pinMap.forEach(({ btn }) => btn.classList.remove('is-selected'));
    if (window.gsap && !caps.reducedMotion) {
      window.gsap.to(stage.camera.position, {
        x: defaultCamPos.x,
        y: defaultCamPos.y,
        z: defaultCamPos.z,
        duration: 0.8,
        ease: 'power3.out',
      });
      window.gsap.to(controls.target, {
        x: defaultTarget.x,
        y: defaultTarget.y,
        z: defaultTarget.z,
        duration: 0.8,
        ease: 'power3.out',
      });
    } else {
      stage.camera.position.copy(defaultCamPos);
      controls.target.copy(defaultTarget);
    }
  }

  function setOfferMode(mode) {
    currentOfferMode = mode;
    visor.setOfferMode(mode);
    pinMap.forEach(({ btn, hs }) => {
      const visible = hs.offers.includes(mode);
      btn.classList.toggle('is-filtered-out', !visible);
    });
  }

  function toggleExplode() {
    explodedState = !explodedState;
    const target = explodedState ? 0.60 : 0.0;
    if (window.gsap && !caps.reducedMotion) {
      const proxy = { v: explodedVal };
      window.gsap.to(proxy, {
        v: target,
        duration: 1.15,
        ease: 'power3.inOut',
        onUpdate: () => {
          explodedVal = proxy.v;
          visor.setExplode(explodedVal);
        },
      });
    } else {
      explodedVal = target;
      visor.setExplode(explodedVal);
    }
    return explodedState;
  }

  function rotateBy(deltaAngle) {
    pauseAutoRotate();
    const offset = stage.camera.position.clone().sub(controls.target);
    offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), deltaAngle);
    stage.camera.position.copy(controls.target).add(offset);
    controls.update();
  }

  const clock = new THREE.Clock();
  const tmpPos = new THREE.Vector3();
  const camDir = new THREE.Vector3();
  const anchorDir = new THREE.Vector3();
  let lastHud = 0;

  function updateHotspots2D() {
    const w = container.clientWidth;
    const h = container.clientHeight;
    const center = new THREE.Vector3(0, 0.02, -0.15);
    camDir.copy(stage.camera.position).sub(center).normalize();

    pinMap.forEach(({ btn, hs }) => {
      if (btn.classList.contains('is-filtered-out')) return;
      tmpPos.set(hs.anchor[0], hs.anchor[1], hs.anchor[2]);
      // Suit légèrement l'éclatement si actif
      if (explodedVal > 0.01) {
        const partWorld = visor.getPartWorldCenter(hs.partId);
        tmpPos.lerp(partWorld, 0.7);
      }
      anchorDir.copy(tmpPos).sub(center).normalize();
      const dot = camDir.dot(anchorDir);
      const occluded = dot < -0.22;

      tmpPos.project(stage.camera);
      const x = (tmpPos.x * 0.5 + 0.5) * w;
      const y = (-tmpPos.y * 0.5 + 0.5) * h;

      btn.style.left = `${x.toFixed(1)}px`;
      btn.style.top = `${y.toFixed(1)}px`;
      btn.classList.toggle('is-occluded', occluded || tmpPos.z > 1);
    });
  }

  function animate() {
    requestAnimationFrame(animate);
    if (!stage.isActive()) return;
    const t = clock.getElapsedTime();
    controls.update();
    if (!caps.reducedMotion && t - lastHud > 0.22) {
      visor.hudCtrl.update(t);
      lastHud = t;
    }
    stage.renderer.render(stage.scene, stage.camera);
    updateHotspots2D();
  }

  setOfferMode('twin');
  animate();
  if (posterEl) posterEl.classList.add('is-hidden');

  return {
    setOfferMode,
    toggleExplode,
    resetView,
    rotateBy,
    focusHotspot,
    getOfferMode: () => currentOfferMode,
  };
}

/* ==========================================================================
   SCÈNE 4 : MINI VISOR DANS LA SECTION DÉMO (S11)
   ========================================================================== */
export function initMiniDemoScene(container, posterEl) {
  const caps = getDeviceCapabilities();
  if (!caps.webglAvailable) return null;

  const stage = createStudioStage(container, caps);
  const visor = buildImmersisVisor({ isMobile: true });
  visor.root.position.set(0, 0.04, 0.2);
  stage.scene.add(visor.root);
  stage.camera.position.set(0.2, 0.55, 4.2);
  stage.camera.lookAt(0, 0, -0.2);

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    if (!stage.isActive()) return;
    const t = clock.getElapsedTime();
    if (!caps.reducedMotion) {
      visor.root.rotation.y = t * 0.42;
      visor.root.position.y = 0.04 + Math.sin(t * 1.4) * 0.05;
    }
    stage.renderer.render(stage.scene, stage.camera);
  }
  animate();
  if (posterEl) posterEl.classList.add('is-hidden');
  return { visor };
}
