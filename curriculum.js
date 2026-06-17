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
  const related = name.relatedIds.map(getNameById).filter(Boolean);
  if (!related.length) return null;
  const partner = related[0];
  return makeQuiz(
    ` ${name.transliteration} connects with ${partner.transliteration}. What does ${partner.transliteration} mean?`,
    partner,
    getDistractors(partner),
    'Association — connect the Names'
  );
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
      story: name.story,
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
  return [
    {
      title: 'Salah Basics',
      icon: '🕌',
      color: '#1cb0f6',
      xp: 20,
      lessonType: 'salah',
      lessonKey: 'salah-0',
      exercises: [
        { type: 'learn', prompt: 'Did you know?', arabic: 'صَلَاة', name: 'Salah', meaning: 'Prayer',
          illustration: 'masjid',
          story: 'Muslims pray 5 times a day to remember Allah. Salah connects our heart to our Creator!' },
        { type: 'quiz', prompt: 'Select the correct answer', illustration: 'masjid',
          question: 'How many times do Muslims pray each day?',
          options: ['3 times', '5 times', '7 times'], answer: 1 },
        { type: 'quiz', prompt: 'Select the correct answer', illustration: 'dua-hands',
          question: 'What do we say to start prayer?',
          options: ['Bismillah', 'Allahu Akbar', 'Alhamdulillah'], answer: 1 }
      ]
    },
    {
      title: 'Salah Basics',
      icon: '🕌',
      color: '#2dd4bf',
      xp: 20,
      lessonType: 'salah',
      lessonKey: 'salah-1',
      exercises: [
        { type: 'learn', prompt: 'New word', arabic: 'وُضُوء', name: 'Wudu', meaning: 'Ablution (washing before prayer)',
          illustration: 'wudu-home',
          story: 'Before Salah, we wash our hands, mouth, nose, face, arms, head, and feet. Wudu makes us clean for Allah!' },
        { type: 'tap', prompt: 'Put in order', illustration: 'wudu-home', question: 'We do Wudu BEFORE...',
          words: ['eating', 'Salah', 'sleeping', 'playing'], answer: ['Salah'] },
        { type: 'quiz', prompt: 'True or false?', illustration: 'wudu-home', question: 'Wudu means washing before prayer.',
          options: ['True', 'False'], answer: 0 }
      ]
    }
  ];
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

    const salah = salahPool[c % salahPool.length];
    nodes.push({
      id: `path-c${c}-salah`,
      kind: 'salah',
      cycle: c + 1,
      title: salah.title,
      icon: salah.icon,
      color: salah.color,
      xp: salah.xp,
      lesson: { ...salah, id: `path-c${c}-salah`, lessonKey: `salah-${c % salahPool.length}` }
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
  window.LEARNING_PATH = LEARNING_PATH;
}
