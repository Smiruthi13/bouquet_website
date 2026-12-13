// Hamper Studio & Dessert Presentation Stand Config (Zero Emojis)
export const HAMPER_CONFIG = {
  // Used inside CakeMaker / CupcakeMaker presentation step
  styles: [
    { id: 'pedestal_stand', name: 'Porcelain Pedestal', desc: 'Sculpted porcelain plate with brushed gold bevel', price: 150 },
    { id: 'tiered_stand', name: 'High-Tea Tiered Stand', desc: 'Multi-tiered porcelain & brass centre spindle', price: 220 },
    { id: 'marble_gold_tray', name: 'Marble & Brass Platter', desc: 'Beveled stone tray with brushed brass side handles', price: 240 },
    { id: 'crystal_pedestal', name: 'Fluted Crystal Stand', desc: 'Faceted vintage glass pedestal stand', price: 260 },
    { id: 'artisan_wood_board', name: 'Olive Wood Board', desc: 'Warm hand-oiled natural hardwood slab', price: 180 },
  ],
  // Used inside standalone Hamper Studio
  boxes: [
    {
      id: 'keepsake_chest',
      name: 'Atelier Keepsake Hamper Box',
      desc: 'Structured linen-wrapped gifting chest with gilded rim & open-display lid',
      shape: 'chest',
      price: 520,
    },
    {
      id: 'woven_basket',
      name: 'Woven Willow Picnic Basket',
      desc: 'Hand-plaited artisanal wicker hamper with cream cotton liner',
      shape: 'basket',
      price: 580,
    },
    {
      id: 'marble_tray_hamper',
      name: 'Gallery Marble & Brass Tray',
      desc: 'Architectural open presentation tray wrapped in sheer ribbon',
      shape: 'tray',
      price: 620,
    },
    {
      id: 'hatbox_round',
      name: 'Parisian Hatbox Vessel',
      desc: 'Cylindrical couture hatbox overflowing with florals & patisserie',
      shape: 'hatbox',
      price: 550,
    },
  ],
  standColors: [
    { id: 'alabaster_white', name: 'Warm Ivory', color: '#F8F5EE', accent: '#DFD4C2' },
    { id: 'rose_marble', name: 'Dusty Blush', color: '#F2DCE1', accent: '#D5A7B2' },
    { id: 'sage_ceramic', name: 'Muted Sage', color: '#D4DFD3', accent: '#98AF97' },
    { id: 'kraft_linen', name: 'Warm Oat', color: '#E3D5BE', accent: '#B89E7A' },
    { id: 'burgundy_velvet', name: 'Atelier Burgundy', color: '#5E2030', accent: '#3B101C' },
  ],
  get boxColors() {
    return this.standColors;
  },
  toppers: [
    'Happy Birthday',
    'Make a Wish',
    'With All My Love',
    'Congratulations',
    'Forever & Always',
    'Best Day Ever',
  ],
  decorations: [
    { id: 'silk_ribbon', name: 'Hand-Dyed Silk Ribbon Bow', ribbon: true, price: 80 },
    { id: 'floral_garnish', name: 'Scattered Rose Petals & Eucalyptus', floral: true, price: 110 },
    { id: 'fairy_lights', name: 'Warm Fairy Light Strand', glow: true, price: 95 },
    { id: 'macaron_accents', name: 'Petite Macaron Trio', treat: true, price: 140 },
    { id: 'message_tag', name: 'Gilded Calligraphy Gift Tag', tag: true, price: 60 },
    { id: 'glass_dome', name: 'Crystal Glass Cloche', cloche: true, price: 220 },
  ],
};

// Curated Treats & Keepsakes for the Standalone Hamper Studio
export const HAMPER_ITEMS_CONFIG = [
  {
    id: 'truffle_box',
    name: 'Belgian Praline Truffles',
    category: 'confection',
    desc: 'Six hand-rolled dark ganache truffles dusted in cocoa',
    price: 380,
  },
  {
    id: 'macaron_tower',
    name: 'Rose & Pistachio Macarons',
    category: 'confection',
    desc: 'Four Parisian almond-meringue shells with buttercream',
    price: 340,
  },
  {
    id: 'chamomile_tin',
    name: 'Botanical Loose-Leaf Tea Tin',
    category: 'beverage',
    desc: 'Aromatic chamomile, dried rosebuds & lavender infusion',
    price: 420,
  },
  {
    id: 'scented_candle',
    name: 'Beeswax Atelier Candle',
    category: 'keepsake',
    desc: 'Amber-glass vessel scented with fig leaf & wild rose',
    price: 490,
  },
  {
    id: 'honey_jar',
    name: 'Wildflower Blossom Honey',
    category: 'pantry',
    desc: 'Small-batch golden meadow honey with wooden dipper',
    price: 320,
  },
  {
    id: 'shortbread_bundle',
    name: 'Lavender Butter Shortbread',
    category: 'pantry',
    desc: 'Six crisp browned-butter biscuits tied with twine',
    price: 290,
  },
];
