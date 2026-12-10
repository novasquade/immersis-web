/**
 * IMMERSIS — Contenu centralisé (issu de Dossier_Jumeau_Numerique_SCP_v3_Canevas.docx & README.md)
 * Règle : aucun chiffre inventé, aucune promesse de maintenance prédictive, aucun nom de concurrent.
 */

export const SITE_CONTENT = {
  brand: {
    name: 'IMMERSIS',
    baseline: "Solutions digitales pour l'industrie",
    disclaimer3d: 'Visuels 3D de concept non contractuels.',
  },

  problems: [
    {
      num: '01',
      icon: 'user-minus',
      title: "Pénurie d'experts terrain",
      text: "Les usines peinent à recruter des techniciens expérimentés, tandis que le turnover et l'intérim fragilisent la transmission des savoir-faire.",
    },
    {
      num: '02',
      icon: 'pause-circle',
      title: 'Pannes qui immobilisent',
      text: "Des pannes simples arrêtent les lignes en attendant l'intervention d'un spécialiste, faute d'assistance guidée sur le poste.",
    },
    {
      num: '03',
      icon: 'alert-triangle',
      title: 'Nettoyage & qualité non prouvés',
      text: "Les oublis de nettoyage et les erreurs de contrôle visuel reposent encore sur la vigilance humaine et des check-lists papier.",
    },
    {
      num: '04',
      icon: 'layers',
      title: 'Outils 4.0 inaccessibles',
      text: "Les suites de jumeau numérique grands comptes sont trop coûteuses, trop longues à intégrer et surdimensionnées pour une PME ou une ETI.",
    },
  ],

  /** 9 ensembles physiques exacts du §7.1 (sans batterie arrière volumineuse, sans coque blanche VR ni joint facial VR) */
  visorParts: [
    {
      id: 'front_glass',
      order: 1,
      name: 'Visière panoramique',
      short: 'Visière',
      desc: 'Verre optique incurvé fumé à reflets holographiques bleu-violet et Steel Blue.',
      offset: [0, 0.04, 1.15],
    },
    {
      id: 'sensor_array',
      order: 2,
      name: 'Capteurs de vision',
      short: 'Capteurs',
      desc: 'Caméras de vision par ordinateur et capteur de profondeur intégrés de part et d’autre de la façade.',
      offset: [0, 0.34, 0.82],
    },
    {
      id: 'led_bar',
      order: 3,
      name: 'Signature lumineuse LED',
      short: 'LED',
      desc: 'Ligne lumineuse cyan discrète intégrée aux bordures inférieures et latérales selon le mode Vision ou Twin.',
      offset: [0, -0.34, 0.56],
    },
    {
      id: 'frame',
      order: 4,
      name: 'Monture graphite',
      short: 'Monture',
      desc: 'Structure périphérique fine en polymère technique et aluminium anodisé avec découpe nasale ergonomique.',
      offset: [0, 0, 0],
    },
    {
      id: 'displays',
      order: 5,
      name: 'Micro-écrans HUD',
      short: 'Micro-écrans',
      desc: 'Deux modules d’affichage internes restituant les guidages et contrôles directement dans le champ de vision.',
      offset: [0, 0.06, -0.52],
    },
    {
      id: 'lenses',
      order: 6,
      name: 'Système optique',
      short: 'Optiques',
      desc: 'Deux lentilles optiques internes alignées entre les micro-écrans et les yeux de l’opérateur.',
      offset: [0, -0.04, -0.98],
    },
    {
      id: 'compute',
      order: 7,
      name: 'Calcul embarqué',
      short: 'Calcul',
      desc: 'Électronique de traitement et jumeau numérique répartie dans les volumes latéraux.',
      offset: [0.95, 0, -0.22], // symétrique gauche/droite dans visor3d.js
    },
    {
      id: 'temples',
      order: 8,
      name: 'Branches latérales',
      short: 'Branches',
      desc: 'Deux branches fines graphite intégrant commandes discrètes, ventilation et gravure IMMERSIS.',
      offset: [0.46, 0.08, -0.78], // symétrique gauche/droite
    },
    {
      id: 'rear_strap',
      order: 9,
      name: 'Bandeau arrière réglable',
      short: 'Bandeau',
      desc: 'Sangle souple noire avec boucle de réglage centrale pour un maintien sûr en atelier.',
      offset: [0, 0.36, -1.65],
    },
  ],

  /** 7 Hotspots interactifs (§6.4 adaptés à la silhouette fine de référence) */
  hotspots: [
    {
      id: 'hs-vision',
      partId: 'sensor_array',
      anchor: [-0.74, 0.07, 0.52],
      cameraPos: [-1.8, 0.55, 2.7],
      target: [-0.55, 0.05, 0.35],
      title: 'Vision par ordinateur',
      text: "Les caméras analysent en continu les surfaces et les produits devant l'opérateur.",
      offers: ['vision', 'twin'],
      badge: 'Vision · Twin',
    },
    {
      id: 'hs-cleaning',
      partId: 'front_glass',
      anchor: [0.0, 0.02, 0.62],
      cameraPos: [0.25, 0.3, 3.2],
      target: [0, 0, 0.3],
      title: 'Nettoyage vérifié',
      text: 'Chaque zone nettoyée est validée ; les zones oubliées sont signalées avant la reprise de production.',
      offers: ['vision', 'twin'],
      badge: 'Vision · Twin',
    },
    {
      id: 'hs-quality',
      partId: 'displays',
      anchor: [0.44, 0.04, 0.44],
      cameraPos: [1.55, 0.35, 2.75],
      target: [0.3, 0, 0.25],
      title: 'Contrôle qualité en temps réel',
      text: 'Les défauts visuels sont encadrés directement dans le champ de vision, sans quitter la ligne des yeux.',
      offers: ['vision', 'twin'],
      badge: 'Vision · Twin',
    },
    {
      id: 'hs-level',
      partId: 'displays',
      anchor: [-0.36, 0.06, 0.45],
      cameraPos: [-1.2, 0.35, 2.65],
      target: [-0.25, 0, 0.25],
      title: 'Guidage selon le niveau',
      text: "La procédure d'auto-maintenance s'adapte automatiquement : détaillée pour un débutant, condensée pour un expert.",
      offers: ['twin'],
      badge: 'Twin',
    },
    {
      id: 'hs-history',
      partId: 'compute',
      anchor: [0.94, 0.03, -0.35],
      cameraPos: [2.85, 0.45, 0.6],
      target: [0.65, 0, -0.3],
      title: 'Historique des pannes',
      text: 'Chaque intervention enrichit le jumeau numérique pour optimiser et accélérer les détections futures.',
      offers: ['twin'],
      badge: 'Twin',
    },
    {
      id: 'hs-ergo',
      partId: 'frame',
      anchor: [0.0, -0.22, 0.46],
      cameraPos: [0.65, -0.45, 2.65],
      target: [0, -0.18, 0.3],
      title: 'Conception atelier & hygiène',
      text: 'Monture fine, découpe nasale ergonomique et surfaces lisses conçues pour les environnements industriels exigeants.',
      offers: ['vision', 'twin'],
      badge: 'Vision · Twin',
    },
    {
      id: 'hs-strap',
      partId: 'rear_strap',
      anchor: [0.0, 0.14, -1.78],
      cameraPos: [2.3, 1.1, -2.5],
      target: [0, 0.08, -1.2],
      title: 'Maintien poste longue durée',
      text: 'Branches fines et bandeau arrière souple à boucle réglable pour travailler en mouvement sur toute la ligne.',
      offers: ['vision', 'twin'],
      badge: 'Vision · Twin',
    },
  ],

  /** 3 usages terrain HUD (S5) */
  useCases: {
    cleaning: {
      id: 'cleaning',
      title: 'Nettoyage vérifié par vision par ordinateur',
      badge: 'Vision · Twin',
      badgeType: 'vision',
      summary: "Vérifie en temps réel que chaque surface a bien été lavée (« avons-nous passé le chiffon partout ? ») avant la reprise de série.",
      benefits: [
        'Couverture complète des surfaces visualisée en vert dans la visière.',
        'Alerte immédiate en cas de zone oubliée avant la validation.',
        'Preuve visuelle objective utile lors des audits HACCP / BPF.',
      ],
    },
    quality: {
      id: 'quality',
      title: 'Contrôle qualité assisté en temps réel',
      badge: 'Vision · Twin',
      badgeType: 'vision',
      summary: "La vision par ordinateur encadre chaque produit ou pièce dans le champ de vision et signale instantanément les anomalies visuelles.",
      benefits: [
        'Réduit la fatigue visuelle et la subjectivité des inspections manuelles.',
        'Signale les défauts de surface avant expédition ou étape suivante.',
        'Opérationnel sans caméra fixe ni modification lourde du convoyeur.',
      ],
    },
    maintenance: {
      id: 'maintenance',
      title: 'Auto-maintenance guidée & historique des pannes',
      badge: 'Twin uniquement',
      badgeType: 'twin',
      summary: "Le jumeau numérique affiche les tests et étapes de dépannage adaptés au niveau de compétence de l'agent, et capitalise l'historique des pannes.",
      benefits: [
        "Affichage adapté au profil : pas-à-pas détaillé (débutant) ou points clés (expert).",
        'Résolution plus rapide des pannes simples sans attendre un spécialiste.',
        "Enregistrement de l'historique des pannes pour optimiser la détection future.",
      ],
      procedures: {
        debutant: {
          label: 'Débutant (6 étapes détaillées)',
          steps: [
            '1. Mettre le convoyeur en arrêt sécurisé (bouton rouge).',
            '2. Vérifier le voyant du capteur photoélectrique C-04.',
            '3. Nettoyer la lentille du capteur avec le chiffon adapté.',
            '4. Contrôler l’alignement du réflecteur (repère vert).',
            '5. Lancer le test de présence pièce depuis la visière.',
            '6. Acquitter le défaut et redémarrer la cadence nominale.',
          ],
        },
        confirme: {
          label: 'Confirmé (4 étapes guidées)',
          steps: [
            '1. Sécuriser la zone et inspecter le capteur C-04.',
            '2. Nettoyer l’optique et vérifier l’alignement réflecteur.',
            '3. Exécuter le test signal capteur via le jumeau numérique.',
            '4. Réarmer la ligne et valider la fiche incident.',
          ],
        },
        expert: {
          label: 'Expert (2 contrôles rapides)',
          steps: [
            '1. Défaut C-04 : contrôle optique + alignement réflecteur.',
            '2. Test signal OK → réarmement et clôture historique.',
          ],
        },
      },
      historyNote: 'Incident similaire déjà enregistré sur ce poste — cause validée : encrassement optique C-04. Procédure priorisée automatiquement.',
    },
  },

  /** Tableau comparatif des 2 offres (S6) */
  comparisonRows: [
    { feature: 'Détection de nettoyage (« chiffon passé partout »)', vision: true, twin: true },
    { feature: 'Contrôle qualité visuel par computer vision', vision: true, twin: true },
    { feature: 'Simulation & auto-maintenance guidée en VR', vision: false, twin: true },
    { feature: 'Guidage adapté au niveau de compétence (débutant → expert)', vision: false, twin: true },
    { feature: 'Historique des pannes pour optimiser la détection', vision: false, twin: true },
    { feature: 'Déploiement', vision: 'Prêt à l’emploi', twin: 'Progressif sur postes clés' },
    { feature: 'Reconfiguration dynamique / maintenance prédictive', vision: 'Non inclus', twin: 'Non inclus à ce jour' },
  ],

  /** Secteurs / Personas cœur (S7) */
  sectors: {
    agro: {
      id: 'agro',
      tabLabel: 'Agroalimentaire & Pharma',
      persona: 'Responsable Qualité & Production — PME/ETI (50–500 salariés)',
      norms: 'Normes HACCP · BPF',
      recommended: 'IMMERSIS Vision (entrée) → IMMERSIS Twin',
      recommendedType: 'vision',
      pains: [
        'Risque d’oubli humain lors du lavage des surfaces (contaminations, rappels de lots).',
        'Contrôles qualité visuels manuels fatigants et subjectifs sur lignes rapides.',
        'Arrêts de ligne coûteux sur produits périssables en attendant un technicien.',
        'Fort turnover et saisonnalité : intérimaires peu formés aux procédures.',
        'Pannes déjà survenues mais non capitalisées faute d’historique structuré.',
      ],
      gains: [
        'Preuve visuelle de couverture à 100 % du nettoyage pour sécuriser les audits.',
        'Détection automatique des défauts visuels avant conditionnement ou expédition.',
        'Guidage d’auto-maintenance adapté aux opérateurs débutants et intérimaires.',
        'Capitalisation continue grâce à l’historique des pannes dans le jumeau numérique.',
        'Démarrage léger avec Vision, évolutif vers Twin sans chantier informatique.',
      ],
      hotspots: [
        { label: 'Zone lavage inox', x: 0.22, y: 0.52, detail: 'Détection en temps réel des zones nettoyées et alerte immédiate sur tout recoin oublié.' },
        { label: 'Contrôle conditionnement', x: 0.54, y: 0.44, detail: 'Contrôle qualité visuel par computer vision des opercules, étiquettes et aspects produits.' },
        { label: 'Poste convoyeur', x: 0.80, y: 0.60, detail: 'Guidage VR pas à pas selon le niveau de l’agent pour lever un micro-arrêt au plus vite.' },
      ],
    },
    auto: {
      id: 'auto',
      tabLabel: 'Automobile & Fonderie',
      persona: 'Responsable Maintenance & Production — PME/ETI manufacturières',
      norms: 'Normes IATF 16949 · ISO 9001',
      recommended: 'IMMERSIS Twin (prioritaire)',
      recommendedType: 'twin',
      pains: [
        'Coût élevé de chaque minute d’arrêt ligne et pénalités de retard constructeurs.',
        'Pénurie de techniciens maintenance experts et perte de savoir-faire.',
        'Diagnostics trop longs sur des pannes mécaniques ou capteurs récurrentes.',
        'Défauts de surface pièces ou moules mal nettoyés échappant à l’œil nu.',
        'Suites de jumeau numérique grands comptes hors budget et trop longues à intégrer.',
      ],
      gains: [
        'Autonomie des opérateurs sur les pannes de premier niveau (auto-maintenance).',
        'Procédures et tests affichés dans la visière selon la compétence de l’agent.',
        'Historique des pannes exploitable pour accélérer chaque diagnostic ultérieur.',
        'Contrôle qualité visuel des pièces et propreté vérifiée des moules et outillages.',
        'Alternative pragmatique calibrée PME/ETI, sans surcoût prédictif.',
      ],
      hotspots: [
        { label: 'Presse & moule', x: 0.24, y: 0.48, detail: 'Vérification visuelle du nettoyage complet des empreintes et surfaces d’outillages.' },
        { label: 'Station diagnostic', x: 0.55, y: 0.55, detail: 'Jumeau numérique affichant les tests ciblés selon le niveau débutant, confirmé ou expert.' },
        { label: 'Contrôle pièces', x: 0.82, y: 0.44, detail: 'Repérage par vision par ordinateur des défauts d’aspect avant livraison constructeur.' },
      ],
    },
    proprete: {
      id: 'proprete',
      tabLabel: 'Propreté & Laboratoires',
      persona: 'Responsable Hygiène, Exploitation ou Laboratoire',
      norms: 'Salles propres · Protocoles sanitaires',
      recommended: 'IMMERSIS Vision (sans jumeau numérique)',
      recommendedType: 'vision',
      pains: [
        'Difficulté à prouver objectivement que 100 % des surfaces ont été traitées.',
        'Contrôles de fin de prestation réalisés uniquement sur fiches papier.',
        'Équipes mobiles intervenant sur des zones multiples aux exigences strictes.',
      ],
      gains: [
        'Lunettes prêtes à l’emploi, sans aucun interfaçage machine ni jumeau numérique.',
        'Validation visuelle immédiate de chaque zone nettoyée (« chiffon passé partout »).',
        'Traçabilité rassurante pour vos clients et vos audits qualité.',
      ],
      hotspots: [
        { label: 'Paillasse & surfaces', x: 0.28, y: 0.52, detail: 'Cartographie visuelle de passage du chiffon jusqu’à validation intégrale.' },
        { label: 'Points de contact', x: 0.58, y: 0.42, detail: 'Signalement dédié sur les zones critiques fréquemment oubliées.' },
        { label: 'Validation visuelle', x: 0.82, y: 0.58, detail: 'Contrôle final rapide avant remise en service de la salle.' },
      ],
    },
  },

  /** 4 niveaux CIGI (S8) */
  cigiLevels: [
    {
      num: 'Niveau 1',
      title: 'Reconfiguration dynamique',
      desc: 'Modification automatique des flux de production en temps réel.',
      included: false,
      status: 'Non inclus',
    },
    {
      num: 'Niveau 2',
      title: 'Auto-maintenance immersive VR',
      desc: 'Simulation et autonomisation des opérateurs pour résoudre rapidement les anomalies simples.',
      included: true,
      status: 'Inclus · Twin',
    },
    {
      num: 'Niveau 3',
      title: 'Aide au diagnostic adaptative',
      desc: 'Recommandations calibrées au niveau de compétence de l’agent et nourries par l’historique des pannes.',
      included: true,
      status: 'Inclus · Twin',
    },
    {
      num: 'Niveau 4',
      title: 'Maintenance prédictive',
      desc: 'Anticipation des défaillances avant apparition via modèles prédictifs temps réel.',
      included: false,
      status: 'Hors périmètre actuel',
    },
  ],

  /** 5 étapes de déploiement (S9) */
  deploymentSteps: [
    { num: '01', title: 'Échange & démo', text: 'Présentation des lunettes et qualification de vos enjeux qualité, nettoyage ou maintenance.' },
    { num: '02', title: 'Pilote sur 1 ligne', text: 'Expérimentation rapide sur un poste ou une zone représentative pour prouver la valeur.' },
    { num: '03', title: 'Installation légère', text: 'Mise en service simple sur site, sans chantier MES/SCADA lourd ni arrêt prolongé.' },
    { num: '04', title: 'Formation terrain', text: 'Prise en main des lunettes et paramétrage des profils de compétences opérateurs.' },
    { num: '05', title: 'Support & historique', text: 'Accompagnement continu et enrichissement progressif de l’historique des pannes.' },
  ],

  /** FAQ (S10) */
  faq: [
    {
      q: 'Faut-il connecter les lunettes à nos machines existantes ?',
      a: "Pour IMMERSIS Vision (nettoyage et contrôle qualité), aucune connexion aux machines n'est nécessaire : la solution fonctionne de manière autonome. Pour IMMERSIS Twin, une connexion légère et ciblée est mise en place sur les postes choisis, sans déployer de système MES ou SCADA lourd.",
    },
    {
      q: 'Quelle est la différence entre IMMERSIS Vision et IMMERSIS Twin ?',
      a: "Les deux offres utilisent les mêmes lunettes. IMMERSIS Vision inclut la détection de nettoyage et le contrôle qualité par vision par ordinateur, sans jumeau numérique. IMMERSIS Twin y ajoute le jumeau numérique pour l'auto-maintenance guidée selon le niveau de compétence de l'agent et l'enregistrement de l'historique des pannes.",
    },
    {
      q: 'Proposez-vous de la maintenance prédictive ou de la reconfiguration automatique ?',
      a: "Non, pas à ce stade. IMMERSIS se concentre volontairement sur les usages immédiatement utiles et accessibles aux PME/ETI : le contrôle nettoyage et qualité par vision, l'auto-maintenance guidée (niveau 2) et l'aide au diagnostic enrichie par l'historique des pannes (niveau 3).",
    },
    {
      q: 'Comment démarrer sans perturber la production ?',
      a: "Chaque déploiement commence par une démonstration puis un pilote ciblé sur une seule ligne ou une zone de nettoyage (durée définie ensemble selon votre site). Vous pouvez démarrer avec IMMERSIS Vision puis faire évoluer votre équipement vers IMMERSIS Twin.",
    },
    {
      q: "Comment l'affichage s'adapte-t-il au niveau de l'opérateur ?",
      a: "Chaque agent dispose d'un niveau de compétence renseigné (débutant, confirmé ou expert). En cas de panne, le jumeau numérique adapte automatiquement le niveau de détail des instructions et des tests affichés dans la visière.",
    },
    {
      q: 'Comment sont gérées la confidentialité et la sécurité de nos données usine ?',
      a: "Les données collectées (historique des pannes, paramétrages qualité) restent strictement dédiées à votre entreprise et traitées dans le respect du RGPD. Les modalités d'hébergement (local ou serveur sécurisé dédié) sont précisées lors de la phase de cadrage.",
    },
  ],
};
