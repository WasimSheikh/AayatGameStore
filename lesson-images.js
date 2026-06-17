/* ===== Lesson exercise illustrations — salah, manners, names ===== */

const NAME_GROUP_ILLUS = {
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

const LESSON_TYPE_ILLUS = {
  'salah-0': { learn: 'masjid', quiz: 'masjid', match: 'masjid', tap: 'dua-hands' },
  'salah-1': { learn: 'wudu-home', quiz: 'wudu-home', match: 'wudu-home', tap: 'wudu-home' },
  'manners-0': { learn: 'share-kindness', quiz: 'share-kindness', match: 'share-kindness', tap: 'share-kindness' },
  'manners-1': { learn: 'family-hug', quiz: 'family-hug', match: 'family-hug', tap: 'family-hug' }
};

const TILE_ILLUS_ROTATION = [
  'park-rain', 'family-hug', 'crown-hill', 'wudu-home', 'peace-night',
  'masjid', 'school', 'ocean-whale', 'food-dates', 'wallet-honest',
  'stars-sky', 'garden-flowers', 'share-kindness', 'dua-hands', 'book-learn'
];

function lessonIllustrationSvg(key) {
  if (typeof STORY_ILLUSTRATION_SVGS !== 'undefined') {
    return STORY_ILLUSTRATION_SVGS[key] || STORY_ILLUSTRATION_SVGS.default || '';
  }
  return '';
}

function resolveLessonPackKey(lesson) {
  if (!lesson) return null;
  if (lesson.lessonKey) return lesson.lessonKey;
  if (lesson.lessonType === 'salah') {
    const first = lesson.exercises?.[0]?.name;
    return first === 'Wudu' || first === 'الوضوء' ? 'salah-1' : 'salah-0';
  }
  if (lesson.lessonType === 'manners') {
    return lesson.icon === '🤗' ? 'manners-1' : 'manners-0';
  }
  return null;
}

function getNameIllustrationKey(nameOrId) {
  const name = typeof nameOrId === 'object'
    ? nameOrId
    : (typeof getNameById === 'function'
      ? getNameById(nameOrId)
      : (typeof NAMES_99 !== 'undefined' ? NAMES_99.find(n => n.id === nameOrId) : null));
  if (!name) return 'book-learn';
  if (name.group && NAME_GROUP_ILLUS[name.group]) return NAME_GROUP_ILLUS[name.group];
  return TILE_ILLUS_ROTATION[(name.id - 1) % TILE_ILLUS_ROTATION.length];
}

function getLessonIllustrationKey(ex, lesson) {
  if (ex?.illustration) return ex.illustration;

  if (lesson?.lessonType === 'name' || lesson?.nameId) {
    return getNameIllustrationKey(lesson.nameId || ex?.nameId);
  }

  const packKey = resolveLessonPackKey(lesson);
  if (packKey && LESSON_TYPE_ILLUS[packKey]) {
    return LESSON_TYPE_ILLUS[packKey][ex?.type] || LESSON_TYPE_ILLUS[packKey].learn;
  }

  if (typeof guessStoryIllustration === 'function') {
    const blob = [ex?.name, ex?.meaning, ex?.story, ex?.question, ex?.prompt].filter(Boolean).join(' ');
    if (blob) return guessStoryIllustration({ text: blob }, null);
  }

  return null;
}

function lessonUsesImages(lesson) {
  if (!lesson) return false;
  if (lesson.lessonType === 'name' || lesson.nameId) return true;
  if (lesson.lessonType === 'salah' || lesson.lessonType === 'manners') return true;
  return false;
}

function lessonExerciseImageHtml(ex, lesson, options = {}) {
  if (!lessonUsesImages(lesson)) return '';
  const key = getLessonIllustrationKey(ex, lesson);
  if (!key) return '';

  const svg = lessonIllustrationSvg(key);
  if (!svg) return '';

  const compact = options.compact || (ex?.type && ex.type !== 'learn');
  const compactClass = compact ? ' lesson-exercise-image--compact' : '';

  return `<div class="lesson-exercise-image lesson-exercise-image--${key}${compactClass}" aria-hidden="true">${svg}</div>`;
}

function lessonExerciseImageWrap(ex, lesson, options = {}) {
  const inner = lessonExerciseImageHtml(ex, lesson, options);
  if (!inner) return '';
  const compact = options.compact || (ex?.type && ex.type !== 'learn');
  return `<div class="lesson-exercise-image-wrap${compact ? ' lesson-exercise-image-wrap--compact' : ''}">${inner}</div>`;
}

if (typeof window !== 'undefined') {
  window.getNameIllustrationKey = getNameIllustrationKey;
  window.getLessonIllustrationKey = getLessonIllustrationKey;
  window.lessonExerciseImageHtml = lessonExerciseImageHtml;
  window.lessonExerciseImageWrap = lessonExerciseImageWrap;
  window.lessonUsesImages = lessonUsesImages;
}
