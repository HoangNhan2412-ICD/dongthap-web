/* Contenu en français (langue par défaut). Modifier le texte entre "..." sans toucher aux clés. */
(window.I18N = window.I18N || {}).fr = {
  meta: { title: "Đồng Tháp, au fil du Mékong vert", tagline: "Circuit écotouristique 2 jours / 1 nuit" },
  ui: {
    skip: "Aller au contenu", menu: "Menu", langLabel: "Langue", home: "Accueil", close: "Fermer", zoomIn: "Zoom avant", zoomOut: "Zoom arrière", soon: "à compléter",
    videoSoon: "Clip de présentation bientôt disponible", foodCredit: "compilation", imgSoon: "Photo à venir",
    listen: "▶ Écouter le commentaire", transcript: "Transcription de l'audio"
  },
  nav: ["Découvrir Đồng Tháp", "Carte interactive", "Catalogue", "Engagements responsables"],

  hero: {
    script: "Bienvenue à",
    intro: "Terre des lotus roses, des forêts de melaleucas et des villages de fleurs centenaires au bord du fleuve Tiền.",
    cta: "Voir le circuit"
  },

  blocks: [
    { h: "Où se trouve Đồng Tháp ?", img: "images/where.jpg", alt: "Carte de la plaine des Joncs, du fleuve Tiền, du Hậu et de la route depuis Hô Chi Minh-Ville",
      p: "Đồng Tháp se situe dans le delta du Mékong, sur les deux rives du fleuve Tiền et dans la grande plaine inondable de Đồng Tháp Mười. Depuis le 1er juillet 2025, la province a fusionné avec Tiền Giang ; son centre administratif est désormais à Mỹ Tho. Elle n'est qu'à 3–4 heures de route de Hô Chi Minh-Ville." },
    { h: "Nature", img: "images/nature.jpg", alt: "Vol d'aigrettes au-dessus des prairies inondées de la plaine des Joncs",
      p: "Le parc national de Tràm Chim est le quatrième site Ramsar du Vietnam (2012) : plus de 230 espèces d'oiseaux d'eau y vivent, dont la grue antigone. Forêts de melaleucas, champs de lotus à perte de vue et saison des crues dessinent un paysage unique." },
    { h: "Habitants et culture", img: "images/people.jpg", alt: "Habitants récoltant des lotus en barque",
      p: "Ici, la vie suit le rythme de l'eau et de la saison des crues. Le village des fleurs de Sa Đéc a plus de cent ans, les nattes de Định Yên sont encore tissées à la main, et le đờn ca tài tử, musique traditionnelle du Sud classée par l'UNESCO, résonne sous les vérandas. Le site de Xẻo Quýt garde la mémoire de la résistance au cœur de la forêt." },
    { h: "Gastronomie", type: "food", alt: "Plats de Đồng Tháp",
      p: "La cuisine de Đồng Tháp a le goût des rizières : riz cuit en feuille de lotus, salade de tiges de lotus, poisson-serpent grillé dans la paille, soupe hủ tiếu de Sa Đéc, nem de Lai Vung. Pendant les crues, ne manquez pas le poisson cá linh et les fleurs de sesbania.",
      dishes: ["Riz en feuille de lotus", "Salade de tiges de lotus", "Poisson-serpent grillé", "Hủ tiếu de Sa Đéc", "Nem de Lai Vung", "Cá linh et fleurs de sesbania"] },
    { h: "Le tourisme aujourd'hui", img: "images/tourism.jpg", alt: "Voyageurs en barque dans la forêt de melaleucas",
      p: "Le Vietnam a accueilli 21,6 millions de visiteurs internationaux sur les 11 premiers mois de 2026. Đồng Tháp possède un fort potentiel écotouristique mais reste peu connu : 58 % des personnes interrogées dans notre enquête n'y sont jamais allées." },
    { h: "Quand partir ?", type: "seasons", img: "images/seasons-sen.jpg", alt: "Lotus roses en pleine floraison",
      p: "Chaque saison offre un visage différent :",
      seasons: [
        { t: "Juin – novembre", d: "Floraison des lotus" },
        { t: "Août – décembre", d: "Saison des crues, cá linh et sesbania" },
        { t: "Saison sèche", d: "Idéale pour observer les oiseaux à Tràm Chim" },
        { t: "Avant le Têt", d: "Le village des fleurs de Sa Đéc à son plus beau" }
      ] }
  ],

  map: {
    script: "Explorez la", title: "Carte interactive",
    intro: "Cliquez sur chaque repère pour voir photos, points forts et activités. Les repères cerclés de vert et numérotés font partie du circuit ; le tracé vert suit la route réelle du circuit, de Hô Chi Minh-Ville à chaque étape dans l'ordre du programme. Les repères blancs sont à découvrir aussi. Cliquez sur « Itinéraire » pour voir la route depuis l'étape précédente.",
    onlyTour: "Afficher seulement le circuit", listTitle: "Liste des lieux",
    legendTitle: "Légende", legendBtn: "Légende",
    cats: { nature: "Nature", bird: "Observation des oiseaux", flower: "Fleurs et lotus", historic: "Site historique", heritage: "Patrimoine", craft: "Artisanat", food: "Restaurant", stay: "Hébergement", market: "Marché" },
    inTour: "Dans le circuit", also: "À découvrir aussi", onTour: "Dans le circuit – {d}",
    directions: "Itinéraire", seeCatalogue: "Voir dans le catalogue", activities: "Activités", approx: "Position approximative, à confirmer",
    dirTitle: "Itinéraire", from: "Départ", to: "Arrivée", pickup: "🚐 Hô Chi Minh-Ville (départ du circuit)", pickupShort: "Hô Chi Minh-Ville",
    legHint: "Cliquez sur une étape pour la voir sur la carte.",
    loading: "Calcul de l'itinéraire…", routeError: "Impossible de calculer l'itinéraire pour le moment. Réessayez ou ouvrez Google Maps.",
    byCar: "Estimation en voiture", openGoogle: "Ouvrir dans Google Maps", clear: "Effacer",
    tourBtn: "🚐 Trajet complet du circuit", tourTitle: "Trajet complet du circuit", total: "Total",
    units: { h: "h", min: "min" },
    steps: {
      depart: "Départ", arrive: "Arrivée", cont: "Continuer", onto: "sur {name}",
      roundabout: "Au rond-point, prendre la sortie {n}", keepLeft: "Serrer à gauche", keepRight: "Serrer à droite",
      turn: { left: "Tourner à gauche", right: "Tourner à droite", "slight left": "Tourner légèrement à gauche", "slight right": "Tourner légèrement à droite",
        "sharp left": "Tourner franchement à gauche", "sharp right": "Tourner franchement à droite", straight: "Continuer tout droit", uturn: "Faire demi-tour" }
    }
  },

  cat: {
    credit: "source : Sao Media",
    script: "Le circuit", title: "Au fil du Mékong vert",
    subtitle: "Circuit écotouristique 2 jours / 1 nuit : Tràm Chim, lotus de Tháp Mười, Xẻo Quýt, village des fleurs de Sa Đéc",
    desc: "Deux jours au rythme lent des zones humides de Đồng Tháp Mười : glisser en barque sous les melaleucas, poser des nasses avec les habitants, admirer le coucher du soleil sur les lotus et apprendre à cultiver les fleurs à Sa Đéc. Petit groupe de 15 personnes maximum, nuit en homestay à Sa Đéc, et à chaque étape une activité partagée avec la population locale.",
    factsTitle: "En bref",
    facts: [
      { k: "Durée", v: "2 jours / 1 nuit, départ le samedi" },
      { k: "Départ / retour", v: "Hô Chi Minh-Ville" },
      { k: "Itinéraire", v: "HCMV – Tràm Chim – Tháp Mười – Xẻo Quýt – Sa Đéc – HCMV" },
      { k: "Transport", v: "Minibus 16 places, barque, marche" },
      { k: "Hébergement", v: "1 nuit en homestay à Sa Đéc (Woods House Homestay)" },
      { k: "Groupe", v: "15 voyageurs maximum" }
    ],
    summaryTitle: "Programme en résumé",
    summary: [
      { d: "Jour 1", t: "Tràm Chim, pose de nasses avec une famille de la zone tampon, coucher de soleil sur les lotus, đờn ca tài tử, nuit en homestay à Sa Đéc." },
      { d: "Jour 2", t: "Barque à Xẻo Quýt, cuisine et jardinage avec les habitants de Sa Đéc, retour à Hô Chi Minh-Ville." }
    ],
    whyTitle: "Pourquoi ce circuit ?",
    why: ["Petit groupe, 15 personnes maximum", "On fait avec les habitants, on ne fait pas que visiter", "Aucun parc d'attractions artificiel", "Prix détaillé poste par poste", "Guide trilingue : vietnamien, français, anglais"],
    progTitle: "Programme détaillé",
    tabs: ["Jour 1", "Jour 2", "Option 3 jours / 2 nuits"],
    day1Intro: "Đồng Tháp Mười : forêt, oiseaux et lotus. Repas : petit-déjeuner, déjeuner, dîner.",
    day1: [
      { t: "05:00", a: "Départ de Hô Chi Minh-Ville", d: "Prise en charge en minibus 16 places. Le guide distribue une gourde et un sac en tissu pour tout le voyage." },
      { t: "07:00", a: "Petit-déjeuner en route", d: "Soupe hủ tiếu dans un petit restaurant familial de Tiền Giang (aujourd'hui Đồng Tháp), loin des grandes aires d'autoroute." },
      { t: "09:30", a: "Parc national de Tràm Chim (Tam Nông)", d: "Site Ramsar depuis 2012, plus de 230 espèces d'oiseaux d'eau : grue antigone, canard à ailes blanches, cormoran. Balade en barque pour observer les oiseaux entre melaleucas et prairies inondées." },
      { t: "10:45", a: "Filets et nasses sur le canal Mười Nhẹ", d: "Activité officielle de la zone touristique de Tràm Chim, le long des deux rives du canal Mười Nhẹ (sous-zone A1). Des habitants de la zone tampon montrent comment tendre filets et lignes, poser les nasses et relever les abris à poissons, en racontant la saison des crues." },
      { t: "12:15", a: "Déjeuner avec sa propre pêche", d: "Au restaurant de la zone touristique de Tràm Chim. Le poisson pêché par les visiteurs y est cuisiné gratuitement en plats familiaux, avec des plats de la saison des crues : cá linh, fleurs de sesbania, soupe aigre, légumes des champs." },
      { t: "13:30", a: "Tour d'observation et histoire des grues", d: "Pause à l'ombre des melaleucas, puis montée à la tour d'observation. Un agent du parc raconte l'histoire des grues et du « riz fantôme », riz sauvage qui pousse avec la crue." },
      { t: "15:30", a: "Route vers Tháp Mười", d: "Environ 1 heure de route." },
      { t: "16:30", a: "Champs de lotus de Tháp Mười au coucher du soleil", d: "Barque au milieu des lotus, cueillette des graines et extraction du cœur de lotus avec les paysans. Vers 17h15, 30 minutes réservées aux photos du coucher de soleil. Hors saison : entretien des rizières et préparation du thé au cœur de lotus." },
      { t: "18:00", a: "Route vers Sa Đéc", d: "Environ 1 h 15 de minibus." },
      { t: "19:15", a: "Dîner et installation au Woods House Homestay", d: "186/1 rue Rạch Ngã Am, quartier Tân An, Sa Đéc, près du village des fleurs de Tân Quy Đông. Au menu : riz en feuille de lotus et salade de tiges de lotus." },
      { t: "20:30", a: "Đờn ca tài tử sous la véranda", d: "Un groupe de musiciens du village joue pour vous, avec une présentation en français et en anglais. Possibilité d'apprendre un vers de vọng cổ." }
    ],
    day2Intro: "Xẻo Quýt et Sa Đéc : forêt, mémoire et fleurs. Repas : petit-déjeuner, déjeuner.",
    day2: [
      { t: "05:30", a: "Balade matinale au village des fleurs (facultatif)", d: "À pied depuis le homestay : les horticulteurs arrosent leurs fleurs au lever du soleil." },
      { t: "06:00", a: "Petit-déjeuner au homestay", d: "Gâteaux, riz gluant ou porridge, café filtre. Départ à 06:30, environ 1 h jusqu'à Xẻo Quýt." },
      { t: "07:30", a: "Site historique de Xẻo Quýt (Cao Lãnh)", d: "Ancienne base de la résistance, plus de 63 ha de forêt de melaleucas, classée site historique national (1992). En barque ramée par un habitant, on se faufile entre les canaux jusqu'aux abris en A et en Z. La lumière du matin à travers les arbres est idéale pour la photo." },
      { t: "10:00", a: "Retour à Sa Đéc", d: "Environ 1 h de route." },
      { t: "11:00", a: "Déjeuner chez l'habitant au village des fleurs", d: "Par exemple la maison d'hôtes Hoa Ếch, première maison d'hôtes de Sa Đéc. On prépare avec l'hôte une soupe hủ tiếu de Sa Đéc." },
      { t: "13:00", a: "Un après-midi d'horticulteur", d: "Village des fleurs de Tân Quy Đông, plus de 100 ans d'histoire. Choisir les plants, semer, arroser et fertiliser à la manière traditionnelle, découvrir les cultures sur treillis surélevés. Chacun rempote une petite plante à emporter." },
      { t: "15:00", a: "Balade et photos dans le village", d: "À pied ou à vélo entre les jardins, montée au belvédère. Achat de fleurs, thé de lotus et spécialités directement auprès des familles qui vous ont reçus." },
      { t: "16:00", a: "Retour vers Hô Chi Minh-Ville", d: "Dans le bus : lien vers le questionnaire pour évaluer le voyage." },
      { t: "19:30", a: "Arrivée à Hô Chi Minh-Ville", d: "Dépose au point de départ." }
    ],
    option3Intro: "Le jour 1 reste identique ; la deuxième nuit se passe à Sa Đéc et une journée est ajoutée dans un village d'artisans – un rythme plus doux pour les familles avec enfants et les seniors.",
    option3: [
      { d: "Jour 1", t: "Comme la version 2 jours : Tràm Chim, zone tampon, lotus, đờn ca tài tử, nuit en homestay à Sa Đéc." },
      { d: "Jour 2", t: "Matin à Xẻo Quýt, après-midi tranquille au village des fleurs, nuit chez l'habitant dans le village." },
      { d: "Jour 3", t: "Village de nattes de Định Yên, plus de 200 ans : voir et essayer le tissage, visite de la maison communale. Déjeuner campagnard, retour l'après-midi." }
    ],
    option3Price: "Prix indicatif : 3 390 000 VND / adulte",
    priceTitle: "Prix indicatif", priceValue: "2 290 000", priceUnit: "VND / adulte",
    priceNote: "Groupe de 12 à 15 personnes. Prix détaillé poste par poste, aucun supplément sur place. Estimation réalisée dans le cadre d'un travail universitaire.",
    priceHead: ["Poste", "Montant / pers."],
    priceRows: [
      ["Minibus 16 places, 2 jours", "600 000 VND"],
      ["1 nuit en homestay à Sa Đéc (Woods House)", "350 000 VND"],
      ["5 repas", "600 000 VND"],
      ["Entrées et barques : Tràm Chim, lotus, Xẻo Quýt", "200 000 VND"],
      ["Rémunération des familles et des musiciens", "300 000 VND"],
      ["Guide trilingue, assurance, gourde", "240 000 VND"],
      ["Total", "2 290 000 VND"]
    ],
    incTitle: "Compris",
    inc: ["Minibus 16 places", "1 nuit au Woods House Homestay à Sa Đéc", "5 repas selon le programme", "Entrées et barques à Tràm Chim, aux lotus et à Xẻo Quýt", "Rémunération des familles (nasses, lotus, fleurs)", "Soirée đờn ca tài tử", "Guide vietnamien, français, anglais", "Gourde et sac en tissu", "Assurance voyage"],
    excTitle: "Non compris",
    exc: ["TVA", "Boissons hors repas", "Achats personnels", "Pourboires"],
    forTitle: "Pour qui ?",
    for: ["Jeunes, étudiants, familles", "Amoureux de la nature et de la vie locale", "Voyageurs internationaux francophones et anglophones"],
    tipsTitle: "À savoir",
    tips: ["Pièce d'identité ou passeport", "Chaussures qui vont dans l'eau, vêtements légers à manches longues", "Départ à 05:00 – merci d'arriver 10 minutes avant", "Gilet de sauvetage obligatoire en barque", "Gourde, crème solaire, chapeau, anti-moustique", "Signalez à l'avance : régime végétarien, allergies, mobilité réduite", "Jumelles pour les oiseaux ; espèces pour acheter aux familles", "Programme ajustable selon la météo et le niveau de l'eau"],
    cancelTitle: "Annulation et modification",
    cancel: ["Plus de 7 jours avant : gratuit", "Entre 3 et 7 jours : 50 % du prix", "Moins de 3 jours : 100 %", "Un changement de date gratuit si prévenu 7 jours avant"],
    contactTitle: "Réserver", contactText: "Laissez-nous un message, réponse sous 24 heures.",
    phone: "Téléphone", email: "E-mail", bookBtn: "Réserver"
  },

  resp: {
    script: "Nos", title: "Engagements",
    intro: "Ce que le circuit fait pour l'environnement et pour les habitants des lieux traversés.",
    cards: [
      { h: "Protéger l'environnement", p: "Pas de bouteilles en plastique ; barques à rames à Xẻo Quýt et dans les lotus ; silence pendant l'observation des oiseaux ; on ne cueille rien sans l'accord du jardinier." },
      { h: "Développement durable", p: "15 voyageurs maximum pour ne pas peser sur la réserve ; respect du calendrier du parc national et des périodes de nidification." },
      { h: "Consommer responsable", p: "Repas, nuit et barques chez les habitants, payés directement ; achats auprès des familles qui nous reçoivent ; prix détaillé et transparent. À Tràm Chim, la pêche aux filets et aux nasses est encadrée par des habitants de la zone tampon et leur apporte un revenu ; les habitants des 4 communes de la zone tampon sont formés pour devenir « conteurs » auprès des visiteurs." },
      { h: "Diversité culturelle", p: "Commentaire en trois langues ; soirée đờn ca tài tử ; apprendre l'horticulture et la cuisine avec les habitants ; respect du site de mémoire de Xẻo Quýt." },
      { h: "Accessibilité", p: "Besoins demandés à l'avance (végétarien, allergies, mobilité) ; alternative à pied sur les berges ; site en trois langues, sous-titres et audio." }
    ],
    rulesTitle: "Les règles de l'écovoyageur",
    rules: [
      { i: "💧", t: "J'apporte ma gourde" },
      { i: "🚯", t: "Je ne jette rien dans les canaux" },
      { i: "🤫", t: "Je reste silencieux en forêt et près des oiseaux" },
      { i: "🌸", t: "Je ne cueille pas sans autorisation" },
      { i: "📷", t: "Je demande avant de photographier quelqu'un" },
      { i: "🛍️", t: "J'achète directement aux familles" }
    ],
    surveyTitle: "Résultats de l'enquête",
    stats: [
      { n: 90, t: "jugent important de protéger l'environnement en voyage" },
      { n: 90, t: "sont prêts à payer plus pour un circuit écoresponsable" },
      { n: 72, t: "sont prêts à apporter leur propre gourde" },
      { n: 78, t: "ont déjà subi des prix abusifs : d'où nos prix transparents" }
    ],
    surveyNote: "Enquête en ligne, 50 répondants, du 8 au 11 décembre 2026.",
    surveyBtn: "Voir les résultats de l’enquête"
  },

  footer: {
    author: "Auteur", course: "Cours", school: "Établissement", year: "Année", contact: "Contact",
    survey: "Enquête", surveyBtn: "Résultats de l’enquête",
    academic: "Réalisation à but exclusivement universitaire.",
    mapCredit: "Carte © contributeurs OpenStreetMap"
  }
};
