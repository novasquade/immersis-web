# IMMERSIS — Site web immersif (Premium Tech)

> **But de ce document** : servir de **cahier des charges unique** pour concevoir et développer le site vitrine d'IMMERSIS.
> Il fait la synthèse du dossier marketing `Dossier_Jumeau_Numerique_SCP_v3_Canevas.docx` (segmentation, ciblage, positionnement, chaîne de valeur, canevas de valeur) et définit précisément : contenu, charte graphique, conception 3D des lunettes, technologies immersives, stack, performances et recette.
>
> Toute personne (ou agent IA) qui développe le site doit pouvoir le faire **à partir de ce seul fichier** + le logo.

---

## Sommaire

1. [Périmètre du site](#1-périmètre-du-site)
2. [Identité de marque](#2-identité-de-marque)
3. [Charte graphique (design tokens)](#3-charte-graphique-design-tokens)
4. [Synthèse du contenu à présenter](#4-synthèse-du-contenu-à-présenter)
5. [Architecture & parcours section par section](#5-architecture--parcours-section-par-section)
6. [Conception 3D des lunettes VR futuristes](#6-conception-3d-des-lunettes-vr-futuristes)
7. [Spécifications des 4 technologies immersives](#7-spécifications-des-4-technologies-immersives)
8. [Stack technique & structure du projet](#8-stack-technique--structure-du-projet)
9. [Performance, accessibilité, SEO, RGPD](#9-performance-accessibilité-seo-rgpd)
10. [Formulaire « Demander une démo »](#10-formulaire--demander-une-démo-)
11. [Règles de rédaction](#11-règles-de-rédaction)
12. [Checklist de recette](#12-checklist-de-recette-definition-of-done)
13. [Points à valider avant développement](#13-points-à-valider-avant-développement)

---

## 1. Périmètre du site

| | Inclus | Exclu |
| :--- | :--- | :--- |
| **Public** | Clients et prospects B2B uniquement (directeurs d'usine, responsables qualité / hygiène / maintenance / production) | Investisseurs, recrutement, presse, grand public |
| **Type** | Site vitrine public, **sans connexion** | Espace client connecté, back-office / CMS d'administration, e-commerce, prix en ligne |
| **Objectif n°1** | Générer des **demandes de démo / pilote sur 1 ligne** | Vente en ligne |
| **Langue** | Français (structure prête pour l'anglais plus tard) | — |
| **Supports** | Desktop (expérience 3D complète), tablette, mobile (expérience 3D allégée) | Version casque VR / WebXR (hors périmètre v1) |

**Conversion attendue** : chaque section doit pousser vers le CTA principal **« Demander une démo »** (ou secondaire **« Lancer un pilote sur une ligne »**).

---

## 2. Identité de marque

| Élément | Valeur |
| :--- | :--- |
| **Nom** | IMMERSIS |
| **Baseline du logo** | « Solutions digitales pour l'industrie» |
| **Promesse globale (positionnement)** | L'assistant terrain par lunettes VR qui fiabilise le nettoyage, le contrôle qualité et accélère l'auto-maintenance en s'adaptant au niveau de chaque opérateur, sans la complexité ni le coût d'un jumeau numérique prédictif de grand groupe. |
| **Ton** | Expert, précis, rassurant, orienté terrain. Phrases courtes. Zéro jargon inutile. Vouvoiement. |
| **Personnalité visuelle** |Clean Futuristic & Holographic Design : esthétique futuriste épurée et lumineuse, dominée par le blanc glacé (Ice White) et le bleu acier (Steel Blue), avec le gris ardoise profond (Deep Slate) en couleur d'accentuation. Effets de transparence Glassmorphism, panneaux translucides et éléments flottants (Floating UI), reflets holographiques subtils et profondeur visuelle 3D. |
| **Origine / crédibilité** | Projet inspiré des travaux de recherche de l'ENSIBS / Lab-STICC (article CIGI QUALITA MOSIM 2025, projet JUPITER). |

### 2.1 Logo

- Fichier source : `../logo.png` (211 × 211 px, PNG RGBA **avec fond gris clair #F0F0F0 non transparent**).
- Le logo représente un **casque VR contenant un hologramme d'usine** (silos, bâtiments) dans un **anneau dégradé cyan → bleu → violet** sur fond bleu nuit.

> [!IMPORTANT]
> Ce fichier n'est **pas utilisable tel quel** sur un site clair en haute définition. Il faut fournir avant mise en ligne :
> - `logo.svg` (vectoriel, fond transparent) — **prioritaire** ;
> - à défaut `logo@2x.png` ≥ 1024 px, fond transparent ;
> - une version **horizontale** (pictogramme casque + mot « IMMERSIS ») pour la barre de navigation ;
> - un **favicon** (pictogramme casque seul, 512 px).
>
> En attendant : afficher `logo.png` avec un masque circulaire CSS (`border-radius: 50%`) pour masquer le fond gris.

**Règles d'usage** : zone de protection = hauteur de la lettre « I » tout autour ; taille mini 32 px (pictogramme) / 120 px (logo complet) ; ne jamais déformer, recolorer ou poser sur un fond clair sans version adaptée.

---

## 3. Charte graphique (design tokens)

Couleurs **extraites du logo** (analyse des pixels) puis normalisées.


### 3.1 Couleurs

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--c-white` | `#FFFFFF` | Fond principal du site, surfaces lumineuses |
| `--c-ice` | `#F4F7FA` | Fonds de sections alternées, arrière-plans |
| `--c-silver` | `#DCE5ED` | Bordures, séparateurs, surfaces secondaires |
| `--c-steel` | `#668BAA` | **Couleur signature** : accents, icônes, éléments interactifs |
| `--c-blue-light` | `#A8C8DF` | Reflets, halos lumineux, dégradés subtils |
| `--c-blue-glow` | `#B8E8FF` | Lueurs holographiques, effets lumineux |
| `--c-slate` | `#222C38` | **Couleur d'accentuation** : typographie, boutons principaux, contrastes |
| `--c-text` | `#222C38` | Texte principal |
| `--c-text-muted` | `#718096` | Texte secondaire, descriptions |
| `--c-glass` | `rgba(255,255,255,0.65)` | Surfaces Glassmorphism, panneaux flottants |
| `--c-success` | `#279B72` | États conformes, validations |
| `--c-alert` | `#D65C69` | Défauts, alertes, anomalies |

**Dégradés signature** (inspirés des reflets holographiques et des matériaux futuristes) :

```css
--g-ring: linear-gradient(
  120deg,
  #FFFFFF 0%,
  #DCE5ED 25%,
  #A8C8DF 60%,
  #668BAA 100%
);

--g-glow: radial-gradient(
  60% 60% at 50% 40%,
  rgba(184,232,255,.35) 0%,
  rgba(168,200,223,.18) 45%,
  transparent 75%
);

--g-surface: linear-gradient(
  180deg,
  rgba(255,255,255,.85) 0%,
  rgba(244,247,250,.65) 100%
);

--g-button: linear-gradient(
  120deg,
  #668BAA 0%,
  #222C38 100%
);
```

**Effets Glassmorphism et Floating UI** :

```css
--glass-background: rgba(255,255,255,0.65);
--glass-border: 1px solid rgba(255,255,255,0.85);
--glass-blur: blur(20px);
--glass-shadow: 0 8px 32px rgba(34,44,56,0.08);

--floating-shadow: 0 16px 48px rgba(34,44,56,0.10);
```

**Répartition** : 70 % de fonds clairs (`white` / `ice`), 20 % de surfaces secondaires et de nuances argentées (`silver` / `blue-light`), 10 % d'accents (`steel` / `slate`).

Le Steel Blue apporte l'identité technologique, tandis que le Deep Slate structure l'interface et garantit la lisibilité. Les effets holographiques et les transparences doivent rester subtils pour préserver une esthétique premium, épurée et sophistiquée.

### 3.2 Codage couleur des offres (à respecter partout : 3D, HUD, tableaux, boutons)

| Offre | Couleur | Justification |
| :--- | :--- | :--- |
| **IMMERSIS Vision** (Produit 1) | Cyan `#00E5F0` | Vision par ordinateur, entrée de gamme |
| **IMMERSIS Twin** (Produit 2) | Dégradé cyan → violet (`--g-ring`) | Offre complète avec jumeau numérique |

### 3.3 Typographie

Le mot « IMMERSIS » du logo utilise une linéale géométrique large, futuriste ; la baseline est en capitales très espacées.

| Rôle | Police (Google Fonts, **auto-hébergée**) | Règles |
| :--- | :--- | :--- |
| Titres display (H1, H2) | **Orbitron** 600–700 (alternative : Michroma) | Capitales, `letter-spacing: .04em`, uniquement pour titres courts |
| Sur-titres / labels | **Orbitron** 500 | Capitales, `letter-spacing: .28em`, 12–13 px (rappel de la baseline du logo) |
| Texte courant, H3 | **Inter** 400 / 500 / 600 | 16–18 px, `line-height: 1.6` |
| Données HUD, chiffres | **JetBrains Mono** 400 / 500 | Pourcentages, statuts, étapes |

Échelle fluide : H1 `clamp(2.6rem, 6vw, 5.2rem)` · H2 `clamp(2rem, 4vw, 3.4rem)` · H3 `1.35rem` · corps `1.0625rem`.

### 3.4 Composants & effets

- **Glassmorphism** : `background: rgba(7,18,51,.55); backdrop-filter: blur(18px) saturate(140%); border: 1px solid rgba(0,229,240,.18); border-radius: 20px;`
- **Lueur néon** (boutons, hotspots) : `box-shadow: 0 0 0 1px rgba(0,229,240,.5), 0 0 24px rgba(0,229,240,.35);`
- **Bouton principal** : fond `--g-button` (et non `--g-ring`, dont la zone indigo rendrait le texte sombre illisible), texte `--c-void` 600, rayon 999 px, hauteur 52 px ; survol : lueur + léger déplacement du dégradé.
- **Bouton secondaire** : contour 1 px cyan, texte cyan, fond transparent.
- **Fond global** : `--c-void` + grille technique très discrète (lignes 1 px à 4 % d'opacité, pas de 64 px) + particules lentes (≤ 150, opacité 0,3).
- **Icônes** : trait 1,5 px, style linéaire (Lucide), couleur cyan.
- **Grille** : 12 colonnes, conteneur max 1280 px, gouttières 24 px, marges sections 140 px desktop / 88 px mobile.

### 3.5 Principes de mouvement

- Easing par défaut `cubic-bezier(.22,1,.36,1)` (expo-out) ; durées 400–900 ms.
- Rien ne bouge sans raison : chaque animation explique le produit.
- Défilement fluide (Lenis), **jamais** de détournement du scroll horizontal.
- `prefers-reduced-motion: reduce` ⇒ toutes les animations scrubbées sont remplacées par des états statiques (voir §9).

---

## 4. Synthèse du contenu à présenter

### 4.1 Le problème (vu par nos clients)

1. Les usines peinent à **recruter des techniciens expérimentés** ; turnover et intérimaires.
2. Des **pannes simples immobilisent les lignes** en attendant un expert.
3. Des **oublis de nettoyage** et des **erreurs de contrôle qualité visuel** liés à l'erreur humaine (fatigue, check-lists papier).
4. Les solutions de jumeau numérique des grands éditeurs sont **trop chères, trop longues à intégrer** et surdimensionnées pour une PME/ETI.

### 4.2 Les 2 offres

> Noms commerciaux **proposés** (à valider, cf. §13) : « IMMERSIS Vision » et « IMMERSIS Twin ». Le matériel est le même casque ; seule l'offre logicielle change.

| Fonctionnalité | **IMMERSIS Vision** (Produit 1 — sans jumeau numérique) | **IMMERSIS Twin** (Produit 2 — avec jumeau numérique) |
| :--- | :---: | :---: |
| Détection de nettoyage par vision par ordinateur (« le chiffon est-il passé partout ? ») | ✓ | ✓ |
| Contrôle qualité visuel par vision par ordinateur | ✓ | ✓ |
| Simulation & auto-maintenance guidée en VR | — | ✓ |
| Informations et tests adaptés au **niveau de compétence de l'agent** (débutant → expert) | — | ✓ |
| **Historique des pannes** enregistré pour accélérer les diagnostics futurs | — | ✓ |
| Déploiement | Prêt à l'emploi, sans intégration lourde | Progressif : modélisation ciblée des postes clés |
| Pour qui | Propreté industrielle, santé, laboratoires ; porte d'entrée pour les PME | PME/ETI agroalimentaires, pharmaceutiques, automobile/fonderie |

**Promesses** (à afficher telles quelles) :
- Vision : *« Zéro oubli de nettoyage, zéro défaut caché : le contrôle visuel intelligent prêt à l'emploi. »*
- Twin : *« Le copilote d'auto-maintenance qui s'adapte aux compétences de chaque agent et apprend de l'historique des pannes. »*

**Logique de gamme** : commencer par Vision, évoluer vers Twin (« land & expand »).

### 4.3 Les 3 usages terrain

| Usage | Ce que voit l'opérateur dans les lunettes | Offre |
| :--- | :--- | :--- |
| **Nettoyage vérifié** | Les surfaces nettoyées passent au vert, les zones oubliées sont signalées en rose ; taux de couverture en temps réel jusqu'à 100 %. | Vision + Twin |
| **Contrôle qualité** | Encadrés sur les produits/pièces : « Conforme » / « Défaut détecté ». | Vision + Twin |
| **Auto-maintenance guidée** | Procédure pas à pas superposée à la machine, détaillée pour un débutant, condensée pour un expert ; rappel des pannes similaires déjà rencontrées. | Twin |

### 4.4 Les 2 personas cœur (secteurs)

| | **Agroalimentaire / Pharmaceutique** | **Automobile / Fonderie** |
| :--- | :--- | :--- |
| Interlocuteur | Responsable Qualité & Production | Responsable Maintenance & Production |
| Entreprises | PME/ETI 50–500 salariés, normes HACCP / BPF | PME/ETI sous-traitantes, normes IATF 16949 / ISO 9001 |
| Irritants | Oublis de nettoyage, risques sanitaires et rappels de lots ; fatigue visuelle au contrôle ; arrêts sur produits périssables ; intérimaires peu formés ; pannes mal documentées | Coût des arrêts et pénalités constructeurs ; pénurie de techniciens ; diagnostics longs ; rebuts et défauts visuels ; moules mal nettoyés ; suites 4.0 inaccessibles |
| Ce qu'ils veulent | Hygiène irréprochable, audits réussis, qualité constante, moins de micro-arrêts, équipes autonomes, ROI rapide | Disponibilité machine, opérateurs autonomes sur le 1er niveau, zéro défaut client, savoir-faire capitalisé, ROI rapide |
| Offre mise en avant | Vision (entrée) puis Twin | **Twin** prioritaire |

Segment complémentaire (Vision seule) : **propreté industrielle, santé, laboratoires**.

### 4.5 Les 4 piliers de différenciation (« Pourquoi IMMERSIS »)

1. **Adaptatif à l'humain** — l'affichage s'ajuste au niveau de compétence de l'agent.
2. **3-en-1** — auto-maintenance, preuve de nettoyage et contrôle qualité sur un seul outil terrain.
3. **Apprenant** — l'historique des pannes rend chaque diagnostic plus rapide.
4. **Pragmatique & évolutif** — issu de la recherche ENSIBS, sans surcoût prédictif, gamme en 2 paliers.

### 4.6 Face aux alternatives (sans citer de marque concurrente)

| Alternative | Limite | IMMERSIS |
| :--- | :--- | :--- |
| Check-lists papier, inspections manuelles | Oublis humains, aucune preuve visuelle | Preuve visuelle et traçable |
| Caméras fixes de vision industrielle | Rigides, ne vérifient pas un nettoyage manuel | Mobile, suit l'opérateur |
| Suites de jumeau numérique « grands comptes » | Coûteuses, longues à intégrer | Déploiement léger, budget PME/ETI |

### 4.7 Crédibilité scientifique

L'article **CIGI QUALITA MOSIM 2025** (ENSIBS / Lab-STICC, projet JUPITER) décrit 4 niveaux de maintenance par jumeau numérique. IMMERSIS se concentre sur les **niveaux 2 et 3** :
- **Niveau 2** — auto-maintenance immersive en VR ;
- **Niveau 3** — aide au diagnostic adaptée aux compétences, nourrie par l'historique des pannes.

Les niveaux 1 (reconfiguration dynamique de la production) et 4 (maintenance prédictive) **ne sont pas proposés** à ce jour. Le site ne doit **jamais** promettre de maintenance prédictive.

### 4.8 Déploiement (issu de la chaîne de valeur)

1. **Échange & démo** sur site.
2. **Pilote sur une ligne** (preuve de valeur).
3. **Installation** : connexion légère, sans projet informatique lourd.
4. **Formation** des opérateurs aux lunettes.
5. **Support & amélioration continue** (enrichissement de l'historique des pannes).

---

## 5. Architecture & parcours section par section

### 5.1 Plan du site

```
/                         Page d'accueil immersive (one-page, ancres)
  #hero
  #probleme
  #anatomie               Exploded View (scroll-driven)
  #explorer               Viewer 3D interactif + hotspots
  #usages                 3 démonstrations HUD
  #offres                 Vision vs Twin
  #secteurs               Agro/Pharma · Auto/Fonderie
  #pourquoi               4 piliers + alternatives + recherche ENSIBS
  #deploiement            5 étapes
  #faq
  #demo                   Formulaire
/mentions-legales
/confidentialite
/404
```

Navigation fixe (glass, 72 px, se compacte à 56 px au scroll) : logo · Produit · Usages · Offres · Secteurs · Déploiement · **[Demander une démo]**. Indicateur de progression de lecture (fine barre `--g-ring` en haut). Menu plein écran sur mobile.

### 5.2 Détail des sections

> Pour chaque section : **objectif**, **contenu (textes de départ)**, **technologie immersive**, **comportement mobile**.

#### S1 — Hero `#hero`
- **Objectif** : effet « waouh » + compréhension immédiate.
- **Sur-titre** : `LUNETTES VR · VISION PAR ORDINATEUR · JUMEAU NUMÉRIQUE`
- **H1** : « Voir chaque défaut. Réparer chaque panne. »
- **Sous-titre** : « IMMERSIS équipe vos opérateurs de lunettes intelligentes qui vérifient le nettoyage, contrôlent la qualité et les guident pas à pas dans la maintenance, selon leur niveau. »
- **CTA** : [Demander une démo] · [Découvrir les lunettes ↓]
- **Immersif** : casque 3D en lévitation au centre-droit, rotation lente, suit légèrement la souris (parallaxe ±8°). Dans la visière, **hologramme d'usine** cyan (rappel direct du logo). Halo `--g-glow` derrière. Au scroll, le casque se rapproche et pivote de face pour introduire S3.
- **Mobile** : casque 3D allégé centré au-dessus du texte, sans suivi de souris (gyroscope désactivé par défaut).

#### S2 — Le problème `#probleme`
- **H2** : « Sur la ligne, l'erreur humaine coûte cher. »
- 4 cartes glass qui apparaissent au scroll (stagger 120 ms) : Pénurie d'experts · Pannes qui immobilisent · Nettoyage non prouvé · Outils 4.0 inaccessibles (textes §4.1).
- **Immersif** : léger *scroll-driven reveal* ; pas de 3D (respiration visuelle).

#### S3 — Anatomie : Exploded View `#anatomie` ⭐
- **H2** : « Conçues pour l'atelier. Pensées pour l'opérateur. »
- **Immersif** : section **épinglée** sur ~300 % de hauteur d'écran ; le scroll pilote l'**éclatement** du casque en couches (§6.3), chaque pièce s'accompagne d'une étiquette reliée par une ligne fine.
- Fin de séquence : le casque se réassemble, la visière s'allume.
- **Mobile** : séquence raccourcie (200 %), étiquettes sous forme de liste numérotée sous le modèle.

#### S4 — Explorer : viewer 3D + hotspots `#explorer` ⭐
- **H2** : « Explorez-les sous tous les angles. »
- **Immersif** : viewer plein cadre, rotation libre (glisser), zoom molette/pincement (limité), double-clic = recentrer. **7 hotspots** pulsants (§6.4). Clic ⇒ la caméra se déplace vers la pièce et un panneau glass s'ouvre (titre, texte, badge Vision / Twin).
- **Bascule d'offre** : interrupteur « Vision | Twin » ⇒ change la couleur des LED et le contenu du HUD affiché dans la visière, et masque/affiche les hotspots réservés à Twin.
- **Mobile** : rotation au doigt, hotspots plus gros (44 px), panneau en *bottom sheet*.

#### S5 — Usages : démonstrations HUD `#usages` ⭐
- **H2** : « Ce que voient vos opérateurs. »
- 3 onglets / 3 écrans scrollés. Chaque démo est une **simulation 2D animée (Canvas/SVG) vue « à travers la visière »** (cadre de visière + vignettage + scanlines légères) :
  1. **Nettoyage vérifié** : une surface d'inox (grille 12 × 8). Un « chiffon » (cercle lumineux) suit un trajet ; les cellules touchées passent de `--c-alert` à `--c-success`. Compteur mono « Couverture : 0 % → 100 % ». À ~85 %, alerte « Zone oubliée — angle inférieur droit ». Scroll-driven.
  2. **Contrôle qualité** : convoyeur avec produits / pièces défilant ; encadrés qui se verrouillent : `CONFORME` (vert) ou `DÉFAUT DÉTECTÉ` (rose). Compteur de lot.
  3. **Auto-maintenance guidée** (badge Twin) : schéma filaire d'une machine ; sélecteur **Débutant / Confirmé / Expert** qui modifie en direct la procédure (débutant : 6 étapes détaillées avec flèches 3D ; expert : 2 étapes condensées). Encart « Historique : panne similaire rencontrée — solution appliquée ».
- Texte sous chaque démo : 2 lignes + liste de 3 bénéfices.
- **Mobile** : démos en autoplay en boucle (déclenchées à l'entrée dans l'écran), pas de scrub.

#### S6 — Offres `#offres`
- **H2** : « Deux niveaux. Une même exigence. »
- 2 cartes côte à côte (Vision : bordure cyan ; Twin : bordure dégradée + badge « Recommandé industrie »). Contenu : promesse, liste ✓ / —, « Pour qui », CTA « Demander une démo Vision / Twin » (pré-remplit le formulaire).
- Sous les cartes : tableau comparatif complet (§4.2) repliable.
- Mention : « Tarification sur devis, adaptée au nombre de postes. » **Aucun prix affiché.**

#### S7 — Secteurs `#secteurs`
- **H2** : « Conçu pour vos contraintes. »
- Onglets **Agroalimentaire / Pharmaceutique** · **Automobile / Fonderie** · (lien discret) Propreté & laboratoires.
- Chaque onglet : visuel d'ambiance 3D (hologramme filaire : ligne de conditionnement / four-moule-presse), colonne « Vos défis » (irritants §4.4), colonne « Avec IMMERSIS » (bénéfices), offre recommandée.

#### S8 — Pourquoi IMMERSIS `#pourquoi`
- 4 piliers (§4.5) en cartes avec micro-animation d'icône.
- Bloc « Face aux alternatives » (§4.6) en 3 lignes comparatives.
- Bloc « Issu de la recherche » : référence ENSIBS / Lab-STICC, schéma des 4 niveaux CIGI avec **niveaux 2 et 3 allumés**, 1 et 4 grisés.

#### S9 — Déploiement `#deploiement`
- **H2** : « Opérationnel sans chantier informatique. »
- Frise horizontale des 5 étapes (§4.8) ; une ligne lumineuse se trace au scroll (SVG `stroke-dashoffset` scrubé).

#### S10 — FAQ `#faq`
Accordéon (6 questions minimum) :
1. Faut-il connecter les lunettes à nos machines ? → Non pour Vision ; connexion légère pour Twin, sans MES/SCADA lourd.
2. Quelle différence entre Vision et Twin ? → §4.2.
3. Faites-vous de la maintenance prédictive ? → Pas à ce jour ; IMMERSIS se concentre sur l'auto-maintenance guidée et l'aide au diagnostic.
4. Combien de temps pour démarrer ? → Démarrage par un pilote sur une ligne *(durée à valider)*.
5. Comment l'outil s'adapte-t-il au niveau de l'opérateur ? → profils débutant / confirmé / expert.
6. Où sont stockées nos données ? → *(réponse à valider : hébergement, RGPD)*.

#### S11 — Demander une démo `#demo`
- **H2** : « Voyez IMMERSIS sur votre ligne. »
- Formulaire §10 à gauche, casque 3D miniature en rotation lente à droite.

#### Pied de page
Logo, baseline, liens d'ancres, contact (e-mail / téléphone *à fournir*), mentions légales, confidentialité, mention « Projet issu de travaux de recherche ENSIBS / Lab-STICC ». Mention « Visuels 3D non contractuels ».

---

## 6. Conception 3D des lunettes VR futuristes

Aucune photo produit n'existant, le casque est **conçu de toutes pièces** en 3D. Il s'agit d'un **visuel de concept** (le matériel réel est sourcé auprès d'un fournisseur — cf. chaîne de valeur), d'où la mention « visuels non contractuels ».

> Techniquement, superposer des informations au monde réel relève de la **réalité mixte (passthrough)**. Le site parle de « lunettes VR » (vocabulaire client) et peut préciser « réalité mixte » dans la section Anatomie.


### 6.1 Direction artistique

### 6.1 Direction artistique

**Référence visuelle principale :** lunettes de réalité augmentée
enveloppantes, fines et ergonomiques, inspirées de la photographie
fournie. Le design doit évoquer un équipement industriel premium
associé à des lunettes intelligentes de nouvelle génération.

- **Silhouette** : lunettes panoramiques monobloc, profil fin et
  aérodynamique, avec une visière enveloppante qui épouse la forme
  du visage. Design compact, sportif et ergonomique. Éviter la
  silhouette massive d'un casque VR traditionnel.

- **Façade** : grande visière optique incurvée, légèrement fumée,
  avec une finition miroir irisée. Dégradé de reflets bleu nuit,
  Steel Blue, violet froid et touches de bleu glacier.
  La visière doit rester translucide et donner une impression
  de profondeur optique. Éviter le verre entièrement opaque.

- **Monture** : structure périphérique fine en polymère technique
  graphite et aluminium anodisé sombre. Finition satinée,
  avec quelques surfaces métalliques polies. La monture doit
  encadrer la visière sans masquer sa surface panoramique.

- **Signature lumineuse** : fine ligne LED cyan intégrée aux
  extrémités inférieures et latérales de la monture.
  Éclairage diffus, homogène et discret, sans effet néon excessif.
  Les LED peuvent évoluer selon le mode :
  - Vision : cyan lumineux.
  - Twin : dégradé Steel Blue vers Ice Blue.

- **Capteurs** : modules de vision intégrés aux extrémités
  de la façade, de part et d'autre de la monture.
  Ils doivent être visibles mais compacts, avec des lentilles
  circulaires bleu foncé et des protections métalliques.
  Prévoir les caméras de vision et, si retenu dans l'architecture,
  un capteur de profondeur.

- **Branches latérales** : deux branches fines et structurées,
  prolongeant naturellement la monture. Elles accueillent
  discrètement les composants électroniques, les commandes
  physiques et les éventuelles grilles de ventilation.
  Leur finition est graphite avec quelques détails aluminium.

- **Maintien arrière** : bandeau souple noir ou graphite,
  réglable et relié aux branches latérales. Prévoir une boucle
  de réglage centrale ou un système de serrage discret.
  Le bandeau doit rester fin et épouser l'arrière du crâne.
  Ne pas utiliser un arceau rigide de type halo VR.

- **Zone nasale** : découpe ergonomique au centre de la visière,
  permettant le dégagement du nez. Prévoir un support nasal
  discret, intégré à la monture, sans créer de volume excessif.

- **Système optique interne** : micro-écrans et lentilles
  positionnés derrière la visière, invisibles ou partiellement
  visibles depuis l'extérieur. Les composants internes doivent
  être compacts et alignés avec les deux zones de vision.

- **Interface physique** : commandes et connectiques discrètes
  intégrées aux branches. Utiliser des finitions graphite,
  aluminium sombre et détails Steel Blue.

- **Gravure** : inscription « IMMERSYS » discrète sur une
  branche latérale, en Deep Slate ou en finition argentée.

- **Esthétique générale** : Clean Futuristic + Holographic Design.
  Privilégier les matériaux graphite satinés, les reflets
  holographiques bleu-violet, le verre panoramique irisé et
  les lignes lumineuses cyan. Le produit doit sembler léger,
  précis, compact et technologiquement avancé.

**Palette spécifique du produit :**
- Graphite : `#202630`
- Deep Slate : `#222C38`
- Steel Blue : `#668BAA`
- Ice Blue : `#B8E8FF`
- Cyan lumineux : `#65DDF5`
- Violet holographique : `#8D83C8`
- Argent métallique : `#AEBFCC`

**Prompt de référence** (pour générer des visuels de concept
ou des images de secours) :

> Premium futuristic industrial augmented reality smart glasses,
> ultra-slim panoramic wraparound visor, sleek aerodynamic
> ergonomic silhouette, dark graphite frame, satin black
> metallic side arms, large curved translucent smoked optical
> visor with iridescent blue, violet and steel-blue reflections,
> subtle cyan LED light strips integrated along the lower
> lateral edges, compact front-facing vision cameras integrated
> into both sides of the frame, discreet depth sensor,
> slim adjustable black rear head strap with central adjustment
> buckle, ergonomic nose cutout, hidden optical display modules,
> refined aluminum details, subtle IMMERSYS engraving on
> the side arm, premium industrial design, bright neutral
> studio background, soft shadows, realistic glass reflections,
> clean futuristic aesthetic, high-end photorealistic 3D render.

### 6.2 Approche de modélisation (2 options)

| Option | Description | Recommandation |
| :--- | :--- | :--- |
| **A — Procédurale (code)** | Casque construit en Three.js / React Three Fiber à partir de primitives (`RoundedBox`, `Capsule`, `Lathe`, `Extrude`, `Torus`) et de courbes. Chaque pièce = un composant React. Matériaux blancs nacrés, aluminium brossé et verre holographique. | **v1 recommandée** : aucun fichier externe, poids minimal, explosion triviale |
| **B — Modèle GLB** | Modélisé dans Blender puis exporté en `immersis-visor.glb` (compression Draco/Meshopt, textures KTX2). Travail détaillé sur les matériaux PBR, les reflets, les transparences et les finitions métalliques. | v2 pour un rendu plus raffiné. **Respecter strictement les noms de nœuds du §6.3** pour que l'Exploded View et les hotspots fonctionnent sans changer le code. |

Repère : casque centré à l'origine, façade orientée vers **+Z** (vers l'utilisateur), unité 1 ≈ 10 cm, largeur totale ≈ 1,9.

### 6.3 Nomenclature des pièces & vecteurs d'éclatement

| Ordre | Nom de nœud | Pièce | Matériau (Three.js) | Décalage éclaté (x, y, z) | Étiquette affichée |
| :---: | :--- | :--- | :--- | :--- | :--- |
| 1 | `front_glass` | Visière avant | `MeshPhysicalMaterial` verre fumé argenté, `color #DCE5ED`, `metalness .35`, `roughness .12`, `clearcoat 1`, `clearcoatRoughness .05`, `iridescence .65`, `iridescenceIOR 1.6` | (0, 0, **+1.10**) | Visière haute définition |
| 2 | `sensor_array` | 2 caméras vision + capteur de profondeur | Aluminium argenté `#AEBFCC`, `metalness .8`, `roughness .25` + lentilles bleu glacier | (0, +0.35, +0.80) | Capteurs de vision par ordinateur |
| 3 | `led_bar` | Barre lumineuse supérieure | `MeshStandardMaterial` émissif `#B8E8FF`, `emissiveIntensity 1.2` (Bloom subtil) | (0, +0.70, +0.45) | Signal d'état |
| 4 | `shell` | Coque principale | Blanc nacré `#F4F7FA`, `roughness .32`, `metalness .12`, finition satinée | (0, 0, 0) — référence | Coque renforcée |
| 5 | `displays` | 2 micro-écrans | Fond clair translucide + texture HUD animée bleu acier `#668BAA` | (0, 0, −0.55) | Affichage tête haute |
| 6 | `lenses` | 2 lentilles optiques | `MeshPhysicalMaterial`, `transmission .95`, `thickness .4`, `ior 1.5`, reflets légèrement bleutés (désactivé sur mobile si nécessaire) | (0, 0, −0.95) | Optiques |
| 7 | `compute_left` / `compute_right` | Modules de calcul + aérations | Aluminium brossé `#DCE5ED` + grilles Deep Slate `#222C38` | (−1.05, 0, −0.15) / (+1.05, 0, −0.15) | Calcul embarqué & jumeau numérique |
| 8 | `face_gasket` | Joint facial amovible | Silicone blanc `#FFFFFF`, `roughness .85`, finition mate | (0, −0.10, −1.40) | Joint lavable, remplaçable |
| 9 | `strap` | Arceau rigide réglable | Polymère blanc cassé `#E9EEF5`, `roughness .65`, détails Steel Blue | (0, +0.25, −1.90) | Maintien poste longue durée |
| 10 | `battery_pod` | Batterie arrière + anneau LED | Coque argentée `#DCE5ED` + `Torus` émissif bleu glacier / Steel Blue selon l'offre | (0, 0, −2.60) | Batterie & contrepoids |
| — | `hologram` | Hologramme d'usine dans la visière | Lignes `LineBasicMaterial` Steel Blue, additive blending, opacité .65, luminosité douce | suit `front_glass` | — |

> [!WARNING]
> Ne pas afficher de caractéristiques chiffrées du matériel (autonomie, indice IP, résolution, poids) tant qu'elles ne sont pas validées avec le fournisseur. Les étiquettes restent **qualitatives**.

**Consignes de rendu des matériaux :**
- Les matériaux blancs doivent conserver leurs volumes et leurs contours sur le fond blanc. Utiliser des ombres douces, des reflets argentés et des éclairages de contour.
- La visière doit être identifiable comme un élément en verre optique, et non comme une surface métallique opaque.
- Les reflets holographiques doivent être subtils, avec une dominante Steel Blue et Ice Blue.
- Éviter les matériaux entièrement noirs, les LED cyan saturées et les effets cyberpunk.
- Les finitions doivent rester cohérentes entre les différentes pièces, même lorsque le casque est éclaté.

### 6.4 Hotspots (viewer S4)

| # | Ancrage (nœud) | Titre | Texte du panneau | Badge |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `sensor_array` | Vision par ordinateur | Les caméras analysent en continu les surfaces et les produits devant l'opérateur. | Vision · Twin |
| 2 | `front_glass` | Nettoyage vérifié | Chaque zone nettoyée est validée ; les zones oubliées sont signalées avant la reprise de production. | Vision · Twin |
| 3 | `displays` | Contrôle qualité en temps réel | Les défauts visuels sont encadrés directement dans le champ de vision. | Vision · Twin |
| 4 | `displays` (côté opposé) | Guidage selon le niveau | La procédure s'adapte : détaillée pour un débutant, condensée pour un expert. | Twin |
| 5 | `compute_right` | Historique des pannes | Chaque intervention enrichit le jumeau numérique pour diagnostiquer plus vite la prochaine fois. | Twin |
| 6 | `face_gasket` | Pensé pour l'hygiène | Joint facial amovible et lavable, adapté aux environnements agroalimentaires et pharmaceutiques. | Vision · Twin |
| 7 | `strap` | Confort poste | Arceau rigide et contrepoids arrière pour un port prolongé. | Vision · Twin |

**Comportement :** point de 14 px Steel Blue + anneau pulsant discret (2 s) ; survol = libellé court ; clic = animation caméra 900 ms vers la position prédéfinie du hotspot + panneau. Touche `Échap` ou clic hors panneau = retour vue globale. Hotspots masqués automatiquement lorsqu'ils passent derrière le modèle (test d'occlusion / `occlude` de drei).

**Style des hotspots et panneaux :**
- Points d'ancrage Steel Blue sur fond clair.
- Anneaux fins avec légère transparence.
- Panneaux flottants blancs avec effet Glassmorphism.
- Bordure fine argentée et ombre douce.
- Titres Deep Slate, textes gris ardoise.
- Icônes minimalistes et géométriques.
- Survol avec halo Ice Blue très léger.
- Éviter les panneaux sombres et les encadrements néon.

### 6.5 États du HUD dans la visière

Texture animée (canvas → `CanvasTexture`) affichée sur `displays` et visible à travers `front_glass` :

- `idle` : hologramme d'usine en filaire Steel Blue, rotation lente, fond transparent ;
- `vision` : grille de nettoyage, encadrés de contrôle qualité et indicateurs bleu acier ;
- `twin` : idem + pictogramme clé + « Niveau : Débutant / Expert », avec annotations techniques supplémentaires.

**Direction graphique du HUD :**
- Interface technique minimaliste et lumineuse.
- Traits fins, typographie géométrique et labels compacts.
- Dominante Ice Blue et Steel Blue.
- Deep Slate uniquement pour les textes et éléments nécessitant un contraste.
- Transparence élevée pour conserver la visibilité de l'environnement.
- Pas de fond noir opaque ni de néons saturés.
- Les informations doivent donner l'impression de flotter dans le champ de vision.

### 6.6 Budget 3D

| Élément | Desktop | Mobile |
| :--- | :--- | :--- |
| Triangles total | ≤ 120 000 | ≤ 40 000 (LOD) |
| Textures | ≤ 4 × 2048 px (KTX2) | ≤ 4 × 1024 px |
| Post-traitement | Bloom très subtil + légère aberration chromatique optionnelle + profondeur de champ discrète | Bloom seul ou aucun |
| DPR | `min(devicePixelRatio, 2)` | `min(devicePixelRatio, 1.25)` |
| Éclairage | HDRI studio clair (`Environment preset="studio"` ou équivalent) + éclairage principal diffus + lumières de contour Steel Blue et Ice Blue | HDRI basse résolution + éclairage diffus simplifié |

**Principes d'optimisation visuelle :**
- Conserver une bonne séparation visuelle entre la coque blanche et le fond blanc grâce à l'occlusion ambiante et aux ombres douces.
- Utiliser des reflets contrôlés pour révéler les courbes et les finitions de la visière.
- Éviter le Bloom excessif qui dégrade les contours des pièces blanches.
- Privilégier les performances et la fluidité de rotation et d'éclatement.
- Conserver une qualité de rendu homogène entre la vue assemblée et la vue éclatée.

---

## 7. Spécifications des 4 technologies immersives

### 7.1 Exploded View (S3) — Décomposition des composants

### 7.1 Exploded View (S3) — Décomposition des composants

L'objectif est de présenter l'architecture des lunettes IMMERSYS
à travers une vue éclatée 3D interactive.

Le modèle reprend la silhouette de référence :
lunettes panoramiques fines, visière incurvée irisée,
monture graphite, capteurs latéraux et bandeau arrière réglable.

La vue éclatée comprend 9 ensembles physiques.
Chaque ensemble possède son propre mesh, son nom de nœud
et son vecteur d'éclatement défini dans la section §6.3.

**Composants à afficher :**

1. `front_glass` — Visière panoramique :
   - Verre optique incurvé et légèrement fumé.
   - Reflets holographiques bleu, violet et Steel Blue.
   - Surface transparente avec profondeur optique.
   - Élément frontal principal des lunettes.

2. `sensor_array` — Réseau de capteurs :
   - Caméras de vision intégrées aux deux extrémités
     de la façade.
   - Capteur de profondeur central ou latéral selon
     l'architecture retenue.
   - Lentilles circulaires et protections métalliques.
   - Modules séparables pour visualiser leur implantation.

3. `led_bar` — Signature lumineuse :
   - Bande LED fine intégrée à la partie inférieure
     et latérale de la monture.
   - Diffusion lumineuse cyan.
   - Élément indépendant de la coque pour l'animation.

4. `frame` — Monture structurelle :
   - Structure périphérique graphite qui supporte
     la visière et les capteurs.
   - Profil fin et ergonomique.
   - Découpe nasale intégrée.
   - Finition polymère technique et aluminium sombre.

5. `displays` — Micro-écrans :
   - Deux modules d'affichage internes, un par œil.
   - Positionnés derrière la visière.
   - Restitution des informations de réalité augmentée
     et des interfaces de contrôle industriel.
   - Affichage HUD en Steel Blue et Ice Blue.

6. `lenses` — Système optique :
   - Deux lentilles optiques internes.
   - Positionnées entre les micro-écrans et les yeux.
   - Reflets bleutés subtils.
   - Composants séparables pour montrer le chemin optique.

7. `compute_left` et `compute_right` — Modules informatiques :
   - Électronique embarquée répartie dans les branches
     latérales.
   - Modules de traitement, circuits et refroidissement.
   - Composants compacts intégrés dans les volumes latéraux.
   - Visualisation de l'architecture électronique interne.

8. `temples` — Branches latérales :
   - Deux branches fines reliant la façade au maintien arrière.
   - Habillage graphite et détails métalliques.
   - Intégration des commandes et connectiques.
   - Éléments indépendants de la monture frontale.

9. `rear_strap` — Bandeau arrière réglable :
   - Sangle souple noire ou graphite.
   - Système de réglage et boucle centrale.
   - Fixations latérales sur les branches.
   - Maintien ergonomique à l'arrière du crâne.

**Élément graphique complémentaire :**

- `hologram` : représentation filaire d'une usine industrielle.
  Silos, bâtiments, équipements et annotations techniques.
  L'hologramme est affiché en surimpression dans la visière.
  Il reste attaché à `front_glass` et ne participe pas
  à l'éclatement physique.

**Comportement de la vue éclatée :**

- La visière se déplace vers l'avant.
- Les capteurs se détachent de la façade.
- La signature LED se sépare légèrement de la monture.
- La monture reste proche de sa position centrale.
- Les micro-écrans et les lentilles se déplacent vers l'arrière,
  en conservant leur alignement optique.
- Les modules informatiques se séparent latéralement.
- Les branches se détachent de la monture.
- Le bandeau arrière se déploie vers l'arrière et vers le haut.
- Chaque composant dispose d'une étiquette HTML reliée
  par une ligne SVG.
- Au retour du scroll, toutes les pièces retrouvent
  leur position initiale.

**Important :**
Ne pas ajouter de batterie arrière volumineuse,
de coque blanche intégrale ou de joint facial de casque VR.
Ces éléments ne correspondent pas à la silhouette de référence.
Ne pas afficher de composants internes non confirmés
comme des caractéristiques techniques garanties.

| Progression scroll | Action |
| :--- | :--- |
| 0 → 10 % | Casque assemblé, face caméra, visière éteinte |
| 10 → 55 % | Éclatement progressif pièce par pièce + étiquettes |
| 55 → 75 % | Pause éclatée, lente orbite caméra (lecture des étiquettes) |
| 75 → 95 % | Réassemblage |
| 95 → 100 % | Visière et LED s'allument (cyan), transition vers S4 |

### 7.2 Interactive 3D Product Viewer (S4)

- `OrbitControls` : `enablePan false`, `minDistance 3`, `maxDistance 7`, `minPolarAngle .9`, `maxPolarAngle 2.1`, amortissement activé, rotation auto lente quand inactif > 4 s.
- Interrupteur Vision / Twin, bouton « Vue éclatée » (rejoue l'éclatement à 60 % en 1,2 s), bouton « Réinitialiser la vue ».
- Chargement : affiche immédiatement une image *poster* (`/posters/visor-hero.webp`) puis bascule en fondu vers la scène 3D une fois prête.

### 7.3 Scroll-Driven Animation (global)

- Lenis (défilement fluide) synchronisé avec `ScrollTrigger.update`.
- Une **seule scène WebGL persistante** (canvas fixe en arrière-plan) dont la caméra et le casque sont pilotés section par section (hero → anatomie → explorer), au lieu de multiplier les canvas.
- Animations scrubbées : entrée du hero, éclatement (S3), démo nettoyage (S5), tracé de la frise (S9). Les autres éléments utilisent de simples révélations à l'entrée (opacité + translation 24 px).
- Fallback progressif possible en CSS natif `animation-timeline: view()` pour les révélations simples.

### 7.4 Interactive Hotspots (S4, S7)

- Liste §6.4 ; données dans `src/content/hotspots.ts` (aucun texte en dur dans les composants).
- Accessibilité : chaque hotspot est un `<button>` focusable (Tab), libellé `aria-label`, panneau `role="dialog"` avec retour du focus à la fermeture.
- En S7, hotspots simplifiés sur les hologrammes de ligne (2–3 par secteur) reprenant les irritants / bénéfices.

---

## 8. Stack technique & structure du projet

| Besoin | Choix |
| :--- | :--- |
| Framework | **Next.js 15** (App Router, `output: 'export'` → site statique) + **TypeScript** |
| 3D | **three** · **@react-three/fiber** · **@react-three/drei** · **@react-three/postprocessing** |
| Animation | **GSAP** + **ScrollTrigger** (scroll) · **Framer Motion** (micro-interactions UI) |
| Défilement | **Lenis** |
| Styles | **Tailwind CSS** + variables CSS du §3 |
| Formulaire | **react-hook-form** + **zod** ; envoi via service sans serveur (Formspree, Netlify Forms ou fonction serverless) |
| Polices | `next/font` (auto-hébergées) : Orbitron, Inter, JetBrains Mono |
| Icônes | lucide-react |
| Mesure d'audience | Plausible ou Matomo sans cookies (pas de bannière nécessaire) |
| Hébergement | Vercel ou Netlify (HTTPS, CDN) |

### 8.1 Arborescence

```
site-immersis/
├── README.md                     ← ce document
├── public/
│   ├── brand/                    logo.svg, logo-horizontal.svg, favicon.png, og-image.jpg (1200×630)
│   ├── posters/                  visor-hero.webp, visor-exploded.webp (fallbacks statiques)
│   ├── models/                   immersis-visor.glb (option B uniquement)
│   └── hdri/                     studio-dark.hdr
├── src/
│   ├── app/                      layout.tsx, page.tsx, mentions-legales/, confidentialite/, not-found.tsx
│   ├── components/
│   │   ├── layout/               Navbar, Footer, ScrollProgress, SmoothScroll
│   │   ├── sections/             Hero, Problem, Anatomy, Explorer, UseCases, Offers, Sectors, Why, Deployment, Faq, DemoForm
│   │   ├── three/                Scene, VisorModel, parts/*, Hologram, Hotspot, HudTexture, Effects, useDeviceTier
│   │   ├── hud/                  CleaningDemo, QualityDemo, MaintenanceDemo, VisorFrame
│   │   └── ui/                   Button, GlassCard, Badge, Tabs, Accordion, Toggle
│   ├── content/                  site.ts, offers.ts, personas.ts, hotspots.ts, parts.ts, faq.ts  ← tous les textes
│   ├── lib/                      gsap.ts, analytics.ts, schema.ts (zod)
│   └── styles/                   globals.css (tokens §3)
└── package.json
```

> **Règle** : tous les textes du §4 et §5 vivent dans `src/content/*.ts` pour être modifiés sans toucher aux composants.

### 8.2 Commandes

```bash
npm create next-app@latest site-immersis -- --ts --tailwind --app --src-dir
npm i three @react-three/fiber @react-three/drei @react-three/postprocessing gsap lenis framer-motion lucide-react react-hook-form zod
npm run dev      # développement
npm run build    # export statique dans /out
```

---

## 9. Performance, accessibilité, SEO, RGPD


## 9. Performance, accessibilité et SEO

### 9.1 Niveaux d'appareil (`useDeviceTier`)

L'expérience doit conserver l'identité visuelle Arctic Futurism
sur tous les appareils, même lorsque les effets 3D sont simplifiés.

| Niveau | Détection | Rendu |
| :--- | :--- | :--- |
| **Haut** | Desktop, GPU correct (`detect-gpu` tier ≥ 2) | Matériaux PBR complets, transmission, iridescence subtile, reflets environnementaux, ombres de contact et Bloom léger. |
| **Moyen** | Tablette / portable modeste | Transmission simplifiée ou désactivée, iridescence réduite, reflets précalculés, ombres simplifiées, DPR 1.5. |
| **Bas** | Mobile ancien, `saveData`, tier < 2 | Matériaux PBR simplifiés, environnement lumineux précalculé, pas de post-traitement, DPR 1.25, explosion simplifiée. |
| **Sans WebGL** | WebGL indisponible | Images poster haute qualité, vues éclatées pré-rendues et étiquettes HTML statiques. Le site reste entièrement lisible et navigable. |

**Règles de rendu communes :**
- Conserver les matériaux blanc nacré, aluminium brossé et verre légèrement fumé.
- Préserver les reflets Steel Blue et Ice Blue, même sur les appareils modestes.
- Ne jamais remplacer les surfaces claires par des matériaux noirs pour gagner en performance.
- Privilégier les environnements HDRI lumineux et les éclairages diffus.
- Limiter le Bloom aux LED et aux reflets holographiques.
- Éviter les effets néon saturés et l'aberration chromatique excessive.
- Maintenir une distinction visuelle entre la coque blanche et le fond clair grâce aux ombres douces et aux reflets.

### 9.2 Objectifs de performance

- Lighthouse mobile :
  - Performance ≥ 85
  - Accessibilité ≥ 95
  - SEO = 100
  - Bonnes pratiques ≥ 95

- Core Web Vitals :
  - LCP < 2,5 s
  - CLS < 0,05
  - INP < 200 ms

- Le LCP doit correspondre au titre H1 et à l'image poster,
  et non au chargement de la scène 3D.

- JavaScript initial < 200 ko gzip.
- Three.js et la scène 3D chargés en différé :
  `dynamic(() => import(...), { ssr: false })`
  après affichage du poster.

- Objectif de 60 FPS sur desktop.
- Mise en pause du rendu (`frameloop="demand"`) lorsque
  le canvas est hors écran ou que l'onglet est inactif.
- Chargement progressif des modèles GLB, textures et effets.
- Compression des modèles 3D avec Draco ou Meshopt et des
  textures avec KTX2.

### 9.3 Accessibilité (WCAG 2.2 AA)

L'accessibilité doit être intégrée sans compromettre
l'identité visuelle claire et minimaliste d'IMMERSYS.

**Contrastes et interface :**
- Contraste du texte courant ≥ 4,5:1.
- Contraste des grands textes ≥ 3:1.
- Contraste des composants d'interface et indicateurs visuels ≥ 3:1.
- Utiliser Deep Slate (`#222C38`) pour les textes principaux.
- Utiliser Steel Blue (`#668BAA`) pour les accents et éléments interactifs,
  après vérification de leur contraste sur chaque fond.
- Ne jamais utiliser un bleu glacier ou un cyan très clair
  comme couleur de texte sur fond blanc.
- Focus clavier visible : anneau Steel Blue de 2 px,
  avec un contraste suffisant.
- Les informations ne doivent jamais être transmises uniquement
  par la couleur.

**Animations et mouvements :**
- `prefers-reduced-motion` :
  - Désactivation du scroll-scrubbing automatique.
  - Suppression des mouvements flottants et rotations automatiques.
  - Désactivation des particules et animations décoratives.
  - Présentation d'une vue éclatée statique annotée
    (`visor-exploded.webp`).
  - Possibilité de consulter les composants individuellement
    sans animation obligatoire.

- Éviter les animations rapides et les clignotements.
- Prévoir une alternative aux interactions exclusivement basées
  sur le déplacement de la souris.

**Navigation :**
- Navigation 100 % clavier : hotspots, onglets, accordéons
  et formulaires.
- Hotspots accessibles au clavier et accompagnés d'un nom explicite.
- Chaque scène 3D dispose d'une description textuelle équivalente
  avec `aria-describedby`.
- Prévoir des commandes accessibles pour faire tourner le casque
  et consulter ses composants sans utiliser le trackpad.

### 9.4 SEO

**Title :**

« IMMERSYS — Casque de réalité mixte pour la qualité et
la maintenance industrielle »

**Meta description :**

« Découvrez IMMERSYS, un casque de réalité mixte associant
vision par ordinateur et jumeau numérique pour le contrôle qualité,
le nettoyage vérifié et l'assistance à la maintenance industrielle. »

**Éléments techniques :**
- Open Graph avec image `og-image.jpg`.
- Données structurées `Organization` et `Product`
  (sans prix ni caractéristiques techniques non confirmées).
- `sitemap.xml` et `robots.txt`.
- Un seul H1 par page.
- Textes alternatifs descriptifs pour les images.
- Contenu textuel indexable indépendamment de la scène 3D.
- URLs et titres de pages optimisés pour les moteurs de recherche.

**Identité de marque :**
- Nom officiel : IMMERSYS.
- Positionnement : casque de réalité mixte intelligent
  destiné aux environnements industriels.
- Univers graphique : Arctic Futurism.

### 9.5 RGPD

- Polices auto-hébergées, analytics sans cookies ⇒ pas de bannière cookies.
- Formulaire : case de consentement non pré-cochée, lien vers `/confidentialite`, finalité « recontact commercial », durée de conservation *(à définir)*.
- Pages `mentions-legales` et `confidentialite` obligatoires (contenu *à fournir* : raison sociale, SIRET, adresse, hébergeur, responsable de traitement).

---

## 10. Formulaire « Demander une démo »

| Champ | Type | Obligatoire |
| :--- | :--- | :---: |
| Prénom, Nom | texte | ✓ |
| E-mail professionnel | e-mail (refuser les domaines webmail grand public : optionnel) | ✓ |
| Entreprise | texte | ✓ |
| Fonction | liste : Direction d'usine · Qualité / Hygiène · Maintenance · Production · Autre | ✓ |
| Secteur | liste : Agroalimentaire · Pharmaceutique · Automobile · Fonderie · Propreté / Laboratoire · Autre | ✓ |
| Taille de l'entreprise | liste : < 50 · 50–250 · 250–500 · > 500 | — |
| Offre d'intérêt | radio : Vision · Twin · Je ne sais pas encore | ✓ (pré-rempli depuis S6) |
| Besoin principal | cases : Nettoyage · Qualité · Maintenance | — |
| Message | zone de texte | — |
| Consentement RGPD | case à cocher | ✓ |

Validation côté client (zod), message de succès animé (« Merci, nous revenons vers vous sous 48 h ouvrées » — *délai à valider*), protection anti-spam par champ *honeypot* (pas de CAPTCHA intrusif).

---

## 11. Règles de rédaction

1. **Aucun chiffre inventé** : pas de « −40 % de pannes » ni de témoignage fictif. Prévoir des emplacements `<!-- KPI à valider après pilote -->` à remplir plus tard.
2. **Ne jamais promettre** : maintenance prédictive, reconfiguration automatique de la production, intégration MES/SCADA lourde.
3. **Ne pas citer de concurrents** nommément sur le site (le dossier interne les cite, le site non).
4. Vocabulaire client : « opérateur », « agent », « ligne », « panne », « nettoyage », « contrôle qualité » ; éviter « IA » en accroche (le mentionner seulement en explication).
5. Toujours associer une fonctionnalité à un **bénéfice terrain**.
6. Mention « Visuels 3D non contractuels » visible dans les sections 3D et le pied de page.

---

## 12. Checklist de recette (Definition of Done)

**Contenu**
- [ ] Toutes les sections S1 → S11 présentes avec les textes du §4/§5, stockés dans `src/content/`.
- [ ] Vision / Twin correctement différenciées partout (couleurs, badges, tableau).
- [ ] Aucune promesse de maintenance prédictive ; aucun chiffre non validé.

**Immersif**
- [ ] Exploded View scrubbée, épinglée, 10 pièces + étiquettes, réassemblage final.
- [ ] Viewer 3D : rotation, zoom borné, 7 hotspots fonctionnels au clic et au clavier, bascule Vision/Twin.
- [ ] 3 démos HUD (nettoyage, qualité, auto-maintenance avec sélecteur de niveau).
- [ ] Hologramme d'usine visible dans la visière (rappel du logo).

**Charte**
- [ ] Couleurs, polices et dégradés conformes au §3 ; logo non déformé, sans fond gris visible.

**Qualité**
- [ ] Lighthouse mobile ≥ 85 / 95 / 100 / 95.
- [ ] Testé : Chrome, Edge, Firefox, Safari (macOS + iOS), Android Chrome ; 360 px → 2560 px.
- [ ] `prefers-reduced-motion` et absence de WebGL : site lisible et complet.
- [ ] Formulaire : validation, envoi réel, message de succès, consentement RGPD.
- [ ] Mentions légales et politique de confidentialité en ligne.

---

## 13. Points à valider avant développement

| # | Sujet | Proposition par défaut |
| :---: | :--- | :--- |
| 1 | **Baseline du logo** « … pour l'agroalimentaire » alors que la cible cœur inclut **l'automobile / la fonderie** | Garder le logo ; sur le site, accroche plus large « Solutions digitales pour l'industrie agroalimentaire et manufacturière », ou décliner une baseline « pour l'industrie » |
| 2 | Noms commerciaux des 2 offres | « IMMERSIS Vision » (Produit 1) et « IMMERSIS Twin » (Produit 2) |
| 3 | Nom du casque (visuel de concept) | « IMMERSIS Visor » |
| 4 | Logo vectoriel / haute définition, version horizontale, favicon | À fournir (cf. §2.1) |
| 5 | Durée d'un pilote, délai de recontact, hébergement des données | À fournir (FAQ, formulaire) |
| 6 | Coordonnées, mentions légales, nom de domaine | À fournir |
| 7 | « Juste accès clients » interprété comme **site public orienté clients, sans espace connecté** | Si un **portail client avec identifiant** est souhaité, il fera l'objet d'une v2 distincte |

---

*Sources : `Dossier_Jumeau_Numerique_SCP_v3_Canevas.docx` (segmentation, ciblage, positionnement, chaîne de valeur, canevas de valeur) · `CIGI-KimberleyVIARON-NathalieJULIEN-MohammedAdelHAMZAOUI.pdf` (niveaux de maintenance par jumeau numérique) · `logo.png` (charte couleur).*
