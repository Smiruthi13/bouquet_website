// Cake styles, sizes, sponges, cream fillings/frostings, toppings & cupcake configs (Zero Emojis)

export const CAKE_STYLES = [
  {
    id: 'round',
    name: 'Classic Round',
    desc: 'Timeless cylindrical patisserie silhouette with clean edges',
    shape: 'round',
    basePrice: 850,
  },
  {
    id: 'heart',
    name: 'Heart-Shaped',
    desc: 'Romantic contoured heart silhouette with scalloped piping',
    shape: 'heart',
    basePrice: 980,
  },
  {
    id: 'bento',
    name: 'Petite Bento',
    desc: 'Minimalist 4-inch atelier cake framed on a kraft liner sheet',
    shape: 'bento',
    basePrice: 650,
  },
  {
    id: 'vintage',
    name: 'Lambeth Vintage',
    desc: 'Intricate piped swags, Victorian shell ruffles & pearl borders',
    shape: 'vintage',
    basePrice: 1250,
  },
  {
    id: 'minimal',
    name: 'Atelier Drip',
    desc: 'Architectural tall tier finished with glossy artisan ganache drip',
    shape: 'minimal',
    basePrice: 1050,
  },
  {
    id: 'tiered',
    name: 'Grand Two-Tier',
    desc: 'Celebration centrepiece with stacked double sponge tiers',
    shape: 'tiered',
    basePrice: 1650,
  },
];

export const CAKE_SIZES = [
  { id: 'petite_4', name: '4" Petite (Serves 2–4)', multiplier: 0.85 },
  { id: 'classic_6', name: '6" Classic (Serves 6–8)', multiplier: 1.0 },
  { id: 'grand_8', name: '8" Grand (Serves 12–14)', multiplier: 1.35 },
];

export const SPONGES_CONFIG = [
  { id: 'chocolate', name: 'Belgian Chocolate', color: '#3E2116', crumb: '#563022', flavorNote: '70% single-origin dark cocoa sponge', premiumPrice: 0 },
  { id: 'vanilla', name: 'Madagascar Vanilla', color: '#F0DF9F', crumb: '#F9EDC0', flavorNote: 'Warm bean-flecked butter crumb', premiumPrice: 0 },
  { id: 'red_velvet', name: 'Classic Red Velvet', color: '#8A1C24', crumb: '#AD2732', flavorNote: 'Velvety cocoa & buttermilk crumb', premiumPrice: 80 },
  { id: 'strawberry', name: 'Wild Strawberry', color: '#DF7388', crumb: '#F29BAE', flavorNote: 'Berry compote folded batter', premiumPrice: 70 },
  { id: 'butterscotch', name: 'Toffee Butterscotch', color: '#C1823A', crumb: '#D89B54', flavorNote: 'Brown-butter caramel sponge', premiumPrice: 60 },
  { id: 'coffee', name: 'Espresso Hazelnut', color: '#5A3D28', crumb: '#725036', flavorNote: 'Slow-roasted espresso infusion', premiumPrice: 90 },
  { id: 'black_forest', name: 'Black Forest Kirsch', color: '#2F1711', crumb: '#412018', flavorNote: 'Cherry-soaked cocoa sponge', premiumPrice: 110 },
];

export const CREAMS_CONFIG = [
  { id: 'vanilla_buttercream', name: 'Swiss Vanilla Buttercream', color: '#FAF2E1', border: '#E4D6BE', sheen: 'creamy', premiumPrice: 0 },
  { id: 'strawberry_cream', name: 'Strawberry Chantilly', color: '#F7CFD9', border: '#E0AEBC', sheen: 'whipped', premiumPrice: 50 },
  { id: 'whipped_cream', name: 'Ivory Cloud Cream', color: '#FFFFFF', border: '#E5DFD5', sheen: 'airy', premiumPrice: 0 },
  { id: 'chocolate_ganache', name: 'Dark Chocolate Ganache', color: '#3A2118', border: '#24120C', sheen: 'glossy', premiumPrice: 100 },
  { id: 'white_chocolate', name: 'White Chocolate Silk', color: '#F5EAD4', border: '#DCCCB0', sheen: 'velvety', premiumPrice: 80 },
  { id: 'coffee_cream', name: 'Mocha Praline Cream', color: '#BFA187', border: '#9D7F66', sheen: 'creamy', premiumPrice: 70 },
  { id: 'lotus_biscoff', name: 'Caramel Biscoff Whip', color: '#D39A6A', border: '#AE7648', sheen: 'caramelized', premiumPrice: 120 },
  { id: 'pistachio_sage', name: 'Pistachio Sage Silk', color: '#B8C8B4', border: '#93A68E', sheen: 'velvety', premiumPrice: 110 },
];

export const TOPPINGS_CONFIG = [
  { id: 'strawberries', name: 'Fresh Strawberries', color: '#D63242', zone: 'top', price: 90 },
  { id: 'cherries', name: 'Ripe Cherries', color: '#9D1226', zone: 'border', price: 85 },
  { id: 'blueberries', name: 'Wild Blueberries', color: '#31395E', zone: 'scatter', price: 80 },
  { id: 'chocolate_chips', name: 'Dark Cocoa Drops', color: '#2B1810', zone: 'scatter', price: 65 },
  { id: 'chocolate_shavings', name: 'Couverture Curls', color: '#4B281B', zone: 'border', price: 85 },
  { id: 'sprinkles', name: 'Pastel Confetti', color: '#D9648B', zone: 'sides', price: 50 },
  { id: 'macarons', name: 'French Macarons', color: '#E29578', zone: 'top', price: 140 },
  { id: 'edible_flowers', name: 'Pressed Pansies', color: '#9B72BE', zone: 'top', price: 110 },
  { id: 'oreo_pieces', name: 'Cocoa Biscuit Crumbs', color: '#262423', zone: 'border', price: 70 },
  { id: 'chocolate_drizzle', name: 'Artisan Ganache Drip', color: '#4D2B1E', zone: 'drip', price: 95 },
  { id: 'decorative_pearls', name: 'Sugar Dragee Pearls', color: '#EFE6DD', zone: 'border', price: 75 },
  { id: 'gold_leaf', name: 'Edible Gold Leaf', color: '#C89B3C', zone: 'top', price: 150 },
];

export const CUPCAKE_CONFIG = {
  standSizes: [
    { count: 1, name: 'Single Pedestal', desc: 'Solo atelier cupcake presented on a ceramic pedestal', standFee: 90 },
    { count: 3, name: 'Trio Two-Tier', desc: '1 crown cupcake and 2 base cupcakes', standFee: 150 },
    { count: 6, name: 'Grand Two-Tier', desc: '2 top tier and 4 base tier cupcakes', standFee: 220 },
    { count: 12, name: 'Royal Three-Tier', desc: '2 crown, 4 middle and 6 base high-tea assortment', standFee: 340 },
  ],
  packagingOptions: [
    { id: 'tiered_stand', name: 'Porcelain Tiered Stand', desc: 'Presented open on sculpted porcelain & brass', price: 0 },
    { id: 'ribbon_tray', name: 'Linen & Ribbon Platter', desc: 'Nested on cream linen board with silk ribbon', price: 120 },
    { id: 'floral_cloche', name: 'Glass Dome Display', desc: 'Protected beneath a fluted crystal bell cloche', price: 240 },
  ],
  pipingStyles: [
    { id: 'swirl', name: 'Classic High Swirl', desc: 'Whipped soft-peak spiral crown' },
    { id: 'rosette', name: 'Floral Rosette', desc: 'Sculpted rose petal buttercream rings' },
    { id: 'star', name: 'French Star Peak', desc: 'Fluted patisserie ridge star dome' },
    { id: 'flat', name: 'Atelier Palette Spread', desc: 'Smooth rustic buttercream finish' },
  ],
  linerColors: [
    { id: 'kraft', name: 'Natural Kraft', color: '#9C7A5B' },
    { id: 'blush', name: 'Blush Rose', color: '#EBBEBF' },
    { id: 'white', name: 'Fluted Ivory', color: '#F8F4EC' },
    { id: 'gold', name: 'Champagne Foil', color: '#D1A94E' },
    { id: 'sage', name: 'Botanical Sage', color: '#849C84' },
    { id: 'lavender', name: 'Misty Lilac', color: '#C4B3DB' },
  ],
};
