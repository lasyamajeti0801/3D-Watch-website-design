import { ASSET_MANIFEST } from './assetManifest';

export interface BrandConfig {
  name: string;
  tagline: string;
  subtitle: string;
  seo: {
    title: string;
    description: string;
  };
  colors: {
    obsidian: string;
    carbon: string;
    champagneGold: string;
    antiqueBronze: string;
    warmIvory: string;
    mutedSilver: string;
  };
  developer: {
    credit: string;
    name: string;
    cta: string;
    portfolioUrl: string;
    linkedinUrl: string;
    emailPlaceholder: string;
  };
  concierge: {
    salonLocation: string;
    emailPlaceholder: string;
    phonePlaceholder: string;
    hours: string;
    isDemoMode: boolean;
    demoNotice: string;
  };
  navigation: Array<{
    id: string;
    label: string;
    href: string;
  }>;
}

export const BRAND_CONFIG: BrandConfig = {
  name: 'AUREVON',
  tagline: 'Time. Perfected.',
  subtitle: 'Haute Horlogerie Concept',
  seo: {
    title: 'AUREVON — Time. Perfected. | Immersive Luxury Watch Experience',
    description:
      'Discover an immersive luxury watch concept through cinematic product storytelling, interactive mechanical exploration and refined digital craftsmanship.',
  },
  colors: {
    obsidian: '#050505',
    carbon: '#101010',
    champagneGold: '#D4AF78',
    antiqueBronze: '#A67C52',
    warmIvory: '#F5F0E8',
    mutedSilver: '#9A9894',
  },
  developer: {
    credit: 'Designed & Developed by Majeti Lasya',
    name: 'Majeti Lasya',
    cta: "Interested in an immersive digital experience for your brand? Let's collaborate.",
    portfolioUrl: 'https://www.linkedin.com/in/majetilasya',
    linkedinUrl: 'https://www.linkedin.com/in/majetilasya',
    emailPlaceholder: 'hello@majetilasya.dev',
  },
  concierge: {
    salonLocation: 'Geneva · Paris · Tokyo (Concept Salon)',
    emailPlaceholder: 'concierge@aurevon-concept.example',
    phonePlaceholder: '+41 22 000 00 00 (Demo)',
    hours: 'By Private Appointment',
    isDemoMode: true,
    demoNotice:
      'Portfolio Demonstration Mode — No backend or email dispatch service is connected. Submissions are validated locally and never transmitted.',
  },
  navigation: [
    { id: 'timepiece', label: 'The Timepiece', href: '#timepiece' },
    { id: 'craftsmanship', label: 'Craftsmanship', href: '#craftsmanship' },
    { id: 'movement', label: 'Movement', href: '#movement' },
    { id: 'experience', label: 'Experience', href: '#experience' },
  ],
};

export interface ExplodedComponentAnnotation {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  /** Progress range [start, end] where this annotation highlights (0..1) */
  range: [number, number];
  /** Anchor coordinate (%) on the exploded frame */
  anchor: { x: number; y: number };
  /** Label card side */
  align: 'left' | 'right' | 'top' | 'bottom';
}

export const EXPLODED_ANNOTATIONS: ExplodedComponentAnnotation[] = [
  {
    id: 'crystal',
    number: '01',
    title: 'Domed Crystal',
    subtitle: 'Optical Clarity',
    description:
      'A subtly curved transparent crystal crowns the dial, framing the openworked architecture without visual distortion.',
    range: [0.14, 0.34],
    anchor: { x: 8.5, y: 47 },
    align: 'bottom',
  },
  {
    id: 'bezel',
    number: '02',
    title: 'Rose-Gold-Toned Bezel',
    subtitle: 'Brushed & Beveled Ring',
    description:
      'A stepped metallic bezel ring with warm satin brushing and polished edges that catches ambient light.',
    range: [0.24, 0.46],
    anchor: { x: 16.5, y: 36 },
    align: 'top',
  },
  {
    id: 'dial',
    number: '03',
    title: 'Skeleton Dial & Hands',
    subtitle: 'Openworked Geometry',
    description:
      'An architectural dark dial bridge paired with tapered metallic hands and a crisp perimeter minute track.',
    range: [0.38, 0.62],
    anchor: { x: 33, y: 45 },
    align: 'bottom',
  },
  {
    id: 'movement',
    number: '04',
    title: 'Mechanical Movement',
    subtitle: 'Exposed Gear Train',
    description:
      'Interlocking golden wheels, balance assembly, and sculpted dark bridges arranged in balanced mechanical depth.',
    range: [0.52, 0.78],
    anchor: { x: 48, y: 48 },
    align: 'top',
  },
  {
    id: 'case',
    number: '05',
    title: 'Sculpted Case & Crown',
    subtitle: 'Ergonomic Housing',
    description:
      'A warm rose-gold-toned middle case with integrated lugs, fluted crown, and radially brushed solid caseback.',
    range: [0.68, 0.9],
    anchor: { x: 68.5, y: 45 },
    align: 'top',
  },
  {
    id: 'strap',
    number: '06',
    title: 'Textured Dark Leather Strap',
    subtitle: 'Matching Metallic Buckle',
    description:
      'A deep black alligator-textured leather strap finished with stitched edges and a matching rose-gold-toned pin buckle.',
    range: [0.78, 1.0],
    anchor: { x: 89, y: 52 },
    align: 'bottom',
  },
];

export const VIDEO_GALLERY_ITEMS = [
  {
    id: 'clip1',
    index: '01',
    title: 'Nocturnal Emergence',
    subtitle: 'Light & Shadow Study',
    description:
      'A dramatic lighting study revealing the rose-gold-toned bezel, openworked skeleton dial, and dark pedestal reflections out of pure obsidian.',
    src: ASSET_MANIFEST.videos.clip1Loop,
    poster: ASSET_MANIFEST.images.k2,
    durationHint: 'Sequence I',
  },
  {
    id: 'clip2',
    index: '02',
    title: 'Architectural Elevation',
    subtitle: 'Form & Poise',
    description:
      'The assembled timepiece rises smoothly above a dark veined stone plinth, turning to showcase its balanced proportions and mechanical depth.',
    src: ASSET_MANIFEST.videos.clip2Loop,
    poster: ASSET_MANIFEST.images.k2,
    durationHint: 'Sequence II',
  },
  {
    id: 'clip3',
    index: '03',
    title: 'Mechanical Deconstruction',
    subtitle: 'Exploded Choreography',
    description:
      'Every visible layer — from curved crystal and skeleton bridge to gear train, sculpted case, and leather strap — separates in suspended harmony.',
    src: ASSET_MANIFEST.videos.clip3Loop,
    poster: ASSET_MANIFEST.images.k3,
    durationHint: 'Sequence III',
  },
] as const;

export const INTERACTIVE_HOTSPOTS = [
  {
    id: 'hotspot-bezel',
    label: 'Rose-Gold-Toned Bezel',
    x: 42,
    y: 26,
    summary: 'Warm metallic finish with brushed bevels and crisp specular highlights.',
    detail:
      'The circular bezel frames the dial aperture with a finely stepped inner rim that channels light across the openworked bridges.',
  },
  {
    id: 'hotspot-dial',
    label: 'Skeleton Dial Architecture',
    x: 50,
    y: 44,
    summary: 'Dark pierced dial plate exposing golden gear wheels underneath.',
    detail:
      'Openworked apertures reveal overlapping golden wheels, ruby-toned pivot points, and faceted hour-and-minute hands.',
  },
  {
    id: 'hotspot-balance',
    label: 'Lower Balance Assembly',
    x: 48,
    y: 62,
    summary: 'Suspended lower wheel assembly anchored by a three-arm bridge.',
    detail:
      'Positioned at the six o’clock axis, the circular openworked cage creates visual symmetry beneath the central hand stack.',
  },
  {
    id: 'hotspot-crown',
    label: 'Fluted Winding Crown',
    x: 61,
    y: 49,
    summary: 'Tactile knurled crown matching the rose-gold-toned case.',
    detail:
      'Set cleanly between curved lugs, the fluted crown echoes the warm brushed metallic texture of the watch case.',
  },
  {
    id: 'hotspot-strap',
    label: 'Dark Textured Leather Strap',
    x: 43,
    y: 78,
    summary: 'Deep matte-black patterned leather with tonal stitching.',
    detail:
      'Supple dark leather tapers from the sculpted lugs to a matching rose-gold-toned pin buckle for balanced wrist presence.',
  },
] as const;
