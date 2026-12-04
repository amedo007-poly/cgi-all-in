export const rooms = [
  {
    title: 'Vivre avec la chaleur',
    exhibits: [
      {
        id: 'refuges',
        title: 'Les refuges frais de quartier',
        description: 'Bibliothèques et écoles ouvrent des salles rafraîchies par l’ombre, la ventilation nocturne et des matériaux qui retardent l’entrée de la chaleur.',
        benefit: 'Tu peux passer les heures les plus chaudes au frais, gratuitement, près de chez toi.',
        limit: 'Les places et les horaires d’ouverture restent limités.',
      },
      {
        id: 'retrofit',
        title: 'Le toit qui rend la nuit',
        description: 'Des artisans installent des toitures modulaires qui évacuent la chaleur accumulée. Les pièces se réparent sans remplacer tout le toit.',
        benefit: 'Ton logement chauffe moins et reste confortable plus longtemps.',
        limit: 'Il faut financer les travaux et obtenir l’accord du propriétaire.',
      },
    ],
  },
  {
    title: 'Rester reliés',
    exhibits: [
      {
        id: 'navettes',
        title: 'La navette des derniers kilomètres',
        description: 'Des véhicules accessibles, réservables en ligne ou par téléphone, relient les quartiers aux services essentiels.',
        benefit: 'Tu peux rejoindre un service essentiel même sans voiture personnelle.',
        limit: 'La disponibilité dépend des créneaux et de la zone desservie.',
      },
      {
        id: 'relais',
        title: 'Les relais d’entraide sans réseau',
        description: 'Des bornes de quartier permettent de publier des demandes et des offres locales, même quand Internet ne fonctionne plus.',
        benefit: 'Tu peux demander un coup de main sans smartphone ni abonnement.',
        limit: 'Le service dépend des personnes présentes pour répondre.',
      },
    ],
  },
];

export const exhibits = rooms.flatMap((room) => room.exhibits);

// Each card points to an exhibit relevant to this detail of the fictional life.
export const factors = [
  {
    label: 'Statut social',
    question: 'Dans quel milieu social vis-tu en 2046 ?',
    action: 'Tirer mon statut social',
    options: [
      { id: 'precarite', label: 'Situation précaire', detail: 'Ton hébergement est temporaire. Entre deux missions, la bibliothèque est un lieu où tu peux te poser au frais sans rien payer.', exhibit: 'refuges' },
      { id: 'populaire', label: 'Milieu populaire', detail: 'Tu répares des appareils dans un atelier familial. Des voisins y échangent leur temps et leur savoir-faire.', exhibit: 'relais' },
      { id: 'moyen', label: 'Classe moyenne', detail: 'Ton emploi est stable, mais loin de chez toi. Chaque matin, tu comptes sur une correspondance pour arriver à l’heure.', exhibit: 'navettes' },
      { id: 'aise', label: 'Milieu aisé', detail: 'Ta famille possède l’immeuble où tu vis. Tu as voix au chapitre quand il faut décider de rénover son toit.', exhibit: 'retrofit' },
    ],
  },
  {
    label: 'Budget',
    question: 'De quelles ressources disposes-tu ce mois-ci ?',
    action: 'Tirer mon budget',
    options: [
      { id: 'serre', label: 'Budget serré', detail: 'Une dépense imprévue a absorbé ta marge du mois. Les lieux gratuits comptent davantage.', exhibit: 'refuges' },
      { id: 'epargne', label: 'Épargne disponible', detail: 'Tu as mis de côté de quoi participer à des travaux qui réduiraient les dépenses d’énergie.', exhibit: 'retrofit' },
      { id: 'mobilite', label: 'Crédits de transport', detail: 'Tu disposes de dix trajets prépayés, utilisables même pour de courtes distances.', exhibit: 'navettes' },
      { id: 'caisse', label: 'Caisse commune', detail: 'Une partie de ton budget alimente une caisse de quartier : les membres décident ensemble de son usage.', exhibit: 'relais' },
    ],
  },
  {
    label: 'Entourage',
    question: 'Sur qui peux-tu compter au quotidien ?',
    action: 'Tirer mon entourage',
    options: [
      { id: 'arrivee', label: 'Nouvelles rencontres', detail: 'Tu viens d’emménager. Pour demander un coup de main, il faut d’abord savoir à qui t’adresser.', exhibit: 'relais' },
      { id: 'immeuble', label: 'Collectif d’immeuble', detail: 'Tes voisins se réunissent chaque mois pour choisir les prochains travaux du bâtiment.', exhibit: 'retrofit' },
      { id: 'proche', label: 'En binôme', detail: 'Une personne proche et toi partagez vos déplacements ; il vous faut un trajet accessible à deux.', exhibit: 'navettes' },
      { id: 'benevoles', label: 'Équipe bénévole', detail: 'Ton groupe de bénévoles ouvre une salle commune aux heures les plus chaudes.', exhibit: 'refuges' },
    ],
  },
  {
    label: 'Lieu de vie',
    question: 'Dans quel décor tunisien cette vie prend-elle forme ?',
    action: 'Tirer mon lieu de vie',
    options: [
      { id: 'sfax', label: 'Sfax', detail: 'Dans ta rue à Sfax, une cour ombragée devient un lieu de rencontre l’après-midi.', exhibit: 'refuges' },
      { id: 'tunis', label: 'Tunis', detail: 'À Tunis, ta rue aligne des immeubles à toits plats qu’une coopérative propose de rénover.', exhibit: 'retrofit' },
      { id: 'kef', label: 'Le Kef', detail: 'Sur les hauteurs du Kef, le dernier kilomètre jusqu’au marché est aussi le plus difficile à parcourir.', exhibit: 'navettes' },
      { id: 'gabes', label: 'Gabès', detail: 'À Gabès, le tableau d’annonces du marché reste le meilleur endroit pour trouver un service de proximité.', exhibit: 'relais' },
    ],
  },
  {
    label: 'Imprévu',
    question: 'Ce matin, quelque chose change. Que se passe-t-il ?',
    action: 'Révéler mon imprévu',
    options: [
      { id: 'chaleur', label: 'Alerte canicule', detail: 'Une vague de chaleur arrive. Dès cet après-midi, il te faut un lieu frais.', exhibit: 'refuges' },
      { id: 'chantier', label: 'Chantier ouvert', detail: 'Une équipe d’artisans passe demain. C’est le moment de décider si ta toiture peut être adaptée.', exhibit: 'retrofit' },
      { id: 'trajet', label: 'Rendez-vous avancé', detail: 'Ton rendez-vous est avancé d’une heure. Il faut trouver un moyen de traverser la ville.', exhibit: 'navettes' },
      { id: 'panne', label: 'Panne de réseau', detail: 'Les téléphones ont perdu le réseau. Une demande urgente doit quand même parvenir au quartier.', exhibit: 'relais' },
    ],
  },
];

export function resolveDraw(ids) {
  if (!Array.isArray(ids) || ids.length !== factors.length) return null;
  const cards = factors.map((factor, index) => factor.options.find((card) => card.id === ids[index]));
  return cards.every(Boolean) ? cards : null;
}

export function guideForDraw(cards) {
  const votes = new Map();
  for (const card of cards) {
    votes.set(card.exhibit, (votes.get(card.exhibit) ?? 0) + 1);
  }
  const highest = Math.max(...votes.values());
  // On a tie, the most recently revealed matching circumstance takes precedence.
  const decisive = cards.findLast((card) => votes.get(card.exhibit) === highest);
  const exhibit = exhibits.find(({ id }) => id === decisive.exhibit);
  const clues = cards.filter((card) => card.exhibit === exhibit.id).map((card) => `« ${card.label} »`);
  return {
    exhibitId: exhibit.id,
    reason: `Tes cartes ${new Intl.ListFormat('fr').format(clues)} te mènent à cette invention. ${exhibit.benefit}`,
    limit: exhibit.limit,
    source: 'local',
  };
}

// Each profile keeps the same situation and support network when resources change.
export const lives = [
  {
    id: 'sfax',
    place: 'Sfax · La canicule',
    scenario: 'Tu vis avec ton père, qui se déplace difficilement. Une vague de chaleur commence. Comment passer les trois prochains jours ?',
    support: 'Un réseau d’entraide dans le quartier',
    resources: ['Budget serré, pas de véhicule', 'Budget serré, mais un bon de transport adapté'],
    picks: ['refuges', 'navettes'],
    reasons: ['Un refuge gratuit vous offre un endroit frais à proximité.', 'Un trajet adapté permet à ton père de rejoindre un refuge plus éloigné.'],
  },
  {
    id: 'tunis',
    place: 'Tunis · Un appartement trop chaud',
    scenario: 'Ton appartement reste brûlant après le coucher du soleil. Tu veux continuer à vivre chez toi malgré les étés difficiles.',
    support: 'Des voisins prêts à se regrouper',
    resources: ['Pas de budget pour des travaux', 'Une aide collective couvre les travaux'],
    picks: ['refuges', 'retrofit'],
    reasons: ['Le refuge offre une pause immédiate sans travaux à financer.', 'Avec l’aide collective, une rénovation peut améliorer les prochains étés.'],
  },
  {
    id: 'kef',
    place: 'Le Kef · Une coupure de réseau',
    scenario: 'Une panne coupe Internet dans ton quartier. Tu dois trouver quelqu’un pour t’aider à rejoindre un rendez-vous.',
    support: 'Tu connais peu de monde dans le quartier',
    resources: ['Pas de téléphone utilisable', 'Accès à une ligne téléphonique'],
    picks: ['relais', 'navettes'],
    reasons: ['Une borne locale te permet de demander de l’aide sans téléphone.', 'Avec un téléphone, tu peux réserver directement un trajet adapté.'],
  },
  {
    id: 'gabes',
    place: 'Gabès · Une semaine sans voiture',
    scenario: 'Ta voiture est en réparation. Tu dois faire des courses et rejoindre un service de santé.',
    support: 'Une association locale te connaît',
    resources: ['Peu de marge pour payer des trajets', 'Des crédits de mobilité utilisables cette semaine'],
    picks: ['relais', 'navettes'],
    reasons: ['Le relais permet à l’association de t’aider à trouver un trajet partagé.', 'Les crédits rendent la navette accessible sans compter sur un bénévole.'],
  },
];

export function localGuide(life, alternate) {
  const index = Number(alternate);
  const exhibit = exhibits.find(({ id }) => id === life.picks[index]);
  return { exhibitId: exhibit.id, reason: life.reasons[index], limit: exhibit.limit, source: 'local' };
}
