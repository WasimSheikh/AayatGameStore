/* ===== Curriculum — Pattern: Story → Name (×3) → Story → Salah → Prophet → Manners ===== */

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const LESSON_COLORS = ['#58cc02','#1cb0f6','#ffc800','#ce82ff','#ff9600','#2dd4bf','#ff6b9d','#a855f7','#14b8a6'];

function getNameById(id) {
  return NAMES_99.find(n => n.id === id);
}

function getDistractors(name, count = 2) {
  const pool = NAMES_99.filter(n => n.id !== name.id);
  const sameUnit = pool.filter(n => n.unit === name.unit);
  const source = sameUnit.length >= count ? sameUnit : pool;
  return shuffle(source).slice(0, count);
}

function pickRelatedPartner(name) {
  const related = (name.relatedIds || [])
    .map(getNameById)
    .filter(n => n && n.id !== name.id);
  if (!related.length) return null;
  return shuffle(related)[0];
}

function getAssociationDistractors(name, partner, count = 2) {
  const excludeIds = new Set([name.id, partner.id]);
  const excludeMeanings = new Set([name.meaning, partner.meaning]);
  (name.relatedIds || []).forEach((id) => {
    const related = getNameById(id);
    if (related) excludeMeanings.add(related.meaning);
  });

  const otherUnits = NAMES_99.filter(n =>
    !excludeIds.has(n.id) &&
    n.unit !== name.unit &&
    !excludeMeanings.has(n.meaning)
  );
  const sameUnit = NAMES_99.filter(n =>
    !excludeIds.has(n.id) &&
    n.unit === name.unit &&
    !excludeMeanings.has(n.meaning)
  );

  const picked = [];
  const seenMeanings = new Set(excludeMeanings);
  for (const n of shuffle([...otherUnits, ...sameUnit])) {
    if (seenMeanings.has(n.meaning)) continue;
    seenMeanings.add(n.meaning);
    picked.push(n);
    if (picked.length >= count) break;
  }

  if (picked.length < count) {
    for (const n of shuffle(NAMES_99)) {
      if (excludeIds.has(n.id) || seenMeanings.has(n.meaning)) continue;
      seenMeanings.add(n.meaning);
      picked.push(n);
      if (picked.length >= count) break;
    }
  }

  return picked;
}

function makeQuiz(question, correctName, distractorNames, prompt = 'Select the correct answer') {
  const options = shuffle([
    correctName.meaning,
    ...distractorNames.map(d => d.meaning)
  ]);
  return {
    type: 'quiz',
    prompt,
    question,
    options,
    answer: options.indexOf(correctName.meaning),
    nameId: correctName.id
  };
}

function makeNameQuiz(name, prompt) {
  return makeQuiz(
    `What is the meaning of ${name.transliteration} (${name.arabic})?`,
    name,
    getDistractors(name),
    prompt
  );
}

function makeAssociationQuiz(name) {
  const partner = pickRelatedPartner(name);
  if (!partner) return null;
  return {
    ...makeQuiz(
      `${name.transliteration} connects with ${partner.transliteration}. What does ${partner.transliteration} mean?`,
      partner,
      getAssociationDistractors(name, partner),
      'Association — connect the Names'
    ),
    quizKind: 'association'
  };
}

function refreshDynamicQuizzes(lesson) {
  if (!lesson || (lesson.lessonType !== 'name' && !lesson.nameId)) return lesson;
  const name = typeof getLocalizedName === 'function'
    ? getLocalizedName(lesson.nameId)
    : getNameById(lesson.nameId);
  if (!name) return lesson;

  const exercises = lesson.exercises.map((ex) => {
    const isAssociation = ex.type === 'quiz' && (
      ex.quizKind === 'association' ||
      /connects with/i.test(ex.question || '')
    );
    if (!isAssociation) return ex;
    if (typeof I18n !== 'undefined' && I18n.getLang() !== 'en' && typeof localizeAssociationQuiz === 'function') {
      const prompts = typeof getNameLessonPrompts === 'function' ? getNameLessonPrompts() : {};
      return localizeAssociationQuiz(name, prompts) || ex;
    }
    return makeAssociationQuiz(name) || ex;
  });

  return { ...lesson, exercises };
}

function buildNameLesson(name, colorIdx) {
  const illustration = typeof getNameIllustrationKey === 'function'
    ? getNameIllustrationKey(name)
    : 'book-learn';
  const exercises = [
    {
      type: 'learn',
      prompt: 'Learn the Name',
      arabic: name.arabic,
      name: name.transliteration,
      meaning: name.meaning,
      association: name.association,
      memoryHint: name.memoryHint,
      nameId: name.id,
      illustration
    },
    makeNameQuiz(name, 'What does it mean?'),
    makeAssociationQuiz(name)
  ].filter(Boolean);

  return {
    id: `name-${name.id}`,
    title: name.transliteration,
    icon: name.icon,
    color: LESSON_COLORS[colorIdx % LESSON_COLORS.length],
    xp: 15,
    nameId: name.id,
    lessonType: 'name',
    exercises
  };
}

function getSalahPool() {
  if (typeof getSalahLessonPool === 'function') return getSalahLessonPool();
  return [];
}

function getProphetPool() {
  return typeof PROPHET_STORIES !== 'undefined' ? PROPHET_STORIES : [];
}

function getMannersPool() {
  return [
    {
      title: 'Islamic Manners',
      icon: '👋',
      color: '#ff9600',
      xp: 15,
      lessonType: 'manners',
      lessonKey: 'manners-0',
      exercises: [
        { type: 'learn', prompt: 'Greeting', arabic: 'السَّلَامُ عَلَيْكُمْ', name: 'Assalamu Alaikum', meaning: 'Peace be upon you',
          illustration: 'share-kindness',
          story: 'The Prophet ﷺ said spreading salam increases love between Muslims. Reply: "Wa alaikum assalam!"' },
        { type: 'tap', prompt: 'Complete the greeting', illustration: 'share-kindness', question: 'Reply to: Assalamu Alaikum',
          words: ['Wa', 'alaikum', 'assalam', 'Goodbye', 'Hello'], answer: ['Wa', 'alaikum', 'assalam'] },
        { type: 'quiz', prompt: 'What does it mean?', illustration: 'share-kindness', question: 'Assalamu Alaikum means...',
          options: ['Thank you', 'Peace be upon you', 'Good night'], answer: 1 }
      ]
    },
    {
      title: 'Islamic Manners',
      icon: '🤗',
      color: '#ff6b9d',
      xp: 15,
      lessonType: 'manners',
      lessonKey: 'manners-1',
      exercises: [
        { type: 'learn', prompt: 'Good deed', arabic: 'إِحْسَان', name: 'Ihsan', meaning: 'Doing good with excellence',
          illustration: 'family-hug',
          story: 'The Prophet ﷺ was the most kind person. He smiled, helped others, and was gentle with children and animals.' },
        { type: 'quiz', prompt: 'What would the Prophet ﷺ do?', illustration: 'family-hug',
          question: 'A classmate drops their books. What should you do?',
          options: ['Laugh', 'Help them pick up', 'Walk away'], answer: 1 },
        { type: 'quiz', prompt: 'Select the correct answer', illustration: 'family-hug', question: 'Ihsan means...',
          options: ['Being angry', 'Doing good with excellence', 'Being lazy'], answer: 1 }
      ]
    }
  ];
}

function buildStoryRotation(stories, cycleCount) {
  if (!stories?.length || cycleCount <= 0) return [];
  const result = [];
  let lastId = null;

  while (result.length < cycleCount) {
    let batch = shuffle([...stories]);
    if (lastId && batch[0]?.id === lastId && batch.length > 1) {
      const swapIdx = 1 + Math.floor(Math.random() * (batch.length - 1));
      [batch[0], batch[swapIdx]] = [batch[swapIdx], batch[0]];
    }
    for (const story of batch) {
      if (result.length >= cycleCount) break;
      result.push(story);
      lastId = story.id;
    }
  }
  return result;
}

function buildLearningPath() {
  const nodes = [];
  const salahPool = getSalahPool();
  const prophetPool = getProphetPool();
  const mannersPool = getMannersPool();
  const cycleCount = Math.ceil(NAMES_99.length / 3);
  const pathStories = typeof ISLAMIC_STORIES !== 'undefined' ? ISLAMIC_STORIES : [];
  const storyRotation = buildStoryRotation(pathStories, cycleCount);

  for (let c = 0; c < cycleCount; c++) {
    for (let n = 0; n < 3; n++) {
      const nameId = c * 3 + n + 1;
      if (nameId > NAMES_99.length) break;
      const name = getNameById(nameId);
      const nameColor = LESSON_COLORS[(nameId - 1) % LESSON_COLORS.length];

      nodes.push({
        id: `path-c${c}-ns${n}`,
        kind: 'name-story',
        cycle: c + 1,
        title: `${name.transliteration} Story`,
        color: nameColor,
        nameStoryId: `name-story-${name.id}`,
        nameId: name.id,
        xp: 10
      });

      nodes.push({
        id: `path-c${c}-n${n}`,
        kind: 'name',
        cycle: c + 1,
        title: name.transliteration,
        icon: name.icon,
        color: nameColor,
        xp: 15,
        lesson: buildNameLesson(name, nameId - 1)
      });
    }

    const story = storyRotation[c] || pathStories[c % pathStories.length];
    nodes.push({
      id: `path-c${c}-story`,
      kind: 'story',
      cycle: c + 1,
      title: story.title,
      icon: story.icon,
      color: story.color,
      storyId: story.id,
      xp: story.xp || 25
    });

    const salah = salahPool[c] || salahPool[c % salahPool.length];
    nodes.push({
      id: `path-c${c}-salah`,
      kind: 'salah',
      cycle: c + 1,
      title: salah.title,
      icon: salah.icon,
      color: salah.color,
      xp: salah.xp,
      lesson: { ...salah, id: `path-c${c}-salah` }
    });

    const prophet = prophetPool[c % prophetPool.length];
    nodes.push({
      id: `path-c${c}-prophet`,
      kind: 'prophet',
      cycle: c + 1,
      title: prophet.title,
      color: prophet.color,
      prophetStoryId: prophet.id,
      xp: prophet.xp
    });

    const manners = mannersPool[c % mannersPool.length];
    nodes.push({
      id: `path-c${c}-manners`,
      kind: 'manners',
      cycle: c + 1,
      title: manners.title,
      icon: manners.icon,
      color: manners.color,
      xp: manners.xp,
      lesson: { ...manners, id: `path-c${c}-manners`, lessonKey: `manners-${c % mannersPool.length}` }
    });

    nodes.push({
      id: `path-c${c}-review`,
      kind: 'cycle-review',
      cycle: c + 1,
      reviewCycle: c + 1,
      title: 'Level Review',
      color: '#a855f7',
      xp: 35
    });
  }

  return nodes;
}

var LEARNING_PATH = [];

function initLearningPath() {
  LEARNING_PATH = buildLearningPath();
}

if (typeof window !== 'undefined') {
  window.buildLearningPath = buildLearningPath;
  window.initLearningPath = initLearningPath;
  window.refreshDynamicQuizzes = refreshDynamicQuizzes;
  window.LEARNING_PATH = LEARNING_PATH;
}
