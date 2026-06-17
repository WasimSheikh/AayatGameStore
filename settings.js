/* ===== Settings, personal encourager & natural voiceover ===== */

const SETTINGS_KEY = 'noorquest_settings';
const VOICE_PREF_KEY = 'noorquest_voice';
let settingsBound = false;

const UserSettings = {
  data: { name: '', encourager: 'moon', voice: false, language: 'en' },

  load() {
    if (typeof ProfileManager !== 'undefined') {
      ProfileManager.ensureLoaded();
      ProfileManager.applyActiveToUserSettings(this);
      return this.data;
    }
    try {
      const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY));
      if (saved) this.data = { ...this.data, ...saved };
    } catch { /* keep defaults */ }
    if (typeof NOOR_LANGUAGES !== 'undefined') {
      const supported = NOOR_LANGUAGES.some((l) => l.id === this.data.language);
      if (!supported) this.data.language = 'en';
    }
    if (localStorage.getItem(VOICE_PREF_KEY) !== null) {
      try {
        this.data.voice = JSON.parse(localStorage.getItem(VOICE_PREF_KEY)) === true;
      } catch { /* ignore */ }
    }
    return this.data;
  },

  save() {
    if (typeof ProfileManager !== 'undefined') {
      ProfileManager.syncActiveFromUserSettings(this.data);
      return;
    }
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.data));
    localStorage.setItem(VOICE_PREF_KEY, JSON.stringify(this.data.voice));
  },

  getName() {
    return (this.data.name || '').trim();
  },

  getEncourager() {
    return this.data.encourager === 'star' ? 'star' : 'moon';
  },

  setName(name) {
    this.data.name = (name || '').trim().slice(0, 20);
    this.save();
    this.apply();
  },

  setEncourager(type) {
    this.data.encourager = type === 'star' ? 'star' : 'moon';
    this.save();
    this.apply();
  },

  setVoice(on) {
    this.data.voice = !!on;
    this.save();
    Voiceover.enabled = this.data.voice;
    if (typeof updateVoiceToggleUI === 'function') updateVoiceToggleUI();
  },

  setLanguage(lang) {
    const next = typeof I18n !== 'undefined' ? I18n.getLanguageMeta(lang).id : (lang || 'en');
    if (this.data.language === next) return;
    this.data.language = next;
    this.save();
    if (typeof I18n !== 'undefined') {
      I18n.lang = next;
      I18n.apply();
    } else {
      this.apply();
    }
  },

  getLanguage() {
    return this.data.language || 'en';
  },

  apply() {
    applyMascotType();
    syncSettingsForm();
    Voiceover.enabled = this.data.voice;
    if (typeof updateVoiceToggleUI === 'function') updateVoiceToggleUI();
    refreshHomeGreeting();
    if (typeof applyRewardCosmetics === 'function') applyRewardCosmetics();
  }
};

const Voiceover = {
  enabled: false,
  utterance: null,

  init() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    this.loadVoices();
    speechSynthesis.addEventListener('voiceschanged', () => this.loadVoices());
  },

  loadVoices() {
    return new Promise((resolve) => {
      const voices = speechSynthesis.getVoices();
      if (voices.length) {
        resolve(voices);
        return;
      }
      speechSynthesis.addEventListener('voiceschanged', () => {
        resolve(speechSynthesis.getVoices());
      }, { once: true });
    });
  },

  scoreVoice(voice) {
    const n = voice.name.toLowerCase();
    let score = 0;
    if (/premium|enhanced|natural|neural|siri|samantha|karen|daniel|fiona|moira|ava|allison|zira|victoria|serena|nicky|martha|tom|grandma|grandpa|flo|tessa|kate|susan|emily|olivia|linda|heather|sonia|veena|priya|amelie|marie|sara|hazel|sophie/i.test(n)) score += 14;
    if (/google.english|microsoft.*online|english \(united|english \(united kingdom\)/i.test(n)) score += 10;
    if (/female|woman|girl/i.test(n)) score += 5;
    if (voice.localService) score += 4;
    if (voice.lang === 'en-US' || voice.lang === 'en-GB' || voice.lang === 'en-AU') score += 3;
    if (/compact|espeak|robot|cellos|whisper|bad news|bells|boing|junior|organ|superstar|trinoids|zarvox|fred|albert|bahh|bubbles|deranged|good news|hysterical|pipe organ|princess|trinoids|whisper|ralph|bruce|junior|reed|rocko|sandy|shelley|eddy|grandpa|trinoids/i.test(n)) score -= 30;
    return score;
  },

  voiceProfile(mood) {
    const profiles = {
      narrator:     { rate: 0.9,  pitch: 1.08, volume: 1 },
      title:        { rate: 0.84, pitch: 1.12, volume: 1 },
      lesson:       { rate: 0.86, pitch: 1.1,  volume: 1 },
      question:     { rate: 0.92, pitch: 1.14, volume: 1 },
      child:        { rate: 1.0,  pitch: 1.32, volume: 1 },
      childExcited: { rate: 1.05, pitch: 1.38, volume: 1 },
      adult:        { rate: 0.88, pitch: 1.0,  volume: 1 },
      excited:      { rate: 0.96, pitch: 1.2,  volume: 1 },
      narratorSlow: { rate: 0.84, pitch: 1.06, volume: 1 }
    };
    return profiles[mood] || profiles.narrator;
  },

  resolveSpeakProfile(opts = {}) {
    if (opts.pitch != null || opts.role) return opts;
    const mood = opts.mood || 'narrator';
    return { ...this.voiceProfile(mood), ...opts, mood };
  },

  buildSpeakText(text, opts = {}) {
    const lang = typeof UserSettings !== 'undefined' ? UserSettings.getLanguage() : 'en';
    let t = text;
    if (lang === 'en' && typeof prepareSpeechText === 'function') {
      t = prepareSpeechText(text);
    } else if (typeof prepareSpeechText === 'function') {
      t = prepareSpeechText(text);
    } else {
      t = this.humanizeText(text);
    }
    if (typeof enhanceExpressiveSpeech === 'function') {
      t = enhanceExpressiveSpeech(t, opts);
    } else {
      t = this.addSpiritToText(t, opts.mood || 'narrator');
    }
    return t;
  },

  addSpiritToText(text, mood) {
    const base = typeof prepareSpeechText === 'function'
      ? prepareSpeechText(text)
      : this.humanizeText(text);
    let t = base;
    if (!t) return t;
    if (mood === 'title' && !/[.!?]$/.test(t)) t += '!';
    if (mood === 'question' && !t.endsWith('?')) t = t.replace(/\.$/, '') + '?';
    if (/^(wow|look|yay|masha|subhan|alhamd)/i.test(t) && !/^oh,/.test(t)) {
      t = 'Oh, ' + t.charAt(0).toLowerCase() + t.slice(1);
    }
    return t;
  },

  pickVoice(voices, langId, role) {
    if (typeof pickVoiceForRole === 'function' && role) {
      return pickVoiceForRole(voices, role, langId);
    }
    const lang = langId || (typeof UserSettings !== 'undefined' ? UserSettings.getLanguage() : 'en');
    const meta = typeof I18n !== 'undefined' ? I18n.getLanguageMeta(lang) : { speechLang: 'en-US' };
    const prefix = meta.speechLang.split('-')[0].toLowerCase();

    const matches = voices.filter((v) => {
      const code = (v.lang || '').toLowerCase().replace('_', '-');
      return code.startsWith(prefix);
    });

    const pool = matches.length
      ? matches
      : voices.filter(v => (v.lang || '').toLowerCase().startsWith('en'));

    if (!pool.length) return voices[0] || null;
    return [...pool].sort((a, b) => this.scoreVoice(b) - this.scoreVoice(a))[0];
  },

  pickArabicVoice(voices) {
    const ar = voices.filter((v) => /^ar(-|$|_)/i.test(v.lang || ''));
    if (!ar.length) return null;
    return [...ar].sort((a, b) => this.scoreVoice(b) - this.scoreVoice(a))[0];
  },

  speakArabic(text) {
    if (!text || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const arabic = typeof extractArabicText === 'function'
      ? extractArabicText(text)
      : String(text).trim();
    if (!arabic) return;
    this.stop();
    this.loadVoices().then((voices) => {
      const voice = this.pickArabicVoice(voices);
      const utter = new SpeechSynthesisUtterance(arabic);
      utter.lang = 'ar-SA';
      utter.rate = 0.82;
      utter.pitch = 1;
      utter.volume = 1;
      if (voice) utter.voice = voice;
      utter.onend = () => { this.utterance = null; };
      utter.onerror = () => { this.utterance = null; };
      this.utterance = utter;
      speechSynthesis.speak(utter);
    });
  },

  stop() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (this._pauseTimer) {
      clearTimeout(this._pauseTimer);
      this._pauseTimer = null;
    }
    speechSynthesis.cancel();
    this.utterance = null;
  },

  humanizeText(text) {
    if (!text) return '';
    return text
      .replace(/ﷺ/g, ', peace be upon him,')
      .replace(/\(AS\)/g, ', peace be upon him,')
      .replace(/\(RA\)/g, ', may Allah be pleased with them,')
      .replace(/\s*—\s*/g, '. ')
      .replace(/\.\.\./g, '. ')
      .replace(/\s+/g, ' ')
      .trim();
  },

  speakChunk(text, opts = {}, onDone) {
    const profile = this.resolveSpeakProfile(opts);
    const mood = profile.mood || opts.mood || 'narrator';
    const fallback = this.voiceProfile(mood);
    const lang = typeof UserSettings !== 'undefined' ? UserSettings.getLanguage() : 'en';
    const meta = typeof I18n !== 'undefined' ? I18n.getLanguageMeta(lang) : { speechLang: 'en-US' };
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = meta.speechLang;
    utter.rate = profile.rate ?? fallback.rate;
    utter.pitch = profile.pitch ?? fallback.pitch;
    utter.volume = profile.volume ?? fallback.volume ?? 1;
    if (lang !== 'en') utter.rate *= 0.94;
    if (opts.voice) utter.voice = opts.voice;
    utter.onend = () => { if (onDone) onDone(); };
    utter.onerror = () => { if (onDone) onDone(); };
    this.utterance = utter;
    speechSynthesis.speak(utter);
  },

  speakQueuedSentences(sentences, opts, voice) {
    let i = 0;
    const pauseMs = typeof getSpeechPauseMs === 'function'
      ? getSpeechPauseMs(opts)
      : 300;
    const next = () => {
      if (!this.enabled || i >= sentences.length) {
        this.utterance = null;
        return;
      }
      const chunk = sentences[i++];
      const isLast = i >= sentences.length;
      this.speakChunk(chunk, { ...opts, voice }, () => {
        if (!this.enabled) return;
        if (isLast) {
          this.utterance = null;
          return;
        }
        this._pauseTimer = setTimeout(next, pauseMs);
      });
    };
    next();
  },

  speak(text, opts = {}) {
    if (!this.enabled || !text || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    this.stop();

    const profile = typeof resolveSceneVoiceProfile === 'function' && opts.scene
      ? resolveSceneVoiceProfile(opts.scene)
      : this.resolveSpeakProfile(opts);

    const merged = { ...profile, ...opts, mood: opts.mood || profile.mood };
    const natural = this.buildSpeakText(text, merged);
    const sentences = natural.split(/(?<=[.!?])\s+/).filter(s => s.trim().length > 0);

    this.loadVoices().then((voices) => {
      const lang = typeof UserSettings !== 'undefined' ? UserSettings.getLanguage() : 'en';
      const role = merged.role || 'narrator';
      const voice = this.pickVoice(voices, lang, role);
      const speakOpts = { ...merged, voice, mood: merged.mood || 'narrator' };
      if (sentences.length > 1 && natural.length > 80) {
        this.speakQueuedSentences(sentences, speakOpts, voice);
      } else {
        this.speakChunk(natural, speakOpts);
      }
    });
  },

  toggle() {
    UserSettings.setVoice(!UserSettings.data.voice);
    if (!UserSettings.data.voice) this.stop();
    else if (typeof activeStory !== 'undefined' && activeStory) speakCurrentScene();
    return UserSettings.data.voice;
  }
};

function getMascotBodyHtml({ sad = false } = {}) {
  const smileClass = sad ? 'mascot-smile sad' : 'mascot-smile';
  return `
    <div class="mascot-shadow" aria-hidden="true"></div>
    <div class="mascot-halo" aria-hidden="true"></div>
    <div class="mascot-sparkles" aria-hidden="true">
      <span class="mascot-sparkle mascot-sparkle--1"></span>
      <span class="mascot-sparkle mascot-sparkle--2"></span>
      <span class="mascot-sparkle mascot-sparkle--3"></span>
    </div>
    <div class="mascot-body">
      <div class="mascot-crescent">
        <span class="mascot-3d-shine" aria-hidden="true"></span>
        <span class="mascot-moon-dot mascot-moon-dot--1"></span>
        <span class="mascot-moon-dot mascot-moon-dot--2"></span>
        <span class="mascot-moon-dot mascot-moon-dot--3"></span>
      </div>
      <div class="mascot-shape-star">
        <span class="mascot-3d-shine mascot-3d-shine--star" aria-hidden="true"></span>
        <span class="mascot-star-shine"></span>
        <span class="mascot-star-shine mascot-star-shine--2" aria-hidden="true"></span>
      </div>
      <div class="mascot-star"></div>
      <div class="mascot-face">
        <div class="mascot-eyes">
          <span class="eye left"><span class="eye-pupil"></span><span class="eye-shine"></span><span class="eye-shine eye-shine--mini"></span></span>
          <span class="eye right"><span class="eye-pupil"></span><span class="eye-shine"></span><span class="eye-shine eye-shine--mini"></span></span>
        </div>
        <div class="mascot-cheeks">
          <span class="cheek left"></span>
          <span class="cheek right"></span>
        </div>
        <div class="${smileClass}"></div>
      </div>
    </div>
    <div class="mascot-feet" aria-hidden="true">
      <span class="mascot-foot left"></span>
      <span class="mascot-foot right"></span>
    </div>
  `;
}

const MASCOT_BUILD_VERSION = '4';

function initMascotEl(el) {
  if (!el) return;
  const sad = el.classList.contains('mascot--sad');
  if (el.dataset.mascotBuilt === MASCOT_BUILD_VERSION) return;
  el.innerHTML = getMascotBodyHtml({ sad });
  el.dataset.mascotBuilt = MASCOT_BUILD_VERSION;
}

function buildTileMascotHtml() {
  const enc = UserSettings.getEncourager() === 'star' ? 'mascot--enc-star' : 'mascot--enc-moon';
  return `<div class="duo-tile-mascot mascot mascot--tiny mascot--idle ${enc}" aria-hidden="true">${getMascotBodyHtml()}</div>`;
}

let mascotLifeStarted = false;

function startMascotLife() {
  if (mascotLifeStarted) return;
  mascotLifeStarted = true;

  document.getElementById('homeMascot')?.classList.add('mascot--idle');
  document.getElementById('lessonMascot')?.classList.add('mascot--idle');

  setInterval(() => {
    document.querySelectorAll('.mascot--idle').forEach(m => {
      const screen = m.closest('.screen');
      if (screen && !screen.classList.contains('active')) return;
      if (m.closest('[hidden]')) return;
      m.classList.add('mascot--wiggle');
      setTimeout(() => m.classList.remove('mascot--wiggle'), 750);
    });
  }, 4200);
}

function initAllMascots() {
  document.querySelectorAll('.mascot').forEach(initMascotEl);
  applyMascotType();
  startMascotLife();
}

function applyMascotType() {
  const type = UserSettings.getEncourager();
  document.querySelectorAll('.mascot').forEach(el => {
    initMascotEl(el);
    el.classList.remove('mascot--enc-moon', 'mascot--enc-star');
    el.classList.add(type === 'star' ? 'mascot--enc-star' : 'mascot--enc-moon');
  });
  cheerEncouragerSwitch();
}

function cheerEncouragerSwitch() {
  const home = document.getElementById('homeMascot');
  if (!home) return;
  home.classList.add('mascot--wiggle', 'mascot--happy');
  setTimeout(() => home.classList.remove('mascot--wiggle', 'mascot--happy'), 850);
}

const CELEBRATION_POSES = ['jump', 'twirl', 'wave', 'bounce', 'cheer', 'spin', 'sway', 'peek'];
let lastCelebrationPose = null;

function pickCelebrationPose() {
  let pool = CELEBRATION_POSES;
  if (lastCelebrationPose && pool.length > 1) {
    pool = pool.filter(p => p !== lastCelebrationPose);
  }
  const pose = pool[Math.floor(Math.random() * pool.length)];
  lastCelebrationPose = pose;
  return pose;
}

function clearCelebrationPose(el) {
  if (!el) return;
  CELEBRATION_POSES.forEach(p => el.classList.remove(`mascot-pose--${p}`));
  el.classList.remove('mascot--celebrate', 'mascot--pop', 'mascot--wiggle');
}

function playCompleteCelebration(id = 'completeMascot') {
  const el = document.getElementById(id);
  if (!el) return;

  initMascotEl(el);
  if (typeof applyMascotType === 'function') applyMascotType();

  clearCelebrationPose(el);
  el.classList.remove('mascot--happy', 'mascot--sad');
  const smile = el.querySelector('.mascot-smile');
  if (smile) smile.classList.remove('sad');

  const pose = pickCelebrationPose();
  el.classList.add('mascot--celebrate', `mascot-pose--${pose}`, 'mascot--pop');
  setTimeout(() => el.classList.remove('mascot--pop'), 720);

  const shape = el.querySelector('.mascot-crescent, .mascot-shape-star');
  if (shape) {
    shape.style.animation = 'none';
    void shape.offsetWidth;
    shape.style.animation = '';
  }
}

const ENCOURAGER_LINE_COUNTS = { start: 3, correct: 4, wrong: 3, home: 6 };

function pickEncouragerLine(category) {
  const enc = UserSettings.getEncourager();
  const max = ENCOURAGER_LINE_COUNTS[category] || 3;
  const pool = [];
  for (let i = 0; i < max; i++) {
    const key = `encourager.${enc}.${category}${i}`;
    if (typeof I18n !== 'undefined') {
      const line = I18n.t(key);
      if (line && line !== key) pool.push(line);
    }
  }
  if (!pool.length) return null;
  let line = pool[Math.floor(Math.random() * pool.length)];
  if (typeof personalizeLine === 'function') line = personalizeLine(line);
  return line;
}

function getEncouragerEncouragement(type) {
  return pickEncouragerLine(type);
}

function getEncouragerHomeSpeeches() {
  const enc = UserSettings.getEncourager();
  const who = getEncouragerLabel();
  const name = UserSettings.getName();
  const lines = [];
  for (let i = 0; i < ENCOURAGER_LINE_COUNTS.home; i++) {
    const key = `encourager.${enc}.home${i}`;
    if (typeof I18n !== 'undefined') {
      const line = I18n.t(key);
      if (line && line !== key) lines.push(line);
    }
  }
  if (!lines.length) return null;

  if (name && typeof I18n !== 'undefined') {
    const greetingKey = `encourager.${enc}.greetingNamed`;
    const greeting = I18n.t(greetingKey, { name, who });
    const speechList = greeting !== greetingKey
      ? [greeting]
      : [I18n.t('home.speechNamed', { name, who })];
    lines.forEach((line) => {
      speechList.push(I18n.t('home.speechNamedLine', { name, line }));
    });
    return speechList;
  }

  if (typeof I18n !== 'undefined') {
    const greetingKey = `encourager.${enc}.greetingDefault`;
    const greeting = I18n.t(greetingKey, { who });
    const speechList = greeting !== greetingKey
      ? [greeting]
      : [];
    lines.forEach((line) => {
      speechList.push(I18n.t('home.speechWhoSays', { who, line }));
    });
    return speechList.length ? speechList : null;
  }

  return lines.map((line) => `${who} says: ${line}`);
}

function getEncouragerLabel() {
  return UserSettings.getEncourager() === 'star'
    ? (typeof I18n !== 'undefined' ? I18n.t('encourager.star') : 'Noor the Star')
    : (typeof I18n !== 'undefined' ? I18n.t('encourager.moon') : 'Noor the Moon');
}

function buildLanguagePicker() {
  const el = document.getElementById('languagePicker');
  if (!el || el.dataset.built || typeof NOOR_LANGUAGES === 'undefined') return;
  el.dataset.built = '1';
  el.innerHTML = NOOR_LANGUAGES.map((lang) => `
    <button type="button" class="language-option" data-language="${lang.id}" aria-pressed="false">
      <span class="language-flag" aria-hidden="true">${lang.flag}</span>
      <span class="language-name">${lang.nativeLabel}</span>
    </button>
  `).join('');
  el.querySelectorAll('.language-option').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      UserSettings.setLanguage(btn.dataset.language);
    });
  });
}

function personalizeLine(line) {
  const name = UserSettings.getName();
  if (!name) return line;
  return `${name}, ${line}`;
}

function refreshHomeGreeting() {
  const el = document.getElementById('homeSpeech');
  if (!el) return;
  const speeches = getEncouragerHomeSpeeches();
  if (speeches?.length) {
    el.textContent = speeches[0];
    return;
  }
  const name = UserSettings.getName();
  const who = getEncouragerLabel();
  if (typeof I18n !== 'undefined') {
    el.textContent = name
      ? I18n.t('home.greetingNamed', { name, who })
      : I18n.t('home.greetingDefault', { who });
    return;
  }
  if (name) {
    el.textContent = `Assalamu Alaikum, ${name}! ${who} is cheering you on today!`;
  } else {
    el.textContent = `Assalamu Alaikum! ${who} is ready to learn with you!`;
  }
}

function openSettingsModal() {
  syncSettingsForm();
  const modal = document.getElementById('settingsModal');
  if (modal) modal.hidden = false;
}

function closeSettingsModal() {
  const modal = document.getElementById('settingsModal');
  if (modal) modal.hidden = true;
  refreshHomeGreeting();
}

function renderProfilePicker() {
  const el = document.getElementById('profilePicker');
  const addBtn = document.getElementById('addProfileBtn');
  if (!el || typeof ProfileManager === 'undefined') return;

  const profiles = ProfileManager.getProfiles();
  const activeId = ProfileManager.getActiveProfile()?.id;
  const canAdd = ProfileManager.canAddProfile();

  el.innerHTML = profiles.map((profile, index) => {
    const active = profile.id === activeId;
    const label = ProfileManager.profileLabel(profile, index);
    const initial = ProfileManager.profileInitial(profile, index);
    return `
      <button type="button" class="profile-chip${active ? ' active' : ''}" data-profile-id="${profile.id}" aria-pressed="${active ? 'true' : 'false'}" title="${escapeHtml(label)}">
        <span class="profile-chip__avatar" aria-hidden="true">${escapeHtml(initial)}</span>
        <span class="profile-chip__name">${escapeHtml(label)}</span>
      </button>
    `;
  }).join('');

  if (addBtn) {
    addBtn.hidden = !canAdd;
    addBtn.disabled = !canAdd;
    addBtn.classList.toggle('is-max', !canAdd);
    if (typeof I18n !== 'undefined') {
      addBtn.setAttribute('aria-label', I18n.t('settings.addProfile'));
      addBtn.title = canAdd ? I18n.t('settings.addProfile') : I18n.t('settings.maxProfiles');
    }
  }

  const maxHint = document.getElementById('profileMaxHint');
  if (maxHint) maxHint.hidden = canAdd;
}

function syncSettingsForm() {
  renderProfilePicker();
  const nameInput = document.getElementById('userNameInput');
  const voiceToggle = document.getElementById('voiceSettingToggle');
  if (nameInput && document.activeElement !== nameInput) {
    nameInput.value = UserSettings.getName();
  }
  if (voiceToggle) voiceToggle.checked = UserSettings.data.voice;

  buildLanguagePicker();
  if (typeof I18n !== 'undefined') I18n.updateLanguageDisplays();

  document.querySelectorAll('.encourager-option').forEach(btn => {
    const active = btn.dataset.encourager === UserSettings.getEncourager();
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
}

function bindSettings() {
  if (settingsBound) return;
  settingsBound = true;

  document.getElementById('settingsBtn')?.addEventListener('click', openSettingsModal);
  document.getElementById('languageBadge')?.addEventListener('click', openSettingsModal);
  document.getElementById('settingsCloseBtn')?.addEventListener('click', closeSettingsModal);
  document.getElementById('settingsDoneBtn')?.addEventListener('click', closeSettingsModal);

  document.getElementById('settingsModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'settingsModal') closeSettingsModal();
  });

  document.getElementById('userNameInput')?.addEventListener('input', (e) => {
    UserSettings.setName(e.target.value);
    renderProfilePicker();
  });

  document.getElementById('voiceSettingToggle')?.addEventListener('change', (e) => {
    UserSettings.setVoice(e.target.checked);
    if (!e.target.checked) Voiceover.stop();
  });

  document.querySelectorAll('.encourager-option').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      UserSettings.setEncourager(btn.dataset.encourager);
    });
  });

  document.getElementById('profilePicker')?.addEventListener('click', (e) => {
    const chip = e.target.closest('.profile-chip');
    if (!chip || typeof ProfileManager === 'undefined') return;
    ProfileManager.switchProfile(chip.dataset.profileId);
    syncSettingsForm();
  });

  document.getElementById('addProfileBtn')?.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (typeof ProfileManager === 'undefined' || !ProfileManager.canAddProfile()) return;
    ProfileManager.addProfile();
    syncSettingsForm();
    document.getElementById('userNameInput')?.focus();
  });
}

function initSettings() {
  UserSettings.load();
  if (typeof I18n !== 'undefined') {
    I18n.lang = UserSettings.getLanguage();
    I18n.apply();
  }
  Voiceover.enabled = UserSettings.data.voice;
  Voiceover.init();
  bindSettings();
  buildLanguagePicker();
  UserSettings.apply();
  initAllMascots();
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function buildOpeningGreeting() {
  const name = UserSettings.getName();
  if (typeof I18n !== 'undefined') {
    if (name) {
      return I18n.t('opening.greetingNamed', { name: `<span class="opening-name">${escapeHtml(name)}</span>` });
    }
    return I18n.t('opening.greeting');
  }
  if (name) {
    return `Assalam o Alaikum, <span class="opening-name">${escapeHtml(name)}</span>!`;
  }
  return 'Assalam o Alaikum!';
}

function refreshOpeningSplashText() {
  const greetingEl = document.getElementById('openingGreeting');
  if (greetingEl) greetingEl.innerHTML = buildOpeningGreeting();
  const subEl = document.querySelector('#openingSplash .opening-sub');
  const continueBtn = document.getElementById('openingContinueBtn');
  if (typeof I18n === 'undefined') return;
  const name = UserSettings.getName();
  if (subEl) {
    subEl.textContent = name ? I18n.t('opening.bismillah') : I18n.t('opening.welcome');
  }
  if (continueBtn) continueBtn.textContent = I18n.t('opening.tap');
}

function playOpeningSplash(onDismiss) {
  const splash = document.getElementById('openingSplash');
  if (!splash) {
    if (typeof onDismiss === 'function') onDismiss();
    return;
  }

  if (typeof UserSettings !== 'undefined' && UserSettings.load) UserSettings.load();

  refreshOpeningSplashText();

  const mascot = document.getElementById('openingMascot');
  if (mascot) {
    initMascotEl(mascot);
    mascot.classList.remove('mascot--enc-moon', 'mascot--enc-star');
    mascot.classList.add(UserSettings.getEncourager() === 'star' ? 'mascot--enc-star' : 'mascot--enc-moon');
  }

  document.body.classList.add('opening-active');
  splash.hidden = false;
  requestAnimationFrame(() => splash.classList.add('opening-splash--in'));
  splash.focus();

  let done = false;
  let openingWiggleTimer = null;

  const startOpeningMascotLife = () => {
    if (!mascot) return;
    openingWiggleTimer = setInterval(() => {
      if (done || splash.hidden) return;
      mascot.classList.add('mascot--wiggle', 'mascot--happy');
      setTimeout(() => mascot.classList.remove('mascot--wiggle', 'mascot--happy'), 800);
    }, 3200);
  };

  startOpeningMascotLife();

  const dismiss = () => {
    if (done) return;
    done = true;
    if (openingWiggleTimer) clearInterval(openingWiggleTimer);
    splash.classList.remove('opening-splash--in');
    splash.classList.add('opening-splash--out');
    document.body.classList.remove('opening-active');
    setTimeout(() => {
      splash.hidden = true;
      splash.classList.remove('opening-splash--out');
      if (typeof onDismiss === 'function') onDismiss();
    }, 550);
  };

  splash.addEventListener('click', dismiss, { once: true });
  const continueBtn = document.getElementById('openingContinueBtn');
  continueBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    dismiss();
  }, { once: true });
  splash.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') dismiss();
  }, { once: true });
}

// Settings UI is initialized from script.js after the opening splash is dismissed.

if (typeof window !== 'undefined') {
  window.playCompleteCelebration = playCompleteCelebration;
  window.clearCelebrationPose = clearCelebrationPose;
}
