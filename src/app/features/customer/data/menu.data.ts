/** A size or pack of a dish, e.g. Half / Full, or 1 pc / 6 pcs. */
export interface Portion {
  id: string;
  label: string;
  price: number;
}

export interface Hotel {
  slug: string;
  name: string;
  tagline: string;
  address: string;
  phone: string;
  gstin: string;
  taxRate: number; // total GST, split equally into CGST + SGST on the bill
  website: string; // public address used inside the QR codes, e.g. https://myhotel.in
  logo: string; // '' or a path like /uploads/x.jpg
  /** Location check: customer hotel ke andar hai ya nahi. off = band, warn = order aata hai par nishan lagta hai, block = order nahi jata */
  geoMode: 'off' | 'warn' | 'block';
  lat: number | null;
  lng: number | null;
  geoRadius: number; // metres
}

export interface Category {
  id: string;
  name: string;
  blurb: string;
  cover: string; // illustration name, or empty to use the first dish picture
  tint: string;
}

export interface Dish {
  id: string;
  name: string;
  desc: string;
  category: string;
  veg: boolean;
  rating: number;
  votes: number;
  minutes: number;
  spicy: 0 | 1 | 2 | 3;
  bestseller?: boolean;
  available: boolean;
  portions: Portion[];
  /** Illustration name (public/images/dishes/<name>.svg), a data: URL for an uploaded photo, or empty for a plain plate. */
  image: string;
}

export interface TableConfig {
  id: number; // server id (0 for guests, who do not see secrets)
  number: number;
  name: string; // optional label such as "Garden 2"
  seats: number;
  token: string; // secret part of the QR link, replace it to retire an old QR
}

export interface HotelData {
  hotel: Hotel;
  categories: Category[];
  dishes: Dish[];
  tables: TableConfig[];
}

export const TINTS = ['#ffe9d2', '#ffe0d6', '#fff2c7', '#f6ecd6', '#fde1dc', '#f4e3d3', '#fff0c2', '#e3f1e0', '#e1edf5', '#efe3f4'];
export const PLATE_IMAGE = 'images/dishes/_plate.svg';


/** Names of the built-in pictures, offered in the dish editor. */
export const ILLUSTRATIONS: string[] = [
  'paneer-tikka', 'chicken-65', 'spring-rolls', 'hara-bhara-kabab', 'crispy-corn', 'paneer-butter-masala', 'dal-makhani',
  'butter-chicken', 'palak-paneer', 'kadai-paneer', 'chicken-biryani', 'veg-biryani', 'jeera-rice', 'butter-naan', 'garlic-naan',
  'tandoori-roti', 'laccha-paratha', 'margherita-pizza', 'farmhouse-pizza', 'hakka-noodles', 'red-sauce-pasta', 'gulab-jamun',
  'rasmalai', 'brownie-sundae', 'gajar-halwa', 'mango-lassi', 'lime-soda', 'cold-coffee', 'masala-chai',
];

export interface PayMethod {
  id: string;
  label: string;
  hint: string;
  icon: string;
}

export const lowestPrice = (dish: Dish): number => Math.min(...dish.portions.map((p) => p.price));
