/* ===== Internationalization — language picker, UI & story localization ===== */

const NOOR_LANGUAGES = [
  { id: 'en', flag: '🇬🇧', label: 'English', nativeLabel: 'English', speechLang: 'en-US', dir: 'ltr' },
  { id: 'ar', flag: '🇸🇦', label: 'Arabic', nativeLabel: 'العربية', speechLang: 'ar-SA', dir: 'rtl' },
  { id: 'ur', flag: '🇵🇰', label: 'Urdu', nativeLabel: 'اردو', speechLang: 'ur-PK', dir: 'rtl' },
  { id: 'tr', flag: '🇹🇷', label: 'Turkish', nativeLabel: 'Türkçe', speechLang: 'tr-TR', dir: 'ltr' },
  { id: 'id', flag: '🇮🇩', label: 'Indonesian', nativeLabel: 'Bahasa Indonesia', speechLang: 'id-ID', dir: 'ltr' },
  { id: 'fr', flag: '🇫🇷', label: 'French', nativeLabel: 'Français', speechLang: 'fr-FR', dir: 'ltr' },
  { id: 'ms', flag: '🇲🇾', label: 'Malay', nativeLabel: 'Bahasa Melayu', speechLang: 'ms-MY', dir: 'ltr' }
];

const I18n = {
  lang: 'en',
  locales: {},

  register(lang, data) {
    const existing = this.locales[lang] || {};
    const merged = { ...existing, ...data };

    if (data.ui) merged.ui = { ...(existing.ui || {}), ...data.ui };
    if (data.stories) merged.stories = { ...(existing.stories || {}), ...data.stories };
    if (data.nameMeanings) merged.nameMeanings = { ...(existing.nameMeanings || {}), ...data.nameMeanings };
    if (data.lessonPacks) merged.lessonPacks = { ...(existing.lessonPacks || {}), ...data.lessonPacks };
    if (data.nameTemplates) merged.nameTemplates = { ...(existing.nameTemplates || {}), ...data.nameTemplates };
    if (data.nameLessonPrompts) {
      merged.nameLessonPrompts = { ...(existing.nameLessonPrompts || {}), ...data.nameLessonPrompts };
    }

    this.locales[lang] = merged;
  },

  getLang() {
    return this.lang;
  },

  getLanguageMeta(id) {
    return NOOR_LANGUAGES.find(l => l.id === id) || NOOR_LANGUAGES[0];
  },

  setLang(lang) {
    const meta = this.getLanguageMeta(lang);
    if (this.lang === meta.id) {
      this.updateLanguageDisplays();
      return;
    }
    this.lang = meta.id;
    if (typeof UserSettings !== 'undefined') {
      UserSettings.data.language = meta.id;
      UserSettings.save();
    }
    this.apply();
  },

  t(key, vars = {}) {
    const pack = this.locales[this.lang]?.ui || {};
    const fallback = this.lang === 'en' ? {} : (this.locales.en?.ui || {});
    let str = pack[key] ?? fallback[key];
    if (str == null || str === key) {
      if (this.lang !== 'en' && fallback[key]) str = fallback[key];
      else str = key;
    }
    Object.keys(vars).forEach((k) => {
      str = str.replace(new RegExp(`\\{${k}\\}`, 'g'), vars[k]);
    });
    return str;
  },

  getNameTemplate(group, lang) {
    const l = lang || this.lang;
    return this.locales[l]?.nameTemplates?.[group]
      || this.locales[l]?.nameTemplates?.default
      || null;
  },

  getStoryScenePack(storyId, sceneIndex, lang) {
    const l = lang || this.lang;
    const scenes = this.locales[l]?.stories?.[storyId];
    if (!scenes || !scenes[sceneIndex]) return null;
    return scenes[sceneIndex];
  },

  apply() {
    if (typeof document === 'undefined') return;
    const meta = this.getLanguageMeta(this.lang);
    document.documentElement.lang = meta.id;
    document.documentElement.dir = meta.dir;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (key) el.textContent = this.t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (key) el.placeholder = this.t(key);
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.dataset.i18nTitle;
      if (key) el.title = this.t(key);
    });

    this.updateLanguageDisplays();
    if (typeof document !== 'undefined') {
      document.title = this.t('app.title');
    }
    if (typeof refreshHomeGreeting === 'function') refreshHomeGreeting();
    if (typeof refreshOpeningSplashText === 'function') refreshOpeningSplashText();
    if (typeof syncSettingsForm === 'function') syncSettingsForm();
    if (typeof updateVoiceToggleUI === 'function') updateVoiceToggleUI();
    if (typeof activeStory !== 'undefined' && activeStory && typeof renderStoryScene === 'function') {
      renderStoryScene();
    }
    const homeReady = typeof window.isAppHomeReady === 'function' && window.isAppHomeReady();
    if (homeReady) {
      if (typeof renderPath === 'function') renderPath();
      if (typeof renderNamesProgress === 'function') renderNamesProgress();
    }
    if (typeof updateCompleteRedoButton === 'function') updateCompleteRedoButton();
    if (typeof activeLessonSource !== 'undefined' && activeLessonSource) {
      activeLesson = typeof prepareLessonForPlay === 'function'
        ? prepareLessonForPlay(activeLessonSource)
        : (typeof localizeLesson === 'function' ? localizeLesson(activeLessonSource) : activeLessonSource);
    }
    if (typeof activeLesson !== 'undefined' && activeLesson && typeof renderExercise === 'function') {
      renderExercise();
    }
  },

  updateLanguageDisplays() {
    const meta = this.getLanguageMeta(this.lang);
    const label = `${meta.flag} ${meta.nativeLabel}`;

    const current = typeof document !== 'undefined' ? document.getElementById('currentLanguageDisplay') : null;
    if (current) current.textContent = label;

    const badge = typeof document !== 'undefined' ? document.getElementById('languageBadge') : null;
    if (badge) {
      badge.textContent = meta.flag;
      badge.title = meta.nativeLabel;
      badge.setAttribute('aria-label', this.t('settings.currentLanguage', { language: meta.nativeLabel }));
    }

    document.querySelectorAll('.language-option').forEach((btn) => {
      const active = btn.dataset.language === this.lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }
};

function localizeScene(scene, story, sceneIndex) {
  if (!scene) return scene;
  const lang = I18n.getLang();
  if (lang === 'en') return scene;

  const pack = I18n.getStoryScenePack(story?.id, sceneIndex, lang);
  if (pack) return { ...scene, ...pack };

  if (story?.isNameStory && story?.nameId) {
    let localized = localizeGeneratedNameScene(scene, story, sceneIndex, lang);
    if (scene.type === 'lesson') {
      localized = localizeNameStoryLessonScene(localized, story, lang);
    }
    return localized;
  }

  return scene;
}

function localizeNameStoryLessonScene(scene, story, lang) {
  const name = typeof getLocalizedName === 'function'
    ? getLocalizedName(story.nameId)
    : (typeof NAMES_99 !== 'undefined' ? NAMES_99.find(n => n.id === story.nameId) : null);
  if (!name) return scene;

  const copy = { ...scene };
  copy.title = I18n.t('story.whatWeLearned');
  const tpl = I18n.getNameTemplate('default', lang);
  if (tpl?.lesson) {
    copy.text = tpl.lesson
      .replace(/\{name\}/g, name.transliteration)
      .replace(/\{meaning\}/g, name.meaning);
  } else {
    copy.text = `${name.transliteration} (${name.arabic}) — ${name.meaning}. ${name.story || ''}`;
  }
  return copy;
}

function localizeGeneratedNameScene(scene, story, sceneIndex, lang) {
  if (story?.nameId > 6) return scene;

  const name = typeof getLocalizedName === 'function'
    ? getLocalizedName(story.nameId)
    : (typeof NAMES_99 !== 'undefined' ? NAMES_99.find(n => n.id === story.nameId) : null);
  const group = name?.group || 'default';
  const tpl = I18n.getNameTemplate(group, lang) || I18n.getNameTemplate('default', lang);
  if (!tpl) return scene;

  const cast = typeof KID_CASTS !== 'undefined' ? KID_CASTS[story.nameId % KID_CASTS.length] : { hero: 'Amina', buddy: 'Yusuf', grownup: 'Mama' };
  const hero = cast.hero;
  const buddy = cast.buddy;
  const grownup = cast.grownup;
  const trans = name?.transliteration || '';
  const meaning = name?.meaning || '';

  const copy = { ...scene };
  switch (scene.type) {
    case 'title':
      copy.title = tpl.title;
      copy.subtitle = tpl.subtitle || I18n.t('nameStory.discover', { name: trans });
      break;
    case 'narration':
      if (sceneIndex === 1) copy.text = `${hero} ${tpl.setup}`;
      break;
    case 'dialogue':
      if (scene.character === hero) copy.text = `${hero} ${tpl.problem}`;
      else if (scene.character === grownup) {
        copy.text = `${tpl.wisdom} ${I18n.t('nameStory.thisNameIs', { name: trans, meaning })}`;
      } else if (scene.character === buddy || sceneIndex === 4) {
        copy.text = I18n.t('nameStory.buddyLine', { name: trans });
      }
      break;
    case 'question':
      copy.question = tpl.question;
      if (tpl.options) copy.options = [...tpl.options];
      break;
    case 'lesson':
      copy.title = I18n.t('story.whatWeLearned');
      copy.text = (tpl.lesson || scene.text)
        .replace(/\{name\}/g, trans)
        .replace(/\{meaning\}/g, meaning);
      break;
    default:
      break;
  }
  return copy;
}

function getLocalizedStorySpeech(scene, story, sceneIndex) {
  const localized = localizeScene(scene, story, sceneIndex);
  const lang = I18n.getLang();

  if (typeof buildSceneSpeakText === 'function') {
    const text = buildSceneSpeakText(localized, story);
    if (lang === 'en' && typeof prepareSpeechText === 'function') {
      return prepareSpeechText(text);
    }
    return text;
  }
  return localized.speak || localized.text || localized.question || '';
}

if (typeof window !== 'undefined') {
  window.I18n = I18n;
  window.NOOR_LANGUAGES = NOOR_LANGUAGES;
  window.localizeScene = localizeScene;
  window.getLocalizedStorySpeech = getLocalizedStorySpeech;
}
