// Cake styles, sponge flavours, cream coatings, and toppings configs

export const CAKE_STYLES = [
  {
    id: 'round',
    name: 'Classic Round',
    desc: 'Timeless cylindrical bakery silhouette with elegant layers',
    shape: 'round',
    aspectRatio: '1/1',
  },
  {
    id: 'heart',
    name: 'Heart-Shaped',
    desc: 'Romantic Korean vintage aesthetic with scalloped borders',
    shape: 'heart',
    aspectRatio: '1/1',
  },
  {
    id: 'bento',
    name: 'Petite Bento Box',
    desc: 'Cute minimalist 4-inch cake nestled in lunchbox kraft',
    shape: 'bento',
    aspectRatio: '1/1',
  },
  {
    id: 'vintage',
    name: 'Lambeth Vintage',
    desc: 'Intricate Victorian ruffles, over-piped swags & pearls',
    shape: 'vintage',
    aspectRatio: '1/1',
  },
  {
    id: 'minimal',
    name: 'Minimal Celebration',
    desc: 'Sleek architectural straight edge with modern artistic drip',
    shape: 'minimal',
    aspectRatio: '1/1',
  },
  {
    id: 'tiered',
    name: 'Grand Two-Tier',
    desc: 'Majestic celebration cake with stacked tiers',
    shape: 'tiered',
    aspectRatio: '1/1.2',
  },
];

export const SPONGES_CONFIG = [
  { id: 'chocolate', name: 'Belgian Chocolate', color: '#3A1E14', crumb: '#4D2A1C', flavorNote: 'Rich dark 70% cocoa sponge' },
  { id: 'vanilla', name: 'Madagascar Vanilla', color: '#F3E5AB', crumb: '#FFF1BF', flavorNote: 'Fluffy golden butter crumb' },
  { id: 'red_velvet', name: 'Classic Red Velvet', color: '#8A1C24', crumb: '#B32631', flavorNote: 'Subtle cocoa with ruby hue' },
  { id: 'strawberry', name: 'Wild Strawberry', color: '#E87A90', crumb: '#F99EB0', flavorNote: 'Infused with strawberry puree' },
  { id: 'butterscotch', name: 'Toffee Butterscotch', color: '#C88A42', crumb: '#E0A35C', flavorNote: 'Caramelized brown sugar warmth' },
  { id: 'coffee', name: 'Espresso Mocha', color: '#5A3D28', crumb: '#6E4D35', flavorNote: 'Double roasted arabica sponge' },
  { id: 'black_forest', name: 'Black Forest Cherry', color: '#2C130D', crumb: '#3B1B13', flavorNote: 'Kirsch cherry soaked cocoa' },
];

export const CREAMS_CONFIG = [
  { id: 'chocolate_ganache', name: 'Chocolate Ganache', color: '#301A12', sheen: 'glossy' },
  { id: 'vanilla_buttercream', name: 'Vanilla Buttercream', color: '#FFF8EA', sheen: 'creamy' },
  { id: 'strawberry_cream', name: 'Strawberry Chantilly', color: '#FAD2E1', sheen: 'whipped' },
  { id: 'whipped_cream', name: 'Fresh Cloud Cream', color: '#FFFFFF', sheen: 'airy' },
  { id: 'white_chocolate', name: 'White Chocolate Silk', color: '#F7EEDD', sheen: 'velvety' },
  { id: 'coffee_cream', name: 'Espresso Buttercream', color: '#BCA087', sheen: 'creamy' },
  { id: 'lotus_biscoff', name: 'Lotus Biscoff Cream', color: '#D49B6A', sheen: 'caramelized' },
];

export const TOPPINGS_CONFIG = [
  { id: 'strawberries', name: 'Fresh Strawberries', emoji: '🍓', color: '#E5383B', icon: 'fruit', zone: 'top' },
  { id: 'cherries', name: 'Glace Cherries', emoji: '🍒', color: '#9D0208', icon: 'fruit', zone: 'border' },
  { id: 'blueberries', name: 'Blueberries', emoji: '🫐', color: '#2B2D42', icon: 'fruit', zone: 'scatter' },
  { id: 'chocolate_chips', name: 'Dark Chocolate Drops', emoji: '🍫', color: '#240046', icon: 'chocolate', zone: 'scatter' },
  { id: 'chocolate_shavings', name: 'Chocolate Curls', emoji: '🤎', color: '#3D261D', icon: 'chocolate', zone: 'border' },
  { id: 'sprinkles', name: 'Pastel Confetti', emoji: '✨', color: '#F72585', icon: 'candy', zone: 'sides' },
  { id: 'macarons', name: 'French Macarons', emoji: '🧁', color: '#E29578', icon: 'pastry', zone: 'top' },
  { id: 'candles', name: 'Pastel Birthday Candles', emoji: '🕯️', color: '#FFD166', icon: 'candle', zone: 'center' },
  { id: 'edible_flowers', name: 'Pansy Petals', emoji: '🌸', color: '#C77DFF', icon: 'floral', zone: 'top' },
  { id: 'oreo_pieces', name: 'Oreo Crumbles', emoji: '🍪', color: '#1B1B1B', icon: 'cookie', zone: 'border' },
  { id: 'chocolate_drizzle', name: 'Caramel / Choco Drip', emoji: '🍯', color: '#5C3D2E', icon: 'drip', zone: 'drip' },
  { id: 'decorative_pearls', name: 'Glistening Sugar Pearls', emoji: '🦪', color: '#EFE6DD', icon: 'pearls', zone: 'border' },
];

export const CUPCAKE_CONFIG = {
  standSizes: [
    { count: 1, name: 'Single Pedestal Stand', desc: 'Solo artisanal showstopper on a pedestal plate' },
    { count: 3, name: 'Trio Tiered Pedestal', desc: '1 top tier, 2 lower tier' },
    { count: 6, name: 'Grand 2-Tier Stand', desc: '2 top tier, 4 lower tier' },
    { count: 12, name: 'Royal 3-Tier High-Tea Stand', desc: '2 crown, 4 mid, 6 base tiers' },
  ],
  boxSizes: [1, 3, 6, 12],
  pipingStyles: [
    { id: 'swirl', name: 'Classic High Swirl', desc: 'Graceful whipped spiral peak' },
    { id: 'rosette', name: 'Floral Rosette', desc: 'Blooming rose petal piped buttercream' },
    { id: 'star', name: 'French Star Tip', desc: 'Textured fluted star crown' },
    { id: 'flat', name: 'Rustic Flat Cloud', desc: 'Smooth artisanal bakery spread' },
  ],
  linerColors: [
    { id: 'kraft', name: 'Natural Kraft', color: '#9C7A5B' },
    { id: 'blush', name: 'Blush Pink', color: '#F4C2C2' },
    { id: 'white', name: 'Pure White Fluted', color: '#FDFBF7' },
    { id: 'gold', name: 'Foil Champagne Gold', color: '#D4AF37' },
    { id: 'sage', name: 'Botanical Sage', color: '#889E88' },
    { id: 'lavender', name: 'Lilac Silk', color: '#C8B6E2' },
  ],
};
