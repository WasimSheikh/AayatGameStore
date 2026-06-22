/* ===== NoorQuest — Main App Logic ===== */

const STORAGE_KEY = typeof ProgressStore !== 'undefined' ? ProgressStore.KEY : 'noorquest_progress';

const DEFAULT_PROGRESS = {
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
  mosqueHome: {
    carpet: 0,
    walls: 0,
    lights: 0,
    mihrab: 0,
    windows: 0,
    plants: 0
  }
};

let progress = loadProgress();
let activePathNode = null;
let activeLesson = null;
let activeLessonSource = null;
let exerciseIndex = 0;
let lessonCorrect = 0;
let lessonTotal = 0;
let selectedAnswer = null;
let matchState = { selected: null, matched: new Set(), pairs: [] };
let tapState = { answer: [], available: [] };
let lastCompleteSession = null;
let appHomeReady = false;
let activeLearningTrack = 'names';

function loadActiveTrack() {
  try {
    const saved = localStorage.getItem('noorquest_track');
    if (saved === 'alphabet' || saved === 'names') activeLearningTrack = saved;
  } catch { /* ignore */ }
}

function getActiveTrack() {
  return activeLearningTrack;
}

function setActiveTrack(track) {
  if (track !== 'alphabet' && track !== 'names') return;
  activeLearningTrack = track;
  try { localStorage.setItem('noorquest_track', track); } catch { /* ignore */ }
  renderTrackSlider();
  renderNamesProgress();
  renderPath({ scrollSmooth: false });
  rotateHomeSpeech();
}

function getPathDataRaw() {
  if (getActiveTrack() === 'alphabet') {
    return window.ALPHABET_PATH || [];
  }
  return window.LEARNING_PATH || (typeof LEARNING_PATH !== 'undefined' ? LEARNING_PATH : []);
}

function getPathCompletedIds() {
  if (getActiveTrack() === 'alphabet') {
    if (!Array.isArray(progress.completedAlphabetPath)) progress.completedAlphabetPath = [];
    return progress.completedAlphabetPath;
  }
  return progress.completedPath || [];
}

function incrementLessonCorrect() {
  lessonCorrect++;
}

let pendingStoryCompletion = null;

function isAppHomeReady() {
  return appHomeReady;
}

// ===== Persistence =====
function loadProgress() {
  const defaults = { ...DEFAULT_PROGRESS };
  try {
    if (typeof ProgressStore !== 'undefined') {
      return ProgressStore.load(defaults);
    }
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    const merged = { ...defaults, ...saved };
    if (!merged.completedPath?.length) merged.completedPath = [];
    if (typeof merged.stars !== 'number') merged.stars = 0;
    if (!Array.isArray(merged.ownedRewards)) merged.ownedRewards = [];
    if (!Array.isArray(merged.completedAlphabetPath)) merged.completedAlphabetPath = [];
    if (!Array.isArray(merged.masteredLetters)) merged.masteredLetters = [];
    if (!merged.mosqueHome || typeof merged.mosqueHome !== 'object') {
      merged.mosqueHome = { carpet: 0, walls: 0, lights: 0, mihrab: 0, windows: 0, plants: 0 };
    }
    return mergeLegacyOwnedRewards(merged);
  } catch {
    return { ...defaults };
  }
}

function mergeLegacyOwnedRewards(merged) {
  if (Array.isArray(merged.ownedRewards) && merged.ownedRewards.length) return merged;
  try {
    const activeKey = typeof ProgressStore !== 'undefined' ? ProgressStore.getStorageKey() : STORAGE_KEY;
    if (activeKey === STORAGE_KEY) return merged;
    const legacyRaw = localStorage.getItem(STORAGE_KEY);
    if (!legacyRaw) return merged;
    const legacy = JSON.parse(legacyRaw);
    if (Array.isArray(legacy.ownedRewards) && legacy.ownedRewards.length) {
      merged.ownedRewards = [...legacy.ownedRewards];
    }
  } catch { /* ignore */ }
  return merged;
}

function saveProgress() {
  if (typeof ProgressStore !== 'undefined') {
    ProgressStore.save(progress);
  } else {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }
  if (typeof renderBadgesModal === 'function') {
    const modal = document.getElementById('badgesModal');
    if (modal && !modal.hidden) renderBadgesModal();
  }
  if (typeof updateStarsDisplay === 'function') updateStarsDisplay();
  if (typeof renderRewardsShop === 'function') {
    const shop = document.getElementById('rewardsScreen');
    if (shop?.classList.contains('active')) renderRewardsShop();
  }
}

function restoreProgressBackup() {
  if (typeof ProgressStore === 'undefined') return;
  ProgressStore.restoreIfMissing(DEFAULT_PROGRESS, (restored) => {
    progress = restored;
    saveProgress();
    renderStats();
    if (appHomeReady) {
      renderNamesProgress();
      renderPath();
    }
  });
}

function updateStreak() {
  const today = new Date().toDateString();
  const last = progress.lastPlayed;
  if (last === today) return;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  if (last === yesterday.toDateString()) progress.streak++;
  else if (last !== today) progress.streak = 1;
  progress.lastPlayed = today;
  saveProgress();
}

// ===== DOM =====
const $ = (sel) => document.querySelector(sel);
const homeScreen = $('#homeScreen');
const storyScreen = $('#storyScreen');
const lessonScreen = $('#lessonScreen');
const completeScreen = $('#completeScreen');
const rewardsScreen = $('#rewardsScreen');
const mosqueHomeScreen = $('#mosqueHomeScreen');

function init() {
  loadActiveTrack();
  ensureLearningPath();
  restoreProgressBackup();
  if (typeof UserSettings !== 'undefined') UserSettings.load();
  const prevRewardCount = progress.ownedRewards?.length || 0;
  progress = loadProgress();
  if ((progress.ownedRewards?.length || 0) > prevRewardCount) saveProgress();
  if (typeof I18n !== 'undefined' && typeof UserSettings !== 'undefined') {
    I18n.lang = UserSettings.getLanguage();
  }
  playOpeningSplash(() => {
    if (typeof initSettings === 'function') initSettings();
    updateStreak();
    renderStats();
    renderLessonHearts();
    bindEvents();
    bindStoryEvents();
    initHomeScreen();
  });
}

function initHomeScreen() {
  appHomeReady = true;
  showScreen('home');
  renderTrackSlider();
  renderNamesProgress();
  renderPath();
  rotateHomeSpeech();
  if (typeof initBadges === 'function') initBadges();
  if (typeof initRewardsShop === 'function') initRewardsShop();
  if (typeof initMosqueHome === 'function') initMosqueHome();
  if (typeof updateBottomNavVisibility === 'function') updateBottomNavVisibility('home');
}

function getAppProgress() {
  return progress;
}

function startPostStoryGames(story, pathNode, storyStats = {}) {
  if (!story || typeof buildStoryPostGames !== 'function') return false;
  const exercises = buildStoryPostGames(story);
  if (!exercises.length) return false;

  pendingStoryCompletion = {
    story,
    pathNode: pathNode || activePathNode,
    isReplay: !!(pathNode || activePathNode)?.isReplay,
    storyCorrect: storyStats.storyCorrect || 0,
    storyQuestionTotal: storyStats.storyQuestionTotal || 0
  };

  const title = typeof I18n !== 'undefined' ? I18n.t('games.storyBonus') : 'Story Challenge!';
  startLesson({
    id: `story-game-${story.id}`,
    title,
    lessonType: 'story-game',
    xp: 10,
    exercises,
    isPostStoryGame: true
  });
  return true;
}

function completePostStoryGame() {
  const pending = pendingStoryCompletion;
  pendingStoryCompletion = null;
  if (!pending) return;

  const { story, pathNode, isReplay, storyCorrect: sc = 0, storyQuestionTotal: st = 0 } = pending;
  const xpEarned = isReplay ? 0 : (story.xp || pathNode?.xp || 25);
  if (xpEarned > 0) progress.xp += xpEarned;
  grantCompletionStars('story-game', isReplay);
  if (pathNode?.id) markPathComplete(pathNode.id);
  saveProgress();
  updateStreak();

  const accuracy = st > 0 ? Math.round((sc / st) * 100) : 100;
  const localizedTitle = typeof getLocalizedStoryTitle === 'function'
    ? getLocalizedStoryTitle(story.id)
    : story.title;

  const titleEl = $('#completeTitle');
  if (titleEl && typeof I18n !== 'undefined') titleEl.textContent = I18n.t('complete.title');
  else if (titleEl) titleEl.textContent = 'MashaAllah!';

  const retryBtn = $('#completeRetryBtn');
  if (retryBtn) retryBtn.hidden = true;

  $('#completeXp').textContent = isReplay
    ? (typeof I18n !== 'undefined' ? I18n.t('complete.review') : 'Review')
    : `+${xpEarned}`;
  $('#completeAccuracy').textContent = `${accuracy}%`;
  $('#completeSubtitle').textContent = typeof I18n !== 'undefined'
    ? I18n.t('games.storyBonusDone', { title: localizedTitle })
    : `Story challenge complete — "${localizedTitle}"!`;

  if (pathNode?.id) {
    setLastCompleteSession({
      kind: 'story',
      pathNodeId: pathNode.id,
      storyId: story.id
    });
  }

  activePathNode = null;
  activeLesson = null;
  activeLessonSource = null;
  showScreen('complete');
  renderStats();
  playCompleteCelebration('completeMascot');
}

function reloadAppForProfile() {
  if (typeof Voiceover !== 'undefined') Voiceover.stop();
  activePathNode = null;
  activeLesson = null;
  activeLessonSource = null;
  lastCompleteSession = null;
  progress = loadProgress();
  renderStats();
  renderLessonHearts();
  if (appHomeReady) {
    renderTrackSlider();
    renderNamesProgress();
    renderPath();
    rotateHomeSpeech();
  }
  if (typeof renderBadgesModal === 'function') {
    const modal = document.getElementById('badgesModal');
    if (modal && !modal.hidden) renderBadgesModal();
  }
  if (typeof applyRewardCosmetics === 'function') applyRewardCosmetics();
  if (appHomeReady && typeof renderMosqueHome === 'function' && mosqueHomeScreen?.classList.contains('active')) {
    renderMosqueHome();
  }
  if (appHomeReady) showScreen('home');
}

function bindEvents() {
  $('#backBtn')?.addEventListener('click', () => {
    activePathNode = null;
    showScreen('home');
  });
  $('#checkBtn')?.addEventListener('click', checkAnswer);
  $('#continueBtn')?.addEventListener('click', nextExercise);
  $('#homeBtn')?.addEventListener('click', () => {
    lastCompleteSession = null;
    activePathNode = null;
    showScreen('home');
    renderPath({ scrollSmooth: true });
    renderStats();
    renderNamesProgress();
  });
  $('#completeRedoBtn')?.addEventListener('click', () => redoFromBeginning());
  $('#completeRetryBtn')?.addEventListener('click', () => retryCycleReview());
  $('#lessonRestartBtn')?.addEventListener('click', () => restartCurrentLesson());
  $('#retryBtn')?.addEventListener('click', () => {
    progress.hearts = 5;
    saveProgress();
    $('#heartsModal').hidden = true;
    if (activeStory && activePathNode) startPathNode(activePathNode.id);
    else if (activePathNode) startPathNode(activePathNode.id);
    else if (activeLesson) startLesson(activeLesson);
  });
  $('#quitBtn')?.addEventListener('click', () => {
    $('#heartsModal').hidden = true;
    showScreen('home');
  });

  $('#homeScreen')?.addEventListener('click', (e) => {
    const tile = e.target.closest('.path-node');
    if (!tile?.dataset.path) return;
    if (!isPathNodeClickable(tile.dataset.path)) return;
    if (tile.classList.contains('replayable') || tile.classList.contains('current')) {
      startPathNode(tile.dataset.path);
    }
  });

  document.getElementById('trackSlider')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-track]');
    if (!btn?.dataset.track) return;
    setActiveTrack(btn.dataset.track);
  });

  if (typeof bindArabicReadButtons === 'function') {
    bindArabicReadButtons(document.getElementById('lessonScreen'));
  }
}

function showScreen(name) {
  if (name !== 'story') Voiceover?.stop();
  [homeScreen, storyScreen, lessonScreen, completeScreen, rewardsScreen, mosqueHomeScreen].forEach(s => {
    if (s) s.classList.remove('active');
  });
  if (name === 'home') homeScreen.classList.add('active');
  if (name === 'story') storyScreen.classList.add('active');
  if (name === 'lesson') lessonScreen.classList.add('active');
  if (name === 'complete') completeScreen.classList.add('active');
  if (name === 'rewards') rewardsScreen?.classList.add('active');
  if (name === 'mosque') mosqueHomeScreen?.classList.add('active');
  if (typeof updateBottomNavVisibility === 'function') updateBottomNavVisibility(name);
  if (name === 'home' && typeof applyRewardCosmetics === 'function') applyRewardCosmetics();
  if (name === 'mosque' && typeof renderMosqueHome === 'function') renderMosqueHome();
}

if (typeof window !== 'undefined') {
  window.showScreen = showScreen;
}

function ensureLearningPath() {
  if (typeof initNameStories === 'function') initNameStories();
  if (typeof buildLearningPath === 'function') {
    LEARNING_PATH = buildLearningPath();
  } else if (typeof initLearningPath === 'function') {
    initLearningPath();
  }
  if (typeof LEARNING_PATH === 'undefined' || !LEARNING_PATH.length) {
    LEARNING_PATH = window.LEARNING_PATH || [];
  }
  if (typeof initAlphabetPath === 'function') initAlphabetPath();
  else if (typeof buildAlphabetPath === 'function') {
    window.ALPHABET_PATH = buildAlphabetPath();
  }
}

function grantCompletionStars(kind, isReplay) {
  if (typeof getCompletionStars !== 'function' || typeof awardStars !== 'function') {
    if (typeof setCompleteStarsDisplay === 'function') setCompleteStarsDisplay(0);
    return 0;
  }
  const base = getCompletionStars(kind, isReplay);
  const earned = base > 0 ? awardStars(base) : 0;
  if (typeof setCompleteStarsDisplay === 'function') setCompleteStarsDisplay(earned);
  return earned;
}

function renderStats() {
  $('#streakCount').textContent = progress.streak;
  $('#heartsCount').textContent = progress.hearts;
  if (typeof updateStarsDisplay === 'function') updateStarsDisplay();
}

const HEART_SVG_FULL = `<svg viewBox="0 0 32 30" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M16 28.5S2 20 2 11.5C2 6.5 6 3 10.2 3c2.8 0 5.4 1.4 5.8 3.6C16.6 4.4 19.2 3 22 3 26.2 3 30 6.5 30 11.5 30 20 16 28.5 16 28.5z" fill="#ff4b4b" stroke="#c62828" stroke-width="1.2"/>
  <ellipse cx="11" cy="10" rx="3" ry="2.5" fill="#fff" opacity=".35" transform="rotate(-25 11 10)"/>
</svg>`;

const HEART_SVG_EMPTY = `<svg viewBox="0 0 32 30" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M16 28.5S2 20 2 11.5C2 6.5 6 3 10.2 3c2.8 0 5.4 1.4 5.8 3.6C16.6 4.4 19.2 3 22 3 26.2 3 30 6.5 30 11.5 30 20 16 28.5 16 28.5z" fill="#e5e7eb" stroke="#cbd5e1" stroke-width="1.2"/>
</svg>`;

function renderHeartsRow(el, count, max = 5) {
  if (!el) return;
  let html = '';
  for (let i = 0; i < max; i++) {
    const full = i < count;
    html += `<span class="heart-graphic heart-graphic--${full ? 'full' : 'empty'}" aria-hidden="true">${full ? HEART_SVG_FULL : HEART_SVG_EMPTY}</span>`;
  }
  el.innerHTML = html;
  el.setAttribute('aria-label', typeof I18n !== 'undefined'
    ? I18n.t('hearts.remaining', { count })
    : `${count} hearts remaining`);
}

function renderTrackSlider() {
  const slider = document.getElementById('trackSlider');
  if (!slider) return;
  const track = getActiveTrack();
  slider.querySelectorAll('[data-track]').forEach((btn) => {
    const active = btn.dataset.track === track;
    btn.classList.toggle('track-slider__option--active', active);
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  slider.dataset.track = track;
}

function renderNamesProgress() {
  if (!appHomeReady) return;
  const el = $('#namesProgress');
  if (!el) return;

  if (getActiveTrack() === 'alphabet') {
    const total = (window.ARABIC_LETTERS || []).length || 28;
    const completed = (progress.completedAlphabetPath || []).length;
    const pct = Math.round((completed / total) * 100);
    el.innerHTML = `
      <div class="names-progress-header">
        <span>${typeof I18n !== 'undefined' ? I18n.t('alphabet.journey') : 'Arabic Alphabet'}</span>
        <span class="names-count">${typeof I18n !== 'undefined' ? I18n.t('alphabet.count', { completed, total }) : `${completed} / ${total}`}</span>
      </div>
      <div class="names-progress-bar"><div class="names-progress-fill names-progress-fill--alphabet" style="width:${pct}%"></div></div>
      <p class="names-strategy">${icon('book', 'nq-icon--inline')} ${typeof I18n !== 'undefined' ? I18n.t('alphabet.strategy') : 'Swipe to meet each letter, trace on the gray line, then write it yourself!'}</p>
    `;
    return;
  }

  const completed = progress.completedPath.filter(id => /-n\d$/.test(id)).length;
  const pct = Math.round((completed / 99) * 100);
  el.innerHTML = `
    <div class="names-progress-header">
      <span>${typeof I18n !== 'undefined' ? I18n.t('names.journey') : '99 Names Journey'}</span>
      <span class="names-count">${typeof I18n !== 'undefined' ? I18n.t('names.count', { completed }) : `${completed} / 99`}</span>
    </div>
    <div class="names-progress-bar"><div class="names-progress-fill" style="width:${pct}%"></div></div>
    <p class="names-strategy">${icon('chat', 'nq-icon--inline')} ${typeof I18n !== 'undefined' ? I18n.t('names.strategy') : 'Each Name starts with a fun story, then you learn the Name!'}</p>
  `;
}

// ===== Learning Path =====
let glowPathNodeId = null;

function isPathNodeCompleted(nodeId) {
  return getPathCompletedIds().includes(nodeId);
}

function getCurrentPathNodeId() {
  const path = typeof getLocalizedPathData === 'function' && getActiveTrack() === 'names'
    ? getLocalizedPathData()
    : getPathDataRaw();
  for (const node of path) {
    if (!isPathNodeCompleted(node.id)) return node.id;
  }
  return null;
}

function isPathNodeUnlocked(nodeId) {
  return isPathNodeCompleted(nodeId) || nodeId === getCurrentPathNodeId();
}

function isPathNodeClickable(nodeId) {
  return isPathNodeCompleted(nodeId) || nodeId === getCurrentPathNodeId();
}

function isPathNodeLocked(nodeId) {
  return !isPathNodeCompleted(nodeId) && nodeId !== getCurrentPathNodeId();
}

function markPathComplete(nodeId) {
  const arr = getPathCompletedIds();
  const wasNew = !arr.includes(nodeId);
  if (wasNew) {
    arr.push(nodeId);
    const nextId = getCurrentPathNodeId();
    if (nextId) glowPathNodeId = nextId;
  }
  saveProgress();
  return wasNew;
}

function scrollToCurrentPathTile({ smooth = false } = {}) {
  const path = document.getElementById('learningPath');
  if (!path) return;
  const currentEl = path.querySelector('.path-node.current');
  if (!currentEl) return;

  const run = () => {
    const topBar = document.getElementById('topBar');
    const topBarH = topBar?.offsetHeight || 64;
    const rect = currentEl.getBoundingClientRect();
    const target = rect.top + window.scrollY - window.innerHeight / 2 + currentEl.offsetHeight / 2 - topBarH / 2;
    window.scrollTo({
      top: Math.max(0, target),
      behavior: smooth ? 'smooth' : 'auto'
    });
  };

  requestAnimationFrame(() => requestAnimationFrame(run));
}

function applyPathNodeGlow() {
  if (!glowPathNodeId) return;
  const path = document.getElementById('learningPath');
  const el = path?.querySelector(`.path-node[data-path="${glowPathNodeId}"]`);
  if (!el) return;
  el.classList.add('path-node--glow');
  scrollToCurrentPathTile({ smooth: true });
  window.setTimeout(() => {
    el.classList.remove('path-node--glow');
    glowPathNodeId = null;
  }, 3200);
}

function renderPath(options = {}) {
  if (!appHomeReady) return;
  const path = $('#learningPath');
  if (!path) return;
  const pathData = getActiveTrack() === 'names' && typeof getLocalizedPathData === 'function'
    ? getLocalizedPathData()
    : getPathDataRaw();
  const currentId = getCurrentPathNodeId();
  path.innerHTML = '';

  if (!pathData.length) {
    path.innerHTML = `<p class="path-error">${typeof I18n !== 'undefined' ? I18n.t('path.loading') : 'Loading lessons… refresh the page if this stays.'}</p>`;
    return;
  }

  const units = groupPathByCycle(pathData);
  let stepOffset = 0;
  units.forEach(({ cycle, nodes }) => {
    path.appendChild(buildPathUnit(cycle, nodes, currentId, stepOffset));
    stepOffset += nodes.length;
  });

  if (glowPathNodeId) {
    applyPathNodeGlow();
  } else {
    scrollToCurrentPathTile({ smooth: !!options.scrollSmooth });
  }
  if (typeof applyRewardCosmetics === 'function') applyRewardCosmetics();
}

const TILE_ROW_HEIGHT = 112;
const TILE_SCENE_PAD_TOP = 28;
const TILE_X_PATTERN = [50, 74, 26, 74, 26, 74, 50];

const LEVEL_PLACES = [
  { theme: 'park', name: 'Sunny Park', scenery: 'park' },
  { theme: 'garden', name: 'Butterfly Garden', scenery: 'garden' },
  { theme: 'masjid-yard', name: 'Masjid Courtyard', scenery: 'masjid-yard' },
  { theme: 'beach', name: 'Sunny Beach', scenery: 'beach' },
  { theme: 'mountain-lake', name: 'Mountain Lake', scenery: 'mountain-lake' },
  { theme: 'orchard', name: 'Date Orchard', scenery: 'orchard' },
  { theme: 'desert', name: 'Sandy Desert', scenery: 'desert' },
  { theme: 'starry-hill', name: 'Starry Hill', scenery: 'starry-hill' },
  { theme: 'rainbow-valley', name: 'Rainbow Valley', scenery: 'park' },
  { theme: 'lily-pond', name: 'Lily Pond', scenery: 'garden' },
  { theme: 'market-square', name: 'Market Square', scenery: 'masjid-yard' },
  { theme: 'river-bank', name: 'River Bank', scenery: 'mountain-lake' },
  { theme: 'olive-grove', name: 'Olive Grove', scenery: 'orchard' },
  { theme: 'snow-peak', name: 'Snow Peak', scenery: 'mountain-lake' },
  { theme: 'crescent-meadow', name: 'Crescent Meadow', scenery: 'park' },
  { theme: 'village-well', name: 'Village Well', scenery: 'masjid-yard' },
  { theme: 'school-yard', name: 'School Yard', scenery: 'park' },
  { theme: 'library-garden', name: 'Library Garden', scenery: 'garden' },
  { theme: 'farm-fields', name: 'Farm Fields', scenery: 'orchard' },
  { theme: 'harbor-cove', name: 'Harbor Cove', scenery: 'beach' },
  { theme: 'lantern-night', name: 'Lantern Night', scenery: 'starry-hill' },
  { theme: 'spring-meadow', name: 'Spring Meadow', scenery: 'garden' },
  { theme: 'rocky-canyon', name: 'Rocky Canyon', scenery: 'desert' },
  { theme: 'bamboo-grove', name: 'Bamboo Grove', scenery: 'garden' },
  { theme: 'cherry-blossom', name: 'Cherry Blossom Path', scenery: 'garden' },
  { theme: 'wheat-field', name: 'Golden Wheat Field', scenery: 'desert' },
  { theme: 'moonlit-oasis', name: 'Moonlit Oasis', scenery: 'desert' },
  { theme: 'coral-bay', name: 'Coral Bay', scenery: 'beach' },
  { theme: 'pine-trail', name: 'Pine Forest Trail', scenery: 'mountain-lake' },
  { theme: 'sunset-dunes', name: 'Sunset Dunes', scenery: 'desert' },
  { theme: 'misty-falls', name: 'Misty Waterfall', scenery: 'mountain-lake' },
  { theme: 'honey-garden', name: 'Herbs & Honey Garden', scenery: 'garden' },
  { theme: 'peaceful-meadow', name: 'Peaceful Meadow', scenery: 'park' }
];

function getLevelPlace(cycle) {
  const idx = cycle - 1;
  if (idx >= 0 && idx < LEVEL_PLACES.length) return LEVEL_PLACES[idx];
  return LEVEL_PLACES[LEVEL_PLACES.length - 1];
}

function buildSceneryHtml(place) {
  const theme = typeof place === 'string' ? place : place.theme;
  return `
    <div class="duo-scenery duo-scenery--${theme}" aria-hidden="true">
      <div class="scenery-sky"></div>
      <div class="scenery-sun"></div>
      <div class="scenery-moon"></div>
      <div class="scenery-cloud scenery-cloud--1"></div>
      <div class="scenery-cloud scenery-cloud--2"></div>
      <div class="scenery-cloud scenery-cloud--3"></div>
      <div class="scenery-hill scenery-hill--back"></div>
      <div class="scenery-hill scenery-hill--front"></div>
      <div class="scenery-tree scenery-tree--1"></div>
      <div class="scenery-tree scenery-tree--2"></div>
      <div class="scenery-tree scenery-tree--3"></div>
      <div class="scenery-masjid"></div>
      <div class="scenery-masjid-building">
        <div class="scenery-minaret scenery-minaret--1"></div>
        <div class="scenery-minaret scenery-minaret--2"></div>
        <div class="scenery-masjid-dome scenery-masjid-dome--left"></div>
        <div class="scenery-masjid-dome scenery-masjid-dome--center"></div>
        <div class="scenery-masjid-dome scenery-masjid-dome--right"></div>
        <div class="scenery-masjid-base">
          <span class="scenery-masjid-arch"></span>
          <span class="scenery-masjid-arch"></span>
          <span class="scenery-masjid-arch"></span>
        </div>
      </div>
      <div class="scenery-courtyard-paving"></div>
      <div class="scenery-masjid-folk">
        <div class="scenery-folk scenery-folk--1"></div>
        <div class="scenery-folk scenery-folk--2"></div>
        <div class="scenery-folk scenery-folk--3"></div>
        <div class="scenery-folk scenery-folk--4"></div>
      </div>
      <div class="scenery-palm"></div>
      <div class="scenery-date-palm scenery-date-palm--1"></div>
      <div class="scenery-date-palm scenery-date-palm--2"></div>
      <div class="scenery-date-palm scenery-date-palm--3"></div>
      <div class="scenery-wave"></div>
      <div class="scenery-flower scenery-flower--1"></div>
      <div class="scenery-flower scenery-flower--2"></div>
      <div class="scenery-flower scenery-flower--3"></div>
      <div class="scenery-flower scenery-flower--4"></div>
      <div class="scenery-flower scenery-flower--5"></div>
      <div class="scenery-garden-bushes"></div>
      <div class="scenery-butterflies" aria-hidden="true">
        <div class="scenery-butterfly scenery-butterfly--1">
          <span class="scenery-butterfly__wing scenery-butterfly__wing--l"></span>
          <span class="scenery-butterfly__body"></span>
          <span class="scenery-butterfly__wing scenery-butterfly__wing--r"></span>
        </div>
        <div class="scenery-butterfly scenery-butterfly--2">
          <span class="scenery-butterfly__wing scenery-butterfly__wing--l"></span>
          <span class="scenery-butterfly__body"></span>
          <span class="scenery-butterfly__wing scenery-butterfly__wing--r"></span>
        </div>
        <div class="scenery-butterfly scenery-butterfly--3">
          <span class="scenery-butterfly__wing scenery-butterfly__wing--l"></span>
          <span class="scenery-butterfly__body"></span>
          <span class="scenery-butterfly__wing scenery-butterfly__wing--r"></span>
        </div>
        <div class="scenery-butterfly scenery-butterfly--4">
          <span class="scenery-butterfly__wing scenery-butterfly__wing--l"></span>
          <span class="scenery-butterfly__body"></span>
          <span class="scenery-butterfly__wing scenery-butterfly__wing--r"></span>
        </div>
        <div class="scenery-butterfly scenery-butterfly--5">
          <span class="scenery-butterfly__wing scenery-butterfly__wing--l"></span>
          <span class="scenery-butterfly__body"></span>
          <span class="scenery-butterfly__wing scenery-butterfly__wing--r"></span>
        </div>
      </div>
      <div class="scenery-star scenery-star--1"></div>
      <div class="scenery-star scenery-star--2"></div>
      <div class="scenery-star scenery-star--3"></div>
      <div class="scenery-star scenery-star--4"></div>
      <div class="scenery-star scenery-star--5"></div>
      <div class="scenery-star scenery-star--6"></div>
      <div class="scenery-hill-massive"></div>
      <div class="scenery-beach-sand"></div>
      <div class="scenery-ocean"></div>
      <div class="scenery-ocean-foam"></div>
      <div class="scenery-beach-umbrella"></div>
      <div class="scenery-beach-shell scenery-beach-shell--1"></div>
      <div class="scenery-beach-shell scenery-beach-shell--2"></div>
      <div class="scenery-beach-palm scenery-beach-palm--left"></div>
      <div class="scenery-beach-palm scenery-beach-palm--right"></div>
      <div class="scenery-desert-ground"></div>
      <div class="scenery-sand-dune scenery-sand-dune--back"></div>
      <div class="scenery-sand-dune scenery-sand-dune--front"></div>
      <div class="scenery-cactus scenery-cactus--1"></div>
      <div class="scenery-cactus scenery-cactus--2"></div>
      <div class="scenery-cactus scenery-cactus--3"></div>
      <div class="scenery-mountain"></div>
      <div class="scenery-lake"></div>
      <div class="scenery-pine scenery-pine--1"></div>
      <div class="scenery-pine scenery-pine--2"></div>
      <div class="scenery-pine scenery-pine--3"></div>
      <div class="scenery-bench"></div>
      <div class="scenery-kids-play">
        <div class="scenery-playground scenery-playground--slide"></div>
        <div class="scenery-play-kid scenery-play-kid--1"></div>
        <div class="scenery-play-kid scenery-play-kid--2"></div>
        <div class="scenery-play-kid scenery-play-kid--3"></div>
      </div>
      <div class="scenery-olive-tree scenery-olive-tree--1"></div>
      <div class="scenery-olive-tree scenery-olive-tree--2"></div>
      <div class="scenery-olive-tree scenery-olive-tree--3"></div>
      <div class="scenery-snow-mountain"></div>
      <div class="scenery-snow-slope"></div>
      <div class="scenery-snow-patch scenery-snow-patch--1"></div>
      <div class="scenery-snow-patch scenery-snow-patch--2"></div>
      <div class="scenery-village-ground"></div>
      <div class="scenery-village-house scenery-village-house--1"></div>
      <div class="scenery-village-house scenery-village-house--2"></div>
      <div class="scenery-village-house scenery-village-house--3"></div>
      <div class="scenery-village-well"></div>
      <div class="scenery-school-building"></div>
      <div class="scenery-school-kid scenery-school-kid--1"></div>
      <div class="scenery-school-kid scenery-school-kid--2"></div>
      <div class="scenery-school-kid scenery-school-kid--3"></div>
      <div class="scenery-school-kid scenery-school-kid--4"></div>
      <div class="scenery-library-building"></div>
      <div class="scenery-farm-barn"></div>
      <div class="scenery-farm-field"></div>
      <div class="scenery-farm-rows"></div>
      <div class="scenery-canyon-layer scenery-canyon-layer--back"></div>
      <div class="scenery-canyon-layer scenery-canyon-layer--mid"></div>
      <div class="scenery-canyon-layer scenery-canyon-layer--front"></div>
      <div class="scenery-canyon-river"></div>
      <div class="scenery-bamboo scenery-bamboo--1"></div>
      <div class="scenery-bamboo scenery-bamboo--2"></div>
      <div class="scenery-bamboo scenery-bamboo--3"></div>
      <div class="scenery-bamboo scenery-bamboo--4"></div>
      <div class="scenery-bamboo scenery-bamboo--5"></div>
      <div class="scenery-bamboo scenery-bamboo--6"></div>
      <div class="scenery-bamboo scenery-bamboo--7"></div>
      <div class="scenery-bamboo scenery-bamboo--8"></div>
      <div class="scenery-cherry-tree scenery-cherry-tree--1"></div>
      <div class="scenery-cherry-tree scenery-cherry-tree--2"></div>
      <div class="scenery-cherry-tree scenery-cherry-tree--3"></div>
      <div class="scenery-cherry-tree scenery-cherry-tree--4"></div>
      <div class="scenery-cherry-tree scenery-cherry-tree--5"></div>
      <div class="scenery-cherry-path"></div>
      <div class="scenery-wheat-rows"></div>
      <div class="scenery-oasis-pool"></div>
      <div class="scenery-oasis-palm scenery-oasis-palm--1"></div>
      <div class="scenery-oasis-palm scenery-oasis-palm--2"></div>
      <div class="scenery-coral scenery-coral--1"></div>
      <div class="scenery-coral scenery-coral--2"></div>
      <div class="scenery-coral scenery-coral--3"></div>
      <div class="scenery-coral scenery-coral--4"></div>
      <div class="scenery-coral scenery-coral--5"></div>
      <div class="scenery-waterfall"></div>
      <div class="scenery-mist scenery-mist--1"></div>
      <div class="scenery-mist scenery-mist--2"></div>
      <div class="scenery-mist scenery-mist--3"></div>
      <div class="scenery-rainbow"></div>
      <div class="scenery-rainbow-hill scenery-rainbow-hill--1"></div>
      <div class="scenery-rainbow-hill scenery-rainbow-hill--2"></div>
      <div class="scenery-rainbow-hill scenery-rainbow-hill--3"></div>
      <div class="scenery-pond"></div>
      <div class="scenery-lily scenery-lily--1"></div>
      <div class="scenery-lily scenery-lily--2"></div>
      <div class="scenery-lily scenery-lily--3"></div>
      <div class="scenery-lily scenery-lily--4"></div>
      <div class="scenery-lily scenery-lily--5"></div>
      <div class="scenery-market-stall scenery-market-stall--1"></div>
      <div class="scenery-market-stall scenery-market-stall--2"></div>
      <div class="scenery-market-stall scenery-market-stall--3"></div>
      <div class="scenery-market-stall scenery-market-stall--4"></div>
      <div class="scenery-river"></div>
      <div class="scenery-river-bank"></div>
      <div class="scenery-crescent"></div>
      <div class="scenery-harbor-pier"></div>
      <div class="scenery-harbor-boat scenery-harbor-boat--1"></div>
      <div class="scenery-harbor-boat scenery-harbor-boat--2"></div>
      <div class="scenery-lantern scenery-lantern--1"></div>
      <div class="scenery-lantern scenery-lantern--2"></div>
      <div class="scenery-lantern scenery-lantern--3"></div>
      <div class="scenery-lantern scenery-lantern--4"></div>
      <div class="scenery-lantern scenery-lantern--5"></div>
      <div class="scenery-trail-path"></div>
      <div class="scenery-hive"></div>
      <div class="scenery-bee scenery-bee--1"></div>
      <div class="scenery-bee scenery-bee--2"></div>
      <div class="scenery-bee scenery-bee--3"></div>
      <div class="scenery-meadow-ground"></div>
      <div class="scenery-sheep scenery-sheep--1"></div>
      <div class="scenery-sheep scenery-sheep--2"></div>
      <div class="scenery-sunset-glow"></div>
    </div>`;
}

function groupPathByCycle(pathData) {
  const map = new Map();
  pathData.forEach(node => {
    if (!map.has(node.cycle)) map.set(node.cycle, []);
    map.get(node.cycle).push(node);
  });
  return [...map.entries()].map(([cycle, nodes]) => ({ cycle, nodes }));
}

function buildPathUnit(cycle, nodes, currentId, stepOffset) {
  const place = typeof getLocalizedLevelPlace === 'function'
    ? getLocalizedLevelPlace(cycle)
    : getLevelPlace(cycle);
  const unit = document.createElement('section');
  unit.className = `duo-unit duo-unit--${place.theme}`;
  unit.dataset.cycle = cycle;
  unit.dataset.place = place.theme;

  const sceneHeight = TILE_SCENE_PAD_TOP + nodes.length * TILE_ROW_HEIGHT + 32;
  const pathD = buildUnitPathCurve(nodes.length);
  const doneCount = nodes.filter(n => isPathNodeCompleted(n.id)).length;

  const progressPct = nodes.length > 1 ? (doneCount / (nodes.length - 1)) * 100 : 0;

  unit.innerHTML = `
    <div class="duo-unit-header duo-unit-header--${place.theme}">
      <div class="duo-unit-header__icon">${icon('section', 'nq-icon--section')}</div>
      <div class="duo-unit-header__text">
        <span class="duo-unit-header__label">${typeof I18n !== 'undefined' ? I18n.t('path.level', { cycle, place: place.name }) : `Level ${cycle} · ${place.name}`}</span>
        <span class="duo-unit-header__title">${typeof I18n !== 'undefined' ? I18n.t('path.unitTitle') : 'Name Stories · Salah · Prophet · Manners'}</span>
      </div>
    </div>
    <div class="duo-path-scene duo-path-scene--${place.theme}" style="--scene-height:${sceneHeight}px">
      ${buildSceneryHtml(place)}
      <svg class="duo-path-curve" viewBox="0 0 320 ${sceneHeight}" preserveAspectRatio="none" aria-hidden="true">
        <path class="duo-path-curve__track" d="${pathD}"></path>
        <path class="duo-path-curve__progress" d="${pathD}" pathLength="100"
          style="stroke-dasharray:100;stroke-dashoffset:${100 - progressPct}"></path>
      </svg>
      <div class="duo-tiles"></div>
    </div>
  `;

  const tiles = unit.querySelector('.duo-tiles');
  nodes.forEach((node, index) => {
    tiles.appendChild(buildPathTile(node, index, currentId, nodes.length, stepOffset + index + 1));
  });

  return unit;
}

function buildUnitPathCurve(count) {
  const points = [];
  for (let i = 0; i < count; i++) {
    points.push({
      x: (TILE_X_PATTERN[i % TILE_X_PATTERN.length] / 100) * 320,
      y: TILE_SCENE_PAD_TOP + i * TILE_ROW_HEIGHT + TILE_ROW_HEIGHT / 2
    });
  }
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const midY = (prev.y + curr.y) / 2;
    d += ` C ${prev.x} ${midY}, ${curr.x} ${midY}, ${curr.x} ${curr.y}`;
  }
  return d;
}

function tileGradient(color, locked) {
  if (locked) return 'linear-gradient(155deg, #eef2ff 0%, #cbd5e1 48%, #94a3b8 100%)';
  return `linear-gradient(155deg, ${shadeColor(color, 40)} 0%, ${color} 50%, ${shadeColor(color, -22)} 100%)`;
}

function buildNodeCircleClass(node) {
  const map = {
    story: 'node-circle--story',
    'name-story': 'node-circle--name-story',
    name: 'node-circle--name',
    salah: 'node-circle--salah',
    prophet: 'node-circle--prophet',
    manners: 'node-circle--manners',
    alphabet: 'node-circle--alphabet',
    'cycle-review': 'node-circle--review'
  };
  return `node-circle ${map[node.kind] || ''}`.trim();
}

function buildPathTile(node, index, currentId, totalInUnit, stepNum) {
  const completed = isPathNodeCompleted(node.id);
  const isCurrent = node.id === currentId;
  const locked = isPathNodeLocked(node.id);
  const clickable = isPathNodeClickable(node.id);
  const unlocked = !locked;
  const x = TILE_X_PATTERN[index % TILE_X_PATTERN.length];
  const top = TILE_SCENE_PAD_TOP + index * TILE_ROW_HEIGHT;

  let cls = 'duo-tile path-node';
  if (node.kind === 'story') cls += ' path-node--story';
  if (node.kind === 'name-story') cls += ' path-node--name-story';
  if (node.kind === 'salah') cls += ' path-node--salah';
  if (node.kind === 'prophet') cls += ' path-node--prophet';
  if (node.kind === 'manners') cls += ' path-node--manners';
  if (node.kind === 'cycle-review') cls += ' path-node--review';
  if (node.kind === 'alphabet') cls += ' path-node--alphabet';
  if (locked) cls += ' locked';
  if (completed) cls += ' completed replayable';
  if (isCurrent) cls += ' current';
  if (isCurrent && node.id === glowPathNodeId) cls += ' path-node--glow';

  const startBadge = isCurrent && !completed
    ? `<span class="start-badge${node.kind === 'cycle-review' ? ' start-badge--review' : ''}"><span class="start-badge__star" aria-hidden="true"></span>${typeof I18n !== 'undefined'
      ? I18n.t(node.kind === 'cycle-review' ? 'path.reviewLetsGo' : 'path.letsGo')
      : (node.kind === 'cycle-review' ? 'Level Test!' : "Let's Go!")}</span>`
    : '';
  const replayBadge = completed
    ? `<span class="replay-badge">${icon('replay', 'nq-icon--inline')}<span>${typeof I18n !== 'undefined' ? I18n.t('path.replay') : 'Replay'}</span></span>`
    : '';
  const crown = completed ? icon('crown', 'duo-tile-crown-icon') : '';
  const tileImage = typeof pathNodeTileImageHtml === 'function' ? pathNodeTileImageHtml(node) : '';
  const iconHtml = typeof pathNodeTileBadgeHtml === 'function'
    ? pathNodeTileBadgeHtml(node, unlocked, completed)
    : pathNodeIcon(node, unlocked, completed);
  const circleClass = buildNodeCircleClass(node);
  const shadowColor = unlocked ? shadeColor(node.color, -25) : '#94a3b8';
  const mascot = isCurrent && !completed ? buildTileMascotHtml() : '';
  const bg = completed ? '' : `background:${tileGradient(node.color, !unlocked)};`;
  const sparkles = isCurrent && !completed
    ? `<span class="node-sparkle node-sparkle--1"></span><span class="node-sparkle node-sparkle--2"></span>`
    : '';
  const lockZzz = !unlocked ? '<span class="tile-zzz" aria-hidden="true">z z z</span>' : '';
  const confetti = completed
    ? '<span class="tile-confetti tile-confetti--1"></span><span class="tile-confetti tile-confetti--2"></span><span class="tile-confetti tile-confetti--3"></span>'
    : '';

  const el = document.createElement('div');
  el.className = cls;
  el.dataset.path = node.id;
  el.style.left = `${x}%`;
  el.style.top = `${top}px`;
  el.setAttribute('role', clickable ? 'button' : 'img');
  el.setAttribute('tabindex', clickable ? '0' : '-1');
  const kindLabel = typeof getNodeKindLabelI18n === 'function'
    ? getNodeKindLabelI18n(node.kind)
    : getNodeKindLabel(node.kind);
  const lockedLabel = typeof I18n !== 'undefined' ? I18n.t('path.locked') : ' (locked)';
  const completedLabel = typeof I18n !== 'undefined' ? I18n.t('path.completed') : ' (completed)';
  const replayHint = completed
    ? (typeof I18n !== 'undefined' ? I18n.t('path.replayHint') : ' — tap to replay')
    : '';
  el.setAttribute('aria-label', typeof I18n !== 'undefined'
    ? I18n.t('path.step', {
      step: stepNum,
      title: node.title,
      kind: kindLabel,
      status: locked ? lockedLabel : (completed ? completedLabel : ''),
      replay: replayHint
    })
    : `Step ${stepNum}: ${node.title} — ${kindLabel}${locked ? lockedLabel : ''}${completed ? completedLabel : ''}${replayHint}`);
  const labelCls = locked
    ? ' duo-tile-label--locked'
    : (completed ? ' duo-tile-label--done' : (isCurrent ? ' duo-tile-label--current' : ''));

  el.innerHTML = `
    ${mascot}
    ${startBadge}
    ${replayBadge}
    ${crown}
    <div class="${circleClass}" style="${bg}--tile-color:${node.color};--node-shadow:${shadowColor}">
      <span class="node-step-num" aria-hidden="true">${stepNum}</span>
      ${tileImage}
      <span class="node-circle__shine"></span>
      ${sparkles}
      ${confetti}
      ${lockZzz}
      ${iconHtml ? `<span class="node-icon">${iconHtml}</span>` : ''}
    </div>
    <span class="duo-tile-label${labelCls}"><span class="duo-tile-label__num">${stepNum}</span><span class="duo-tile-label__text">${node.title}</span></span>
  `;
  return el;
}

function getNodeKindLabel(kind) {
  const labels = {
    name: 'Name',
    'name-story': 'Name Story',
    story: 'Story',
    salah: 'Salah',
    prophet: 'Prophet Story',
    manners: 'Manners',
    alphabet: 'Alphabet',
    'cycle-review': 'Level Review'
  };
  return labels[kind] || 'Lesson';
}

function shadeColor(hex, percent) {
  if (!hex || !hex.startsWith('#')) return '#46a302';
  const num = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.max(0, (num >> 16) + percent));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0xff) + percent));
  const b = Math.min(255, Math.max(0, (num & 0xff) + percent));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

function startPathNode(nodeId) {
  const pathData = getActiveTrack() === 'names' && typeof getLocalizedPathData === 'function'
    ? getLocalizedPathData()
    : getPathDataRaw();
  const node = pathData.find(n => n.id === nodeId);
  if (!node || !isPathNodeClickable(nodeId)) return;

  activePathNode = { ...node, isReplay: isPathNodeCompleted(nodeId) };

  if (node.kind === 'story' || node.kind === 'name-story' || node.kind === 'prophet') {
    startStory(node.storyId || node.nameStoryId || node.prophetStoryId);
    return;
  }

  if (node.kind === 'cycle-review') {
    if (typeof buildCycleReviewLesson === 'function') {
      activePathNode = { ...node, isReplay: isPathNodeCompleted(nodeId) };
      const lesson = buildCycleReviewLesson(node.reviewCycle || node.cycle);
      startLesson({ ...lesson, isCycleReview: true });
    }
    return;
  }

  if (node.lesson) {
    const rawNode = getPathDataRaw().find(n => n.id === nodeId);
    startLesson(rawNode?.lesson || node.lesson);
    return;
  }
}

// ===== Lesson Flow =====
function findLessonRaw(id) {
  const pathData = getPathDataRaw();
  const node = pathData.find(n => n.lesson?.id === id || n.id === id);
  if (node?.lesson) return node.lesson;
  for (const n of pathData) {
    if (n.lesson?.id === id) return n.lesson;
  }
  return null;
}

function findLesson(id) {
  const raw = findLessonRaw(id);
  return raw && typeof localizeLesson === 'function' ? localizeLesson(raw) : raw;
}

function startLesson(lessonOrId) {
  let raw = typeof lessonOrId === 'string' ? findLessonRaw(lessonOrId) : lessonOrId;
  if (!raw || !raw.exercises?.length) return;

  activeLessonSource = typeof lessonOrId === 'string' ? findLessonRaw(lessonOrId) : lessonOrId;
  raw = typeof prepareLessonForPlay === 'function'
    ? prepareLessonForPlay(activeLessonSource)
    : raw;
  activeLesson = raw;
  activeLesson.isCycleReview = !!(raw.isCycleReview || raw.lessonType === 'cycle-review');
  exerciseIndex = 0;
  lessonCorrect = 0;
  lessonTotal = activeLesson.exercises.filter(e => e.type !== 'learn').length;
  progress.hearts = Math.min(progress.hearts, 5);

  showScreen('lesson');
  renderLessonHearts();
  renderExercise();
  setMascotMood('lessonMascot', 'idle');
  setSpeech('lessonSpeech', getEncouragement('start'));
}

function restartCurrentLesson() {
  const source = activeLessonSource || activeLesson;
  if (!source?.exercises?.length) return;
  if (activePathNode) {
    activePathNode.isReplay = isPathNodeCompleted(activePathNode.id);
  }
  startLesson(source);
}

function setLastCompleteSession(session) {
  lastCompleteSession = session;
  updateCompleteRedoButton();
}

function updateCompleteRedoButton() {
  const btn = $('#completeRedoBtn');
  if (!btn) return;
  if (!lastCompleteSession?.pathNodeId) {
    btn.hidden = true;
    return;
  }
  btn.hidden = false;
  const key = lastCompleteSession.kind === 'story' ? 'complete.redoStory' : 'complete.redoLesson';
  btn.textContent = typeof I18n !== 'undefined'
    ? I18n.t(key)
    : (lastCompleteSession.kind === 'story' ? 'Redo story' : 'Redo from beginning');
}

function retryCycleReview() {
  const session = lastCompleteSession;
  if (session?.kind === 'cycle-review' && session.pathNodeId) {
    startPathNode(session.pathNodeId);
    return;
  }
  if (session?.pathNodeId) startPathNode(session.pathNodeId);
}

function redoFromBeginning() {
  const session = lastCompleteSession;
  if (!session?.pathNodeId) return;

  const rawNode = getPathDataRaw().find(n => n.id === session.pathNodeId);
  if (!rawNode) return;

  activePathNode = { ...(typeof localizePathNode === 'function' ? localizePathNode(rawNode) : rawNode), isReplay: true };

  if (session.kind === 'story') {
    const storyId = session.storyId
      || rawNode.storyId
      || rawNode.nameStoryId
      || rawNode.prophetStoryId;
    if (storyId && typeof startStory === 'function') startStory(storyId);
    return;
  }

  const lesson = session.lessonSource || rawNode.lesson;
  if (lesson) startLesson(lesson);
}

function renderLessonHearts() {
  renderHeartsRow($('#lessonHearts'), progress.hearts);
  renderHeartsRow($('#storyHearts'), progress.hearts);
  $('#heartsCount').textContent = progress.hearts;
}

function renderExercise() {
  const ex = activeLesson.exercises[exerciseIndex];
  if (!ex) {
    completeLesson();
    return;
  }

  const total = activeLesson.exercises.length;
  $('#lessonProgress').style.width = ((exerciseIndex / total) * 100) + '%';

  selectedAnswer = null;
  matchState = {
    selected: null,
    matched: new Set(),
    left: [],
    right: [],
    pairs: ex.type === 'match' && ex.pairs ? shuffleMatchPairs(ex) : []
  };
  tapState = { answer: [], available: ex.words ? [...ex.words] : [] };

  $('#exercisePrompt').textContent = ex.prompt || '';
  $('#exerciseFeedback').hidden = true;
  $('#checkBtn').hidden = ex.type === 'learn';
  $('#checkBtn').disabled = true;
  if ($('#checkBtn') && typeof I18n !== 'undefined') $('#checkBtn').textContent = I18n.t('lesson.check');
  if ($('#continueBtn') && typeof I18n !== 'undefined') $('#continueBtn').textContent = I18n.t('lesson.continue');
  $('#continueBtn').hidden = ex.type !== 'learn';
  if (ex.type === 'letter-slide') {
    $('#checkBtn').hidden = true;
    $('#continueBtn').hidden = true;
  }
  const isDrawEx = ex.type === 'trace' || ex.type === 'write';
  if (isDrawEx) {
    $('#checkBtn').hidden = true;
    $('#continueBtn').hidden = true;
  }

  const body = $('#exerciseBody');
  body.innerHTML = '';

  const card = body.closest('.exercise-card');
  const lessonScreen = document.getElementById('lessonScreen');
  card?.classList.toggle('exercise-card--match', ex.type === 'match');
  lessonScreen?.classList.toggle('lesson-screen--match', ex.type === 'match');
  lessonScreen?.classList.toggle('lesson-screen--draw', isDrawEx);

  switch (ex.type) {
    case 'learn': renderLearn(body, ex); break;
    case 'quiz': renderQuiz(body, ex); break;
    case 'match': renderMatch(body, ex); break;
    case 'tap': renderTap(body, ex); break;
    case 'story-recall': renderStoryRecall(body, ex); break;
    case 'letter-slide':
      if (typeof renderLetterSlideExercise === 'function') renderLetterSlideExercise(body, ex);
      else body.innerHTML = '<p>Letter slide loading…</p>';
      break;
    case 'trace':
      if (typeof renderTraceExercise === 'function') renderTraceExercise(body, ex);
      else body.innerHTML = '<p>Trace exercise loading…</p>';
      break;
    case 'write':
      if (typeof renderWriteExercise === 'function') renderWriteExercise(body, ex);
      else body.innerHTML = '<p>Write exercise loading…</p>';
      break;
    default:
      body.innerHTML = `<p>${typeof I18n !== 'undefined' ? I18n.t('lesson.unknownType') : 'Unknown exercise type.'}</p>`;
  }

  if (card) {
    card.style.animation = 'none';
    void card.offsetWidth;
    card.style.animation = '';
  }
}

function exerciseImageBlock(ex, compact) {
  if (typeof lessonExerciseImageWrap !== 'function' || typeof activeLesson === 'undefined') return '';
  const isCompact = compact ?? ex.type !== 'learn';
  return lessonExerciseImageWrap(ex, activeLesson, { compact: isCompact });
}

function renderLearn(body, ex) {
  const assoc = ex.association
    ? `<div class="association-badge">${icon('link', 'nq-icon--inline')}${ex.association}</div>` : '';
  const tipLabel = typeof I18n !== 'undefined' ? I18n.t('lesson.tip') : 'Tip:';
  const hint = ex.memoryHint
    ? `<div class="memory-hint"><strong>${tipLabel}</strong> ${ex.memoryHint}</div>` : '';
  const storyBlock = ex.story
    ? `<div class="story-card">
      ${icon('book', 'nq-icon--learn')}
      ${ex.story}
    </div>`
    : '';

  body.innerHTML = `
    ${exerciseImageBlock(ex, false)}
    <div class="exercise-arabic-row">
      <div class="exercise-arabic">${ex.arabic || ''}</div>
      ${typeof arabicReadButtonHtml === 'function' ? arabicReadButtonHtml(ex.arabic || '') : ''}
    </div>
    <div class="exercise-question" style="text-align:center">${ex.name || ''}</div>
    <div class="exercise-meaning">${ex.meaning || ''}</div>
    ${assoc}
    ${storyBlock}
    ${hint}
  `;
  const learnSpeech = typeof I18n !== 'undefined'
    ? I18n.t('lesson.learnSpeech', { name: ex.name || '' })
    : `Let's learn ${ex.name || 'this Name'}!`;
  setSpeech('lessonSpeech', learnSpeech);
}

function renderQuiz(body, ex) {
  if (!ex.options?.length) {
    body.innerHTML = `<p class="error-msg">${typeof I18n !== 'undefined' ? I18n.t('lesson.quizMissing') : 'Quiz data missing. Press Continue.'}</p>`;
    $('#continueBtn').hidden = false;
    $('#checkBtn').hidden = true;
    return;
  }
  const questionHtml = typeof questionWithReadHtml === 'function'
    ? questionWithReadHtml(ex.question || '')
    : `<div class="exercise-question">${ex.question || ''}</div>`;
  body.innerHTML = `${exerciseImageBlock(ex, true)}${questionHtml}<div class="options-grid" id="optionsGrid"></div>`;
  const grid = body.querySelector('#optionsGrid');
  ex.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'option-btn';
    const readBtn = typeof arabicReadButtonHtml === 'function' ? arabicReadButtonHtml(opt, 'arabic-read-btn--option') : '';
    btn.innerHTML = `<span class="option-num">${i + 1}</span><span class="option-text">${opt}</span>${readBtn}`;
    btn.addEventListener('click', (e) => {
      if (e.target.closest('.arabic-read-btn')) return;
      selectOption(btn, i);
    });
    grid.appendChild(btn);
  });
}

function renderStoryRecall(body, ex) {
  const questionHtml = typeof questionWithReadHtml === 'function'
    ? questionWithReadHtml(ex.question || (typeof I18n !== 'undefined' ? I18n.t('lesson.whichName') : 'Which Name is this?'))
    : `<div class="exercise-question">${ex.question || (typeof I18n !== 'undefined' ? I18n.t('lesson.whichName') : 'Which Name is this?')}</div>`;
  body.innerHTML = `
    <div class="story-card">${icon('book', 'nq-icon--learn')}${ex.story || ''}</div>
    ${questionHtml}
    <div class="options-grid" id="optionsGrid"></div>
  `;
  const grid = body.querySelector('#optionsGrid');
  (ex.options || []).forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'option-btn';
    const readBtn = typeof arabicReadButtonHtml === 'function' ? arabicReadButtonHtml(opt, 'arabic-read-btn--option') : '';
    btn.innerHTML = `<span class="option-num">${i + 1}</span><span class="option-text">${opt}</span>${readBtn}`;
    btn.addEventListener('click', (e) => {
      if (e.target.closest('.arabic-read-btn')) return;
      selectOption(btn, i);
    });
    grid.appendChild(btn);
  });
}

function selectOption(btn, index) {
  document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  selectedAnswer = index;
  $('#checkBtn').disabled = false;
}

function buildMatchColumns(ex) {
  const left = ex.pairs.map((p, i) => ({
    text: p.left,
    pairId: i,
    side: 'left'
  }));
  const right = ex.pairs.map((p, i) => ({
    text: p.right,
    pairId: i,
    side: 'right'
  }));
  return {
    left: shuffle(left),
    right: shuffle(right)
  };
}

function renderMatchCard(card, ex) {
  const el = document.createElement('button');
  el.type = 'button';
  el.className = 'match-card' + (card.side === 'left' && /[\u0600-\u06FF]/.test(card.text) ? ' arabic-match' : '');
  const readBtn = typeof arabicReadButtonHtml === 'function' && (card.side === 'left' || (typeof hasArabicText === 'function' && hasArabicText(card.text)))
    ? arabicReadButtonHtml(card.text, 'arabic-read-btn--match')
    : '';
  if (readBtn) {
    el.innerHTML = `<span class="match-card-text">${card.text}</span>${readBtn}`;
  } else {
    el.textContent = card.text;
  }
  el.dataset.pairId = card.pairId;
  el.dataset.side = card.side;
  if (matchState.matched.has(card.pairId)) {
    el.classList.add('matched');
    el.disabled = true;
  }
  el.addEventListener('click', (e) => {
    if (e.target.closest('.arabic-read-btn')) return;
    handleMatchClick(el, card, ex);
  });
  return el;
}

function renderMatch(body, ex) {
  if (!ex.pairs?.length) {
    body.innerHTML = `<p class="error-msg">${typeof I18n !== 'undefined' ? I18n.t('lesson.matchMissing') : 'Match data missing. Press Continue.'}</p>`;
    $('#continueBtn').hidden = false;
    $('#checkBtn').hidden = true;
    return;
  }

  const leftLabel = typeof I18n !== 'undefined' ? I18n.t('lesson.matchLeft') : 'Pick one';
  const rightLabel = typeof I18n !== 'undefined' ? I18n.t('lesson.matchRight') : 'Then match it';
  const hint = typeof I18n !== 'undefined' ? I18n.t('lesson.tapMatch') : 'Tap one from each column to make a pair!';

  body.innerHTML = `
    <div class="exercise-question">${hint}</div>
    <div class="match-board">
      <div class="match-col">
        <p class="match-col__label">${leftLabel}</p>
        <div class="match-col__list" id="matchLeft"></div>
      </div>
      <div class="match-col">
        <p class="match-col__label">${rightLabel}</p>
        <div class="match-col__list" id="matchRight"></div>
      </div>
    </div>
    <p class="match-progress" id="matchProgress"></p>
  `;

  const leftCol = body.querySelector('#matchLeft');
  const rightCol = body.querySelector('#matchRight');
  matchState.left.forEach((card) => leftCol.appendChild(renderMatchCard(card, ex)));
  matchState.right.forEach((card) => rightCol.appendChild(renderMatchCard(card, ex)));
  updateMatchProgress(ex);
  setSpeech('lessonSpeech', hint);
}

function updateMatchProgress(ex) {
  const el = document.getElementById('matchProgress');
  if (!el || !ex?.pairs?.length) return;
  const done = matchState.matched.size;
  const total = ex.pairs.length;
  el.textContent = typeof I18n !== 'undefined'
    ? I18n.t('lesson.matchProgress', { done, total })
    : `${done} of ${total} pairs matched`;
}

function shuffleMatchPairs(ex) {
  const cols = buildMatchColumns(ex);
  matchState.left = cols.left;
  matchState.right = cols.right;
  return [...cols.left, ...cols.right];
}

function handleMatchClick(el, card, ex) {
  if (matchState.matched.has(card.pairId)) return;

  if (matchState.selected === null) {
    matchState.selected = { el, card };
    el.classList.add('selected');
    return;
  }

  const prev = matchState.selected;
  if (prev.el === el) {
    el.classList.remove('selected');
    matchState.selected = null;
    return;
  }

  if (prev.card.side === card.side) {
    prev.el.classList.remove('selected');
    matchState.selected = { el, card };
    el.classList.add('selected');
    return;
  }

  if (prev.card.pairId === card.pairId && prev.card.side !== card.side) {
    matchState.matched.add(card.pairId);
    document.querySelectorAll(`.match-card[data-pair-id="${card.pairId}"]`).forEach((btn) => {
      btn.classList.add('matched');
      btn.disabled = true;
      btn.classList.remove('selected');
    });
    matchState.selected = null;
    updateMatchProgress(ex);

    if (matchState.matched.size === ex.pairs.length) {
      selectedAnswer = 'complete';
      $('#checkBtn').disabled = false;
      setMascotMood('lessonMascot', 'happy');
      setSpeech('lessonSpeech', getEncouragement('correct'));
    }
  } else {
    [el, prev.el].forEach(e => e.classList.add('wrong-flash'));
    setTimeout(() => {
      [el, prev.el].forEach(e => e.classList.remove('wrong-flash', 'selected'));
    }, 400);
    matchState.selected = null;
    setMascotMood('lessonMascot', 'sad');
    setSpeech('lessonSpeech', getEncouragement('wrong'));
  }
}

function renderTap(body, ex) {
  if (!ex.words?.length) {
    body.innerHTML = `<p class="error-msg">${typeof I18n !== 'undefined' ? I18n.t('lesson.tapMissing') : 'Tap exercise data missing.'}</p>`;
    return;
  }
  const questionHtml = typeof questionWithReadHtml === 'function'
    ? questionWithReadHtml(ex.question || '')
    : `<div class="exercise-question">${ex.question || ''}</div>`;
  body.innerHTML = `
    ${exerciseImageBlock(ex, true)}
    ${questionHtml}
    <div class="answer-slots" id="answerSlots"></div>
    <div class="word-bank" id="wordBank"></div>
  `;
  renderTapUI(ex);
}

function renderTapUI(ex) {
  const slots = $('#answerSlots');
  const bank = $('#wordBank');
  if (!slots || !bank) return;
  slots.innerHTML = '';
  bank.innerHTML = '';

  tapState.answer.forEach((word, i) => {
    const chip = document.createElement('button');
    chip.className = 'answer-slot';
    chip.textContent = word;
    chip.addEventListener('click', () => {
      tapState.answer.splice(i, 1);
      tapState.available.push(word);
      renderTapUI(ex);
      updateTapCheck();
    });
    slots.appendChild(chip);
  });

  tapState.available.forEach((word, i) => {
    const chip = document.createElement('button');
    chip.className = 'word-chip';
    chip.textContent = word;
    chip.addEventListener('click', () => {
      tapState.available.splice(i, 1);
      tapState.answer.push(word);
      renderTapUI(ex);
      updateTapCheck();
    });
    bank.appendChild(chip);
  });
}

function updateTapCheck() {
  selectedAnswer = tapState.answer.length > 0 ? [...tapState.answer] : null;
  $('#checkBtn').disabled = tapState.answer.length === 0;
}

function checkAnswer() {
  const ex = activeLesson.exercises[exerciseIndex];
  if (!ex) return;

  let correct = false;
  if (ex.type === 'quiz' || ex.type === 'story-recall') {
    correct = selectedAnswer === ex.answer;
  } else if (ex.type === 'match') {
    correct = ex.pairs && matchState.matched.size === ex.pairs.length;
  } else if (ex.type === 'tap') {
    correct = arraysEqual(tapState.answer, ex.answer);
  }

  const feedback = $('#exerciseFeedback');
  feedback.hidden = false;

  if (correct) {
    lessonCorrect++;
    feedback.className = 'exercise-feedback correct-fb';
    feedback.innerHTML = feedbackHtml(true, typeof I18n !== 'undefined' ? I18n.t('lesson.correct') : 'Correct! MashaAllah!');
    setMascotMood('lessonMascot', 'happy');
    setSpeech('lessonSpeech', getEncouragement('correct'));
    markOptionsCorrect(ex);
    if (ex.nameId && !progress.masteredNames.includes(ex.nameId)) {
      progress.masteredNames.push(ex.nameId);
    }
    if (ex.letterId && !progress.masteredLetters.includes(ex.letterId)) {
      progress.masteredLetters.push(ex.letterId);
    }
  } else {
    if (!activeLesson?.isCycleReview) {
      progress.hearts = Math.max(0, progress.hearts - 1);
      saveProgress();
      renderLessonHearts();
    }
    feedback.className = 'exercise-feedback wrong-fb';
    feedback.innerHTML = feedbackHtml(false, typeof I18n !== 'undefined'
      ? I18n.t('lesson.notQuite', { hint: getCorrectHint(ex) })
      : `Not quite! ${getCorrectHint(ex)}`);
    setMascotMood('lessonMascot', 'sad');
    setSpeech('lessonSpeech', getEncouragement('wrong'));
    markOptionsWrong(ex);
    if (progress.hearts <= 0 && !activeLesson?.isCycleReview) {
      setTimeout(() => { $('#heartsModal').hidden = false; }, 800);
    }
  }

  $('#checkBtn').hidden = true;
  $('#continueBtn').hidden = false;
}

function markOptionsCorrect(ex) {
  if (ex.type === 'quiz' || ex.type === 'story-recall') {
    document.querySelectorAll('.option-btn').forEach((b, i) => {
      b.disabled = true;
      if (i === ex.answer) b.classList.add('correct');
    });
  }
}

function markOptionsWrong(ex) {
  if (ex.type === 'quiz' || ex.type === 'story-recall') {
    document.querySelectorAll('.option-btn').forEach((b, i) => {
      b.disabled = true;
      if (i === ex.answer) b.classList.add('correct');
      if (i === selectedAnswer) b.classList.add('wrong');
    });
  }
}

function getCorrectHint(ex) {
  if (ex.type === 'quiz' || ex.type === 'story-recall') {
    return ex.options
      ? (typeof I18n !== 'undefined'
        ? I18n.t('lesson.answerIs', { answer: ex.options[ex.answer] })
        : `The answer is: ${ex.options[ex.answer]}`)
      : (typeof I18n !== 'undefined' ? I18n.t('lesson.keepTrying') : 'Keep trying!');
  }
  if (ex.type === 'tap') {
    return typeof I18n !== 'undefined'
      ? I18n.t('lesson.answerIs', { answer: ex.answer.join(' ') })
      : `The answer is: ${ex.answer.join(' ')}`;
  }
  if (ex.type === 'match') {
    return typeof I18n !== 'undefined'
      ? I18n.t('games.matchHint')
      : 'Match all the pairs correctly!';
  }
  return typeof I18n !== 'undefined' ? I18n.t('lesson.keepTrying') : 'Keep trying!';
}

function nextExercise() {
  exerciseIndex++;
  if (exerciseIndex >= activeLesson.exercises.length) {
    completeLesson();
    return;
  }
  $('#continueBtn').hidden = true;
  const nextEx = activeLesson.exercises[exerciseIndex];
  $('#checkBtn').hidden = nextEx?.type === 'learn';
  renderExercise();
  setMascotMood('lessonMascot', 'idle');
}

function completeLesson() {
  if (activeLesson?.isCycleReview || activePathNode?.kind === 'cycle-review') {
    completeCycleReview();
    return;
  }

  if (activeLesson?.isPostStoryGame && pendingStoryCompletion) {
    completePostStoryGame();
    return;
  }

  const isReplay = !!activePathNode?.isReplay;
  const xpEarned = isReplay ? 0 : (activeLesson.xp || activePathNode?.xp || 20);
  if (xpEarned > 0) progress.xp += xpEarned;
  grantCompletionStars('lesson', isReplay);
  if (activePathNode) {
    markPathComplete(activePathNode.id);
  }
  saveProgress();
  updateStreak();

  const accuracy = lessonTotal > 0 ? Math.round((lessonCorrect / lessonTotal) * 100) : 100;
  const titleEl = $('#completeTitle');
  if (titleEl && typeof I18n !== 'undefined') titleEl.textContent = I18n.t('complete.title');
  else if (titleEl) titleEl.textContent = 'MashaAllah!';
  const retryBtn = $('#completeRetryBtn');
  if (retryBtn) retryBtn.hidden = true;
  $('#completeXp').textContent = isReplay
    ? (typeof I18n !== 'undefined' ? I18n.t('complete.review') : 'Review')
    : `+${xpEarned}`;
  $('#completeAccuracy').textContent = accuracy + '%';
  $('#completeSubtitle').textContent = isReplay
    ? (typeof I18n !== 'undefined'
      ? I18n.t('complete.reviewSubtitle', { title: activeLesson.title })
      : `Nice practice! You reviewed "${activeLesson.title}".`)
    : (typeof I18n !== 'undefined'
      ? I18n.t('complete.finishedLesson', { title: activeLesson.title })
      : `You finished "${activeLesson.title}"!`);

  if (activePathNode?.id) {
    setLastCompleteSession({
      kind: 'lesson',
      pathNodeId: activePathNode.id,
      lessonSource: activeLessonSource
    });
  }

  activePathNode = null;
  activeLessonSource = null;
  showScreen('complete');
  renderStats();
  playCompleteCelebration('completeMascot');
}

function completeCycleReview() {
  const isReplay = !!activePathNode?.isReplay && isPathNodeCompleted(activePathNode?.id);
  const cycle = activePathNode?.reviewCycle || activePathNode?.cycle;
  const { minCorrect, passed } = typeof getCycleReviewPassCount === 'function'
    ? getCycleReviewPassCount(activeLesson, lessonCorrect, lessonTotal)
    : { minCorrect: Math.ceil(lessonTotal * 0.7), passed: lessonCorrect >= Math.ceil(lessonTotal * 0.7) };
  const accuracyPct = lessonTotal > 0 ? Math.round((lessonCorrect / lessonTotal) * 100) : 100;
  const xpEarned = passed && !isReplay ? (activeLesson.xp || activePathNode?.xp || 35) : 0;

  if (passed && activePathNode?.id && !isPathNodeCompleted(activePathNode.id)) {
    markPathComplete(activePathNode.id);
  }
  if (xpEarned > 0) progress.xp += xpEarned;
  if (passed && !isReplay) grantCompletionStars('review', false);
  else if (typeof setCompleteStarsDisplay === 'function') setCompleteStarsDisplay(0);
  saveProgress();
  updateStreak();

  const titleEl = $('#completeTitle');
  const retryBtn = $('#completeRetryBtn');
  const homeBtn = $('#homeBtn');

  $('#completeXp').textContent = xpEarned > 0
    ? `+${xpEarned}`
    : (typeof I18n !== 'undefined' ? I18n.t('complete.review') : 'Review');
  $('#completeAccuracy').textContent = `${lessonCorrect}/${lessonTotal} (${accuracyPct}%)`;

  const nextPlace = typeof getLocalizedLevelPlace === 'function' ? getLocalizedLevelPlace(cycle + 1) : null;

  if (passed) {
    if (titleEl) titleEl.textContent = typeof I18n !== 'undefined' ? I18n.t('complete.title') : 'MashaAllah!';
    $('#completeSubtitle').textContent = isReplay
      ? (typeof I18n !== 'undefined' ? I18n.t('review.passReplay', { cycle }) : `Nice review for Level ${cycle}!`)
      : (nextPlace
        ? (typeof I18n !== 'undefined'
          ? I18n.t('review.passUnlock', { cycle, place: nextPlace.name })
          : `You passed Level ${cycle}! ${nextPlace.name} is unlocked!`)
        : (typeof I18n !== 'undefined'
          ? I18n.t('review.passDone', { cycle })
          : `You passed Level ${cycle} review!`));
    if (retryBtn) retryBtn.hidden = true;
    playCompleteCelebration('completeMascot');
  } else {
    if (titleEl) titleEl.textContent = typeof I18n !== 'undefined' ? I18n.t('review.failTitle') : 'Keep trying!';
    $('#completeSubtitle').textContent = typeof I18n !== 'undefined'
      ? I18n.t('review.failSubtitle', { correct: lessonCorrect, total: lessonTotal, need: minCorrect })
      : `You got ${lessonCorrect} of ${lessonTotal}. You need ${minCorrect} correct to unlock the next location!`;
    if (retryBtn) retryBtn.hidden = false;
    setMascotMood('completeMascot', 'sad');
  }

  if (homeBtn && typeof I18n !== 'undefined') {
    homeBtn.textContent = I18n.t('complete.backToPath');
  }

  setLastCompleteSession({
    kind: 'cycle-review',
    pathNodeId: activePathNode?.id,
    passed,
    lessonSource: activeLessonSource
  });

  activePathNode = null;
  activeLessonSource = null;
  activeLesson = null;
  showScreen('complete');
  renderStats();
}

// ===== Mascot =====
function setMascotMood(id, mood) {
  const el = document.getElementById(id);
  if (!el) return;
  initMascotEl(el);
  if (typeof clearCelebrationPose === 'function' && id === 'completeMascot') {
    clearCelebrationPose(el);
  }
  el.classList.remove('mascot--happy', 'mascot--sad', 'mascot--celebrate', 'mascot--pop');
  const smile = el.querySelector('.mascot-smile');
  if (smile) smile.classList.toggle('sad', mood === 'sad');

  if (mood === 'idle') return;

  if (mood === 'happy') {
    el.classList.add('mascot--happy', 'mascot--pop');
    setTimeout(() => el.classList.remove('mascot--pop'), 650);
  }
  if (mood === 'sad') el.classList.add('mascot--sad');
  if (mood === 'celebrate') el.classList.add('mascot--celebrate');
}

function setSpeech(id, text) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = text;
  el.style.animation = 'none';
  void el.offsetWidth;
  el.style.animation = '';
}

const ENCOURAGEMENTS = {
  start: ['Bismillah! Let\'s learn!', 'You can do it!', 'Ready? Let\'s go!'],
  correct: ['MashaAllah!', 'Amazing work!', 'You\'re doing great!', 'Keep it up!'],
  wrong: ['Almost! Try again next time.', 'Don\'t worry, learning takes time.', 'You\'ll get it!']
};

function getEncouragement(type) {
  if (typeof getEncouragerEncouragement === 'function') {
    const personal = getEncouragerEncouragement(type);
    if (personal) return personal;
  }
  if (typeof I18n !== 'undefined') {
    const keys = { start: 'lesson.start', correct: 'lesson.correct', wrong: 'lesson.wrong' };
    const line = I18n.t(keys[type] || 'lesson.great');
    return typeof personalizeLine === 'function' ? personalizeLine(line) : line;
  }
  const list = ENCOURAGEMENTS[type];
  const line = list[Math.floor(Math.random() * list.length)];
  return typeof personalizeLine === 'function' ? personalizeLine(line) : line;
}

function getHomeSpeeches() {
  if (typeof getEncouragerHomeSpeeches === 'function') {
    const personal = getEncouragerHomeSpeeches();
    if (personal?.length) return personal;
  }
  const name = typeof UserSettings !== 'undefined' ? UserSettings.getName() : '';
  const who = typeof getEncouragerLabel === 'function' ? getEncouragerLabel() : 'Noor';
  const lines = typeof I18n !== 'undefined'
    ? [
      I18n.t('home.speech0'),
      I18n.t('home.speech1'),
      I18n.t('home.speech2'),
      I18n.t('home.speech3'),
      I18n.t('home.speech4')
    ]
    : [
      '3 Names, then a story, then Salah!',
      'Follow the path: Names → Story → Salah → Prophet → Manners',
      'Turn on story voice in Settings for a friendlier read-aloud',
      'Each round teaches you something new about Islam!',
      'Bismillah — tap the glowing tile to start!'
    ];
  if (name) {
    return [
      typeof I18n !== 'undefined'
        ? I18n.t('home.speechNamed', { name, who })
        : `Assalamu Alaikum, ${name}! ${who} believes in you!`,
      typeof I18n !== 'undefined'
        ? I18n.t('home.speechNamedLine', { name, line: lines[0] })
        : `${name}, ${lines[0]}`,
      typeof I18n !== 'undefined'
        ? I18n.t('home.speechNamedLine', { name, line: lines[3] })
        : `${name}, ${lines[3]}`,
      ...lines.map(line => (
        typeof I18n !== 'undefined'
          ? I18n.t('home.speechNamedLine', { name, line })
          : `${name}, ${line}`
      ))
    ];
  }
  return lines.map(line => (
    typeof I18n !== 'undefined'
      ? I18n.t('home.speechWhoSays', { who, line })
      : `${who} says: ${line}`
  ));
}

function rotateHomeSpeech() {
  const el = $('#homeSpeech');
  if (!el) return;
  let idx = 0;
  const speeches = getHomeSpeeches();
  setInterval(() => {
    idx = (idx + 1) % speeches.length;
    el.textContent = speeches[idx];
  }, 5000);
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function arraysEqual(a, b) {
  return a.length === b.length && a.every((v, i) => v === b[i]);
}

if (typeof window !== 'undefined') {
  window.setLastCompleteSession = setLastCompleteSession;
  window.updateCompleteRedoButton = updateCompleteRedoButton;
  window.redoFromBeginning = redoFromBeginning;
  window.restartCurrentLesson = restartCurrentLesson;
  window.isAppHomeReady = isAppHomeReady;
  window.getAppProgress = getAppProgress;
  window.grantCompletionStars = grantCompletionStars;
  window.reloadAppForProfile = reloadAppForProfile;
  window.startPostStoryGames = startPostStoryGames;
  window.incrementLessonCorrect = incrementLessonCorrect;
  window.getActiveTrack = getActiveTrack;
  window.setActiveTrack = setActiveTrack;
}

init();
