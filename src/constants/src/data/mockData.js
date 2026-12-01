export const CONSEIL_DU_JOUR = {
  titre: 'Irrigation goutte-à-goutte en saison sèche',
  categorie: 'Maraîchage • Niayes & Vallée du Fleuve',
  contenu:
    "Arrosez tôt le matin (entre 6h et 8h) ou en fin d'après-midi pour réduire l'évaporation de 40 % et éviter le stress thermique sur les plants d'oignon et de tomate.",
};

export const ACTUALITES = [
  {
    id: '1',
    titre: 'Campagne agricole : Subvention des intrants et semences certifiées',
    date: 'Aujourd’hui',
    zone: 'National • Sénégal',
    resume: 'Les guichets de distribution sont ouverts dans les DRDR de Tambacounda, Kaolack et Saint-Louis.',
  },
  {
    id: '2',
    titre: 'Forte demande en maïs jaune pour la filière avicole',
    date: 'Hier',
    zone: 'Dakar & Thiès',
    resume: 'Les provendiers recherchent des lots secs avec un taux d’humidité inférieur à 13 %.',
  },
];

export const GUIDES_AGRICULTURE = [
  {
    id: 'c1',
    categorie: 'Céréales',
    titre: 'Culture du Mil Souna 3 et du Maïs',
    rendement: '2,5 à 4 tonnes/ha',
    cycle: '75 à 90 jours',
    details: 'Semis dès les premières pluies utiles (20 mm). Démariage à 2 plants par poquet à 15 jours après levée. Apport NPK (15-15-15) au semis puis Urée à la montaison.',
  },
  {
    id: 'c2',
    categorie: 'Maraîchage',
    titre: 'Oignon Violet de Galmi & Tomate',
    rendement: '25 à 35 tonnes/ha',
    cycle: '90 à 110 jours',
    details: 'Pépinière de 35 jours. Repiquage sur planches bien drainées. Paillage organique recommandé pour conserver l’humidité et limiter les adventices.',
  },
  {
    id: 'c3',
    categorie: 'Arboriculture',
    titre: 'Manguiers Kent & Agrumes Greffés',
    rendement: '12 à 18 tonnes/ha',
    cycle: 'Pérenne (Entrée en prod. 3 ans)',
    details: 'Taille de formation en début de saison sèche. Piégeage préventif contre la mouche des fruits dès la nouaison.',
  },
];

export const GUIDES_ELEVAGE = [
  {
    id: 'e1',
    categorie: 'Volailles',
    titre: 'Poulet de Chair (Cycle 42 jours)',
    indicateur: 'Poids cible : 2,0 - 2,3 kg',
    details: 'Désinfection stricte (vide sanitaire de 15 jours). Température poussinière à 32°C la 1ère semaine. Vaccination obligatoire : Newcastle, Gumboro et Bronchite infectieuse.',
  },
  {
    id: 'e2',
    categorie: 'Bovins',
    titre: 'Embouche Bovine & Production Laitière',
    indicateur: 'Gain moyen : +800 g/jour',
    details: 'Ration équilibrée : foin de niébé ou d’arachide + tourteau + pierre à lécher minérale. Déparasitage interne et externe trimestriel.',
  },
  {
    id: 'e3',
    categorie: 'Ovins & Caprins',
    titre: 'Embouche Ovine (Préparation Tabaski)',
    indicateur: 'Durée : 90 à 120 jours',
    details: 'Vaccination contre la Peste des Petits Ruminants (PPR) et la pasteurellose. Eau propre disponible en permanence.',
  },
];

export const PRIX_MARCHE = [
  { id: 'p1', produit: 'Oignon local (Sac 25 kg)', marche: 'Dakar / Thiaroye', prix: '8 500 FCFA', tendance: '+3%' },
  { id: 'p2', produit: 'Maïs grain (Le kg)', marche: 'Tambacounda', prix: '265 FCFA', tendance: 'Stable' },
  { id: 'p3', produit: 'Arachide coque (Le kg)', marche: 'Kaolack', prix: '350 FCFA', tendance: '+5%' },
  { id: 'p4', produit: 'Poulet de chair vif (Unité)', marche: 'Thiès / Dakar', prix: '3 200 FCFA', tendance: 'Stable' },
];

export const ANNONCES_INITIALES = [
  {
    id: 'a1',
    type: 'VENTE',
    titre: '5 Tonnes de Maïs Jaune Sec',
    prix: '260 FCFA / kg',
    localisation: 'Tambacounda',
    vendeur: 'GIE Koussanar Agro',
    telephone: '221770000001',
  },
  {
    id: 'a2',
    type: 'VENTE',
    titre: '500 Poulets de chair prêts à abattre',
    prix: '3 100 FCFA / unité',
    localisation: 'Keur Massar, Dakar',
    vendeur: 'Ferme Avicole Horizon',
    telephone: '221770000002',
  },
  {
    id: 'a3',
    type: 'ACHAT',
    titre: 'Recherche 2 Tonnes de Niébé (Haricot)',
    prix: '480 FCFA / kg',
    localisation: 'Touba / Diourbel',
    vendeur: 'Comptoir Céréalier',
    telephone: '221770000003',
  },
];

export const METEO_REGIONS = [
  {
    region: 'Tambacounda & Est',
    temp: '36°C',
    humidite: '28%',
    vent: '14 km/h NE',
    alerte: 'Forte chaleur : privilégier l’irrigation nocturne ou très matinale.',
  },
  {
    region: 'Dakar & Niayes',
    temp: '26°C',
    humidite: '68%',
    vent: '22 km/h NO',
    alerte: 'Conditions idéales pour le repiquage maraîcher.',
  },
  {
    region: 'Saint-Louis & Vallée',
    temp: '33°C',
    humidite: '35%',
    vent: '18 km/h N',
    alerte: 'Vents secs : surveiller l’apparition d’acariens sur tomates.',
  },
];

export const FORMATIONS = [
  {
    id: 'f1',
    titre: 'Monter un business plan agricole bancable (DER / FONGIP)',
    duree: 'Guide pratique • 15 min',
    niveau: 'Jeunes Entrepreneurs',
  },
  {
    id: 'f2',
    titre: 'Maîtriser l’aviculture moderne de A à Z',
    duree: 'Tutoriel complet • 25 min',
    niveau: 'Débutant à Pro',
  },
  {
    id: 'f3',
    titre: 'Installation d’un système goutte-à-goutte solaire',
    duree: 'Fiche technique • 10 min',
    niveau: 'Intermédiaire',
  },
];
    
