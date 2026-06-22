/* ===== Multi-learner profiles (up to 5) — settings + progress per profile ===== */

const PROFILES_KEY = 'noorquest_profiles';
const LEGACY_SETTINGS_KEY = 'noorquest_settings';
const LEGACY_VOICE_KEY = 'noorquest_voice';
const LEGACY_PROGRESS_KEY = 'noorquest_progress';
const MAX_PROFILES = 5;

const ProfileManager = {
  state: { activeId: null, profiles: [] },
  loaded: false,

  progressKey(profileId) {
    return `${LEGACY_PROGRESS_KEY}_${profileId}`;
  },

  defaultProfile(overrides = {}) {
    return {
      id: `p-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: '',
      encourager: 'moon',
      voice: false,
      language: 'en',
      ...overrides
    };
  },

  ensureLoaded() {
    if (this.loaded) return this.state;
    this.loaded = true;

    try {
      const saved = JSON.parse(localStorage.getItem(PROFILES_KEY));
      if (saved?.profiles?.length) {
        this.state = {
          activeId: saved.activeId || saved.profiles[0].id,
          profiles: saved.profiles.map((p) => ({
            id: p.id,
            name: p.name || '',
            encourager: p.encourager === 'star' ? 'star' : 'moon',
            voice: !!p.voice,
            language: p.language || 'en'
          }))
        };
        if (!this.state.profiles.some((p) => p.id === this.state.activeId)) {
          this.state.activeId = this.state.profiles[0].id;
        }
        this.saveState();
        this.setActiveProgressKey();
        return this.state;
      }
    } catch { /* migrate below */ }

    this.migrateLegacyOrCreate();
    return this.state;
  },

  migrateLegacyOrCreate() {
    let settings = { name: '', encourager: 'moon', voice: false, language: 'en' };

    try {
      const saved = JSON.parse(localStorage.getItem(LEGACY_SETTINGS_KEY));
      if (saved) settings = { ...settings, ...saved };
    } catch { /* ignore */ }

    if (localStorage.getItem(LEGACY_VOICE_KEY) !== null) {
      try {
        settings.voice = JSON.parse(localStorage.getItem(LEGACY_VOICE_KEY)) === true;
      } catch { /* ignore */ }
    }

    const profile = this.defaultProfile({
      name: settings.name || '',
      encourager: settings.encourager === 'star' ? 'star' : 'moon',
      voice: !!settings.voice,
      language: settings.language || 'en'
    });

    this.state = { activeId: profile.id, profiles: [profile] };
    this.saveState();
    this.setActiveProgressKey();

    let legacyProgress = null;
    try {
      const raw = localStorage.getItem(LEGACY_PROGRESS_KEY);
      if (raw) legacyProgress = JSON.parse(raw);
    } catch { /* ignore */ }

    if (legacyProgress && typeof ProgressStore !== 'undefined') {
      ProgressStore.save(legacyProgress);
    }
  },

  saveState() {
    localStorage.setItem(PROFILES_KEY, JSON.stringify(this.state));
  },

  getProfiles() {
    this.ensureLoaded();
    return this.state.profiles;
  },

  getActiveProfile() {
    this.ensureLoaded();
    return this.state.profiles.find((p) => p.id === this.state.activeId) || this.state.profiles[0];
  },

  setActiveProgressKey() {
    const profile = this.getActiveProfile();
    if (!profile || typeof ProgressStore === 'undefined') return;
    ProgressStore.setStorageKey(this.progressKey(profile.id));
  },

  applyActiveToUserSettings(userSettings) {
    const profile = this.getActiveProfile();
    if (!profile || !userSettings) return;
    userSettings.data = {
      name: profile.name || '',
      encourager: profile.encourager === 'star' ? 'star' : 'moon',
      voice: !!profile.voice,
      language: profile.language || 'en'
    };
    this.setActiveProgressKey();
  },

  syncActiveFromUserSettings(data) {
    const profile = this.getActiveProfile();
    if (!profile || !data) return;
    profile.name = (data.name || '').trim().slice(0, 20);
    profile.encourager = data.encourager === 'star' ? 'star' : 'moon';
    profile.voice = !!data.voice;
    profile.language = data.language || 'en';
    this.saveState();
  },

  profileLabel(profile, index) {
    const name = (profile.name || '').trim();
    if (name) return name;
    if (typeof I18n !== 'undefined') {
      return I18n.t('settings.profileDefault', { n: index + 1 });
    }
    return `Profile ${index + 1}`;
  },

  profileInitial(profile, index) {
    const name = (profile.name || '').trim();
    if (name) return name.charAt(0).toUpperCase();
    return String(index + 1);
  },

  canAddProfile() {
    this.ensureLoaded();
    return this.state.profiles.length < MAX_PROFILES;
  },

  addProfile() {
    if (!this.canAddProfile()) return null;

    this.syncActiveFromUserSettings(
      typeof UserSettings !== 'undefined' ? UserSettings.data : null
    );

    const index = this.state.profiles.length;
    const profile = this.defaultProfile({
      name: typeof I18n !== 'undefined'
        ? I18n.t('settings.profileDefault', { n: index + 1 })
        : `Profile ${index + 1}`
    });

    this.state.profiles.push(profile);
    this.state.activeId = profile.id;
    this.saveState();
    this.setActiveProgressKey();

    if (typeof ProgressStore !== 'undefined' && typeof DEFAULT_PROGRESS !== 'undefined') {
      ProgressStore.save({ ...DEFAULT_PROGRESS });
    } else if (typeof ProgressStore !== 'undefined') {
      ProgressStore.save({
        xp: 0,
        streak: 0,
        lastPlayed: null,
        hearts: 5,
        completedPath: [],
        completedLessons: [],
        completedStories: [],
        masteredNames: [],
        expandedUnits: [1],
        stars: 0,
        ownedRewards: [],
        completedAlphabetPath: [],
        masteredLetters: [],
        mosqueHome: { carpet: 0, walls: 0, lights: 0, mihrab: 0, windows: 0, plants: 0 }
      });
    }

    if (typeof UserSettings !== 'undefined') {
      ProfileManager.applyActiveToUserSettings(UserSettings);
      UserSettings.apply();
    }

    if (typeof reloadAppForProfile === 'function') reloadAppForProfile();
    if (typeof renderProfilePicker === 'function') renderProfilePicker();

    return profile;
  },

  switchProfile(profileId) {
    if (profileId === this.state.activeId) return false;
    const next = this.state.profiles.find((p) => p.id === profileId);
    if (!next) return false;

    if (typeof UserSettings !== 'undefined') {
      this.syncActiveFromUserSettings(UserSettings.data);
    }

    this.state.activeId = profileId;
    this.saveState();
    this.setActiveProgressKey();

    if (typeof UserSettings !== 'undefined') {
      this.applyActiveToUserSettings(UserSettings);
      if (typeof I18n !== 'undefined') {
        I18n.lang = UserSettings.getLanguage();
        I18n.apply();
      } else {
        UserSettings.apply();
      }
    }

    if (typeof reloadAppForProfile === 'function') reloadAppForProfile();
    if (typeof renderProfilePicker === 'function') renderProfilePicker();
    return true;
  }
};

if (typeof window !== 'undefined') {
  window.ProfileManager = ProfileManager;
  window.MAX_PROFILES = MAX_PROFILES;
  ProfileManager.ensureLoaded();
  ProfileManager.setActiveProgressKey();
}
