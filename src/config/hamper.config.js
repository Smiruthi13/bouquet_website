// Presentation Stand & Luxury Serving Tray styles (No Boxes)
export const HAMPER_CONFIG = {
  styles: [
    { id: 'pedestal_stand', name: 'Grand Pedestal Stand', desc: 'Sculpted porcelain pedestal with scalloped gold rim' },
    { id: 'tiered_stand', name: 'High-Tea Tiered Stand', desc: 'Multi-tiered dessert stand with ornate brass center spindle' },
    { id: 'marble_gold_tray', name: 'Marble & Brass Serving Tray', desc: 'Beveled Italian marble platter with brushed brass handles' },
    { id: 'crystal_pedestal', name: 'Faceted Crystal Stand', desc: 'Luminous vintage fluted crystal glass pedestal' },
    { id: 'artisan_wood_board', name: 'Artisan Olive Wood Board', desc: 'Warm polished natural wood board with live organic grain' },
  ],
  standColors: [
    { id: 'alabaster_white', name: 'Alabaster & Gold', color: '#F8F6F0' },
    { id: 'rose_marble', name: 'Blush Rose Quartz', color: '#F2DEE2' },
    { id: 'sage_ceramic', name: 'Celadon Sage Ceramic', color: '#D5DDD5' },
    { id: 'midnight_marble', name: 'Midnight Marble', color: '#2A2C30' },
    { id: 'champagne_gold', name: 'Gilded Champagne', color: '#D8B868' },
  ],
  // Keep boxColors alias pointing to standColors for backwards compatibility
  get boxColors() {
    return this.standColors;
  },
  toppers: [
    'Happy Birthday! 🎂',
    'Make a Wish! ✨',
    'With All My Love ❤️',
    'Congratulations! 🥂',
    'Forever & Always 💖',
    'Best Day Ever! 🎉',
  ],
  decorations: [
    { id: 'glass_dome', name: 'Crystal Glass Dome (Cloche)', cloche: true },
    { id: 'silk_ribbon', name: 'Hand-Dyed Silk Ribbon Bow', ribbon: true },
    { id: 'floral_garnish', name: 'Scattered Flower Petals & Rosemary', floral: true },
    { id: 'fairy_lights', name: 'Warm Fairy Light Twinkle ✨', glow: true },
    { id: 'macaron_accents', name: 'Petite Macaron Accents', treat: true },
    { id: 'message_tag', name: 'Porcelain Gilded Message Tag 🏷️', tag: true },
  ],
};
