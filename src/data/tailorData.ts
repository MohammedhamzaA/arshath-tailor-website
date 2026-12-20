/**
 * Centralized business information, services, and gallery data for ARSHATH TAILOR.
 * Replace contact details, map coordinates, or gallery image URLs here anytime.
 */

export interface TailorService {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  details: string;
  turnaround: string;
  featured?: boolean;
}

export type GalleryCategory = 'All' | 'Suits' | 'Shirts' | 'Trousers' | 'Fabrics' | 'Workshop';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  src: string;
  alt: string;
  aspect: 'portrait' | 'landscape';
}

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
}

export const SHOP_CONFIG = {
  brandName: 'ARSHATH TAILOR',
  tagline: 'Perfect Fit. Perfect Style.',
  subtitle: 'Expert Tailoring, Custom Stitching & Clothing Alterations.',
  /** Shop phone number (displayed to visitors) */
  phoneDisplay: '+91 90433 38234',
  /** Digits only with country code for WhatsApp links (wa.me/<number>) */
  whatsappNumber: '919043338234',
  email: 'hello@arshathtailor.com',
  /** Shop street address */
  addressLine1: '123, Kelambakkam Main Road',
  addressLine2: '',
  cityRegion: 'Chennai, 603103',
  hours: 'Mon – Sat: 9:30 AM – 8:30 PM',
  sundayHours: 'Sunday: By Appointment',
  /** Approximate Kelambakkam area center — refine to your exact building pin anytime */
  mapCenter: {
    lat: 12.7863,
    lng: 80.2204,
  },
  socialLinks: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
  },
} as const;

export function getFullAddress(): string {
  return [SHOP_CONFIG.addressLine1, SHOP_CONFIG.addressLine2, SHOP_CONFIG.cityRegion]
    .filter(Boolean)
    .join(', ');
}

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Hello Arshath Tailor, I would like to enquire about your tailoring services.';
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${text}`;
}

export const HERO_IMAGE = '/src/assets/images/hero_bespoke_tailor_1797790421663.jpg';
export const ABOUT_IMAGE = '/src/assets/images/about_craftsmanship_1797790424530.jpg';

export const SERVICES: TailorService[] = [
  {
    id: 'mens-custom-tailoring',
    number: '01',
    title: "Men's Custom Tailoring",
    shortDesc: 'Two-piece suits, blazers, and formal wear cut from individual patterns.',
    details:
      'Tailored around your exact shoulder slope, posture, and stance with clean canvas structure and neat interior finishing.',
    turnaround: '7–10 business days',
    featured: true,
  },
  {
    id: 'shirt-stitching',
    number: '02',
    title: 'Shirt Stitching',
    shortDesc: 'Formal, casual, and festive shirts stitched with crisp collars and cuffs.',
    details:
      'Balanced sleeve pitch, reinforced buttonholes, and your preferred collar spread across cotton, linen, and blended fabrics.',
    turnaround: '3–5 business days',
  },
  {
    id: 'pant-stitching',
    number: '03',
    title: 'Pant Stitching',
    shortDesc: 'Sharp formal trousers, chinos, and tailored pants with clean drape.',
    details:
      'Custom rise, waist tabs or belt loops, front pleats or flat front, and crisp leg taper designed to sit cleanly over shoes.',
    turnaround: '3–5 business days',
  },
  {
    id: 'clothing-alterations',
    number: '04',
    title: 'Clothing Alterations',
    shortDesc: 'Precision adjustments for jackets, shirts, trousers, and daily garments.',
    details:
      'Hemming, sleeve shortening, waist tapering, and shoulder refinements executed carefully to preserve original garment lines.',
    turnaround: '1–2 business days',
    featured: true,
  },
  {
    id: 'custom-measurements',
    number: '05',
    title: 'Custom Measurements',
    shortDesc: 'Personal in-shop fitting sessions kept on record for effortless reorders.',
    details:
      'Detailed posture-aware measurements covering chest, shoulder, collar, sleeve, waist, seat, and inseam for consistent results.',
    turnaround: 'Same-day consultation',
  },
  {
    id: 'repair-and-resizing',
    number: '06',
    title: 'Repair and Resizing',
    shortDesc: 'Zipper replacement, seam reinforcement, lining repairs, and size updates.',
    details:
      'Restore favorite shirts, trousers, and jackets with closely matched threads, neat darning, new buttons, and clean resizing.',
    turnaround: '1–3 business days',
  },
];

/**
 * Easy-to-replace photo gallery list.
 * To swap an image, simply update its `src` field to any local image path or URL.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-suit',
    title: 'Midnight Black Suit Jacket',
    category: 'Suits',
    caption: 'Structured notch lapel jacket finished with hand-pressed shoulders and crisp white pocket square.',
    src: '/src/assets/images/gallery_mens_suit_1797790425060.jpg',
    alt: 'Tailored black suit jacket on a linen mannequin with subtle gold rim lighting',
    aspect: 'portrait',
  },
  {
    id: 'gal-shirts',
    title: 'Bespoke Cotton Dress Shirts',
    category: 'Shirts',
    caption: 'Pressed ivory and white cotton shirts featuring mother-of-pearl buttons and structured collars.',
    src: '/src/assets/images/gallery_dress_shirts_1797790423336.jpg',
    alt: 'Crisp white and ivory tailored dress shirts hanging along a brushed brass rail',
    aspect: 'landscape',
  },
  {
    id: 'gal-trousers',
    title: 'Charcoal Wool Trousers',
    category: 'Trousers',
    caption: 'Side-tab waist adjuster, deep front crease, and turn-up cuffs measured for exact break.',
    src: '/src/assets/images/gallery_trousers_alterations_1797790425329.jpg',
    alt: 'Finely tailored charcoal wool dress trousers with brass side adjuster and measuring tape',
    aspect: 'portrait',
  },
  {
    id: 'gal-fabrics',
    title: 'Curated Fabrics & Shears',
    category: 'Fabrics',
    caption: 'Suiting wool, ivory cotton shirting, obsidian silk lining, and champagne weave swatches on the cutting slate.',
    src: '/src/assets/images/gallery_fabric_swatches_1797790427618.jpg',
    alt: 'Layered wool, silk, linen, and cotton tailoring fabrics next to antique brass shears and chalk',
    aspect: 'landscape',
  },
  {
    id: 'gal-workshop',
    title: 'Hand-Chalking & Pattern Work',
    category: 'Workshop',
    caption: 'Every garment starts with careful chalk drafting, wooden clapper pressing, and steady hand stitching.',
    src: '/src/assets/images/about_craftsmanship_1797790424530.jpg',
    alt: 'Master tailor hands chalk-marking and hand-stitching dark wool fabric on a wooden table',
    aspect: 'landscape',
  },
  {
    id: 'gal-atelier',
    title: 'The Cutting Table',
    category: 'Workshop',
    caption: 'Final fit inspection on the wooden form beneath warm atelier lighting before garment pickup.',
    src: '/src/assets/images/hero_bespoke_tailor_1797790421663.jpg',
    alt: 'Tailoring workshop interior showing a finished black suit jacket and dark walnut cutting table',
    aspect: 'landscape',
  },
];

export const WHY_CHOOSE_US: WhyChooseItem[] = [
  {
    number: '01',
    title: 'Quality Workmanship',
    description:
      'Straight, durable seams, reinforced stress points, and clean interior finishing on every shirt, trouser, and jacket that leaves our table.',
  },
  {
    number: '02',
    title: 'Perfect Measurements',
    description:
      'Individual fitting notes tailored to your build and posture so garments drape smoothly, feel balanced, and move effortlessly.',
  },
  {
    number: '03',
    title: 'Affordable Pricing',
    description:
      'Transparent, honest rates for both custom stitching and everyday alterations with no hidden extras or surprise charges.',
  },
  {
    number: '04',
    title: 'Customer Satisfaction',
    description:
      'Every order includes a fitting check at pickup, with thoughtful adjustments whenever needed until the fit feels right.',
  },
  {
    number: '05',
    title: 'Professional Service',
    description:
      'Respectful guidance on cloth selection, clear delivery timelines, and prompt updates via phone or WhatsApp.',
  },
];

export const STUDIO_HIGHLIGHTS = [
  { value: '15+ Years', label: 'Dedicated tailoring craft' },
  { value: '100%', label: 'Individually measured fits' },
  { value: '24–72 hrs', label: 'Quick alteration turnaround' },
];
