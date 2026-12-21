// Sponges, creams/frostings, toppings & cupcake stand configs (Zero Emojis, Zero Purchase UI)

export const SPONGES_CONFIG = [
  { id: 'chocolate', name: 'Belgian Chocolate', color: '#3E2116', crumb: '#563022', flavorNote: '70% single-origin dark cocoa sponge' },
  { id: 'vanilla', name: 'Madagascar Vanilla', color: '#F0DF9F', crumb: '#F9EDC0', flavorNote: 'Warm bean-flecked butter crumb' },
  { id: 'red_velvet', name: 'Classic Red Velvet', color: '#8A1C24', crumb: '#AD2732', flavorNote: 'Velvety cocoa & buttermilk crumb' },
  { id: 'strawberry', name: 'Wild Strawberry', color: '#DF7388', crumb: '#F29BAE', flavorNote: 'Berry compote folded batter' },
  { id: 'butterscotch', name: 'Toffee Butterscotch', color: '#C1823A', crumb: '#D89B54', flavorNote: 'Brown-butter caramel sponge' },
  { id: 'coffee', name: 'Espresso Hazelnut', color: '#5A3D28', crumb: '#725036', flavorNote: 'Slow-roasted espresso infusion' },
  { id: 'black_forest', name: 'Black Forest Kirsch', color: '#2F1711', crumb: '#412018', flavorNote: 'Cherry-soaked cocoa sponge' },
];

export const CREAMS_CONFIG = [
  { id: 'vanilla_buttercream', name: 'Swiss Vanilla Buttercream', color: '#FAF2E1', border: '#E4D6BE', sheen: 'creamy' },
  { id: 'strawberry_cream', name: 'Strawberry Chantilly', color: '#F7CFD9', border: '#E0AEBC', sheen: 'whipped' },
  { id: 'whipped_cream', name: 'Ivory Cloud Cream', color: '#FFFFFF', border: '#E5DFD5', sheen: 'airy' },
  { id: 'chocolate_ganache', name: 'Dark Chocolate Ganache', color: '#3A2118', border: '#24120C', sheen: 'glossy' },
  { id: 'white_chocolate', name: 'White Chocolate Silk', color: '#F5EAD4', border: '#DCCCB0', sheen: 'velvety' },
  { id: 'coffee_cream', name: 'Mocha Praline Cream', color: '#BFA187', border: '#9D7F66', sheen: 'creamy' },
  { id: 'lotus_biscoff', name: 'Caramel Biscoff Whip', color: '#D39A6A', border: '#AE7648', sheen: 'caramelized' },
  { id: 'pistachio_sage', name: 'Pistachio Sage Silk', color: '#B8C8B4', border: '#93A68E', sheen: 'velvety' },
];

export const TOPPINGS_CONFIG = [
  { id: 'strawberries', name: 'Fresh Strawberries', color: '#D63242', zone: 'top' },
  { id: 'cherries', name: 'Ripe Cherries', color: '#9D1226', zone: 'border' },
  { id: 'blueberries', name: 'Wild Blueberries', color: '#31395E', zone: 'scatter' },
  { id: 'chocolate_chips', name: 'Dark Cocoa Drops', color: '#2B1810', zone: 'scatter' },
  { id: 'chocolate_shavings', name: 'Couverture Curls', color: '#4B281B', zone: 'border' },
  { id: 'sprinkles', name: 'Pastel Confetti', color: '#D9648B', zone: 'sides' },
  { id: 'macarons', name: 'French Macarons', color: '#E29578', zone: 'top' },
  { id: 'edible_flowers', name: 'Pressed Pansies', color: '#9B72BE', zone: 'top' },
  { id: 'oreo_pieces', name: 'Cocoa Biscuit Crumbs', color: '#262423', zone: 'border' },
  { id: 'chocolate_drizzle', name: 'Artisan Ganache Drip', color: '#4D2B1E', zone: 'drip' },
  { id: 'decorative_pearls', name: 'Sugar Dragee Pearls', color: '#EFE6DD', zone: 'border' },
  { id: 'gold_leaf', name: 'Edible Gold Leaf', color: '#C89B3C', zone: 'top' },
];

export const CUPCAKE_CONFIG = {
  standSizes: [
    { count: 1, name: 'Single Pedestal', desc: 'Solo atelier cupcake presented on a ceramic pedestal' },
    { count: 3, name: 'Trio Two-Tier', desc: '1 crown cupcake and 2 base cupcakes' },
    { count: 6, name: 'Grand Two-Tier', desc: '2 top tier and 4 base tier cupcakes' },
    { count: 12, name: 'Royal Three-Tier', desc: '2 crown, 4 middle and 6 base high-tea assortment' },
  ],
  packagingOptions: [
    { id: 'tiered_stand', name: 'Porcelain Tiered Stand', desc: 'Presented open on sculpted porcelain & brass' },
    { id: 'ribbon_tray', name: 'Linen & Ribbon Platter', desc: 'Nested on cream linen board with silk ribbon' },
    { id: 'floral_cloche', name: 'Glass Dome Display', desc: 'Protected beneath a fluted crystal bell cloche' },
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
