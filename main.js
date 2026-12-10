/**
 * IMMERSIS — Contrôleur principal (Lenis, GSAP ScrollTrigger, UI, Accessibilité, Formulaire)
 */

import { SITE_CONTENT } from './content.js';
import {
  getDeviceCapabilities,
  initHeroScene,
  initAnatomyScene,
  initExplorerScene,
  initMiniDemoScene,
} from './visor3d.js';
import { initHudSimulations, initSectorHologram } from './hud-demos.js';

const caps = getDeviceCapabilities();

/* ==================== 0. DÉTECTION FILE:// (INFO CONVIVIALE) ==================== */
if (window.location.protocol === 'file:') {
  const notice = document.getElementById('fileProtocolNotice');
  if (notice) notice.classList.add('is-visible');
}

/* ==================== 1. INJECTION DU CONTENU DEPUIS content.js ==================== */
function renderDynamicContent() {
  // S2 — Problèmes
  const probGrid = document.getElementById('problemGrid');
  if (probGrid) {
    probGrid.innerHTML = SITE_CONTENT.problems
      .map(
        (p) => `
      <article class="glass-card problem-card reveal">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div class="problem-card__icon"><i data-lucide="${p.icon}"></i></div>
          <span class="problem-card__num">${p.num}</span>
        </div>
        <h3>${p.title}</h3>
        <p>${p.text}</p>
      </article>`
      )
      .join('');
  }

  // S3 — Bandeau des 9 composants de l'Anatomie
  const partsStrip = document.getElementById('anatomyPartsStrip');
  if (partsStrip) {
    partsStrip.innerHTML = SITE_CONTENT.visorParts
      .map(
        (part) => `
      <button type="button" class="part-pill" data-part-id="${part.id}">
        <span class="part-pill__num">0${part.order}</span>
        <span class="part-pill__name">${part.short}</span>
      </button>`
      )
      .join('');
  }

  // S6 — Tableau comparatif complet
  const compBody = document.getElementById('comparisonTableBody');
  if (compBody) {
    compBody.innerHTML = SITE_CONTENT.comparisonRows
      .map((row) => {
        const fmt = (v) =>
          v === true
            ? '<span style="color:var(--c-success);font-weight:700;" aria-label="Inclus">✓</span>'
            : v === false
              ? '<span style="color:var(--c-text-muted);" aria-label="Non inclus">—</span>'
              : `<span>${v}</span>`;
        return `<tr><td>${row.feature}</td><td>${fmt(row.vision)}</td><td>${fmt(row.twin)}</td></tr>`;
      })
      .join('');
  }

  // S8 — 4 Niveaux CIGI
  const cigiGrid = document.getElementById('cigiLevelsGrid');
  if (cigiGrid) {
    cigiGrid.innerHTML = SITE_CONTENT.cigiLevels
      .map(
        (lvl) => `
      <div class="cigi-level ${lvl.included ? 'is-included' : ''}">
        <div class="cigi-level__tag">
          <span>${lvl.num}</span>
          <span class="cigi-level__status">${lvl.status}</span>
        </div>
        <h4>${lvl.title}</h4>
        <p>${lvl.desc}</p>
      </div>`
      )
      .join('');
  }

  // S9 — 5 étapes Déploiement
  const depGrid = document.getElementById('deploymentGrid');
  if (depGrid) {
    depGrid.innerHTML = SITE_CONTENT.deploymentSteps
      .map(
        (st) => `
      <article class="glass-card step-card reveal">
        <div class="step-card__dot">${st.num}</div>
        <h3>${st.title}</h3>
        <p>${st.text}</p>
      </article>`
      )
      .join('');
  }

  // S10 — FAQ Accordéon
  const faqList = document.getElementById('faqList');
  if (faqList) {
    faqList.innerHTML = SITE_CONTENT.faq
      .map(
        (item, idx) => `
      <div class="faq-item ${idx === 0 ? 'is-open' : ''}">
        <button type="button" class="faq-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}" aria-controls="faq-panel-${idx}">
          <span>${item.q}</span>
          <i data-lucide="chevron-down" width="20" height="20"></i>
        </button>
        <div class="faq-panel" id="faq-panel-${idx}" role="region">
          <div class="faq-panel__inner"><p>${item.a}</p></div>
        </div>
      </div>`
      )
      .join('');
  }

  if (window.lucide) window.lucide.createIcons();
}

/* ==================== 2. NAVIGATION, SCROLL FLUIDE & PROGRESSION ==================== */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const progressBar = document.getElementById('scrollProgress');
  const burger = document.getElementById('navBurger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileClose = document.getElementById('mobileMenuClose');

  window.addEventListener(
    'scroll',
    () => {
      const y = window.scrollY;
      navbar?.classList.toggle('is-scrolled', y > 36);
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      if (progressBar) progressBar.style.width = `${(y / maxScroll) * 100}%`;
    },
    { passive: true }
  );

  const toggleMenu = (open) => {
    mobileMenu?.classList.toggle('is-open', open);
    burger?.setAttribute('aria-expanded', String(open));
  };
  burger?.addEventListener('click', () => toggleMenu(true));
  mobileClose?.addEventListener('click', () => toggleMenu(false));
  mobileMenu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => toggleMenu(false)));

  // Smooth scroll Lenis synchronisé avec GSAP ScrollTrigger (§7.3)
  let lenis = null;
  if (!caps.reducedMotion && window.Lenis) {
    lenis = new window.Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    if (window.gsap && window.ScrollTrigger) {
      lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => lenis.raf(time * 1000));
      window.gsap.ticker.lagSmoothing(0);
    } else {
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }
  }

  // Ancres douces
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: -64 });
      else target.scrollIntoView({ behavior: caps.reducedMotion ? 'auto' : 'smooth' });
    });
  });

  // Surbrillance du lien actif au scroll
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === `#${entry.target.id}`));
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );
  sections.forEach((s) => sectionObserver.observe(s));
}

/* ==================== 3. SCÈNES 3D & GSAP SCROLL-DRIVEN ==================== */
function init3DAndScroll() {
  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }

  // S1 — Hero 3D
  const heroHost = document.getElementById('heroCanvasHost');
  const heroPoster = document.getElementById('heroPoster');
  if (heroHost) initHeroScene(heroHost, heroPoster);

  // S3 — Anatomie : Exploded View
  const anatomyHost = document.getElementById('anatomyCanvasHost');
  const anatomyPoster = document.getElementById('anatomyPoster');
  const anatomySvg = document.getElementById('anatomySvg');
  const anatomyLabels = document.getElementById('anatomyLabels');
  const slider = document.getElementById('anatomySlider');
  const phaseBadge = document.getElementById('anatomyPhaseBadge');
  const partDescEl = document.getElementById('anatomyPartDetail');

  function updatePhaseBadge(p) {
    if (!phaseBadge) return;
    if (p < 0.10) phaseBadge.textContent = '01 · Assemblé';
    else if (p < 0.55) phaseBadge.textContent = '02 · Éclatement';
    else if (p < 0.75) phaseBadge.textContent = '03 · Vue éclatée';
    else if (p < 0.95) phaseBadge.textContent = '04 · Réassemblage';
    else phaseBadge.textContent = '05 · Allumage HUD';
  }

  function showPartDetail(part) {
    if (partDescEl) {
      partDescEl.innerHTML = `<strong>0${part.order} · ${part.name}</strong> — ${part.desc}`;
    }
    document.querySelectorAll('.part-pill').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.partId === part.id);
    });
  }

  let anatomyCtrl = null;
  if (anatomyHost) {
    anatomyCtrl = initAnatomyScene(anatomyHost, anatomyPoster, anatomySvg, anatomyLabels, showPartDetail);
  }

  // Clic sur une pastille de pièce en bas -> met la vue à 62 % éclatée et affiche sa description
  document.querySelectorAll('.part-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      const part = SITE_CONTENT.visorParts.find((p) => p.id === btn.dataset.partId);
      if (!part) return;
      showPartDetail(part);
      if (anatomyCtrl) {
        anatomyCtrl.setProgress(0.62);
        if (slider) slider.value = '62';
        updatePhaseBadge(0.62);
      }
    });
  });

  if (slider && anatomyCtrl) {
    slider.addEventListener('input', () => {
      const val = Number(slider.value) / 100;
      anatomyCtrl.setProgress(val);
      updatePhaseBadge(val);
    });
  }

  // GSAP ScrollTrigger fluide SANS épinglage (la page continue de descendre naturellement)
  if (window.gsap && window.ScrollTrigger && anatomyCtrl && !caps.reducedMotion) {
    window.ScrollTrigger.create({
      trigger: '#anatomie',
      start: 'top 85%',
      end: 'bottom 15%',
      scrub: 0.35,
      onUpdate: (self) => {
        anatomyCtrl.setProgress(self.progress);
        if (slider) slider.value = String(Math.round(self.progress * 100));
        updatePhaseBadge(self.progress);
      },
    });
  } else {
    updatePhaseBadge(0.62);
  }

  // S4 — Explorer : Viewer 3D interactif + 7 Hotspots
  const explorerHost = document.getElementById('explorerCanvasHost');
  const explorerPoster = document.getElementById('explorerPoster');
  const hotspotsLayer = document.getElementById('hotspotsLayer');
  const panel = document.getElementById('hotspotPanel');
  const panelTitle = document.getElementById('hotspotPanelTitle');
  const panelText = document.getElementById('hotspotPanelText');
  const panelBadge = document.getElementById('hotspotPanelBadge');
  const panelClose = document.getElementById('hotspotPanelClose');

  let lastTriggerPin = null;
  function openHotspotPanel(hs) {
    if (!panel) return;
    lastTriggerPin = document.activeElement;
    panelTitle.textContent = hs.title;
    panelText.textContent = hs.text;
    panelBadge.textContent = hs.badge;
    panelBadge.className = `badge ${hs.badge === 'Twin' ? 'badge--twin' : 'badge--vision'}`;
    panel.classList.add('is-open');
    panel.setAttribute('aria-hidden', 'false');
    panelClose?.focus();
  }

  function closeHotspotPanel(resetCam = false) {
    if (!panel) return;
    panel.classList.remove('is-open');
    panel.setAttribute('aria-hidden', 'true');
    if (resetCam && explorerCtrl) explorerCtrl.resetView();
    if (lastTriggerPin && typeof lastTriggerPin.focus === 'function') lastTriggerPin.focus();
  }

  let explorerCtrl = null;
  if (explorerHost) {
    explorerCtrl = initExplorerScene(explorerHost, explorerPoster, hotspotsLayer, openHotspotPanel);
  }

  panelClose?.addEventListener('click', () => closeHotspotPanel(true));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel?.classList.contains('is-open')) {
      closeHotspotPanel(true);
    }
  });

  // Bascule Vision | Twin
  document.querySelectorAll('.mode-switch__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.mode;
      document.querySelectorAll('.mode-switch__btn').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      closeHotspotPanel(false);
      explorerCtrl?.setOfferMode(mode);
    });
  });

  // Bouton Vue éclatée (60 %) dans Explorer
  const btnExplorerExplode = document.getElementById('btnExplorerExplode');
  btnExplorerExplode?.addEventListener('click', () => {
    if (!explorerCtrl) return;
    const isExp = explorerCtrl.toggleExplode();
    btnExplorerExplode.setAttribute('aria-pressed', String(isExp));
    btnExplorerExplode.querySelector('span').textContent = isExp ? 'Réassembler' : 'Vue éclatée';
  });

  document.getElementById('btnExplorerReset')?.addEventListener('click', () => {
    closeHotspotPanel(false);
    explorerCtrl?.resetView();
  });

  // Commandes clavier accessibles pour faire tourner le casque (§9.3)
  document.getElementById('btnRotateLeft')?.addEventListener('click', () => explorerCtrl?.rotateBy(-0.55));
  document.getElementById('btnRotateRight')?.addEventListener('click', () => explorerCtrl?.rotateBy(0.55));

  // S11 — Mini Visor dans le formulaire démo
  const demoMiniHost = document.getElementById('demoMiniHost');
  const demoMiniPoster = document.getElementById('demoMiniPoster');
  if (demoMiniHost) initMiniDemoScene(demoMiniHost, demoMiniPoster);

  // Révélations scroll-driven & tracé SVG de la frise Déploiement (S9)
  if (window.gsap && window.ScrollTrigger && !caps.reducedMotion) {
    document.querySelectorAll('.reveal').forEach((el) => {
      window.gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      });
    });

    const timelineLine = document.getElementById('timelineProgressLine');
    if (timelineLine) {
      const len = timelineLine.getTotalLength();
      timelineLine.style.strokeDasharray = String(len);
      timelineLine.style.strokeDashoffset = String(len);
      window.gsap.to(timelineLine, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '#deploiement',
          start: 'top 72%',
          end: 'bottom 68%',
          scrub: 0.6,
        },
      });
    }
  } else {
    document.querySelectorAll('.reveal').forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
  }
}

/* ==================== 4. USAGES HUD (S5) & SECTEURS (S7) ==================== */
function initInteractiveSections() {
  // S5 — Démos HUD
  const hudCanvas = document.getElementById('hudCanvas');
  const hudMetric = document.getElementById('hudMetric');
  const hudStatus = document.getElementById('hudStatus');
  const hudTitle = document.getElementById('hudInfoTitle');
  const hudSummary = document.getElementById('hudInfoSummary');
  const hudBadge = document.getElementById('hudInfoBadge');
  const hudBenefits = document.getElementById('hudInfoBenefits');
  const hudHistoryBox = document.getElementById('hudHistoryBox');
  const levelControls = document.getElementById('maintLevelControls');
  const cleanControls = document.getElementById('cleanResetControls');

  if (hudCanvas) {
    const hudCtrl = initHudSimulations(hudCanvas, { metricEl: hudMetric, statusEl: hudStatus });

    function selectHudTab(key) {
      const data = SITE_CONTENT.useCases[key];
      if (!data) return;
      hudCtrl.setTab(key);
      hudTitle.textContent = data.title;
      hudSummary.textContent = data.summary;
      hudBadge.textContent = data.badge;
      hudBadge.className = `badge ${data.badgeType === 'twin' ? 'badge--twin' : 'badge--vision'}`;
      hudBenefits.innerHTML = data.benefits
        .map((b) => `<li><i data-lucide="check-circle-2" width="18" height="18"></i><span>${b}</span></li>`)
        .join('');
      if (hudHistoryBox) {
        hudHistoryBox.style.display = key === 'maintenance' ? 'block' : 'none';
      }
      if (levelControls) levelControls.style.display = key === 'maintenance' ? 'inline-flex' : 'none';
      if (cleanControls) cleanControls.style.display = key === 'cleaning' ? 'inline-flex' : 'none';
      if (window.lucide) window.lucide.createIcons();
    }

    document.querySelectorAll('[data-hud-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-hud-tab]').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-selected', String(b === btn));
        });
        selectHudTab(btn.dataset.hudTab);
      });
    });

    document.querySelectorAll('[data-maint-level]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-maint-level]').forEach((b) => b.classList.toggle('is-active', b === btn));
        hudCtrl.setLevel(btn.dataset.maintLevel);
      });
    });

    document.getElementById('btnCleanReplay')?.addEventListener('click', () => hudCtrl.resetCleaning());
    selectHudTab('cleaning');
  }

  // S6 — Tableau comparatif repliable + pré-remplissage Offre dans le formulaire
  const compareBtn = document.getElementById('btnToggleCompare');
  const compareWrap = document.getElementById('compareTableWrap');
  compareBtn?.addEventListener('click', () => {
    const isHidden = compareWrap.hasAttribute('hidden');
    if (isHidden) compareWrap.removeAttribute('hidden');
    else compareWrap.setAttribute('hidden', '');
    compareBtn.setAttribute('aria-expanded', String(isHidden));
    compareBtn.querySelector('span').textContent = isHidden
      ? 'Masquer le tableau comparatif complet'
      : 'Afficher le tableau comparatif complet';
  });

  document.querySelectorAll('[data-prefill-offer]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const offer = btn.dataset.prefillOffer;
      const radio = document.querySelector(`input[name="offre"][value="${offer}"]`);
      if (radio) radio.checked = true;
    });
  });

  // S7 — Onglets Secteurs + Hologramme + Hotspots
  const sectorCanvas = document.getElementById('sectorCanvas');
  const sectorCtrl = sectorCanvas ? initSectorHologram(sectorCanvas) : null;

  function renderSector(key) {
    const s = SITE_CONTENT.sectors[key];
    if (!s) return;
    document.getElementById('sectorPersona').textContent = s.persona;
    document.getElementById('sectorNorms').textContent = s.norms;
    const recEl = document.getElementById('sectorRecommended');
    recEl.textContent = s.recommended;
    recEl.className = `badge ${s.recommendedType === 'twin' ? 'badge--twin' : 'badge--vision'}`;

    document.getElementById('sectorPains').innerHTML = s.pains
      .map((p) => `<li><span style="color:var(--c-alert);font-weight:700;">•</span><span>${p}</span></li>`)
      .join('');
    document.getElementById('sectorGains').innerHTML = s.gains
      .map((g) => `<li><span style="color:var(--c-success);font-weight:700;">✓</span><span>${g}</span></li>`)
      .join('');

    const hsBar = document.getElementById('sectorHotspotsBar');
    const hsDetail = document.getElementById('sectorHotspotDetail');
    hsBar.innerHTML = s.hotspots
      .map(
        (hs, idx) =>
          `<button type="button" class="sector-hotspot-btn ${idx === 0 ? 'is-active' : ''}" data-shs="${idx}"><span class="mono">0${idx + 1}</span> ${hs.label}</button>`
      )
      .join('');
    hsDetail.textContent = s.hotspots[0].detail;
    sectorCtrl?.setSector(key, 0);

    hsBar.querySelectorAll('[data-shs]').forEach((b) => {
      b.addEventListener('click', () => {
        const idx = Number(b.dataset.shs);
        hsBar.querySelectorAll('[data-shs]').forEach((x) => x.classList.toggle('is-active', x === b));
        hsDetail.textContent = s.hotspots[idx].detail;
        sectorCtrl?.setHotspot(idx);
      });
    });
  }

  document.querySelectorAll('[data-sector-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-sector-tab]').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });
      renderSector(btn.dataset.sectorTab);
    });
  });
  renderSector('agro');

  // S10 — FAQ Accordéon
  document.getElementById('faqList')?.addEventListener('click', (e) => {
    const trigger = e.target.closest('.faq-trigger');
    if (!trigger) return;
    const item = trigger.closest('.faq-item');
    const willOpen = !item.classList.contains('is-open');
    document.querySelectorAll('.faq-item').forEach((it) => {
      it.classList.remove('is-open');
      it.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
    });
    if (willOpen) {
      item.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
    }
  });
}

/* ==================== 5. FORMULAIRE DEMANDE DE DÉMO (§10) ==================== */
function initDemoForm() {
  const form = document.getElementById('demoForm');
  const successBox = document.getElementById('formSuccess');
  const resetBtn = document.getElementById('btnFormAgain');
  if (!form) return;

  function setError(fieldId, msg) {
    const input = document.getElementById(fieldId);
    const err = document.getElementById(`err-${fieldId}`);
    if (input) input.classList.toggle('is-invalid', Boolean(msg));
    if (err) err.textContent = msg || '';
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // Protection anti-spam honeypot
    const hp = document.getElementById('website_hp');
    if (hp && hp.value.trim() !== '') return;

    let valid = true;
    const reqFields = [
      { id: 'prenomNom', label: 'Veuillez renseigner votre prénom et nom.' },
      { id: 'emailPro', label: 'Veuillez saisir un e-mail professionnel valide.' },
      { id: 'entreprise', label: 'Veuillez indiquer votre entreprise.' },
      { id: 'fonction', label: 'Veuillez sélectionner votre fonction.' },
      { id: 'secteur', label: 'Veuillez sélectionner votre secteur.' },
    ];

    reqFields.forEach(({ id, label }) => {
      const el = document.getElementById(id);
      const val = el?.value.trim() || '';
      if (!val) {
        setError(id, label);
        valid = false;
      } else if (id === 'emailPro' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        setError(id, 'Format d’e-mail invalide.');
        valid = false;
      } else {
        setError(id, '');
      }
    });

    const consent = document.getElementById('rgpdConsent');
    const consentErr = document.getElementById('err-rgpdConsent');
    if (!consent?.checked) {
      if (consentErr) consentErr.textContent = 'Votre consentement RGPD est requis pour vous recontacter.';
      valid = false;
    } else if (consentErr) {
      consentErr.textContent = '';
    }

    if (!valid) return;

    // Affichage confirmation animée (prêt à connecter à Formspree / Netlify Forms / endpoint backend)
    form.style.display = 'none';
    successBox?.classList.add('is-visible');
    successBox?.focus();
  });

  resetBtn?.addEventListener('click', () => {
    form.reset();
    form.style.display = 'block';
    successBox?.classList.remove('is-visible');
  });
}

/* ==================== BOOTSTRAP ==================== */
document.addEventListener('DOMContentLoaded', () => {
  renderDynamicContent();
  initNavigation();
  initInteractiveSections();
  initDemoForm();
  // Diffère légèrement WebGL pour laisser le H1 + poster peindre en priorité (LCP optimal §9.2)
  requestAnimationFrame(() => init3DAndScroll());
});
