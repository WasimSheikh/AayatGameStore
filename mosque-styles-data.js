/* Mosque style names & prices — shared data (10 designs per item) */
const MOSQUE_MAX_LEVEL = 10;

const MOSQUE_STYLE_NAMES = {
  carpet: [
    'Torn rug', 'Plain sajjadah', 'Persian pattern', 'Royal qibla carpet', 'Golden embroidered',
    'Ruby red sajjadah', 'Midnight blue weave', 'Desert sand mat', 'Emerald medallion', 'Silk paradise rug'
  ],
  walls: [
    'Cracked plaster', 'Cream wash', 'Mint zellige tiles', 'Sandstone arches', 'Blue & gold Ottoman',
    'Rose marble hall', 'Emerald geometric', 'Purple twilight', 'Pearl white luxury', 'Heavenly mosaic'
  ],
  lights: [
    'Broken bulbs', 'Brass oil lamps', 'Crystal lanterns', 'Warm chandelier', 'Grand dome light',
    'Moonlight glow', 'Copper fanous', 'Starlight strings', 'Rainbow prism', 'Angelic radiance'
  ],
  mihrab: [
    'Empty niche', 'Stone arch', 'Teal mosaic niche', 'Gold leaf ornate', 'Masterpiece with lamp',
    'Ruby arch', 'Ivory carved', 'Night sky tile', 'Silver calligraphy', 'Prophet\'s light niche'
  ],
  windows: [
    'Boarded shutters', 'Clear arched glass', 'Rose stained glass', 'Geometric mashrabiya', 'Star & crescent glow',
    'Ocean blue panes', 'Amber sunset', 'Forest green lattice', 'Crystal frost', 'Jannah light windows'
  ],
  plants: [
    'Dusty corners', 'Potted palms', 'Flower tulips', 'Courtyard garden', 'Paradise fountain',
    'Olive grove', 'Rose bushes', 'Bamboo peace', 'Lavender field', 'Jannah orchard'
  ]
};

const MOSQUE_PRICE_TABLE = {
  plants: [5, 8, 12, 16, 20, 25, 30, 36, 42, 50],
  carpet: [6, 10, 14, 18, 23, 28, 34, 40, 48, 55],
  lights: [7, 11, 15, 20, 25, 30, 36, 42, 50, 58],
  walls: [8, 12, 17, 22, 28, 34, 40, 48, 56, 65],
  windows: [9, 14, 19, 25, 31, 38, 45, 52, 60, 70],
  mihrab: [10, 16, 22, 28, 35, 42, 50, 58, 68, 80]
};

function buildMosqueUpgrades() {
  const meta = {
    carpet: { icon: 'prayer', color: '#22c55e' },
    walls: { icon: 'section', color: '#38bdf8' },
    lights: { icon: 'burst', color: '#fbbf24' },
    mihrab: { icon: 'prayer', color: '#14b8a6' },
    windows: { icon: 'star', color: '#818cf8' },
    plants: { icon: 'heart', color: '#4ade80' }
  };
  return Object.keys(MOSQUE_STYLE_NAMES).map((id) => ({
    id,
    icon: meta[id].icon,
    color: meta[id].color,
    prices: MOSQUE_PRICE_TABLE[id],
    keys: Array.from({ length: MOSQUE_MAX_LEVEL + 1 }, (_, i) => `mosque.${id}${i}`)
  }));
}
