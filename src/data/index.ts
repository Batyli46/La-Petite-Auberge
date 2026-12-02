// Données du restaurant La Petite Auberge — Rodelle, Aveyron
// Les plats, prix et spécialités ci-dessous sont fournis par le restaurateur.
// Les photographies doivent être remplacées par les visuels authentiques
// depuis Google Maps > rubrique "Photos" ou "Tout".

export type Plat = {
  id: string
  nom: string
  description: string
  prix: string // format "7,00" pour respecter l'affichage avec virgule
}

export const MENU: Record<string, Plat[]> = {
  entrees: [],
  plats: [
    {
      id: 'p1',
      nom: 'Crème Dubarry',
      description: '',
      prix: '5,50',
    },
    {
      id: 'p2',
      nom: 'Salade de tomates, hareng',
      description: '',
      prix: '7,50',
    },
    {
      id: 'p3',
      nom: 'Assiette de lonzino',
      description: '',
      prix: '3,00',
    },
    {
      id: 'p4',
      nom: 'Tête de veau, gambas en tempura',
      description: '',
      prix: '11,00',
    },
    {
      id: 'p5',
      nom: 'Moules à l’oseille',
      description: '',
      prix: '13,50',
    },
    {
      id: 'p6',
      nom: 'Omelette à la fourme d’Ambert',
      description: '',
      prix: '16,00',
    },
    {
      id: 'p7',
      nom: 'Ramen poulet, champignon',
      description: '',
      prix: '20,00',
    },
    {
      id: 'p8',
      nom: 'Agneau au satay, yaourt de chèvre',
      description: '',
      prix: '3,00',
    },
    {
      id: 'p9',
      nom: 'Frites maison',
      description: '',
      prix: '3,00',
    },
    {
      id: 'p10',
      nom: 'Salade verte',
      description: '',
      prix: '7,00',
    },
    {
      id: 'p11',
      nom: 'Assiette de comté 24 mois',
      description: '',
      prix: '7,00',
    },
    {
      id: 'p12',
      nom: 'Betterave, ventrèche thon confit, tomate',
      description: '',
      prix: '9,50',
    },
    {
      id: 'p13',
      nom: 'Salade de chèvre chaud',
      description: '',
      prix: '7,50',
    },
    {
      id: 'p14',
      nom: 'Velouté de courge bleue',
      description: '',
      prix: '5,50',
    },
    {
      id: 'p15',
      nom: 'Jambons de la ferme de Mayrinhac',
      description: '',
      prix: '12,00',
    },
    {
      id: 'p16',
      nom: 'Rôti d’échine, beurre oseille, cresson',
      description: '',
      prix: '16,00',
    },
    {
      id: 'p17',
      nom: 'Burger végétarien',
      description: '',
      prix: '15,00',
    },
    {
      id: 'p18',
      nom: 'Chevreuil alla diavola, nokoyaki, figues',
      description: '',
      prix: '20,00',
    },
    {
      id: 'p19',
      nom: 'Moules coriandre orange, gingembre, bière blanche',
      description: '',
      prix: '15,00',
    },
    {
      id: 'p20',
      nom: 'Frites ou salade',
      description: '',
      prix: '3,00',
    },
    {
      id: 'p21',
      nom: 'Assiette de fromages',
      description: '',
      prix: '8,00',
    },
  ],
  desserts: [
    {
      id: 'd1',
      nom: 'Brownie glace maison',
      description: '',
      prix: '7,00',
    },
    {
      id: 'd2',
      nom: 'Crumble pomme châtaigne',
      description: '',
      prix: '7,00',
    },
    {
      id: 'd3',
      nom: 'Affogato',
      description: '',
      prix: '4,50',
    },
  ],
  boissons: [],
}

export const MENUS = []

export const INFORMATIONS = {
  adresse: 'Rodelle, Aveyron, France',
  telephone: '09 88 33 26 07',
  telephoneInternational: '+33 9 88 33 26 07',
  email: 'contact@lapetiteauberge-rodelle.fr',
  googleMapsUrl:
    'https://www.google.fr/maps/place/La+Petite+Auberge/@44.4577106,2.6221015,17z/data=!3m1!5s0x12b28f5be9d64f8b:0xca01be789068b525!4m7!3m6!1s0x12b28f7bf0892453:0xd452df6fd1df9aff!8m2!3d44.4577068!4d2.6246764!10e9!16s%2Fg%2F11jj021f6_?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D',
  horaires: {
    mardi: '12h – 14h30 / 19h – 22h',
    mercredi: '12h – 14h30 / 19h – 22h',
    jeudi: '12h – 14h30 / 19h – 22h',
    vendredi: '12h – 14h30 / 19h – 22h',
    samedi: '19h – 22h30',
    dimanche: '12h – 14h30',
    lundi: 'Fermé',
  },
  capacite: 'À confirmer',
  acces: 'Parking à proximité. Accès PMR à confirmer.',
}
