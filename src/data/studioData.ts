export type GalleryCategory = 'All' | 'Events' | 'Candid' | 'Portraits';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  image: string;
  aspectClass: string;
  objectPosition?: string;
  filterClass?: string;
  location: string;
  year: string;
  exif: string;
  story: string;
}

export interface PrintService {
  id: string;
  title: string;
  serviceOption: string;
  tagline: string;
  description: string;
  finishLine: string;
  sizes: string;
  mockupType: 'frame' | 'mug' | 'pillow' | 'acrylic';
  image: string;
}

export const STUDIO_CONTACT = {
  brand: 'Finix Photography',
  leadName: 'Akish',
  phoneDisplay: '+91 9047332176',
  phoneHref: 'tel:+919047332176',
  whatsappNumber: '919047332176',
  studioInstagramHandle: '@Finix.photography',
  studioInstagramUrl: 'https://www.instagram.com/finix.photography/',
  photographerInstagramHandle: '@_heart_hack.er_',
  photographerInstagramUrl: 'https://www.instagram.com/_heart_hack.er_/',
};

export const HERO_IMAGE = '/src/assets/images/finix_hero_event_1798432920083.jpg';
export const AKISH_PORTRAIT = '/src/assets/images/finix_akish_portrait_1798432919890.jpeg';
export const FRAME_PRODUCT_IMAGE = '/src/assets/images/finix_print_frame_1798432921043.jpg';

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'golden-vows',
    title: 'Candlelit Toast',
    category: 'Events',
    image: '/src/assets/images/finix_hero_event_1798432920083.jpg',
    aspectClass: 'aspect-[16/10]',
    objectPosition: 'center center',
    location: 'Evening Reception',
    year: '2026',
    exif: '35mm · f/1.4 · 1/200s · ISO 1600',
    story: 'A burst of unscripted joy beneath a curtain of warm tungsten lights during the couple’s first toast.',
  },
  {
    id: 'unscripted-laughter',
    title: 'Unscripted Evening',
    category: 'Candid',
    image: '/src/assets/images/finix_gallery_candid_1798432919974.jpg',
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'center top',
    location: 'Intimate Dinner',
    year: '2026',
    exif: '50mm · f/1.8 · 1/160s · ISO 2000',
    story: 'Real conversations, overlapping laughter, and zero posed glances captured quietly from across the table.',
  },
  {
    id: 'rembrandt-silk',
    title: 'Quiet Poise',
    category: 'Portraits',
    image: '/src/assets/images/finix_gallery_portrait_1798432921391.jpg',
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'center top',
    location: 'Editorial Studio',
    year: '2026',
    exif: '85mm · f/2.0 · 1/250s · ISO 200',
    story: 'Single-source directional lighting carving soft texture and calm elegance against an obsidian backdrop.',
  },
  {
    id: 'grand-hall-beams',
    title: 'Amber Beams',
    category: 'Events',
    image: '/src/assets/images/finix_gallery_event_1798432921386.jpg',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'center center',
    location: 'Grand Gala',
    year: '2026',
    exif: '24mm · f/2.8 · 1/125s · ISO 3200',
    story: 'Volumetric spotlights sweeping through architectural haze over a packed celebration hall.',
  },
  {
    id: 'monochrome-frame',
    title: 'Silver Echoes',
    category: 'Candid',
    image: '/src/assets/images/finix_hero_event_1798432920083.jpg',
    aspectClass: 'aspect-[4/3]',
    objectPosition: '52% 45%',
    filterClass: 'grayscale contrast-125 brightness-95',
    location: 'Reception Story',
    year: '2026',
    exif: '35mm · f/1.4 · 1/250s · ISO 1250',
    story: 'Distilled to pure light, shadow, and expression—a classic silver-toned frame from the heart of the night.',
  },
  {
    id: 'warm-rim-study',
    title: 'Behind the Lens',
    category: 'Portraits',
    image: '/src/assets/images/BIBI7660.jpg',
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'center 20%',
    location: 'Studio Portrait',
    year: '2026',
    exif: '50mm · f/2.2 · 1/200s · ISO 400',
    story: 'Low-key rim illumination celebrating the quiet craft and focus behind every single shutter click.',
  },
];

export const PRINT_SERVICES: PrintService[] = [
  {
    id: 'photo-frames',
    title: 'Photo Frame Works',
    serviceOption: 'Photo Frame',
    tagline: 'Custom sizing · Wooden & matte museum finishes',
    description:
      'Hand-finished archival frames built to honor your favorite photographs with crisp borders, anti-glare glass, and gallery-grade durability.',
    finishLine: 'Solid Walnut · Matte Black · Archival Mat',
    sizes: '8×10 · 12×18 · 16×24 · Custom',
    mockupType: 'frame',
    image: '/src/assets/images/finix_print_frame_1798432921043.jpg',
  },
  {
    id: 'mug-printing',
    title: 'Mug Printing',
    serviceOption: 'Mug Print',
    tagline: 'Vibrant · Dishwasher-safe ceramic mugs',
    description:
      'High-definition heat-infused prints wrapped cleanly around glossy ceramic mugs—crafted for thoughtful gifts and lasting daily keepsakes.',
    finishLine: '11oz Ceramic · Fade-Resistant · Gloss Coat',
    sizes: 'Classic White · Black Rim · Magic Heat',
    mockupType: 'mug',
    image: '/src/assets/images/finix_gallery_candid_1798432919974.jpg',
  },
  {
    id: 'pillow-printing',
    title: 'Pillow Printing',
    serviceOption: 'Pillow Print',
    tagline: 'Plush · Fade-resistant custom photo cushions',
    description:
      'Soft, breathable woven cushions printed with rich, washable dyes so cherished family and couple portraits feel right at home.',
    finishLine: 'Velvet Suede · Hidden Zip · Soft Core',
    sizes: '12×12 · 16×16 · Custom Heart & Square',
    mockupType: 'pillow',
    image: '/src/assets/images/finix_hero_event_1798432920083.jpg',
  },
  {
    id: 'acrylic-prints',
    title: 'Acrylic Glass Printing',
    serviceOption: 'Acrylic Print',
    tagline: 'Ultra-glossy · Frameless floating wall prints',
    description:
      'Edge-to-edge optical acrylic mounts with brushed stainless standoffs that create luminous color depth and a striking modern wall presence.',
    finishLine: '5mm Optical Acrylic · Standoff Mounts',
    sizes: '12×18 · 18×24 · 24×36 · Panoramic',
    mockupType: 'acrylic',
    image: '/src/assets/images/finix_gallery_event_1798432921386.jpg',
  },
];

export const SERVICE_OPTIONS = [
  'Event Shoot',
  'Candid Photography',
  'Photo Frame',
  'Mug Print',
  'Pillow Print',
  'Acrylic Print',
];

export const MARQUEE_ITEMS = [
  'EVENT SHOOTS',
  'CANDID PHOTOGRAPHY',
  'PHOTO FRAMES',
  'MUG PRINTING',
  'PILLOW PRINTING',
  'ACRYLIC GLASS PRINTS',
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Additional Works', href: '#additional-works' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];
