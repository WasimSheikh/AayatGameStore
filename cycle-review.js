/* ===== Level review tests — unlock the next location after passing ===== */

const CYCLE_REVIEW_PASS_RATIO = 0.7;
const CYCLE_REVIEW_QUESTION_COUNT = 8;

function shuffleReview(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getStoryById(storyId) {
  if (!storyId) return null;
  if (typeof getNameKidStoryById === 'function') {
    const ns = getNameKidStoryById(storyId);
    if (ns) return ns;
  }
  if (typeof getProphetStoryById === 'function') {
    const ps = getProphetStoryById(storyId);
    if (ps) return ps;
  }
  if (typeof ISLAMIC_STORIES !== 'undefined') {
    return ISLAMIC_STORIES.find(s => s.id === storyId) || null;
  }
  return null;
}

function getCyclePathNodes(cycleNum) {
  const path = window.LEARNING_PATH || (typeof LEARNING_PATH !== 'undefined' ? LEARNING_PATH : []) || [];
  return path.filter(n => n.cycle === cycleNum && n.kind !== 'cycle-review');
}

function makeReviewNameQuiz(nameId) {
  const name = typeof getNameById === 'function'
    ? getNameById(nameId)
    : (typeof NAMES_99 !== 'undefined' ? NAMES_99.find(n => n.id === nameId) : null);
  if (!name) return null;

  const locName = typeof getLocalizedName === 'function' ? getLocalizedName(nameId) : name;
  const distractorPool = typeof getDistractors === 'function' ? getDistractors(name) : [];
  const distractors = shuffleReview(distractorPool).slice(0, 2).map(d => {
    const ld = typeof getLocalizedName === 'function' ? getLocalizedName(d) : d;
    return ld?.meaning || d.meaning;
  });
  const options = shuffleReview([locName.meaning, ...distractors]);
  const prompt = typeof I18n !== 'undefined' ? I18n.t('review.namePrompt') : 'Name review';
  const question = typeof I18n !== 'undefined'
    ? I18n.t('lesson.meaningQuestion', { name: locName.transliteration, arabic: locName.arabic })
    : `What is the meaning of ${locName.transliteration} (${locName.arabic})?`;

  return {
    type: 'quiz',
    prompt,
    question,
    options,
    answer: options.indexOf(locName.meaning),
    nameId: name.id
  };
}

function extractStoryReviewQuestions(storyId) {
  const story = getStoryById(storyId);
  if (!story?.scenes?.length) return [];

  const prompt = typeof I18n !== 'undefined' ? I18n.t('review.storyPrompt') : 'Story review';
  const out = [];

  story.scenes.forEach((scene, sceneIndex) => {
    if (scene.type !== 'question' || !scene.options?.length || typeof scene.answer !== 'number') return;

    let question = scene.question;
    let options = [...scene.options];
    let answer = scene.answer;

    if (typeof I18n !== 'undefined' && typeof I18n.getStoryScenePack === 'function') {
      const pack = I18n.getStoryScenePack(storyId, sceneIndex);
      if (pack?.question) question = pack.question;
      if (pack?.options?.length) {
        options = [...pack.options];
        answer = typeof pack.answer === 'number' ? pack.answer : answer;
      }
    }

    out.push({ type: 'quiz', prompt, question, options, answer });
  });

  return out;
}

function extractLessonReviewQuestions(lesson) {
  if (!lesson?.exercises?.length) return [];
  const prompt = typeof I18n !== 'undefined' ? I18n.t('review.lessonPrompt') : 'Lesson review';
  const localized = typeof localizeLesson === 'function' ? localizeLesson(lesson) : lesson;

  return localized.exercises
    .filter(ex => ex.type === 'quiz' && ex.options?.length && typeof ex.answer === 'number')
    .map(ex => ({
      type: 'quiz',
      prompt: ex.prompt || prompt,
      question: ex.question,
      options: [...ex.options],
      answer: ex.answer,
      nameId: ex.nameId
    }));
}

function dedupeReviewQuestions(questions) {
  const seen = new Set();
  return questions.filter((q) => {
    const key = `${q.question}|${q.options?.join('//')}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function buildCycleReviewLesson(cycleNum) {
  const nodes = getCyclePathNodes(cycleNum);
  const pool = [];

  nodes.forEach((node) => {
    if (node.kind === 'name' && node.nameId) {
      const quiz = makeReviewNameQuiz(node.nameId);
      if (quiz) pool.push(quiz);
    }
    if (node.kind === 'salah' || node.kind === 'manners') {
      pool.push(...extractLessonReviewQuestions(node.lesson));
    }
    if (node.kind === 'story' && node.storyId) {
      pool.push(...extractStoryReviewQuestions(node.storyId));
    }
    if (node.kind === 'name-story' && node.nameStoryId) {
      pool.push(...extractStoryReviewQuestions(node.nameStoryId));
    }
    if (node.kind === 'prophet' && node.prophetStoryId) {
      pool.push(...extractStoryReviewQuestions(node.prophetStoryId));
    }
  });

  const unique = dedupeReviewQuestions(pool);
  const shuffled = shuffleReview(unique);
  const target = Math.min(CYCLE_REVIEW_QUESTION_COUNT, shuffled.length);
  const minQuestions = Math.min(5, shuffled.length);
  const count = Math.max(minQuestions, target);
  const selected = shuffled.slice(0, count);

  if (typeof buildReviewMatchQuestions === 'function') {
    const matchGames = buildReviewMatchQuestions(cycleNum);
    matchGames.forEach((game) => {
      if (selected.length < count + 1) selected.push(game);
    });
  }

  const place = typeof getLocalizedLevelPlace === 'function'
    ? getLocalizedLevelPlace(cycleNum)
    : (typeof getLevelPlace === 'function' ? getLevelPlace(cycleNum) : { name: `Level ${cycleNum}` });

  const title = typeof I18n !== 'undefined'
    ? I18n.t('path.reviewTitle', { cycle: cycleNum, place: place.name })
    : `Level ${cycleNum} Review`;

  return {
    id: `cycle-review-${cycleNum}`,
    title,
    isCycleReview: true,
    reviewCycle: cycleNum,
    passThreshold: CYCLE_REVIEW_PASS_RATIO,
    xp: 35,
    lessonType: 'cycle-review',
    exercises: selected.length ? selected : [{
      type: 'quiz',
      prompt: typeof I18n !== 'undefined' ? I18n.t('review.fallbackPrompt') : 'Quick check',
      question: typeof I18n !== 'undefined' ? I18n.t('review.fallbackQuestion') : 'Are you ready for the next adventure?',
      options: typeof I18n !== 'undefined'
        ? [I18n.t('review.fallbackYes'), I18n.t('review.fallbackNo')]
        : ['Yes, Bismillah!', 'Not yet'],
      answer: 0
    }]
  };
}

function getCycleReviewPassCount(lesson, correct, total) {
  const threshold = lesson?.passThreshold ?? CYCLE_REVIEW_PASS_RATIO;
  const minCorrect = Math.max(1, Math.ceil(total * threshold));
  return { minCorrect, passed: correct >= minCorrect };
}

if (typeof window !== 'undefined') {
  window.buildCycleReviewLesson = buildCycleReviewLesson;
  window.getCycleReviewPassCount = getCycleReviewPassCount;
  window.getCyclePathNodes = getCyclePathNodes;
}
