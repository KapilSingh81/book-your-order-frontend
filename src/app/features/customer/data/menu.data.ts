/** A size or pack of a dish, e.g. Half / Full, or 1 pc / 6 pcs. */
export interface Portion {
  id: string;
  label: string;
  price: number;
}

export interface HotelTheme {
  primary: string;
  primaryDark: string;
  accent: string;
  accentDark: string;
  paper: string;
  danger: string;
  success: string;
}

export interface PortalStep {
  icon: string;
  title: string;
  text: string;
}

export interface PortalContent {
  welcomeTitle: string;
  heroTitle: string;
  heroHighlight: string;
  heroSubtitle: string;
  heroCtaText: string;
  heroSecondaryCtaText: string;
  categoriesTitle: string;
  categoriesSubtitle: string;
  popularTitle: string;
  popularSubtitle: string;
  howTitle: string;
  howSteps: PortalStep[];
  ctaTitle: string;
  ctaSubtitle: string;
  ctaButtonText: string;
  footerBrand: string;
  footerDesc: string;
  footerNote: string;
  billFooterNote: string;
  openingHours: string;
}

export interface OrderStage {
  id: number;
  key: string;
  label: string;
  hint: string;
  icon: string;
  color: string;
  sort_order: number;
  is_initial: boolean;
  is_terminal: boolean;
  customer_editable: boolean;
  is_active: boolean;
}

export interface HotelSettings {
  customerPay: boolean;
  requireQr: boolean;
  customerEdit: boolean;
  customerCancel: boolean;
  customerTableSwitch: boolean;
  defaultLang: 'en' | 'hi';
}

export const DEFAULT_THEME: HotelTheme = {
  primary: '#0c3530',
  primaryDark: '#072622',
  accent: '#ffbf3c',
  accentDark: '#f5a300',
  paper: '#f5f7f3',
  danger: '#e5384f',
  success: '#1f9d55',
};

export const DEFAULT_STEPS: PortalStep[] = [
  { icon: 'fa-qrcode', title: 'Scan the QR on your table', text: 'Open your phone camera and point it at the code. The menu for this hotel opens in the browser.' },
  { icon: 'fa-utensils', title: 'Pick your dishes', text: 'Browse by category, filter vegetarian dishes and add what you like with the prices in front of you.' },
  { icon: 'fa-bell-concierge', title: 'Send the order', text: 'The counter is notified straight away with your table number and the kitchen starts cooking.' },
  { icon: 'fa-receipt', title: 'Eat, then pay', text: 'Order more any time on the same bill. When you are done, pay by UPI, card or cash and get the bill.' },
];

export const DEFAULT_CONTENT: PortalContent = {
  welcomeTitle: 'Welcome to',
  heroTitle: 'Order from your table.',
  heroHighlight: 'We bring it over.',
  heroSubtitle: 'Pick your dishes from the menu, send the order to the counter and track it until it reaches you. Pay when you are done.',
  heroCtaText: 'View the menu',
  heroSecondaryCtaText: 'How it works',
  categoriesTitle: 'What are you in the mood for?',
  categoriesSubtitle: 'Pick a category and jump straight to those dishes.',
  popularTitle: 'Most ordered at this hotel',
  popularSubtitle: 'The dishes guests add again and again.',
  howTitle: 'From scan to bill in four steps',
  howSteps: DEFAULT_STEPS,
  ctaTitle: 'Ready when you are.',
  ctaSubtitle: 'Start with a drink while you decide.',
  ctaButtonText: 'Open the menu',
  footerBrand: '',
  footerDesc: 'Scan the QR on your table, pick your dishes and order. The counter gets it instantly and the kitchen starts cooking.',
  footerNote: '',
  billFooterNote: 'Thank you for dining with us.',
  openingHours: '',
};

export const DEFAULT_STAGES: OrderStage[] = [
  { id: 1, key: 'placed', label: 'Order sent', hint: 'The kitchen has your order', icon: 'fa-paper-plane', color: 'neutral', sort_order: 0, is_initial: true, is_terminal: false, customer_editable: true, is_active: true },
  { id: 2, key: 'preparing', label: 'Preparing', hint: 'The kitchen is cooking your food', icon: 'fa-fire-burner', color: 'amber', sort_order: 1, is_initial: false, is_terminal: false, customer_editable: false, is_active: true },
  { id: 3, key: 'shipped', label: 'Ready', hint: 'Your order is ready and coming to your table', icon: 'fa-bell-concierge', color: 'sky', sort_order: 2, is_initial: false, is_terminal: false, customer_editable: false, is_active: true },
  { id: 4, key: 'served', label: 'Served', hint: 'Enjoy your meal', icon: 'fa-utensils', color: 'emerald', sort_order: 3, is_initial: false, is_terminal: true, customer_editable: false, is_active: true },
];

export interface Hotel {
  slug: string;
  name: string;
  ownerName: string;
  city: string;
  tagline: string;
  address: string;
  phone: string;
  whatsappNumber: string;
  whatsappNotifyEnabled: boolean;
  gstin: string;
  taxRate: number;
  taxLabel: string;
  splitTax: boolean;
  serviceChargeRate: number;
  currencyCode: string;
  currencySymbol: string;
  defaultLang: 'en' | 'hi';
  website: string;
  logo: string;
  coverImage: string;
  geoMode: 'off' | 'warn' | 'block';
  lat: number | null;
  lng: number | null;
  geoRadius: number;
  requireQrToken: boolean;
  allowCustomerPay: boolean;
  allowCustomerEdit: boolean;
  allowCustomerCancel: boolean;
  allowCustomerTableSwitch: boolean;
  googleRating: number;
  theme: HotelTheme;
  content: PortalContent;
}

export interface Category {
  id: string;
  name: string;
  blurb: string;
  cover: string;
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
  image: string;
}

export interface TableConfig {
  id: number;
  number: number;
  name: string;
  seats: number;
  token: string;
}

export interface HotelData {
  hotel: Hotel;
  categories: Category[];
  dishes: Dish[];
  tables: TableConfig[];
}

export const TINTS = ['#ffe9d2', '#ffe0d6', '#fff2c7', '#f6ecd6', '#fde1dc', '#f4e3d3', '#fff0c2', '#e3f1e0', '#e1edf5', '#efe3f4'];
export const PLATE_IMAGE = 'images/dishes/no-photo.svg';

export const ILLUSTRATIONS: string[] = [
  'paneer-tikka', 'chicken-65', 'spring-rolls', 'hara-bhara-kabab', 'crispy-corn', 'paneer-butter-masala', 'dal-makhani',
  'butter-chicken', 'palak-paneer', 'kadai-paneer', 'chicken-biryani', 'veg-biryani', 'jeera-rice', 'butter-naan', 'garlic-naan',
  'tandoori-roti', 'laccha-paratha', 'margherita-pizza', 'farmhouse-pizza', 'hakka-noodles', 'red-sauce-pasta', 'gulab-jamun',
  'rasmalai', 'brownie-sundae', 'gajar-halwa', 'mango-lassi', 'lime-soda', 'cold-coffee', 'masala-chai',
];

export interface PayMethod {
  pk_method_id?: number;
  id: string;
  label: string;
  hint: string;
  icon: string;
  sort_order?: number;
  status?: boolean;
}

export const lowestPrice = (dish: Dish): number => Math.min(...dish.portions.map((p) => p.price));
