// Données TEMPORAIRES — à remplacer par les véritables plats, prix et
// spécialités confirmés par le restaurateur.
// NE PAS afficher ces informations au public avant validation.

export type Plat = {
  id: string
  nom: string
  description: string
  prix: number
}

export const MENU_TEMPORAIRE: Record<string, Plat[]> = {
  entrees: [
    {
      id: 'e1',
      nom: 'Terrine de campagne',
      description: 'Terrine maison, cornichons et pain de campagne',
      prix: 12,
    },
    {
      id: 'e2',
      nom: 'Salade de chèvre chaud',
      description: 'Chèvre fermier, noix et vinaigrette aux noix',
      prix: 14,
    },
  ],
  plats: [
    {
      id: 'p1',
      nom: 'Aligot de l’Aubrac',
      description: 'Purée de pommes de terre et tome fraîche, saucisse de pays',
      prix: 22,
    },
    {
      id: 'p2',
      nom: 'Filet de truite des monts',
      description: 'Trite poêlée, beurre citronné et légumes de saison',
      prix: 24,
    },
    {
      id: 'p3',
      nom: 'Entrecôte aveyronnaise',
      description: 'Viande de race locale, frites maison et salade',
      prix: 28,
    },
  ],
  desserts: [
    {
      id: 'd1',
      nom: 'Flan pâtissier',
      description: 'Flan vanille de notre pâtissier',
      prix: 8,
    },
    {
      id: 'd2',
      nom: 'Tarte aux pommes',
      description: 'Tarte tatin, crème anglaise',
      prix: 8,
    },
  ],
  boissons: [
    { id: 'b1', nom: 'Vin rouge de Marcillac', description: 'Verre', prix: 5 },
    { id: 'b2', nom: 'Eau minérale', description: '50 cl', prix: 3 },
  ],
}

export const MENUS_TEMPORAIRES = [
  {
    nom: 'Menu du terroir',
    description: 'Entrée + plat + dessert',
    prix: 32,
  },
  {
    nom: 'Menu découverte',
    description: 'Entrée + plat + fromage + dessert',
    prix: 38,
  },
]

export const INFORMATIONS_TEMPORAIRES = {
  adresse: 'Rodelle, Aveyron, France',
  telephone: '+33 5 65 00 00 00',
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
  // À confirmer par le restaurateur
  capacite: 'À confirmer',
  acces: 'Parking à proximité. Accès PMR à confirmer.',
}
