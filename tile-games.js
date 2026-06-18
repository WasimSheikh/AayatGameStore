/* ===== Interactive tile games — quizzes & story challenges ===== */

function tileGamePrompt(key) {
  if (typeof I18n !== 'undefined') {
    const line = I18n.t(`games.${key}`);
    if (line && line !== `games.${key}`) return line;
  }
  const fallbacks = {
    nameMatch: 'Link the Name to its meaning!',
    salahMatch: 'Match the Salah words!',
    wuduMatch: 'Match the Wudu words!',
    mannersMatch: 'Match the manners!',
    storyMatch: 'What did you learn from the story?',
    storyCharacter: 'Match the character!',
    reviewMatch: 'Quick review!'
  };
  return fallbacks[key] || 'Select the correct answer';
}

function pickDistractorNames(name, count = 2) {
  if (typeof getDistractors === 'function') return getDistractors(name, count).slice(0, count);
  const pool = (typeof NAMES_99 !== 'undefined' ? NAMES_99 : []).filter(n => n.id !== name.id);
  const sameUnit = pool.filter(n => n.unit === name.unit);
  const source = sameUnit.length >= count ? sameUnit : pool;
  return typeof shuffle === 'function' ? shuffle(source).slice(0, count) : source.slice(0, count);
}

function makeOptionsQuiz(prompt, question, correct, wrongOptions) {
  const options = typeof shuffle === 'function'
    ? shuffle([correct, ...wrongOptions.slice(0, 2)])
    : [correct, ...wrongOptions.slice(0, 2)];
  return {
    type: 'quiz',
    prompt,
    question,
    options,
    answer: options.indexOf(correct)
  };
}

function makeNameLinkQuiz(name) {
  if (!name) return null;
  const loc = typeof getLocalizedName === 'function' ? getLocalizedName(name) : name;
  const distractors = pickDistractorNames(loc, 2).map(n =>
    (typeof getLocalizedName === 'function' ? getLocalizedName(n) : n)
  );
  const prompt = tileGamePrompt('nameMatch');
  const question = typeof I18n !== 'undefined'
    ? I18n.t('games.nameLinkQuestion', { arabic: loc.arabic, name: loc.transliteration })
    : `What is the meaning of ${loc.arabic} (${loc.transliteration})?`;
  return {
    ...makeOptionsQuiz(prompt, question, loc.meaning, distractors.map(d => d.meaning)),
    nameId: loc.id
  };
}

const SALAH_LINK_PACKS = {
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

const MANNERS_LINK_PACKS = {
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

function getSalahLinkPack(lesson) {
  const learn = lesson.exercises?.find(ex => ex.type === 'learn');
  if (learn?.arabic) {
    const pack = [{ left: learn.arabic, right: learn.meaning || learn.name }];
    (learn.linkPairs || []).forEach((pair) => pack.push({ ...pair }));
    if (pack.length >= 2) return pack;
  }
  const key = lesson.lessonKey || (lesson.exercises?.[0]?.name === 'Wudu' ? 'salah-1' : 'salah-0');
  return SALAH_LINK_PACKS[key] || SALAH_LINK_PACKS['salah-0'];
}

function getMannersLinkPack(lesson) {
  const key = lesson.lessonKey || (lesson.icon === '🤗' ? 'manners-1' : 'manners-0');
  return MANNERS_LINK_PACKS[key] || MANNERS_LINK_PACKS['manners-0'];
}

function makePairLinkQuiz(pair, pack, prompt) {
  const wrong = pack.filter(p => p.right !== pair.right).map(p => p.right);
  const question = /[\u0600-\u06FF]/.test(pair.left)
    ? (typeof I18n !== 'undefined'
      ? I18n.t('games.arabicMeaningQuestion', { arabic: pair.left })
      : `What does ${pair.left} mean?`)
    : (typeof I18n !== 'undefined'
      ? I18n.t('games.goesWithQuestion', { text: pair.left })
      : `What goes with "${pair.left}"?`);
  return makeOptionsQuiz(prompt, question, pair.right, wrong);
}

function makeSalahLinkQuiz(lesson) {
  const learn = lesson.exercises?.find(ex => ex.type === 'learn');
  const pack = getSalahLinkPack(lesson).map(p => ({ ...p }));
  if (!pack.length) return null;
  const prompt = (learn?.name === 'Wudu' || lesson.lessonKey === 'salah-1')
    ? tileGamePrompt('wuduMatch')
    : tileGamePrompt('salahMatch');
  return makePairLinkQuiz(pack[0], pack, prompt);
}

function makeSalahTapExercise(lesson) {
  if (lesson.exercises?.some(ex => ex.type === 'tap')) return null;
  return null;
}

function makeMannersLinkQuiz(lesson) {
  const learn = lesson.exercises?.find(ex => ex.type === 'learn');
  const pack = getMannersLinkPack(lesson).map(p => ({ ...p }));
  if (learn?.arabic) {
    pack[0] = { left: learn.arabic, right: learn.meaning || learn.name };
  }
  return makePairLinkQuiz(pack[0], pack, tileGamePrompt('mannersMatch'));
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
  if (lesson.lessonType === 'alphabet') return lesson;

  const exercises = [...lesson.exercises];
  const hasLinkQuiz = exercises.some(ex =>
    ex.type === 'quiz' && ex.prompt === tileGamePrompt('nameMatch')
  );
  const hasTap = exercises.some(ex => ex.type === 'tap');

  if (lesson.lessonType === 'name' || lesson.nameId) {
    const name = typeof getLocalizedName === 'function'
      ? getLocalizedName(lesson.nameId)
      : (typeof getNameById === 'function' ? getNameById(lesson.nameId) : null);
    const games = [];
    if (!hasLinkQuiz && name) games.push(makeNameLinkQuiz(name));
    insertBeforeLastQuiz(exercises, games);
  } else if (lesson.lessonType === 'salah') {
    const games = [];
    if (!exercises.some(ex => ex.type === 'quiz' && ex.prompt === tileGamePrompt('salahMatch'))) {
      games.push(makeSalahLinkQuiz(lesson));
    }
    if (!hasTap) games.push(makeSalahTapExercise(lesson));
    insertAfterLearn(exercises, games);
  } else if (lesson.lessonType === 'manners') {
    const games = [];
    if (!exercises.some(ex => ex.type === 'quiz' && ex.prompt === tileGamePrompt('mannersMatch'))) {
      games.push(makeMannersLinkQuiz(lesson));
    }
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

function buildStoryPostGames(story) {
  if (!story?.scenes?.length) return [];

  for (let i = 0; i < story.scenes.length; i++) {
    const raw = story.scenes[i];
    if (raw.type !== 'question') continue;
    const scene = getLocalizedStoryScene(story, i);
    if (!scene?.options?.length || typeof scene.answer !== 'number') continue;
    return [{
      type: 'quiz',
      prompt: tileGamePrompt('storyMatch'),
      question: scene.question,
      options: [...scene.options],
      answer: scene.answer
    }];
  }

  return [];
}

function buildReviewMatchQuestions() {
  return [];
}

if (typeof window !== 'undefined') {
  window.enrichLessonWithTileGames = enrichLessonWithTileGames;
  window.buildStoryPostGames = buildStoryPostGames;
  window.buildReviewMatchQuestions = buildReviewMatchQuestions;
  window.makeNameLinkQuiz = makeNameLinkQuiz;
}
