/* ===== Alphabet learning path ===== */

function makeLetterQuiz(letter) {
  const distractors = getLetterDistractors(letter, 2);
  const options = typeof shuffle === 'function'
    ? shuffle([letter.letter, ...distractors.map(d => d.letter)])
    : [letter.letter, ...distractors.map(d => d.letter)];
  return {
    type: 'quiz',
    prompt: typeof I18n !== 'undefined' ? I18n.t('alphabet.pickLetter') : 'Pick the letter',
    question: typeof I18n !== 'undefined'
      ? I18n.t('alphabet.whichLetter', { name: letter.name })
      : `Which letter is ${letter.name}?`,
    options,
    answer: options.indexOf(letter.letter),
    letterId: letter.id
  };
}

function buildAlphabetLesson(letter, colorIdx) {
  const colors = typeof LESSON_COLORS !== 'undefined'
    ? LESSON_COLORS
    : ['#58cc02', '#1cb0f6', '#ffc800', '#ce82ff', '#ff9600', '#2dd4bf', '#ff6b9d', '#a855f7'];

  return {
    id: `alphabet-${letter.id}`,
    title: letter.name,
    icon: letter.letter,
    color: colors[colorIdx % colors.length],
    xp: 12,
    letterId: letter.id,
    lessonType: 'alphabet',
    exercises: [
      {
        type: 'learn',
        prompt: typeof I18n !== 'undefined' ? I18n.t('alphabet.learnPrompt') : 'Meet the letter',
        arabic: letter.letter,
        name: letter.name,
        meaning: `${letter.transliteration} — "${letter.sound}" sound`,
        story: letter.story,
        association: `${letter.exampleArabic} = ${letter.exampleWord}`,
        memoryHint: letter.memoryHint,
        letterId: letter.id,
        illustration: 'book-learn'
      },
      {
        type: 'letter-slide',
        prompt: typeof I18n !== 'undefined' ? I18n.t('alphabet.slidePrompt') : 'Meet the letter',
        letter: letter.letter,
        letterName: letter.name,
        transliteration: letter.transliteration,
        sound: letter.sound,
        exampleWord: letter.exampleWord,
        exampleArabic: letter.exampleArabic,
        letterId: letter.id
      },
      {
        type: 'trace',
        prompt: typeof I18n !== 'undefined' ? I18n.t('alphabet.tracePrompt') : 'Trace the letter',
        letter: letter.letter,
        letterName: letter.name,
        letterId: letter.id,
        rounds: 1
      },
      {
        type: 'write',
        prompt: typeof I18n !== 'undefined' ? I18n.t('alphabet.writePrompt') : 'Write the letter',
        letter: letter.letter,
        letterName: letter.name,
        letterId: letter.id,
        rounds: 1
      },
      makeLetterQuiz(letter)
    ]
  };
}

function buildAlphabetPath() {
  const nodes = [];
  const colors = typeof LESSON_COLORS !== 'undefined'
    ? LESSON_COLORS
    : ['#58cc02', '#1cb0f6', '#ffc800', '#ce82ff'];

  ARABIC_LETTERS.forEach((letter, i) => {
    const unit = Math.floor(i / 7) + 1;
    const color = colors[i % colors.length];
    nodes.push({
      id: `alpha-${letter.id}`,
      kind: 'alphabet',
      cycle: unit,
      title: letter.name,
      icon: letter.letter,
      color,
      xp: 12,
      letterId: letter.id,
      lesson: buildAlphabetLesson(letter, i)
    });
  });

  return nodes;
}

var ALPHABET_PATH = [];

function initAlphabetPath() {
  ALPHABET_PATH = buildAlphabetPath();
}

if (typeof window !== 'undefined') {
  window.buildAlphabetPath = buildAlphabetPath;
  window.initAlphabetPath = initAlphabetPath;
  window.ALPHABET_PATH = ALPHABET_PATH;
}

initAlphabetPath();
