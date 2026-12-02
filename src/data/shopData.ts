export interface PhoneLine {
  id: string;
  raw: string;
  display: string;
  whatsappDigits: string;
  telHref: string;
  label: string;
}

export interface BarberService {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  description: string;
  price: string | null;
  duration: string | null;
  category: 'Studio' | 'Mobile & Studio';
}

export type GalleryCategory = 'All' | 'Studio Cuts' | 'Mobile Sessions' | 'Tools & Care';

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  context: string;
  aspectClass: string;
  featured?: boolean;
}

export const SHOP_CONFIG = {
  brandName: 'Wavy Barber Shop',
  shortName: 'wavy',
  instagramHandle: '@wavy_barber_shop',
  instagramUrl: 'https://www.instagram.com/wavy_barber_shop/',
  ownerHandle: '@moead_mbrk',
  ownerUrl: 'https://www.instagram.com/moead_mbrk/',
  categoryLabel: 'Artiste · Hairstyle · Haircut · Haircare',
  followerSummary: '1,612 followers on Instagram',
  logoSrc: '/assets/aistudio/image_f0da4bd6.png',
  heroSrc: '/assets/aistudio/image_81d47d11.png',
  aboutSrc: '/assets/aistudio/image_45f5d5f3.png',
  aboutDetailSrc: '/assets/aistudio/image_3cf0b2a0.png',
  // Editable business details (not listed on the provided social screenshot)
  facebookUrl: null as string | null,
  addressPlaceholder: 'Studio address available upon booking — contact us via phone or Instagram DM',
  googleMapsUrl: null as string | null,
  openingHoursPlaceholder: 'Flexible hours by appointment — message or call to confirm your slot',
  phones: [
    {
      id: 'primary',
      raw: '0791056044',
      display: '0791 05 60 44',
      whatsappDigits: '213791056044',
      telHref: 'tel:+213791056044',
      label: 'Line 01',
    },
    {
      id: 'secondary',
      raw: '0663864751',
      display: '0663 86 47 51',
      whatsappDigits: '213663864751',
      telHref: 'tel:+213663864751',
      label: 'Line 02',
    },
  ] satisfies PhoneLine[],
} as const;

export const BARBER_SERVICES: BarberService[] = [
  {
    id: 'haircut',
    number: '01',
    name: "Men's Haircut",
    subtitle: 'Taper · Fade · Scissor Work',
    description:
      'Precision clipper and scissor tailoring designed around your head shape, hairline, and natural growth pattern.',
    price: null,
    duration: null,
    category: 'Mobile & Studio',
  },
  {
    id: 'hairstyle',
    number: '02',
    name: 'Hairstyling & Finishing',
    subtitle: 'Texture · Volume · Shaping',
    description:
      'Controlled blow-dry styling and matte or natural-shine finishing tailored to keep your silhouette sharp all day.',
    price: null,
    duration: null,
    category: 'Mobile & Studio',
  },
  {
    id: 'haircare',
    number: '03',
    name: 'Haircare Treatment',
    subtitle: 'Conditioning Mist · Scalp Care',
    description:
      'Hydrating tonic mist and haircare conditioning performed with sanitized professional tools and fresh black-glove hygiene.',
    price: null,
    duration: null,
    category: 'Mobile & Studio',
  },
  {
    id: 'kids-haircut',
    number: '04',
    name: "Kids' Haircut",
    subtitle: 'Coiffure pour enfants',
    description:
      'Clean, comfortable haircuts for children with attentive pacing and neat finishing around the neckline and ears.',
    price: null,
    duration: null,
    category: 'Mobile & Studio',
  },
  {
    id: 'home-service',
    number: '05',
    name: 'At-Home Barber Service',
    subtitle: 'Déplacement à domicile',
    description:
      'Full Wavy Barber Shop studio kit brought directly to your home or preferred location for private one-on-one grooming.',
    price: null,
    duration: null,
    category: 'Mobile & Studio',
  },
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Studio Cuts',
  'Mobile Sessions',
  'Tools & Care',
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'studio-taper-finish',
    src: '/assets/aistudio/image_c8cf52ec.png',
    alt: 'Fresh layered taper fade haircut in the Wavy Barber Shop studio with conditioning mist spray',
    title: 'Layered Taper & Texture Mist',
    category: 'Studio Cuts',
    context: 'Studio finish with RedOne mist and open WAHL Professional kit',
    aspectClass: 'md:col-span-2 md:row-span-2',
    featured: true,
  },
  {
    id: 'coastal-sunset-session',
    src: '/assets/aistudio/image_45f5d5f3.png',
    alt: 'Barber @moead_mbrk cutting hair outdoors at sunset during a mobile Wavy Barber Shop session',
    title: 'Golden Hour Mobile Cut',
    category: 'Mobile Sessions',
    context: 'On-location scissor & comb shaping at sunset',
    aspectClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'wahl-case-arrival',
    src: '/assets/aistudio/image_81d47d11.png',
    alt: 'Wavy Barber Shop barber carrying black and gold WAHL Professional case by the coast',
    title: 'Mobile Kit & WAHL Case',
    category: 'Mobile Sessions',
    context: 'Déplacement à domicile — full portable studio setup',
    aspectClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'clipper-sanitizing-dusk',
    src: '/assets/aistudio/image_3cf0b2a0.png',
    alt: 'Close-up of black-gloved hands spraying golden haircare tonic onto clippers against the evening sky',
    title: 'Precision Prep & Tonic Spray',
    category: 'Tools & Care',
    context: 'Black-glove hygiene and clipper maintenance before the cut',
    aspectClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'studio-clipper-prep',
    src: '/assets/aistudio/image_c663a933.png',
    alt: 'Barber @moead_mbrk preparing clippers with golden conditioning spray in Wavy Barber Shop uniform',
    title: 'Studio Tool Conditioning',
    category: 'Tools & Care',
    context: 'In-shop preparation ahead of haircut result finishing',
    aspectClass: 'md:col-span-1 md:row-span-1',
  },
];

export const PREFERRED_TIME_SLOTS = [
  '10:00',
  '11:00',
  '12:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
  '18:00',
  '19:00',
  '20:00',
];
