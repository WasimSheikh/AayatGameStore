/* ===== Localization helpers — lessons, path, names ===== */

function getLocalizedName(nameOrId) {
  const name = typeof nameOrId === 'object'
    ? nameOrId
    : (typeof getNameById === 'function'
      ? getNameById(nameOrId)
      : (typeof NAMES_99 !== 'undefined' ? NAMES_99.find(n => n.id === nameOrId) : null));
  if (!name) return null;
  if (typeof I18n === 'undefined' || I18n.getLang() === 'en') return name;
  const pack = I18n.locales[I18n.getLang()]?.nameMeanings?.[String(name.id)];
  if (!pack) return name;
  return { ...name, ...pack };
}

function getNameLessonPrompts() {
  const lang = I18n.getLang();
  return I18n.locales[lang]?.nameLessonPrompts
    || I18n.locales.en?.nameLessonPrompts
    || {};
}

function localizeMeaningQuiz(name, prompts) {
  const distractors = (typeof getDistractors === 'function' ? getDistractors(name) : [])
    .map(getLocalizedName);
  const options = typeof shuffle === 'function'
    ? shuffle([name.meaning, ...distractors.map(d => d.meaning)])
    : [name.meaning, ...distractors.map(d => d.meaning)];
  return {
    type: 'quiz',
    prompt: prompts.quiz || I18n.t('lesson.whatDoesItMean'),
    question: I18n.t('lesson.meaningQuestion', { name: name.transliteration, arabic: name.arabic }),
    options,
    answer: options.indexOf(name.meaning),
    nameId: name.id
  };
}

function localizeAssociationQuiz(name, prompts) {
  const baseName = typeof getNameById === 'function' ? getNameById(name.id) : name;
  const pickPartner = typeof pickRelatedPartner === 'function'
    ? pickRelatedPartner
    : (n) => {
      const related = (n.relatedIds || []).map(id => getLocalizedName(id)).filter(Boolean);
      return related.length ? related[0] : null;
    };
  const partnerBase = pickPartner(baseName || name);
  if (!partnerBase) return null;
  const partner = getLocalizedName(partnerBase);
  const getDistractorFn = typeof getAssociationDistractors === 'function'
    ? getAssociationDistractors
    : getDistractors;
  const distractors = getDistractorFn(baseName || name, partnerBase)
    .map(getLocalizedName);
  const options = typeof shuffle === 'function'
    ? shuffle([partner.meaning, ...distractors.map(d => d.meaning)])
    : [partner.meaning, ...distractors.map(d => d.meaning)];
  return {
    type: 'quiz',
    prompt: prompts.association || I18n.t('lesson.association'),
    question: I18n.t('lesson.associationQuestion', {
      name: name.transliteration,
      partner: partner.transliteration
    }),
    options,
    answer: options.indexOf(partner.meaning),
    nameId: partner.id,
    quizKind: 'association'
  };
}

function localizeNameLesson(lesson) {
  const name = getLocalizedName(lesson.nameId);
  if (!name) return lesson;
  const prompts = getNameLessonPrompts();
  const exercises = [];

  lesson.exercises.forEach((ex, idx) => {
    if (ex.type === 'learn') {
      exercises.push({
        ...ex,
        prompt: prompts.learn || I18n.t('lesson.learnTheName'),
        meaning: name.meaning,
        association: name.association,
        memoryHint: name.memoryHint,
        illustration: ex.illustration || (typeof getNameIllustrationKey === 'function'
          ? getNameIllustrationKey(name) : undefined)
      });
      return;
    }
    if (ex.type === 'quiz') {
      if (idx === 2 || (ex.question && /connects with/i.test(ex.question))) {
        const assoc = localizeAssociationQuiz(name, prompts);
        if (assoc) exercises.push(assoc);
        return;
      }
      exercises.push(localizeMeaningQuiz(name, prompts));
      return;
    }
    exercises.push(ex);
  });

  return { ...lesson, title: name.transliteration, exercises };
}

function getLessonPackKey(lesson) {
  if (lesson.lessonKey) return lesson.lessonKey;
  if (lesson.id?.startsWith('name-')) return lesson.id;
  if (lesson.lessonType === 'salah') {
    const first = lesson.exercises?.[0]?.name;
    return first === 'Wudu' ? 'salah-1' : 'salah-0';
  }
  if (lesson.lessonType === 'manners') {
    const icon = lesson.icon;
    return icon === '🤗' ? 'manners-1' : 'manners-0';
  }
  return null;
}

function localizeLesson(lesson) {
  if (!lesson) return lesson;
  if (typeof I18n === 'undefined' || I18n.getLang() === 'en') return lesson;
  if (lesson.lessonType === 'name' || lesson.nameId) return localizeNameLesson(lesson);

  const key = getLessonPackKey(lesson);
  const pack = key ? I18n.locales[I18n.getLang()]?.lessonPacks?.[key] : null;
  if (!pack) return lesson;

  const baseExercises = lesson.exercises || [];
  const packExercises = pack.exercises || baseExercises;

  return {
    ...lesson,
    title: pack.title || lesson.title,
    exercises: packExercises.map((ex, i) => ({
      ...ex,
      illustration: ex.illustration || baseExercises[i]?.illustration
    }))
  };
}

function getLocalizedStoryTitle(storyId) {
  const pack = typeof I18n !== 'undefined' ? I18n.getStoryScenePack(storyId, 0) : null;
  if (pack?.title) return pack.title;
  const story = typeof ISLAMIC_STORIES !== 'undefined'
    ? ISLAMIC_STORIES.find(s => s.id === storyId)
    : null;
  if (story) return story.title;
  const prophet = typeof getProphetStoryById === 'function' ? getProphetStoryById(storyId) : null;
  return prophet?.title || storyId;
}

function localizePathNode(node) {
  if (!node || typeof I18n === 'undefined') return node;
  const copy = { ...node };

  if (node.kind === 'cycle-review') {
    copy.title = I18n.t('path.reviewTitle', {
      cycle: node.cycle,
      place: getLocalizedLevelPlace(node.cycle).name
    });
    return copy;
  } else if (node.kind === 'name-story' && node.nameId) {
    const name = getLocalizedName(node.nameId);
    const packTitle = I18n.getStoryScenePack(node.nameStoryId, 0)?.title;
    copy.title = packTitle || I18n.t('path.nameStoryTitle', { name: name?.transliteration || '' });
  } else if (node.kind === 'name' && node.nameId) {
    const name = getLocalizedName(node.nameId);
    if (name) copy.title = name.transliteration;
    if (node.lesson) copy.lesson = localizeLesson(node.lesson);
  } else if (node.kind === 'story' && node.storyId) {
    copy.title = getLocalizedStoryTitle(node.storyId);
  } else if (node.kind === 'prophet' && node.prophetStoryId) {
    copy.title = getLocalizedStoryTitle(node.prophetStoryId);
  } else if ((node.kind === 'salah' || node.kind === 'manners') && node.lesson) {
    const loc = localizeLesson(node.lesson);
    copy.title = loc.title;
    copy.lesson = loc;
  }

  return copy;
}

function getLocalizedPathData() {
  const path = window.LEARNING_PATH || (typeof LEARNING_PATH !== 'undefined' ? LEARNING_PATH : []) || [];
  return path.map(localizePathNode);
}

function getLocalizedLevelPlace(cycle) {
  const place = typeof getLevelPlace === 'function'
    ? getLevelPlace(cycle)
    : { theme: 'park', name: 'Sunny Park' };
  if (typeof I18n === 'undefined') return place;
  const key = `path.place.${place.theme}`;
  const translated = I18n.t(key);
  return {
    ...place,
    name: translated !== key ? translated : place.name
  };
}

function getNodeKindLabelI18n(kind) {
  const key = `path.node.${kind}`;
  if (typeof I18n === 'undefined') return getNodeKindLabel?.(kind) || 'Lesson';
  const label = I18n.t(key);
  return label !== key ? label : (getNodeKindLabel?.(kind) || I18n.t('path.node.lesson'));
}

function getLocalizedStoryMeta(story) {
  if (!story || typeof I18n === 'undefined' || I18n.getLang() === 'en') return story;
  const pack = I18n.getStoryScenePack(story.id, 0);
  if (!pack?.title) return story;
  return { ...story, title: pack.title, subtitle: pack.subtitle || story.subtitle };
}

if (typeof window !== 'undefined') {
  window.getLocalizedName = getLocalizedName;
  window.localizeLesson = localizeLesson;
  window.localizePathNode = localizePathNode;
  window.getLocalizedPathData = getLocalizedPathData;
  window.getLocalizedLevelPlace = getLocalizedLevelPlace;
  window.getNodeKindLabelI18n = getNodeKindLabelI18n;
  window.getLocalizedStoryTitle = getLocalizedStoryTitle;
  window.getLocalizedStoryMeta = getLocalizedStoryMeta;
}
