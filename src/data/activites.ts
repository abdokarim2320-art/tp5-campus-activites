
export type Activite = {
  id: string;
  titre: string;
  categorie: string;
  lieu: string;
  description: string;
  capacite: number;
  inscrits: number;
  restantes: number;
};

export const activites: Activite[] = [
  {
    id: 'a1',
    titre: 'Atelier Expo',
    categorie: 'atelier',
    lieu: 'Salle informatique',
    description: 'Atelier pour découvrir et pratiquer Expo avec React Native.',
    capacite: 12,
    inscrits: 9,
    restantes: 3,
  },
  {
    id: 'a2',
    titre: 'Initiation Git',
    categorie: 'atelier',
    lieu: 'Salle 2',
    description: 'Découverte de Git et des commandes principales.',
    capacite: 18,
    inscrits: 18,
    restantes: 0,
  },
  {
    id: 'a3',
    titre: 'Conférence IA',
    categorie: 'conference',
    lieu: 'Amphithéâtre',
    description: 'Présentation des applications de l’intelligence artificielle.',
    capacite: 60,
    inscrits: 45,
    restantes: 15,
  },
  {
    id: 'a4',
    titre: 'Visite laboratoire',
    categorie: 'visite',
    lieu: 'Laboratoire informatique',
    description: 'Visite et découverte des équipements du laboratoire.',
    capacite: 15,
    inscrits: 12,
    restantes: 3,
  },
  {
    id: 'a5',
    titre: 'UX mobile',
    categorie: 'atelier',
    lieu: 'Salle 3',
    description: 'Atelier pratique sur la conception des interfaces mobiles.',
    capacite: 20,
    inscrits: 11,
    restantes: 9,
  },
  {
    id: 'a6',
    titre: 'Forum stages',
    categorie: 'forum',
    lieu: 'Hall de la FSA',
    description: 'Rencontre avec les entreprises et découverte des stages.',
    capacite: 80,
    inscrits: 70,
    restantes: 10,
  },
];
