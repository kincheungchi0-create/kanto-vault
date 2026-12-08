export type Grader = 'PSA' | 'BGS' | 'CGC' | 'RAW';

export type CardCategory =
  | 'Graded Slabs'
  | 'Vintage WOTC'
  | 'Modern Alt-Arts'
  | 'Japanese Exclusives'
  | 'Sealed Boxes';

export type EnergyType =
  | 'Fire'
  | 'Lightning'
  | 'Darkness'
  | 'Water'
  | 'Psychic'
  | 'Dragon'
  | 'Colorless';

export interface PokemonCardProduct {
  id: string;
  name: string;
  subtitle: string;
  set: string;
  setCode: string;
  cardNumber: string;
  year: number;
  era: 'Vintage (1996–2003)' | 'Mid-Era (2004–2013)' | 'Modern (2019–Present)';
  language: 'English' | 'Japanese';
  category: CardCategory[];
  grader: Grader;
  gradeLabel: string;
  gradeNumeric?: number;
  certNumber?: string;
  popHigher?: number;
  popTotal?: number;
  price: number;
  marketAvg: number;
  image: string;
  energyType: EnergyType;
  hp?: number;
  rarity: string;
  illustrator: string;
  description: string;
  highlights: string[];
  isUniqueCert: boolean;
  stock: number;
  featured?: boolean;
  badge?: string;
}

export interface CartItem {
  product: PokemonCardProduct;
  quantity: number;
}
