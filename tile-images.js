/* ===== Path tile illustrations — cute mini scene inside every tile ===== */

const TILE_ILLUS_ROTATION = [
  'park-rain', 'family-hug', 'crown-hill', 'wudu-home', 'peace-night',
  'masjid', 'school', 'ocean-whale', 'food-dates', 'wallet-honest',
  'stars-sky', 'garden-flowers', 'share-kindness', 'dua-hands', 'book-learn'
];

const STORY_TILE_MAP = {
  'story-salam': 'share-kindness',
  'story-bismillah': 'food-dates',
  'story-yunus': 'ocean-whale',
  'story-dates': 'food-dates',
  'story-wudu-splash': 'default',
  'story-lost-shoe': 'masjid',
  'story-honesty': 'wallet-honest'
};

const NAME_GROUP_TILE_MAP = {
  mercy: 'share-kindness',
  majesty: 'crown-hill',
  creation: 'garden-flowers',
  forgiveness: 'dua-hands',
  power: 'stars-sky',
  provision: 'food-dates',
  knowledge: 'book-learn',
  senses: 'stars-sky',
  justice: 'school',
  greatness: 'crown-hill',
  beauty: 'garden-flowers',
  wisdom: 'book-learn',
  life: 'garden-flowers',
  strength: 'crown-hill',
  eternal: 'peace-night',
  oneness: 'masjid',
  power2: 'stars-sky',
  time: 'peace-night',
  hidden: 'peace-night',
  goodness: 'share-kindness',
  kingdom: 'crown-hill',
  wealth: 'wallet-honest',
  light: 'stars-sky',
  eternal2: 'peace-night'
};

function lookupNameRecord(nameId) {
  if (typeof getNameById === 'function') return getNameById(nameId);
  if (typeof NAMES_99 !== 'undefined') return NAMES_99.find(n => n.id === nameId) || null;
  return null;
}

function illustrationFromStoryBlob(story) {
  if (!story) return null;
  const scene = story.scenes?.find(s => s.illustration) || story.scenes?.[0];
  if (scene?.illustration) return scene.illustration;
  if (typeof guessStoryIllustration === 'function') return guessStoryIllustration(scene, story);
  return null;
}

function getTileImageKey(node) {
  if (!node) return 'default';

  if (node.kind === 'name-story') {
    const story = typeof getNameKidStoryById === 'function'
      ? getNameKidStoryById(node.nameStoryId)
      : null;
    const fromStory = illustrationFromStoryBlob(story);
    if (fromStory) return fromStory;
    if (node.nameId) {
      const name = lookupNameRecord(node.nameId);
      if (name?.group && NAME_GROUP_TILE_MAP[name.group]) return NAME_GROUP_TILE_MAP[name.group];
      return TILE_ILLUS_ROTATION[(node.nameId - 1) % TILE_ILLUS_ROTATION.length];
    }
    return 'book-learn';
  }

  if (node.kind === 'name') {
    if (node.nameId) {
      const name = lookupNameRecord(node.nameId);
      if (name?.group && NAME_GROUP_TILE_MAP[name.group]) return NAME_GROUP_TILE_MAP[name.group];
      return TILE_ILLUS_ROTATION[(node.nameId - 1) % TILE_ILLUS_ROTATION.length];
    }
    return 'book-learn';
  }

  if (node.kind === 'story' && node.storyId) {
    if (STORY_TILE_MAP[node.storyId]) return STORY_TILE_MAP[node.storyId];
    if (typeof ISLAMIC_STORIES !== 'undefined') {
      const story = ISLAMIC_STORIES.find(s => s.id === node.storyId);
      const fromStory = illustrationFromStoryBlob(story);
      if (fromStory) return fromStory;
    }
    return 'book-learn';
  }

  if (node.kind === 'prophet' && node.prophetStoryId) {
    if (typeof PROPHET_STORIES !== 'undefined') {
      const story = PROPHET_STORIES.find(s => s.id === node.prophetStoryId);
      const fromStory = illustrationFromStoryBlob(story);
      if (fromStory) return fromStory;
    }
    return 'book-learn';
  }

  if (node.kind === 'salah') {
    const lessonKey = node.lesson?.lessonKey || '';
    const blob = `${node.title} ${node.lesson?.exercises?.[0]?.name || ''} ${node.lesson?.exercises?.[0]?.story || ''}`;
    if (/wudu|wash|ablution/i.test(blob) || lessonKey.endsWith('1')) return 'wudu-home';
    return 'masjid';
  }

  if (node.kind === 'manners') {
    const blob = `${node.title} ${node.lesson?.exercises?.[0]?.name || ''} ${node.lesson?.exercises?.[0]?.story || ''}`;
    if (/salam|greet|peace/i.test(blob)) return 'share-kindness';
    if (/kind|help|ihsan|smile/i.test(blob)) return 'family-hug';
    return 'dua-hands';
  }

  if (node.kind === 'cycle-review') return 'stars-sky';

  return 'default';
}

function tileIllustrationSvg(key) {
  if (typeof STORY_ILLUSTRATION_SVGS !== 'undefined') {
    return STORY_ILLUSTRATION_SVGS[key] || STORY_ILLUSTRATION_SVGS.default || '';
  }
  return '';
}

function pathNodeTileImageHtml(node) {
  const key = getTileImageKey(node);
  const svg = tileIllustrationSvg(key);
  if (!svg) return '';

  let overlay = '';
  if (node.kind === 'name' && node.nameId) {
    const name = lookupNameRecord(node.nameId);
    if (name?.arabic) {
      overlay = `<span class="node-tile-image__arabic">${name.arabic}</span>`;
    }
  }

  return `<span class="node-tile-image node-tile-image--${key}" aria-hidden="true"><span class="node-tile-image__art">${svg}</span>${overlay}</span>`;
}

function pathNodeTileBadgeHtml(node, unlocked, completed) {
  if (!unlocked) return icon('lock', 'nq-icon--tile-badge nq-icon--muted');
  if (completed) return icon('star', 'nq-icon--tile-badge nq-icon--gold');
  if (node.kind === 'name') return '';
  const kindIcon = KIND_ICON_MAP[node.kind];
  if (kindIcon) return icon(kindIcon, 'nq-icon--tile-badge nq-icon--kind');
  return '';
}

if (typeof window !== 'undefined') {
  window.getTileImageKey = getTileImageKey;
  window.pathNodeTileImageHtml = pathNodeTileImageHtml;
  window.pathNodeTileBadgeHtml = pathNodeTileBadgeHtml;
}
