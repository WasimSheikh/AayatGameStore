/* ===== Learn-based quiz generation — questions tied to what kids just learned ===== */

function quizT(key, params, fallback) {
  if (typeof I18n !== 'undefined') {
    const line = I18n.t(key, params);
    if (line && line !== key) return line;
  }
  if (typeof fallback === 'function') return fallback(params);
  return fallback || key;
}

function getLearnExercise(lesson) {
  return lesson?.exercises?.find(ex => ex.type === 'learn') || null;
}

function firstStorySentence(story) {
  if (!story) return '';
  const trimmed = String(story).trim();
  const match = trimmed.match(/^[^.!?]+[.!?]?/);
  return match ? match[0].trim() : trimmed.slice(0, 90);
}

function pickWrongStoryOptions(learn, lesson) {
  const key = lesson.lessonKey || '';
  if (lesson.lessonType === 'salah') {
    if (key === 'salah-1' || learn.name === 'Wudu') {
      return [
        quizT('lesson.wrongSalahWudu1', {}, 'Wudu means eating before bed.'),
        quizT('lesson.wrongSalahWudu2', {}, 'We do Wudu after Salah.')
      ];
    }
    return [
      quizT('lesson.wrongSalah1', {}, 'Muslims pray once a year.'),
      quizT('lesson.wrongSalah2', {}, 'Salah means sleeping at night.')
    ];
  }
  if (lesson.lessonType === 'manners') {
    return [
      quizT('lesson.wrongManners1', {}, 'We should never greet anyone.'),
      quizT('lesson.wrongManners2', {}, 'Being kind means ignoring people who need help.')
    ];
  }
  if (lesson.lessonType === 'name' || lesson.nameId) {
    return [
      quizT('lesson.wrongNameStory1', { name: learn.name || '' }, () => `${learn.name || 'This Name'} has no special meaning.`),
      quizT('lesson.wrongNameStory2', {}, 'We never use this Name when talking to Allah.')
    ];
  }
  return [
    quizT('lesson.wrongGeneric1', {}, 'That is not what we learned.'),
    quizT('lesson.wrongGeneric2', {}, 'The lesson said something different.')
  ];
}

function getMeaningDistractors(learn, lesson) {
  if (lesson.lessonType === 'salah') {
    return [
      quizT('lesson.wrongMeaningFood', {}, 'Food'),
      quizT('lesson.wrongMeaningSleep', {}, 'Sleep')
    ];
  }
  if (lesson.lessonType === 'manners') {
    return [
      quizT('lesson.wrongMeaningRude', {}, 'Being rude'),
      quizT('lesson.wrongMeaningLazy', {}, 'Being lazy')
    ];
  }
  return [];
}

function makeMeaningQuiz(learn, lesson) {
  let distractors = getMeaningDistractors(learn, lesson);
  if (lesson.lessonType === 'name' || lesson.nameId) {
    const name = typeof getLocalizedName === 'function'
      ? getLocalizedName(learn.nameId || lesson.nameId)
      : (typeof getNameById === 'function' ? getNameById(learn.nameId || lesson.nameId) : null);
    if (name && typeof getDistractors === 'function') {
      distractors = getDistractors(name, 2).map(n =>
        (typeof getLocalizedName === 'function' ? getLocalizedName(n) : n).meaning
      );
    }
  }
  while (distractors.length < 2) {
    distractors.push(quizT('lesson.wrongGeneric1', {}, 'Something else'));
  }

  const options = typeof shuffle === 'function'
    ? shuffle([learn.meaning, ...distractors.slice(0, 2)])
    : [learn.meaning, ...distractors.slice(0, 2)];

  return {
    type: 'quiz',
    prompt: quizT('lesson.whatDoesItMean', {}, 'What does it mean?'),
    question: learn.arabic
      ? quizT('lesson.meaningQuestion', { name: learn.name || '', arabic: learn.arabic },
        () => `What is the meaning of ${learn.name || ''} (${learn.arabic})?`)
      : quizT('lesson.meaningQuestionShort', { name: learn.name || '' },
        () => `What is the meaning of ${learn.name || ''}?`),
    options,
    answer: options.indexOf(learn.meaning),
    nameId: learn.nameId || lesson.nameId,
    illustration: learn.illustration
  };
}

function makeStoryRecallQuiz(learn, lesson) {
  const story = learn.story || learn.memoryHint || '';
  if (story.length < 12) return null;

  const correct = firstStorySentence(story);
  const wrong = pickWrongStoryOptions(learn, lesson);
  const options = typeof shuffle === 'function'
    ? shuffle([correct, ...wrong.slice(0, 2)])
    : [correct, ...wrong.slice(0, 2)];

  const topic = learn.name || learn.meaning || lesson.title || '';

  return {
    type: 'quiz',
    prompt: quizT('lesson.fromWhatYouLearned', {}, 'From what you learned'),
    question: quizT('lesson.storyTrueQuestion', { topic },
      () => `Which sentence is from what you just learned about ${topic}?`),
    options,
    answer: options.indexOf(correct),
    nameId: learn.nameId || lesson.nameId,
    illustration: learn.illustration
  };
}

function makeSalahFactQuiz(learn, lesson) {
  if (learn.reviewQuestion && learn.reviewOptions?.length) {
    const options = [...learn.reviewOptions];
    const answer = typeof learn.reviewAnswer === 'number'
      ? learn.reviewAnswer
      : options.indexOf(learn.reviewAnswer);
    const isTrueFalse = options.length === 2 &&
      options.every(o => /^(true|false|صح|خط|benar|salah|betul)/i.test(String(o)));
    return {
      type: 'quiz',
      prompt: isTrueFalse
        ? quizT('lesson.trueOrFalse', {}, 'True or false?')
        : quizT('lesson.fromWhatYouLearned', {}, 'From what you learned'),
      question: learn.reviewQuestion,
      options,
      answer: answer >= 0 ? answer : 0,
      illustration: learn.illustration
    };
  }

  const key = lesson.lessonKey || (learn.name === 'Wudu' ? 'salah-1' : 'salah-0');
  if (key === 'salah-1') {
    const options = [
      quizT('lesson.true', {}, 'True'),
      quizT('lesson.false', {}, 'False')
    ];
    return {
      type: 'quiz',
      prompt: quizT('lesson.trueOrFalse', {}, 'True or false?'),
      question: quizT('lesson.wuduBeforeSalahQuestion', {},
        () => 'We do Wudu before Salah.'),
      options,
      answer: 0,
      illustration: learn.illustration
    };
  }

  return makeStoryRecallQuiz(learn, lesson);
}

function makeMannersFactQuiz(learn, lesson) {
  const key = lesson.lessonKey || (lesson.icon === '🤗' ? 'manners-1' : 'manners-0');
  if (key === 'manners-1') {
    const options = [
      quizT('lesson.laughAtThem', {}, 'Laugh'),
      quizT('lesson.helpPickUp', {}, 'Help them pick up'),
      quizT('lesson.walkAway', {}, 'Walk away')
    ];
    return {
      type: 'quiz',
      prompt: quizT('lesson.fromWhatYouLearned', {}, 'From what you learned'),
      question: quizT('lesson.ihsanKindQuestion', {},
        () => 'A classmate drops their books. What should you do?'),
      options,
      answer: 1,
      illustration: learn.illustration
    };
  }

  const options = [
    quizT('lesson.salamReplyGoodbye', {}, 'Goodbye'),
    quizT('lesson.salamReplyCorrect', {}, 'Wa alaikum assalam'),
    quizT('lesson.salamReplyThanks', {}, 'Thank you')
  ];
  return {
    type: 'quiz',
    prompt: quizT('lesson.fromWhatYouLearned', {}, 'From what you learned'),
    question: learn.arabic
      ? quizT('lesson.salamReplyQuestion', { arabic: learn.arabic },
        () => `How do you reply to: ${learn.arabic}?`)
      : quizT('lesson.salamReplyQuestionShort', { name: learn.name || '' },
        () => `How do you reply to ${learn.name || 'the greeting'}?`),
    options,
    answer: 1,
    illustration: learn.illustration
  };
}

function buildQuizzesFromLearn(lesson, learn) {
  if (!learn) return [];

  if (lesson.lessonType === 'name' || lesson.nameId) {
    return [makeMeaningQuiz(learn, lesson), makeStoryRecallQuiz(learn, lesson)].filter(Boolean);
  }
  if (lesson.lessonType === 'salah') {
    return [makeMeaningQuiz(learn, lesson), makeSalahFactQuiz(learn, lesson)].filter(Boolean);
  }
  if (lesson.lessonType === 'manners') {
    return [makeMeaningQuiz(learn, lesson), makeMannersFactQuiz(learn, lesson)].filter(Boolean);
  }
  return [makeMeaningQuiz(learn, lesson), makeStoryRecallQuiz(learn, lesson)].filter(Boolean);
}

function alignTapFromLearn(exercises, learn, lesson) {
  if (!learn) return exercises;

  return exercises.map(ex => {
    if (ex.type !== 'tap') return ex;

    if (lesson.lessonType === 'manners' && (lesson.lessonKey === 'manners-0' || lesson.icon === '👋')) {
      const greeting = learn.arabic || learn.name || 'Assalamu Alaikum';
      return {
        ...ex,
        question: quizT('lesson.salamTapQuestion', { arabic: greeting },
          () => `Reply to: ${greeting}`),
        words: ex.words || ['Wa', 'alaikum', 'assalam', 'Goodbye', 'Hello'],
        answer: ex.answer || ['Wa', 'alaikum', 'assalam'],
        illustration: ex.illustration || learn.illustration
      };
    }

    if (lesson.lessonType === 'salah' && (lesson.lessonKey === 'salah-1' || learn.name === 'Wudu')) {
      return {
        ...ex,
        question: quizT('lesson.wuduTapQuestion', {},
          () => 'We do Wudu BEFORE...'),
        words: ex.words || ['eating', 'Salah', 'sleeping', 'playing'],
        answer: ex.answer || ['Salah'],
        illustration: ex.illustration || learn.illustration
      };
    }

    return ex;
  });
}

function alignLessonQuizzesFromLearn(lesson) {
  if (!lesson?.exercises?.length) return lesson;
  if (lesson.isCycleReview || lesson.lessonType === 'cycle-review') return lesson;
  if (lesson.isPostStoryGame || lesson.lessonType === 'story-game') return lesson;
  if (lesson.lessonType === 'alphabet') return lesson;

  const learn = getLearnExercise(lesson);
  if (!learn) return lesson;

  const newQuizzes = buildQuizzesFromLearn(lesson, learn);
  if (!newQuizzes.length) return lesson;

  let quizIdx = 0;
  const exercises = lesson.exercises
    .map((ex) => {
      if (ex.type !== 'quiz') return ex;
      if (ex.options?.length && typeof ex.answer === 'number') return ex;
      if (quizIdx >= newQuizzes.length) return null;
      const next = { ...newQuizzes[quizIdx], prompt: ex.prompt || newQuizzes[quizIdx].prompt };
      quizIdx++;
      return next;
    })
    .filter(Boolean);

  return { ...lesson, exercises: alignTapFromLearn(exercises, learn, lesson) };
}

function prepareLessonForPlay(lesson) {
  if (!lesson?.exercises?.length) return lesson;
  let raw = lesson;
  if (typeof localizeLesson === 'function') raw = localizeLesson(raw);
  if (typeof refreshDynamicQuizzes === 'function') raw = refreshDynamicQuizzes(raw);
  if (typeof enrichLessonWithTileGames === 'function') raw = enrichLessonWithTileGames(raw);
  return alignLessonQuizzesFromLearn(raw);
}

if (typeof window !== 'undefined') {
  window.alignLessonQuizzesFromLearn = alignLessonQuizzesFromLearn;
  window.buildQuizzesFromLearn = buildQuizzesFromLearn;
  window.prepareLessonForPlay = prepareLessonForPlay;
}
