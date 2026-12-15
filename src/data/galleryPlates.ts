export type GalleryCategory = 'All' | 'Buildings' | 'Nature' | 'Still Life';

export type FilmFilterId = 'original' | 'bw' | 'warm' | 'cool';

export type LayoutMode = 'featured' | 'uniform';

export interface GalleryPlate {
  id: string;
  plateNumber: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  location: string;
  year: string;
  photographer: string;
  camera: string;
  lens: string;
  exposure: string;
  caption: string;
  src: string;
  alt: string;
  aspectRatio: '16:9' | '4:3' | '3:4';
}

export interface FilmFilterPreset {
  id: FilmFilterId;
  label: string;
  cssFilter: string;
  note: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Buildings',
  'Nature',
  'Still Life',
];

export const FILM_FILTERS: FilmFilterPreset[] = [
  {
    id: 'original',
    label: 'Original',
    cssFilter: 'none',
    note: 'True natural colors',
  },
  {
    id: 'bw',
    label: 'Black & White',
    cssFilter: 'grayscale(100%) contrast(116%) brightness(102%)',
    note: 'Classic black and white look',
  },
  {
    id: 'warm',
    label: 'Warm',
    cssFilter: 'sepia(24%) saturate(114%) contrast(104%)',
    note: 'Soft golden sunlight feel',
  },
  {
    id: 'cool',
    label: 'Cool',
    cssFilter: 'saturate(72%) contrast(106%) brightness(98%)',
    note: 'Calm muted slate tones',
  },
];

export const GALLERY_PLATES: GalleryPlate[] = [
  {
    id: 'brutalist-atrium',
    plateNumber: '01',
    title: 'Sunlight in the Concrete Hall',
    category: 'Buildings',
    location: 'Basel, Switzerland',
    year: '2026',
    photographer: 'Henrik Lindqvist',
    camera: 'Leica M11',
    lens: '28mm f/1.4',
    exposure: 'f/8 · 1/250s · ISO 64',
    caption:
      'Bright afternoon light cuts across tall concrete walls and pale stone floors.',
    src: '/src/assets/images/gallery_brutalist_arch_1797305827642.jpg',
    alt: 'Large concrete museum hall lit by bright diagonal afternoon sunlight',
    aspectRatio: '16:9',
  },
  {
    id: 'ceramic-lunaria',
    plateNumber: '03',
    title: 'Clay Pots by the Window',
    category: 'Still Life',
    location: 'Kyoto, Japan',
    year: '2026',
    photographer: 'Sora Takahashi',
    camera: 'Hasselblad X2D',
    lens: '55mm f/2.5',
    exposure: 'f/4 · 1/60s · ISO 100',
    caption:
      'Three handmade clay pots and a dried branch resting on a stone block in soft window light.',
    src: '/src/assets/images/gallery_ceramic_still_1797305826939.jpg',
    alt: 'Three handmade clay pots with a dried plant stem on a stone block',
    aspectRatio: '3:4',
  },
  {
    id: 'basalt-fjord',
    plateNumber: '02',
    title: 'Quiet Sea Cliffs at Dawn',
    category: 'Nature',
    location: 'Lofoten, Norway',
    year: '2025',
    photographer: 'Maren Solberg',
    camera: 'Hasselblad 907X',
    lens: '38mm f/2.5',
    exposure: 'f/11 · 1/15s · ISO 64',
    caption:
      'Early morning mist drifts beside dark rocky cliffs and calm blue water.',
    src: '/src/assets/images/gallery_nordic_fjord_1797305829100.jpg',
    alt: 'Dark rocky sea cliffs above calm water with soft morning mist',
    aspectRatio: '4:3',
  },
  {
    id: 'conservatory-palms',
    plateNumber: '06',
    title: 'Palms in the Glass House',
    category: 'Still Life',
    location: 'London, UK',
    year: '2025',
    photographer: 'Clara Vance',
    camera: 'Leica MP',
    lens: '35mm f/2',
    exposure: 'f/5.6 · 1/125s · ISO 400',
    caption:
      'Warm mist on tall glass windows softens the shapes of dark iron frames and palm leaves.',
    src: '/src/assets/images/gallery_glass_botanical_1797305828447.jpg',
    alt: 'Old iron and glass plant house filled with green palm trees behind misty glass',
    aspectRatio: '4:3',
  },
  {
    id: 'helical-skylight',
    plateNumber: '05',
    title: 'White Spiral Stairs and Skylight',
    category: 'Buildings',
    location: 'Porto, Portugal',
    year: '2026',
    photographer: 'Henrik Lindqvist',
    camera: 'Leica M11 Monochrom',
    lens: '35mm f/2',
    exposure: 'f/5.6 · 1/500s · ISO 125',
    caption:
      'Smooth curved white stairs winding upward toward a bright oval roof window.',
    src: '/src/assets/images/gallery_spiral_stair_1797305828865.jpg',
    alt: 'Black and white view looking up a curved white staircase under an oval skylight',
    aspectRatio: '3:4',
  },
  {
    id: 'ochre-ridge',
    plateNumber: '04',
    title: 'Golden Sand Dunes at Sunset',
    category: 'Nature',
    location: 'Sossusvlei, Namibia',
    year: '2025',
    photographer: 'Maren Solberg',
    camera: 'Phase One IQ4',
    lens: '80mm f/2.8',
    exposure: 'f/11 · 1/160s · ISO 50',
    caption:
      'A sharp curving sand ridge divides warm evening sun from deep cool shade.',
    src: '/src/assets/images/gallery_desert_dunes_1797305827837.jpg',
    alt: 'Rolling desert sand dunes at sunset with a sharp curved ridge between light and shadow',
    aspectRatio: '16:9',
  },
];
