/**
 * Landing page testimonials.
 *
 * ABHI YE SAMPLE (DUMMY) DATA HAI. Jab tak `TESTIMONIALS_ARE_SAMPLES = true` hai,
 * section par "Sample reviews" label dikhega, taaki visitors ko ye asli na lage.
 * Asli owners / customers ke reviews aur videos aate hi inhe yahan replace karein
 * aur flag ko `false` kar dein.
 *
 * Video ke liye do options:
 *  - videoUrl:  apni MP4 file `public/videos/` me rakhein, e.g. 'videos/sharma-dhaba.mp4'
 *  - youtubeId: YouTube video ka ID, e.g. 'dQw4w9WgXcQ'
 * Dono khaali hon to card par click karne se review ka quote dikhega.
 */
export const TESTIMONIALS_ARE_SAMPLES = true;

export type ReviewerRole = 'owner' | 'manager' | 'customer';

export interface VideoTestimonial {
  name: string;
  role: ReviewerRole;
  hotel: string;
  city: string;
  poster: string;
  duration: string;
  quote: string;
  videoUrl?: string;
  youtubeId?: string;
}

export interface TextReview {
  name: string;
  role: ReviewerRole;
  hotel: string;
  city: string;
  rating: number;
  text: string;
  highlight: string;
}

export const VIDEO_TESTIMONIALS: VideoTestimonial[] = [
  {
    name: 'Rajesh Sharma',
    role: 'owner',
    hotel: 'Sharma Family Dhaba',
    city: 'Haldwani',
    poster: 'images/dishes/tandoori-roti.webp',
    videoUrl: 'videos/sharma-dhaba.mp4',
    duration: '0:10',
    quote: 'During rush hour we used to lose paper slips. Now every table\'s order goes straight to the counter and kitchen screens.',
  },
  {
    name: 'Priya Mehta',
    role: 'owner',
    hotel: 'Brew & Bite Café',
    city: 'Dehradun',
    poster: 'images/dishes/cold-coffee.webp',
    videoUrl: 'videos/brew-bite-cafe.mp4',
    duration: '0:10',
    quote: 'College groups at one table always wanted separate bills. The split bill feature ended that headache completely.',
  },
  {
    name: 'Anil Rawat',
    role: 'manager',
    hotel: 'Hotel Sunrise Residency',
    city: 'Nainital',
    poster: 'images/banners/restaurant-interior.webp',
    videoUrl: 'videos/sunrise-residency.mp4',
    duration: '0:10',
    quote: 'We no longer reprint menus when prices change. Everything is updated from the owner panel in two minutes.',
  },
  {
    name: 'Neha Kapoor',
    role: 'customer',
    hotel: 'Spice Route Kitchen',
    city: 'Delhi',
    poster: 'images/dishes/paneer-butter-masala.webp',
    videoUrl: 'videos/spice-route-guest.mp4',
    duration: '0:10',
    quote: 'I scanned the QR, the menu opened and I ordered. No waiting for a waiter, and the bill came straight to my phone.',
  },
  {
    name: 'Vikram Singh',
    role: 'owner',
    hotel: 'Tandoor Junction',
    city: 'Rudrapur',
    poster: 'images/banners/kitchen-chef.webp',
    videoUrl: 'videos/tandoor-junction.mp4',
    duration: '0:10',
    quote: 'Orders reach the kitchen with a sound alert, so nothing gets missed. My staff run it easily on the Hindi screens.',
  },
];

export const TEXT_REVIEWS: TextReview[] = [
  {
    name: 'Suresh Bisht',
    role: 'owner',
    hotel: 'Pahadi Rasoi',
    city: 'Almora',
    rating: 5,
    highlight: 'Sirf 20 minute me setup',
    text: 'Menu daala, table ke QR print kiye aur usi shaam se orders aane lage. Socha nahi tha itna aasaan hoga.',
  },
  {
    name: 'Meenakshi Joshi',
    role: 'manager',
    hotel: 'The Lake View Hotel',
    city: 'Bhimtal',
    rating: 5,
    highlight: 'No more missed orders',
    text: 'With the live counter board we handle 40 tables comfortably. The stage of every order is clear at a glance.',
  },
  {
    name: 'Arjun Malhotra',
    role: 'customer',
    hotel: 'Brew & Bite Café',
    city: 'Dehradun',
    rating: 4,
    highlight: 'Split bill is brilliant',
    text: 'Five of us ordered separately from our own phones. At the end I tapped "My bill" and paid only for my share.',
  },
  {
    name: 'Harpreet Kaur',
    role: 'owner',
    hotel: 'Punjabi Tadka',
    city: 'Kashipur',
    rating: 5,
    highlight: 'Clear view of daily revenue',
    text: 'The owner dashboard shows daily sales and a comparison with last week. I no longer keep accounts in a register.',
  },
  {
    name: 'Rohit Verma',
    role: 'customer',
    hotel: 'Spice Route Kitchen',
    city: 'Delhi',
    rating: 5,
    highlight: 'No app needed',
    text: 'I did not have to download any app. I scanned with my camera, read the menu and ordered in under a minute.',
  },
  {
    name: 'Deepak Negi',
    role: 'owner',
    hotel: 'Highway Star Dhaba',
    city: 'Kathgodam',
    rating: 4,
    highlight: 'Staff ne jaldi seekh liya',
    text: 'Mera staff zyada padha-likha nahi hai, phir bhi ek din me system seekh gaya. Bade buttons aur Hindi screen bahut kaam aaye.',
  },
];
