/* ===== Interactive tile games — match, tap & story challenges ===== */

function tileGamePrompt(key) {
  if (typeof I18n !== 'undefined') {
    const line = I18n.t(`games.${key}`);
    if (line && line !== `games.${key}`) return line;
  }
  const fallbacks = {
    nameMatch: 'Match each Name to its meaning!',
    salahMatch: 'Match the Salah words!',
    wuduMatch: 'Match Wudu steps!',
    mannersMatch: 'Match the manners!',
    storyMatch: 'Match what you learned from the story!',
    storyCharacter: 'Match the character!',
    storyTap: 'Build the lesson phrase!',
    reviewMatch: 'Quick match review!'
  };
  return fallbacks[key] || 'Tap matching pairs!';
}

function truncateGameText(text, max = 42) {
  const t = String(text || '').trim();
  if (t.length <= max) return t;
  return `${t.slice(0, max - 1)}…`;
}

function pickDistractorNames(name, count = 2) {
  if (typeof getDistractors === 'function') return getDistractors(name, count).slice(0, count);
  const pool = (typeof NAMES_99 !== 'undefined' ? NAMES_99 : []).filter(n => n.id !== name.id);
  const sameUnit = pool.filter(n => n.unit === name.unit);
  const source = sameUnit.length >= count ? sameUnit : pool;
  return typeof shuffle === 'function' ? shuffle(source).slice(0, count) : source.slice(0, count);
}

function makeNameMatchExercise(name) {
  if (!name) return null;
  const loc = typeof getLocalizedName === 'function' ? getLocalizedName(name) : name;
  const distractors = pickDistractorNames(loc, 2).map(n =>
    (typeof getLocalizedName === 'function' ? getLocalizedName(n) : n)
  );
  const names = [loc, ...distractors];
  return {
    type: 'match',
    prompt: tileGamePrompt('nameMatch'),
    pairs: names.map(n => ({ left: n.arabic, right: n.meaning })),
    nameId: loc.id
  };
}

function makeNameTapExercise(name) {
  if (!name) return null;
  const loc = typeof getLocalizedName === 'function' ? getLocalizedName(name) : name;
  const parts = loc.transliteration.split(/[\s-]+/).filter(Boolean);
  if (parts.length < 2) return null;
  const extra = pickDistractorNames(loc, 1).map(n =>
    (typeof getLocalizedName === 'function' ? getLocalizedName(n) : n).transliteration.split(/[\s-]+/)[0]
  ).filter(Boolean);
  const words = typeof shuffle === 'function'
    ? shuffle([...parts, ...extra, 'The', 'Allah'])
    : [...parts, ...extra, 'The', 'Allah'];
  return {
    type: 'tap',
    prompt: tileGamePrompt('nameMatch'),
    question: typeof I18n !== 'undefined'
      ? I18n.t('games.nameTapQuestion', { name: loc.transliteration })
      : `Build the name: ${loc.transliteration}`,
    words,
    answer: parts,
    nameId: loc.id
  };
}

const SALAH_MATCH_PACKS = {
  'salah-0': [
    { left: 'صَلَاة', right: 'Salah (Prayer)' },
    { left: 'الله أكبر', right: 'Allahu Akbar' },
    { left: '٥', right: '5 times a day' }
  ],
  'salah-1': [
    { left: 'وُضُوء', right: 'Wudu' },
    { left: 'يَد', right: 'Hands' },
    { left: 'وَجْه', right: 'Face' }
  ]
};

const MANNERS_MATCH_PACKS = {
  'manners-0': [
    { left: 'السَّلَامُ عَلَيْكُمْ', right: 'Peace be upon you' },
    { left: 'Wa alaikum assalam', right: 'Reply to Salam' },
    { left: '👋', right: 'Greeting with a smile' }
  ],
  'manners-1': [
    { left: 'إِحْسَان', right: 'Doing good with excellence' },
    { left: '🤗', right: 'Help others' },
    { left: '😊', right: 'Kind smile' }
  ]
};

function getSalahMatchPack(lesson) {
  const key = lesson.lessonKey || (lesson.exercises?.[0]?.name === 'Wudu' ? 'salah-1' : 'salah-0');
  return SALAH_MATCH_PACKS[key] || SALAH_MATCH_PACKS['salah-0'];
}

function getMannersMatchPack(lesson) {
  const key = lesson.lessonKey || (lesson.icon === '🤗' ? 'manners-1' : 'manners-0');
  return MANNERS_MATCH_PACKS[key] || MANNERS_MATCH_PACKS['manners-0'];
}

function makeSalahMatchExercise(lesson) {
  const key = lesson.lessonKey || (lesson.exercises?.[0]?.name === 'Wudu' ? 'salah-1' : 'salah-0');
  const learn = lesson.exercises?.find(ex => ex.type === 'learn');
  const pairs = getSalahMatchPack(lesson).map(p => ({ ...p }));
  if (learn?.arabic) {
    pairs[0] = { left: learn.arabic, right: learn.meaning || learn.name };
  }
  return {
    type: 'match',
    prompt: key === 'salah-1' ? tileGamePrompt('wuduMatch') : tileGamePrompt('salahMatch'),
    pairs
  };
}

function makeSalahTapExercise(lesson) {
  const key = lesson.lessonKey || (lesson.exercises?.[0]?.name === 'Wudu' ? 'salah-1' : 'salah-0');
  if (key === 'salah-1') return null;
  return {
    type: 'tap',
    prompt: tileGamePrompt('salahMatch'),
    question: typeof I18n !== 'undefined' ? I18n.t('games.salahTapQuestion') : 'We pray...',
    words: ['before', '5', 'times', 'every', 'day', 'night', 'once', 'Allah'],
    answer: ['5', 'times', 'every', 'day']
  };
}

function makeMannersMatchExercise(lesson) {
  const learn = lesson.exercises?.find(ex => ex.type === 'learn');
  const pairs = getMannersMatchPack(lesson).map(p => ({ ...p }));
  if (learn?.arabic) {
    pairs[0] = { left: learn.arabic, right: learn.meaning || learn.name };
  }
  return {
    type: 'match',
    prompt: tileGamePrompt('mannersMatch'),
    pairs
  };
}

function makeMannersTapExercise(lesson) {
  const key = lesson.lessonKey || (lesson.icon === '🤗' ? 'manners-1' : 'manners-0');
  if (key === 'manners-1') {
    return {
      type: 'tap',
      prompt: tileGamePrompt('mannersMatch'),
      question: typeof I18n !== 'undefined' ? I18n.t('games.mannersKindTap') : 'A kind Muslim...',
      words: ['helps', 'others', 'laughs', 'at', 'them', 'walks', 'away'],
      answer: ['helps', 'others']
    };
  }
  return null;
}

function insertAfterLearn(exercises, gameExercises) {
  const learnIdx = exercises.findIndex(ex => ex.type === 'learn');
  const insertAt = learnIdx >= 0 ? learnIdx + 1 : 0;
  exercises.splice(insertAt, 0, ...gameExercises.filter(Boolean));
}

function insertBeforeLastQuiz(exercises, gameExercises) {
  let lastQuizIdx = -1;
  exercises.forEach((ex, i) => { if (ex.type === 'quiz') lastQuizIdx = i; });
  const insertAt = lastQuizIdx >= 0 ? lastQuizIdx : exercises.length;
  exercises.splice(insertAt, 0, ...gameExercises.filter(Boolean));
}

function enrichLessonWithTileGames(lesson) {
  if (!lesson?.exercises?.length) return lesson;
  if (lesson.isCycleReview || lesson.lessonType === 'cycle-review') return lesson;
  if (lesson.isPostStoryGame || lesson.lessonType === 'story-game') return lesson;

  const exercises = [...lesson.exercises];
  const hasMatch = exercises.some(ex => ex.type === 'match');
  const hasTap = exercises.some(ex => ex.type === 'tap');

  if (lesson.lessonType === 'name' || lesson.nameId) {
    const name = typeof getLocalizedName === 'function'
      ? getLocalizedName(lesson.nameId)
      : (typeof getNameById === 'function' ? getNameById(lesson.nameId) : null);
    const games = [];
    if (!hasMatch && name) games.push(makeNameMatchExercise(name));
    if (!hasTap && name) games.push(makeNameTapExercise(name));
    insertBeforeLastQuiz(exercises, games);
  } else if (lesson.lessonType === 'salah') {
    const games = [];
    if (!hasMatch) games.push(makeSalahMatchExercise(lesson));
    if (!hasTap) games.push(makeSalahTapExercise(lesson));
    insertAfterLearn(exercises, games);
  } else if (lesson.lessonType === 'manners') {
    const games = [];
    if (!hasMatch) games.push(makeMannersMatchExercise(lesson));
    if (!hasTap) games.push(makeMannersTapExercise(lesson));
    insertAfterLearn(exercises, games);
  }

  return { ...lesson, exercises };
}

function getLocalizedStoryScene(story, sceneIndex) {
  const scene = story?.scenes?.[sceneIndex];
  if (!scene) return null;
  if (typeof localizeScene === 'function') return localizeScene(scene, story, sceneIndex);
  if (typeof I18n !== 'undefined' && typeof I18n.getStoryScenePack === 'function') {
    const pack = I18n.getStoryScenePack(story.id, sceneIndex);
    if (pack) return { ...scene, ...pack };
  }
  return scene;
}

function buildStoryCharacterMatch(story) {
  const pairs = [];
  const seen = new Set();
  story.scenes.forEach((rawScene, sceneIndex) => {
    if (rawScene.type !== 'dialogue') return;
    const scene = getLocalizedStoryScene(story, sceneIndex);
    const character = scene.character || 'Friend';
    if (seen.has(character)) return;
    seen.add(character);
    pairs.push({
      left: character,
      right: scene.avatar || '💬'
    });
  });
  if (pairs.length < 2) return null;
  return {
    type: 'match',
    prompt: tileGamePrompt('storyCharacter'),
    pairs: pairs.slice(0, 3)
  };
}

function buildStoryQuestionMatch(story) {
  const pairs = [];
  story.scenes.forEach((rawScene, sceneIndex) => {
    if (rawScene.type !== 'question') return;
    const scene = getLocalizedStoryScene(story, sceneIndex);
    if (!scene.options?.length || typeof scene.answer !== 'number') return;
    pairs.push({
      left: truncateGameText(scene.question, 38),
      right: truncateGameText(scene.options[scene.answer], 38)
    });
  });
  if (pairs.length < 2) return null;
  return {
    type: 'match',
    prompt: tileGamePrompt('storyMatch'),
    pairs: pairs.slice(0, 3)
  };
}

function buildStoryPostGames(story) {
  if (!story?.scenes?.length) return [];

  const exercises = [];
  const characterMatch = buildStoryCharacterMatch(story);
  const questionMatch = buildStoryQuestionMatch(story);

  if (questionMatch) exercises.push(questionMatch);
  else if (characterMatch) exercises.push(characterMatch);

  // Skip "build the lesson phrase" tap — first words of long lesson text were too hard for kids.

  return exercises.slice(0, 2);
}

function buildReviewMatchQuestions(cycleNum) {
  const nodes = typeof getCyclePathNodes === 'function'
    ? getCyclePathNodes(cycleNum)
    : [];
  const pairs = [];

  nodes.forEach((node) => {
    if (node.kind === 'name' && node.nameId) {
      const name = typeof getLocalizedName === 'function'
        ? getLocalizedName(node.nameId)
        : (typeof getNameById === 'function' ? getNameById(node.nameId) : null);
      if (name) pairs.push({ left: name.arabic, right: name.meaning });
    }
  });

  if (pairs.length < 3) return [];

  const picked = typeof shuffle === 'function' ? shuffle(pairs).slice(0, 3) : pairs.slice(0, 3);
  return [{
    type: 'match',
    prompt: tileGamePrompt('reviewMatch'),
    pairs: picked
  }];
}

if (typeof window !== 'undefined') {
  window.enrichLessonWithTileGames = enrichLessonWithTileGames;
  window.buildStoryPostGames = buildStoryPostGames;
  window.buildReviewMatchQuestions = buildReviewMatchQuestions;
  window.makeNameMatchExercise = makeNameMatchExercise;
}
