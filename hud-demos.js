/**
 * IMMERSIS — Simulateurs HUD "À travers la visière" (S5) & Hologrammes Secteurs (S7)
 * Esthétique Clean Futuristic & Holographic (Ice White, Steel Blue, Success #279B72, Alert #D65C69)
 */

import { SITE_CONTENT } from './content.js';

export function initHudSimulations(canvas, ui) {
  const ctx = canvas.getContext('2d');
  let activeTab = 'cleaning';
  let maintLevel = 'debutant';
  let animFrame = null;
  let running = true;

  // État Démo 1 : Nettoyage 12x8 interactif ou auto-balayage
  const COLS = 12;
  const ROWS = 8;
  const grid = new Array(COLS * ROWS).fill(false);
  let autoSweepProgress = 0;
  let manualCleanMode = false;

  // Chemin serpentin laissant volontairement l'angle inférieur droit à ~85 % avant de finir à 100 %
  const sweepOrder = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const col = r % 2 === 0 ? c : COLS - 1 - c;
      if (r >= ROWS - 2 && col >= COLS - 3) continue; // réservé pour alerte zone oubliée
      sweepOrder.push(r * COLS + col);
    }
  }
  // Ajout des 6 cases finales (angle inférieur droit)
  for (let r = ROWS - 2; r < ROWS; r++) {
    for (let c = COLS - 3; c < COLS; c++) {
      sweepOrder.push(r * COLS + c);
    }
  }

  function resetCleaning(manual = false) {
    grid.fill(false);
    autoSweepProgress = 0;
    manualCleanMode = manual;
  }

  // Permet aussi à l'utilisateur de passer la souris/doigt comme un chiffon !
  function handleCleanPointer(e) {
    if (activeTab !== 'cleaning') return;
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const y = ((e.clientY - rect.top) / rect.height) * canvas.height;
    const padX = 54, padY = 44;
    const gw = canvas.width - padX * 2;
    const gh = canvas.height - padY * 2;
    const cw = gw / COLS;
    const ch = gh / ROWS;

    const c = Math.floor((x - padX) / cw);
    const r = Math.floor((y - padY) / ch);
    if (c >= 0 && c < COLS && r >= 0 && r < ROWS) {
      manualCleanMode = true;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          const rr = r + dr, cc = c + dc;
          if (rr >= 0 && rr < ROWS && cc >= 0 && cc < COLS && Math.abs(dr) + Math.abs(dc) <= 1) {
            grid[rr * COLS + cc] = true;
          }
        }
      }
    }
  }

  let pointerDown = false;
  canvas.addEventListener('pointerdown', (e) => { pointerDown = true; handleCleanPointer(e); });
  window.addEventListener('pointerup', () => { pointerDown = false; });
  canvas.addEventListener('pointermove', (e) => { if (pointerDown) handleCleanPointer(e); });

  // État Démo 2 : Convoyeur contrôle qualité
  const beltItems = [];
  for (let i = 0; i < 6; i++) {
    beltItems.push({
      x: i * 165,
      defect: i === 2 || i === 5,
      counted: false,
    });
  }
  let okCount = 0;
  let defectCount = 0;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(600, Math.round(rect.width * dpr));
    canvas.height = Math.round(360 * dpr);
  }
  resize();
  new ResizeObserver(resize).observe(canvas);

  // ==================== RENDU DÉMO 1 : NETTOYAGE VÉRIFIÉ ====================
  function drawCleaning(t) {
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    // Effet inox brossé clair
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#EEF4F9');
    bg.addColorStop(0.5, '#E2ECF4');
    bg.addColorStop(1, '#D6E3EE');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Stries horizontales inox subtiles
    ctx.strokeStyle = 'rgba(102,139,170,0.08)';
    ctx.lineWidth = 1;
    for (let y = 0; y < H; y += 6) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    if (!manualCleanMode) {
      autoSweepProgress = (autoSweepProgress + 0.0038) % 1.24;
      const clamped = Math.min(1, autoSweepProgress);
      const count = Math.floor(clamped * sweepOrder.length);
      grid.fill(false);
      for (let i = 0; i < count; i++) grid[sweepOrder[i]] = true;
    }

    const padX = W * 0.075;
    const padY = H * 0.14;
    const gw = W - padX * 2;
    const gh = H - padY * 2;
    const cw = gw / COLS;
    const ch = gh / ROWS;

    let cleaned = 0;
    let lastCellIdx = sweepOrder[0];

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const idx = r * COLS + c;
        const isClean = grid[idx];
        if (isClean) cleaned++;
        const x = padX + c * cw;
        const y = padY + r * ch;

        ctx.fillStyle = isClean ? 'rgba(39, 155, 114, 0.28)' : 'rgba(214, 92, 105, 0.22)';
        ctx.strokeStyle = isClean ? 'rgba(39, 155, 114, 0.65)' : 'rgba(214, 92, 105, 0.55)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(x + 3, y + 3, cw - 6, ch - 6, 6);
        ctx.fill();
        ctx.stroke();
      }
    }

    const pct = Math.round((cleaned / (COLS * ROWS)) * 100);

    // Chiffon lumineux animé en mode auto
    if (!manualCleanMode && cleaned > 0 && cleaned < sweepOrder.length) {
      lastCellIdx = sweepOrder[Math.min(cleaned, sweepOrder.length - 1)];
      const lr = Math.floor(lastCellIdx / COLS);
      const lc = lastCellIdx % COLS;
      const cx = padX + (lc + 0.5) * cw;
      const cy = padY + (lr + 0.5) * ch;
      const halo = ctx.createRadialGradient(cx, cy, 4, cx, cy, cw * 1.15);
      halo.addColorStop(0, 'rgba(101, 221, 245, 0.85)');
      halo.addColorStop(0.5, 'rgba(184, 232, 255, 0.4)');
      halo.addColorStop(1, 'rgba(184, 232, 255, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, cw * 1.15, 0, Math.PI * 2);
      ctx.fill();
    }

    // Alerte « Zone oubliée — angle inférieur droit » entre 80 % et 96 %
    if (pct >= 80 && pct < 98) {
      const rx = padX + (COLS - 3) * cw;
      const ry = padY + (ROWS - 2) * ch;
      ctx.strokeStyle = '#D65C69';
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 5]);
      ctx.strokeRect(rx - 2, ry - 2, cw * 3 + 4, ch * 2 + 4);
      ctx.setLineDash([]);

      // Bannière alerte
      const bw = W * 0.44, bh = 38;
      const bx = W * 0.5 - bw / 2, by = H * 0.04;
      ctx.fillStyle = 'rgba(214, 92, 105, 0.92)';
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 10);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `600 ${Math.round(W * 0.015)}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.fillText('ALERTE : ZONE OUBLIÉE — ANGLE INFÉRIEUR DROIT', W / 2, by + 24);
      ctx.textAlign = 'left';
    } else if (pct === 100) {
      const bw = W * 0.38, bh = 38;
      const bx = W * 0.5 - bw / 2, by = H * 0.04;
      ctx.fillStyle = 'rgba(39, 155, 114, 0.92)';
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 10);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `600 ${Math.round(W * 0.015)}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.fillText('SURFACE VALIDÉE — COUVERTURE 100 %', W / 2, by + 24);
      ctx.textAlign = 'left';
    }

    ui.metricEl.textContent = `COUVERTURE : ${pct} %`;
    ui.statusEl.textContent = pct === 100 ? 'STATUT : CONFORME' : (pct >= 80 ? 'STATUT : ZONE OUBLIÉE' : 'SCAN EN COURS...');
  }

  // ==================== RENDU DÉMO 2 : CONTRÔLE QUALITÉ CV ====================
  function drawQuality(t) {
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    ctx.fillStyle = '#EEF4FA';
    ctx.fillRect(0, 0, W, H);

    // Convoyeur industriel
    const beltY = H * 0.30;
    const beltH = H * 0.44;
    ctx.fillStyle = '#DCE5ED';
    ctx.fillRect(0, beltY, W, beltH);
    ctx.strokeStyle = '#668BAA';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, beltY);
    ctx.lineTo(W, beltY);
    ctx.moveTo(0, beltY + beltH);
    ctx.lineTo(W, beltY + beltH);
    ctx.stroke();

    // Bandes défilantes
    const offset = (t * 95) % 60;
    ctx.strokeStyle = 'rgba(102,139,170,0.22)';
    ctx.lineWidth = 2;
    for (let x = -60 + offset; x < W + 60; x += 60) {
      ctx.beginPath();
      ctx.moveTo(x, beltY);
      ctx.lineTo(x, beltY + beltH);
      ctx.stroke();
    }

    // Zone de scan optique centrale
    const scanX1 = W * 0.34, scanX2 = W * 0.66;
    ctx.fillStyle = 'rgba(184, 232, 255, 0.22)';
    ctx.fillRect(scanX1, beltY - 14, scanX2 - scanX1, beltH + 28);
    ctx.strokeStyle = '#668BAA';
    ctx.setLineDash([8, 6]);
    ctx.strokeRect(scanX1, beltY - 14, scanX2 - scanX1, beltH + 28);
    ctx.setLineDash([]);

    // Pièces / barquettes sur le convoyeur
    const speed = W * 0.0022;
    beltItems.forEach((item) => {
      item.x += speed;
      if (item.x > W + 110) {
        item.x = -110;
        item.defect = Math.random() < 0.28;
        item.counted = false;
      }

      const iw = W * 0.11;
      const ih = beltH * 0.56;
      const iy = beltY + (beltH - ih) / 2;

      // Corps de la pièce
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#668BAA';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(item.x, iy, iw, ih, 10);
      ctx.fill();
      ctx.stroke();

      // Détail interne ou défaut visuel
      ctx.fillStyle = '#DCE5ED';
      ctx.fillRect(item.x + iw * 0.16, iy + ih * 0.22, iw * 0.68, ih * 0.56);
      if (item.defect) {
        // Défaut visible (fissure / tache)
        ctx.strokeStyle = '#D65C69';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(item.x + iw * 0.28, iy + ih * 0.30);
        ctx.lineTo(item.x + iw * 0.66, iy + ih * 0.68);
        ctx.moveTo(item.x + iw * 0.62, iy + ih * 0.32);
        ctx.lineTo(item.x + iw * 0.38, iy + ih * 0.62);
        ctx.stroke();
      }

      // Verrouillage Computer Vision dans la zone de scan
      const centerX = item.x + iw / 2;
      if (centerX > scanX1 && centerX < scanX2) {
        if (!item.counted) {
          item.counted = true;
          if (item.defect) defectCount++;
          else okCount++;
        }
        const col = item.defect ? '#D65C69' : '#279B72';
        ctx.strokeStyle = col;
        ctx.lineWidth = 3;
        ctx.strokeRect(item.x - 8, iy - 8, iw + 16, ih + 16);

        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.roundRect(item.x - 8, iy - 34, iw + 36, 24, 6);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `600 ${Math.round(W * 0.0125)}px "JetBrains Mono", monospace`;
        ctx.fillText(item.defect ? 'DÉFAUT DÉTECTÉ' : 'CONFORME', item.x - 1, iy - 18);
      }
    });

    ui.metricEl.textContent = `LOT : ${okCount} CONFORMES · ${defectCount} ANOMALIES`;
    ui.statusEl.textContent = 'VISION CV ACTIVE';
  }

  // ==================== RENDU DÉMO 3 : AUTO-MAINTENANCE GUIDÉE ====================
  function drawMaintenance(t) {
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    ctx.fillStyle = '#F2F6FB';
    ctx.fillRect(0, 0, W, H);

    // Schéma filaire machine à gauche (Jumeau Numérique)
    const mx = W * 0.06, my = H * 0.16, mw = W * 0.42, mh = H * 0.68;
    ctx.strokeStyle = '#668BAA';
    ctx.lineWidth = 2;
    ctx.strokeRect(mx, my, mw, mh);

    // Grille technique interne
    ctx.strokeStyle = 'rgba(102,139,170,0.18)';
    ctx.lineWidth = 1;
    for (let x = mx; x < mx + mw; x += 28) {
      ctx.beginPath(); ctx.moveTo(x, my); ctx.lineTo(x, my + mh); ctx.stroke();
    }
    for (let y = my; y < my + mh; y += 28) {
      ctx.beginPath(); ctx.moveTo(mx, y); ctx.lineTo(mx + mw, y); ctx.stroke();
    }

    // Convoyeur + moteur + capteur C-04 en défaut
    ctx.strokeStyle = '#222C38';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(mx + mw * 0.1, my + mh * 0.36, mw * 0.8, mh * 0.28);

    // Rouleaux
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.arc(mx + mw * (0.18 + i * 0.16), my + mh * 0.50, 14, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Point de panne pulsant C-04
    const fx = mx + mw * 0.68, fy = my + mh * 0.36;
    const pulse = 14 + Math.sin(t * 5) * 6;
    ctx.fillStyle = 'rgba(214, 92, 105, 0.24)';
    ctx.beginPath(); ctx.arc(fx, fy, pulse + 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#D65C69';
    ctx.beginPath(); ctx.arc(fx, fy, 8, 0, Math.PI * 2); ctx.fill();

    // Callout capteur C-04
    ctx.fillStyle = '#222C38';
    ctx.font = `600 ${Math.round(W * 0.013)}px "JetBrains Mono", monospace`;
    ctx.fillText('CAPTEUR C-04 [ANOMALIE]', fx - 72, fy - 24);
    ctx.fillStyle = '#668BAA';
    ctx.fillText('JUMEAU NUMÉRIQUE // POSTE 03', mx + 12, my + 24);

    // Panneau procédure adaptative à droite (selon niveau Débutant / Confirmé / Expert)
    const px = W * 0.52, py = H * 0.12, pw = W * 0.43, ph = H * 0.76;
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.strokeStyle = '#8D83C8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(px, py, pw, ph, 14);
    ctx.fill();
    ctx.stroke();

    const proc = SITE_CONTENT.useCases.maintenance.procedures[maintLevel];
    ctx.fillStyle = '#382E72';
    ctx.font = `700 ${Math.round(W * 0.014)}px "JetBrains Mono", monospace`;
    ctx.fillText(`PROFIL : ${proc.label.toUpperCase()}`, px + 18, py + 32);

    ctx.fillStyle = '#222C38';
    ctx.font = `500 ${Math.round(W * 0.0132)}px Inter, sans-serif`;
    const activeStep = Math.floor(t * 0.75) % proc.steps.length;
    proc.steps.forEach((step, idx) => {
      const sy = py + 64 + idx * 34;
      if (idx === activeStep) {
        ctx.fillStyle = 'rgba(184, 232, 255, 0.45)';
        ctx.beginPath();
        ctx.roundRect(px + 12, sy - 18, pw - 24, 26, 7);
        ctx.fill();
        ctx.fillStyle = '#222C38';
      } else {
        ctx.fillStyle = '#5A6B7E';
      }
      ctx.fillText(step, px + 20, sy);
    });

    ui.metricEl.textContent = `NIVEAU : ${maintLevel.toUpperCase()}`;
    ui.statusEl.textContent = 'HISTORIQUE PANNES ACTIF';
  }

  // Pause quand hors écran
  const io = new IntersectionObserver((entries) => {
    running = entries[0].isIntersecting;
  }, { threshold: 0.05 });
  io.observe(canvas);

  const start = performance.now();
  function loop(now) {
    animFrame = requestAnimationFrame(loop);
    if (!running || document.hidden) return;
    const t = (now - start) / 1000;
    if (activeTab === 'cleaning') drawCleaning(t);
    else if (activeTab === 'quality') drawQuality(t);
    else drawMaintenance(t);
  }
  loop(start);

  return {
    setTab(tab) {
      activeTab = tab;
      if (tab === 'cleaning') resetCleaning(false);
    },
    setLevel(level) {
      maintLevel = level;
    },
    resetCleaning: () => resetCleaning(false),
    setScrollProgress(p) {
      if (activeTab === 'cleaning' && !manualCleanMode) {
        autoSweepProgress = p;
      }
    },
  };
}

/* ==========================================================================
   HOLOGRAMMES FILAIRES DES SECTEURS (S7)
   ========================================================================== */
export function initSectorHologram(canvas) {
  const ctx = canvas.getContext('2d');
  let sectorKey = 'agro';
  let activeHotspotIdx = 0;
  let running = true;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(420, Math.round(rect.width * dpr));
    canvas.height = Math.round(270 * dpr);
  }
  resize();
  new ResizeObserver(resize).observe(canvas);

  const io = new IntersectionObserver((entries) => {
    running = entries[0].isIntersecting;
  }, { threshold: 0.05 });
  io.observe(canvas);

  function draw(now) {
    requestAnimationFrame(draw);
    if (!running || document.hidden) return;
    const t = now / 1000;
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    // Grille perspective holographique
    ctx.strokeStyle = 'rgba(102,139,170,0.16)';
    ctx.lineWidth = 1;
    const horizon = H * 0.72;
    for (let i = 0; i <= 10; i++) {
      const x = (W / 10) * i;
      ctx.beginPath();
      ctx.moveTo(x, horizon);
      ctx.lineTo(W / 2 + (x - W / 2) * 1.45, H);
      ctx.stroke();
    }
    for (let y = horizon; y < H; y += 16) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }

    // Dessin filaire spécifique au secteur
    ctx.strokeStyle = sectorKey === 'auto' ? '#6C5FB8' : '#436685';
    ctx.lineWidth = 2;

    if (sectorKey === 'agro') {
      // Silos + ligne de conditionnement inox
      for (let i = 0; i < 3; i++) {
        const sx = W * (0.14 + i * 0.08);
        const sh = H * (0.38 + (i === 1 ? 0.12 : 0));
        ctx.strokeRect(sx, horizon - sh, W * 0.055, sh);
        ctx.beginPath();
        ctx.ellipse(sx + W * 0.0275, horizon - sh, W * 0.0275, 8, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      // Ligne conditionnement
      ctx.strokeRect(W * 0.42, horizon - H * 0.24, W * 0.48, H * 0.14);
      ctx.strokeRect(W * 0.48, horizon - H * 0.42, W * 0.18, H * 0.18);
    } else if (sectorKey === 'auto') {
      // Presse / moule fonderie + ligne d'assemblage
      ctx.strokeRect(W * 0.14, horizon - H * 0.48, W * 0.22, H * 0.48);
      ctx.strokeRect(W * 0.18, horizon - H * 0.34, W * 0.14, H * 0.16);
      // Station diagnostic & convoyeur pièces
      ctx.strokeRect(W * 0.44, horizon - H * 0.22, W * 0.46, H * 0.12);
      ctx.strokeRect(W * 0.72, horizon - H * 0.40, W * 0.16, H * 0.18);
    } else {
      // Salle propre : paillasses & flux laminaire
      ctx.strokeRect(W * 0.12, horizon - H * 0.20, W * 0.76, H * 0.10);
      ctx.strokeRect(W * 0.18, H * 0.14, W * 0.64, H * 0.08);
      ctx.setLineDash([5, 5]);
      for (let x = W * 0.24; x <= W * 0.76; x += W * 0.13) {
        ctx.beginPath(); ctx.moveTo(x, H * 0.22); ctx.lineTo(x, horizon - H * 0.20); ctx.stroke();
      }
      ctx.setLineDash([]);
    }

    // Hotspots pulsants sur l'hologramme
    const sector = SITE_CONTENT.sectors[sectorKey];
    sector.hotspots.forEach((hs, idx) => {
      const hx = hs.x * W;
      const hy = hs.y * H;
      const isAct = idx === activeHotspotIdx;
      const r = isAct ? 13 + Math.sin(t * 4) * 3 : 8;
      ctx.fillStyle = isAct ? 'rgba(0, 184, 212, 0.25)' : 'rgba(102, 139, 170, 0.18)';
      ctx.beginPath(); ctx.arc(hx, hy, r + 6, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = isAct ? '#222C38' : '#668BAA';
      ctx.beginPath(); ctx.arc(hx, hy, isAct ? 7 : 5, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#222C38';
      ctx.font = `600 ${Math.round(W * 0.02)}px "JetBrains Mono", monospace`;
      ctx.fillText(`0${idx + 1}`, hx + 12, hy + 4);
    });
  }

  requestAnimationFrame(draw);

  return {
    setSector(key, hsIdx = 0) {
      sectorKey = key;
      activeHotspotIdx = hsIdx;
    },
    setHotspot(idx) {
      activeHotspotIdx = idx;
    },
  };
}
