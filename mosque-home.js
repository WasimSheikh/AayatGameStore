/* ===== My Mosque — full-screen interior with hotspot pins ===== */

const MOSQUE_DEFAULT = {
  carpet: 0,
  walls: 0,
  lights: 0,
  mihrab: 0,
  windows: 0,
  plants: 0
};

const MOSQUE_UPGRADES = typeof buildMosqueUpgrades === 'function' ? buildMosqueUpgrades() : [];

const MOSQUE_TAP_LINES = [
  'mosque.tap1',
  'mosque.tap2',
  'mosque.tap3',
  'mosque.tap4',
  'mosque.tap5',
  'mosque.tap6',
  'mosque.tap7',
  'mosque.tap8'
];

const MOSQUE_TAP_POSES = ['wiggle', 'jump', 'bounce', 'cheer', 'wave', 'spin'];

let mosquePickerOpenId = null;

function mosqueT(key, params, fallback) {
  if (typeof I18n !== 'undefined') {
    const line = I18n.t(key, params);
    if (line && line !== key) return line;
  }
  return fallback || key;
}

function ensureMosqueProgress() {
  if (typeof progress === 'undefined') return { ...MOSQUE_DEFAULT };
  if (!progress.mosqueHome || typeof progress.mosqueHome !== 'object') {
    progress.mosqueHome = { ...MOSQUE_DEFAULT };
  }
  if (!progress.mosqueHomeOwned || typeof progress.mosqueHomeOwned !== 'object') {
    progress.mosqueHomeOwned = {};
  }
  MOSQUE_UPGRADES.forEach((item) => {
    const val = progress.mosqueHome[item.id];
    if (typeof val !== 'number') progress.mosqueHome[item.id] = 0;
    progress.mosqueHome[item.id] = Math.max(0, Math.min(MOSQUE_MAX_LEVEL, progress.mosqueHome[item.id]));

    if (!Array.isArray(progress.mosqueHomeOwned[item.id])) {
      const level = progress.mosqueHome[item.id];
      progress.mosqueHomeOwned[item.id] = level > 0
        ? Array.from({ length: level }, (_, i) => i + 1)
        : [];
    } else {
      progress.mosqueHomeOwned[item.id] = progress.mosqueHomeOwned[item.id]
        .filter((n) => n >= 1 && n <= MOSQUE_MAX_LEVEL)
        .filter((n, i, arr) => arr.indexOf(n) === i)
        .sort((a, b) => a - b);
      const equipped = progress.mosqueHome[item.id];
      if (equipped > 0 && !progress.mosqueHomeOwned[item.id].includes(equipped)) {
        progress.mosqueHomeOwned[item.id].push(equipped);
        progress.mosqueHomeOwned[item.id].sort((a, b) => a - b);
      }
    }
  });
  return progress.mosqueHome;
}

function getMosqueOwnedStyles(id) {
  ensureMosqueProgress();
  return progress.mosqueHomeOwned?.[id] || [];
}

function ownsMosqueStyle(id, styleLevel) {
  return getMosqueOwnedStyles(id).includes(styleLevel);
}

function getMosqueStylePrice(item, styleLevel) {
  return item.prices[styleLevel - 1];
}

function getCheapestUnownedMosquePrice(item) {
  for (let lvl = 1; lvl <= MOSQUE_MAX_LEVEL; lvl += 1) {
    if (!ownsMosqueStyle(item.id, lvl)) return getMosqueStylePrice(item, lvl);
  }
  return null;
}

function allMosqueStylesOwned(id) {
  return getMosqueOwnedStyles(id).length >= MOSQUE_MAX_LEVEL;
}

function getMosqueItem(id) {
  return MOSQUE_UPGRADES.find((u) => u.id === id);
}

function getMosqueLevel(id) {
  return ensureMosqueProgress()[id] || 0;
}

function getMosqueBeautyScore() {
  const m = ensureMosqueProgress();
  return MOSQUE_UPGRADES.reduce((sum, item) => sum + (m[item.id] || 0), 0);
}

function getMosqueMaxBeauty() {
  return MOSQUE_UPGRADES.length * MOSQUE_MAX_LEVEL;
}

function getMosqueUpgradeLabel(item, level) {
  const key = item.keys[level] || item.keys[0];
  const names = typeof MOSQUE_STYLE_NAMES !== 'undefined' ? MOSQUE_STYLE_NAMES[item.id] : null;
  const fallback = level >= 1 && names ? (names[level - 1] || item.id) : item.id;
  return mosqueT(key, {}, fallback);
}

function getMosqueVisualTier(level) {
  if (level <= 0) return 0;
  if (level <= 2) return 1;
  if (level <= 5) return 2;
  if (level <= 8) return 3;
  return 4;
}

function getNextMosquePrice(item) {
  return getCheapestUnownedMosquePrice(item);
}

function equipMosqueStyle(id, targetLevel) {
  if (!ownsMosqueStyle(id, targetLevel)) return { ok: false, reason: 'missing' };
  progress.mosqueHome[id] = targetLevel;
  if (typeof saveProgress === 'function') saveProgress();
  renderMosqueHome();
  return { ok: true, level: targetLevel, switched: true };
}

function buyMosqueStyle(id, targetLevel) {
  const item = getMosqueItem(id);
  if (!item || typeof progress === 'undefined') return { ok: false, reason: 'missing' };
  if (targetLevel < 1 || targetLevel > MOSQUE_MAX_LEVEL) return { ok: false, reason: 'missing' };

  ensureMosqueProgress();

  if (getMosqueLevel(id) === targetLevel) return { ok: false, reason: 'current' };

  if (ownsMosqueStyle(id, targetLevel)) {
    return equipMosqueStyle(id, targetLevel);
  }

  const price = getMosqueStylePrice(item, targetLevel);
  if ((progress.stars || 0) < price) return { ok: false, reason: 'stars' };
  if (typeof spendStars === 'function' && !spendStars(price)) {
    return { ok: false, reason: 'stars' };
  }

  progress.mosqueHomeOwned[id].push(targetLevel);
  progress.mosqueHomeOwned[id].sort((a, b) => a - b);
  progress.mosqueHome[id] = targetLevel;
  if (typeof saveProgress === 'function') saveProgress();
  renderMosqueHome();
  playMosqueUpgradeCelebration(id);

  const title = getMosqueUpgradeLabel(item, targetLevel);
  showMosqueToast(mosqueT('mosque.upgraded', { title }, `Upgraded: ${title}!`), true);
  return { ok: true, level: targetLevel };
}

function showMosqueToast(message, ok = true) {
  if (typeof showRewardToast === 'function') {
    showRewardToast(message, ok);
    return;
  }
  let toast = document.getElementById('mosqueToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'mosqueToast';
    toast.className = 'reward-toast';
    document.body.appendChild(toast);
  }
  toast.className = `reward-toast${ok ? ' reward-toast--ok' : ' reward-toast--err'}`;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showMosqueToast._timer);
  showMosqueToast._timer = setTimeout(() => { toast.hidden = true; }, 2600);
}

function playMosqueUpgradeCelebration(id) {
  const room = document.getElementById('mosqueRoom');
  if (room) {
    room.classList.add('mosque-room--celebrate');
    room.dataset.flash = id;
    setTimeout(() => {
      room.classList.remove('mosque-room--celebrate');
      delete room.dataset.flash;
    }, 900);
  }
  const mascot = document.getElementById('mosqueMascot');
  if (mascot) {
    mascot.classList.add('mascot--celebrate', 'mascot-pose--cheer');
    setTimeout(() => mascot.classList.remove('mascot--celebrate', 'mascot-pose--cheer'), 900);
  }
}

function pickMosqueTapLine() {
  const key = MOSQUE_TAP_LINES[Math.floor(Math.random() * MOSQUE_TAP_LINES.length)];
  const fallbacks = {
    'mosque.tap1': 'Assalamu alaikum!',
    'mosque.tap2': 'Hehe! Tap me again!',
    'mosque.tap3': 'Let\'s make this masjid shine!',
    'mosque.tap4': 'Tap a glowing pin to fix something!',
    'mosque.tap5': 'MashaAllah, it\'s getting beautiful!',
    'mosque.tap6': 'Earn stars from lessons to decorate!',
    'mosque.tap7': 'This will be the coziest masjid ever!',
    'mosque.tap8': 'Bismillah — one upgrade at a time!'
  };
  return mosqueT(key, {}, fallbacks[key] || 'Assalamu alaikum!');
}

function onMosqueMascotTap() {
  const mascot = document.getElementById('mosqueMascot');
  const speech = document.getElementById('mosqueSpeech');
  if (!mascot) return;

  const pose = MOSQUE_TAP_POSES[Math.floor(Math.random() * MOSQUE_TAP_POSES.length)];
  MOSQUE_TAP_POSES.forEach((p) => mascot.classList.remove(`mascot-pose--${p}`));
  mascot.classList.add('mascot--celebrate', `mascot-pose--${pose}`);
  setTimeout(() => {
    mascot.classList.remove('mascot--celebrate', `mascot-pose--${pose}`);
  }, 750);

  if (speech) {
    speech.textContent = pickMosqueTapLine();
    speech.classList.add('mosque-speech--pop');
    clearTimeout(onMosqueMascotTap._timer);
    onMosqueMascotTap._timer = setTimeout(() => speech.classList.remove('mosque-speech--pop'), 400);
  }

  if (typeof Voiceover !== 'undefined' && Voiceover.enabled && speech?.textContent) {
    Voiceover.speak(speech.textContent, { mood: 'childExcited', role: 'childFemale' });
  }
}

function renderMosqueRoom() {
  const room = document.getElementById('mosqueRoom');
  if (!room) return;

  ensureMosqueProgress();
  const beauty = getMosqueBeautyScore();
  const maxBeauty = getMosqueMaxBeauty();
  room.dataset.beauty = String(beauty);
  room.classList.toggle('mosque-room--restored', beauty >= maxBeauty * 0.85);
  room.classList.toggle('mosque-room--broken', beauty <= 2);
  room.classList.toggle('mosque-room--clean', beauty >= Math.ceil(maxBeauty * 0.4));

  MOSQUE_UPGRADES.forEach((item) => {
    const level = getMosqueLevel(item.id);
    room.dataset[item.id] = String(level);
    room.querySelectorAll(`[data-mosque-part="${item.id}"]`).forEach((el) => {
      el.dataset.level = String(level);
    });
  });

  room.dataset.wallsTier = String(getMosqueVisualTier(getMosqueLevel('walls')));
  room.dataset.lightsTier = String(getMosqueLevel('lights') >= 8 ? 3 : getMosqueLevel('lights') >= 4 ? 2 : getMosqueLevel('lights') >= 1 ? 1 : 0);
  room.dataset.plantsTier = String(getMosqueLevel('plants') >= 7 ? 3 : getMosqueLevel('plants') >= 4 ? 2 : getMosqueLevel('plants') >= 1 ? 1 : 0);

  const scoreEl = document.getElementById('mosqueBeautyScore');
  if (scoreEl) {
    scoreEl.textContent = mosqueT('mosque.beautyScore', { score: beauty, max: maxBeauty }, `${beauty}/${maxBeauty} beauty`);
  }
  const fillEl = document.getElementById('mosqueBeautyFill');
  if (fillEl) {
    fillEl.style.width = `${maxBeauty ? Math.round((beauty / maxBeauty) * 100) : 0}%`;
  }
  const screen = document.getElementById('mosqueHomeScreen');
  if (screen) {
    screen.classList.toggle('mosque-screen--glow', beauty >= maxBeauty * 0.5);
  }

  renderMosqueHotspots();
}

function renderMosqueHotspots() {
  const balance = typeof getStarBalance === 'function' ? getStarBalance() : (progress?.stars || 0);

  document.querySelectorAll('[data-mosque-hotspot]').forEach((btn) => {
    const id = btn.dataset.mosqueHotspot;
    const item = getMosqueItem(id);
    if (!item) return;

    const level = getMosqueLevel(id);
    const allOwned = allMosqueStylesOwned(id);
    const nextPrice = getCheapestUnownedMosquePrice(item);
    const canAfford = nextPrice != null && balance >= nextPrice;

    btn.classList.toggle('mosque-hotspot--maxed', allOwned);
    btn.classList.toggle('mosque-hotspot--afford', !allOwned && canAfford);
    btn.classList.toggle('mosque-hotspot--dim', allOwned);
    btn.setAttribute('aria-label', allOwned
      ? `${mosqueT(`mosque.item.${id}`, {}, id)} — ${mosqueT('mosque.changeStyle', {}, 'Change style')}`
      : level > 0
        ? `${mosqueT('mosque.changeStyle', {}, 'Change style')} — ${mosqueT(`mosque.item.${id}`, {}, id)}`
        : `${mosqueT('mosque.fixDecorate', {}, 'Fix')} ${mosqueT(`mosque.item.${id}`, {}, id)}`);
  });
}

function renderMosquePickerOption(item, styleLevel) {
  const currentLevel = getMosqueLevel(item.id);
  const label = getMosqueUpgradeLabel(item, styleLevel);
  const balance = typeof getStarBalance === 'function' ? getStarBalance() : (progress?.stars || 0);
  const isOwned = ownsMosqueStyle(item.id, styleLevel);
  const isCurrent = currentLevel === styleLevel;
  const price = getMosqueStylePrice(item, styleLevel);
  const canAfford = balance >= price;

  let statusClass = 'mosque-picker-option--buy';
  let btnLabel = mosqueT('mosque.buyStyle', {}, 'Get it');
  let btnDisabled = !canAfford;

  if (isCurrent) {
    statusClass = 'mosque-picker-option--current';
    btnLabel = mosqueT('mosque.current', {}, 'Current');
    btnDisabled = true;
  } else if (isOwned) {
    statusClass = 'mosque-picker-option--owned';
    btnLabel = mosqueT('mosque.useStyle', {}, 'Use this');
    btnDisabled = false;
  } else if (!canAfford) {
    statusClass = 'mosque-picker-option--need';
    btnLabel = mosqueT('rewards.needStars', {}, 'Need more stars');
    btnDisabled = true;
  }

  const starIcon = typeof icon === 'function' ? icon('star', 'mosque-picker-option__star') : '⭐';
  const priceLine = !isOwned && !isCurrent
    ? `<p class="mosque-picker-option__price">${starIcon} ${mosqueT('rewards.priceStars', { price }, `${price} stars`)}</p>`
    : '';

  return `
    <article class="mosque-picker-option ${statusClass}" data-mosque-style="${item.id}" data-mosque-level="${styleLevel}">
      <div class="mosque-picker-option__preview mosque-picker-preview mosque-picker-preview--${item.id}" data-level="${styleLevel}" aria-hidden="true"></div>
      <h3 class="mosque-picker-option__title">${label}</h3>
      ${priceLine}
      <button type="button" class="mosque-picker-option__btn" data-mosque-buy="${item.id}" data-mosque-target="${styleLevel}" ${btnDisabled ? 'disabled' : ''}>${btnLabel}</button>
    </article>
  `;
}

function renderMosquePicker(id) {
  const item = getMosqueItem(id);
  const grid = document.getElementById('mosquePickerGrid');
  const titleEl = document.getElementById('mosquePickerTitle');
  if (!item || !grid) return;

  if (titleEl) {
    const itemName = mosqueT(`mosque.item.${id}`, {}, id);
    titleEl.textContent = mosqueT('mosque.pickStyle', {}, `Choose a style`) + ` — ${itemName}`;
  }

  grid.innerHTML = Array.from({ length: MOSQUE_MAX_LEVEL }, (_, i) => renderMosquePickerOption(item, i + 1)).join('');
}

function openMosquePicker(id) {
  const item = getMosqueItem(id);
  if (!item) return;

  mosquePickerOpenId = id;
  renderMosquePicker(id);

  const modal = document.getElementById('mosquePickerModal');
  if (modal) {
    modal.hidden = false;
    document.body.classList.add('mosque-picker-open');
  }
}

function closeMosquePicker() {
  mosquePickerOpenId = null;
  const modal = document.getElementById('mosquePickerModal');
  if (modal) modal.hidden = true;
  document.body.classList.remove('mosque-picker-open');
}

function renderMosqueHome() {
  renderMosqueRoom();
  if (mosquePickerOpenId) renderMosquePicker(mosquePickerOpenId);
  if (typeof updateStarsDisplay === 'function') updateStarsDisplay();

  const speech = document.getElementById('mosqueSpeech');
  if (speech && !speech.dataset.greeted) {
    speech.textContent = mosqueT('mosque.welcome', {}, 'SubhanAllah… this masjid needs love. Tap a pin to fix it!');
    speech.dataset.greeted = '1';
  }
  const mascot = document.getElementById('mosqueMascot');
  if (mascot && typeof initMascotEl === 'function') initMascotEl(mascot);
  if (typeof applyMascotType === 'function') applyMascotType();
}

function openMosqueHome() {
  renderMosqueHome();
  if (typeof showScreen === 'function') showScreen('mosque');
  if (typeof setBottomNav === 'function') setBottomNav('mosque');
}

function closeMosqueHome() {
  closeMosquePicker();
  if (typeof showScreen === 'function') showScreen('home');
  if (typeof setBottomNav === 'function') setBottomNav('path');
}

function handleMosquePurchase(id, targetLevel) {
  const item = getMosqueItem(id);
  if (!item) return;

  const result = buyMosqueStyle(id, targetLevel);
  if (result.ok) {
    if (mosquePickerOpenId === id) renderMosquePicker(id);
    return;
  }
  if (result.reason === 'stars') {
    showMosqueToast(mosqueT('rewards.notEnough', {}, 'Not enough stars — keep learning!'), false);
  } else if (result.reason === 'current') {
    showMosqueToast(mosqueT('mosque.current', {}, 'Current'), false);
  }
}

function bindMosqueHome() {
  document.getElementById('mosqueMascot')?.addEventListener('click', (e) => {
    e.stopPropagation();
    onMosqueMascotTap();
  });
  document.getElementById('mosqueMascotWrap')?.addEventListener('click', (e) => {
    if (e.target.closest('#mosqueMascot')) return;
    onMosqueMascotTap();
  });
  document.getElementById('mosqueMascotWrap')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onMosqueMascotTap();
    }
  });

  document.getElementById('mosqueRoom')?.addEventListener('click', (e) => {
    const hotspot = e.target.closest('[data-mosque-hotspot]');
    if (!hotspot) return;
    e.stopPropagation();
    openMosquePicker(hotspot.dataset.mosqueHotspot);
  });

  document.getElementById('mosquePickerGrid')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-mosque-buy]');
    if (!btn || btn.disabled) return;
    handleMosquePurchase(btn.dataset.mosqueBuy, Number(btn.dataset.mosqueTarget));
  });

  document.getElementById('mosquePickerClose')?.addEventListener('click', closeMosquePicker);
  document.getElementById('mosquePickerModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'mosquePickerModal') closeMosquePicker();
  });

  document.getElementById('navMosqueBtn')?.addEventListener('click', openMosqueHome);
  document.getElementById('mosqueHomeBtn')?.addEventListener('click', openMosqueHome);
  document.getElementById('navPathBtn')?.addEventListener('click', () => {
    closeMosquePicker();
    if (typeof showScreen === 'function') showScreen('home');
    if (typeof setBottomNav === 'function') setBottomNav('path');
    if (typeof renderPath === 'function') renderPath({ scrollSmooth: false });
  });
}

function initMosqueHome() {
  ensureMosqueProgress();
  bindMosqueHome();
}

function setBottomNav(active) {
  const nav = document.getElementById('appBottomNav');
  if (!nav) return;
  nav.querySelectorAll('[data-nav]').forEach((btn) => {
    const on = btn.dataset.nav === active;
    btn.classList.toggle('app-bottom-nav__btn--active', on);
    btn.setAttribute('aria-current', on ? 'page' : 'false');
  });
}

function updateBottomNavVisibility(screenName) {
  const nav = document.getElementById('appBottomNav');
  if (!nav) return;
  const show = screenName === 'home' || screenName === 'mosque';
  nav.hidden = !show;
  document.body.classList.toggle('has-bottom-nav', show);
  if (show) setBottomNav(screenName === 'mosque' ? 'mosque' : 'path');
}

if (typeof window !== 'undefined') {
  window.MOSQUE_UPGRADES = MOSQUE_UPGRADES;
  window.ensureMosqueProgress = ensureMosqueProgress;
  window.renderMosqueHome = renderMosqueHome;
  window.openMosqueHome = openMosqueHome;
  window.closeMosqueHome = closeMosqueHome;
  window.initMosqueHome = initMosqueHome;
  window.setBottomNav = setBottomNav;
  window.updateBottomNavVisibility = updateBottomNavVisibility;
}
