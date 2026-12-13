// Petal & Crumb Unified Asset Manifest
// Maps all component identifiers to their respective vector renderers and metadata

import { FLOWERS_CONFIG } from './flowers.config';
import { FOLIAGE_CONFIG } from './foliage.config';
import { WRAPPING_CONFIG, RIBBONS_CONFIG } from './wrapping.config';
import { TOPPINGS_CONFIG, SPONGES_CONFIG, CREAMS_CONFIG, CAKE_STYLES } from './dessert.config';
import { LETTER_PAPERS_CONFIG, WAX_SEALS_CONFIG } from './letterPapers.config';
import { HAMPER_CONFIG } from './hamper.config';
import { OCCASIONS_CONFIG } from './occasions.config';

export const ASSETS_MANIFEST = {
  brand: {
    name: 'Petal & Crumb',
    tagline: 'A little world of thoughtful gifts.',
    studios: ['Petal Studio', 'Crumb Studio', 'Gift Reveal'],
  },
  referenceAssets: {
    photographicLily: '/assets/studio/ref-lily.png',
    photographicMonstera: '/assets/studio/ref-monstera.png',
    watercolourCupcake: '/assets/studio/ref-cupcake.png',
  },
  flowers: {
    count: FLOWERS_CONFIG.length,
    items: FLOWERS_CONFIG.reduce((acc, f) => ({ ...acc, [f.id]: f }), {}),
  },
  foliage: {
    count: FOLIAGE_CONFIG.length,
    items: FOLIAGE_CONFIG.reduce((acc, f) => ({ ...acc, [f.id]: f }), {}),
  },
  wrapping: {
    count: WRAPPING_CONFIG.length,
    items: WRAPPING_CONFIG.reduce((acc, w) => ({ ...acc, [w.id]: w }), {}),
  },
  ribbons: {
    count: RIBBONS_CONFIG.length,
    items: RIBBONS_CONFIG.reduce((acc, r) => ({ ...acc, [r.id]: r }), {}),
  },
  cakeStyles: {
    count: CAKE_STYLES.length,
    items: CAKE_STYLES.reduce((acc, c) => ({ ...acc, [c.id]: c }), {}),
  },
  sponges: {
    count: SPONGES_CONFIG.length,
    items: SPONGES_CONFIG.reduce((acc, s) => ({ ...acc, [s.id]: s }), {}),
  },
  creams: {
    count: CREAMS_CONFIG.length,
    items: CREAMS_CONFIG.reduce((acc, c) => ({ ...acc, [c.id]: c }), {}),
  },
  hamper: {
    count: HAMPER_CONFIG.boxes.length,
    items: HAMPER_CONFIG.boxes.reduce((acc, h) => ({ ...acc, [h.id]: h }), {}),
  },
  toppings: {
    count: TOPPINGS_CONFIG.length,
    items: TOPPINGS_CONFIG.reduce((acc, t) => ({ ...acc, [t.id]: t }), {}),
  },
  letterPapers: {
    count: LETTER_PAPERS_CONFIG.length,
    items: LETTER_PAPERS_CONFIG.reduce((acc, p) => ({ ...acc, [p.id]: p }), {}),
  },
  waxSeals: {
    count: WAX_SEALS_CONFIG.length,
    items: WAX_SEALS_CONFIG.reduce((acc, s) => ({ ...acc, [s.id]: s }), {}),
  },
  occasions: {
    count: OCCASIONS_CONFIG.length,
    items: OCCASIONS_CONFIG.reduce((acc, o) => ({ ...acc, [o.id]: o }), {}),
  },
};

export default ASSETS_MANIFEST;
