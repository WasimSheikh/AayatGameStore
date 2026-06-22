/* ===== NoorQuest — flat SVG icons (no emojis) ===== */

const NQ_ICON_SVGS = {
  lock: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="15" width="16" height="13" rx="4" fill="currentColor"/><path d="M11 15v-5a5 5 0 0110 0v5" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><circle cx="16" cy="21" r="2.5" fill="#fff" opacity=".9"/></svg>`,
  star: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16 3l4 9 10 1.5-7.2 6.4 2.2 9.6L16 24l-8.9 5.5 2.2-9.6L2.1 13.5 12 12l4-9z" fill="currentColor" stroke="#c9a000" stroke-width="1.2" stroke-linejoin="round"/></svg>`,
  crown: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 24h20l-2-14-5 6-3-8-3 8-5-6-2 14z" fill="currentColor" stroke="#c9a000" stroke-width="1.2" stroke-linejoin="round"/><rect x="6" y="24" width="20" height="4" rx="1.5" fill="currentColor"/></svg>`,
  book: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 5h8a4 4 0 014 4v20a4 4 0 00-4-4H8V5z" fill="currentColor" opacity=".9"/><path d="M24 5h-8a4 4 0 00-4 4v20a4 4 0 014-4h8V5z" fill="currentColor"/><path d="M16 9v18" stroke="rgba(255,255,255,.5)" stroke-width="1.5"/></svg>`,
  section: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="4" width="14" height="18" rx="2" fill="currentColor"/><rect x="13" y="8" width="14" height="18" rx="2" fill="currentColor" opacity=".75"/><path d="M9 9h6M9 13h6M9 17h4" stroke="rgba(255,255,255,.6)" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  prayer: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16 4L6 28h20L16 4z" fill="currentColor" opacity=".25"/><path d="M16 8l7 16H9l7-16z" fill="currentColor"/><circle cx="16" cy="6" r="2.5" fill="currentColor"/></svg>`,
  prophet: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="16" cy="10" r="5" fill="currentColor"/><path d="M8 28c0-5.5 3.6-9 8-9s8 3.5 8 9" fill="currentColor"/><path d="M16 2v3M10 4l2 2M22 4l-2 2" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".6"/></svg>`,
  heart: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16 27S3 19 3 11.5C3 7 6.5 4 10 4c2.5 0 4.8 1.2 6 3.2C17.2 5.2 19.5 4 22 4 25.5 4 29 7 29 11.5 29 19 16 27 16 27z" fill="currentColor"/></svg>`,
  settings: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="16" cy="16" r="14" fill="#ecfdf5" stroke="#58cc02" stroke-width="2"/><circle cx="16" cy="16" r="10" fill="#dbeafe" stroke="#38bdf8" stroke-width="1.5"/><path d="M16 9v2.2M16 20.8V23M9 16h2.2M20.8 16H23M11.5 11.5l1.55 1.55M18.95 18.95l1.55 1.55M20.5 11.5l-1.55 1.55M13.05 18.95l-1.55 1.55" stroke="#46a302" stroke-width="1.8" stroke-linecap="round"/><circle cx="16" cy="16" r="4" fill="#58cc02"/><circle cx="16" cy="16" r="2" fill="#fff"/></svg>`,
  close: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 8l16 16M24 8L8 24" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></svg>`,
  volumeOn: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 12h5l6-5v18l-6-5H6V12z" fill="currentColor"/><path d="M22 11c2 2 2 8 0 10M25 8c3.5 3.5 3.5 13 0 16" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  volumeOff: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 12h5l6-5v18l-6-5H6V12z" fill="currentColor"/><path d="M24 12l-6 8M18 12l6 8" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  replay: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 10V6H4M8 10l-3-2" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 16a10 10 0 0116.5-3.5L24 16v-4" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M26 22v4h4M26 22l3 2" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  link: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13 19l6-6M11 13l-2.5 2.5a4 4 0 105.7 5.7L17 19M21 19l2.5-2.5a4 4 0 10-5.7-5.7L15 13" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  check: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="16" cy="16" r="13" fill="currentColor"/><path d="M10 16l4 4 8-9" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  cross: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="16" cy="16" r="13" fill="currentColor"/><path d="M12 12l8 8M20 12l-8 8" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`,
  burst: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16 2l2 7 7-2-2 7 7 2-7 2 2 7-7-2-2 7-2-7-7 2 2-7-7-2 7-2 2-7z" fill="currentColor"/></svg>`,
  chat: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 6h20v14H12l-6 6V6z" fill="currentColor" rx="3"/><circle cx="12" cy="13" r="1.5" fill="#fff"/><circle cx="16" cy="13" r="1.5" fill="#fff"/><circle cx="20" cy="13" r="1.5" fill="#fff"/></svg>`,
  party: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 24l4-16 4 8 4-12 4 20H8z" fill="currentColor"/><circle cx="8" cy="8" r="2" fill="currentColor" opacity=".7"/><circle cx="24" cy="6" r="1.5" fill="currentColor" opacity=".7"/><circle cx="26" cy="14" r="1.5" fill="currentColor" opacity=".7"/></svg>`,
  badges: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="16" cy="18" r="11" fill="#fef08a" stroke="#eab308" stroke-width="2"/><path d="M16 4l3.2 5.8L26 11l-4.5 4.8 1.1 6.5L16 19.5 9.4 22.3l1.1-6.5L6 11l6.8-1.2L16 4z" fill="#ffc800" stroke="#ca8a04" stroke-width="1.2" stroke-linejoin="round"/><circle cx="16" cy="18" r="5.5" fill="#fff7ed" stroke="#f59e0b" stroke-width="1.5"/><path d="M13.5 18.2l1.8 1.8 4-4.2" stroke="#16a34a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  shop: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 12h20l-2 14H8L6 12z" fill="#fef3c7" stroke="#f59e0b" stroke-width="2" stroke-linejoin="round"/><path d="M10 12V9a6 6 0 0112 0v3" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round"/><circle cx="13" cy="18" r="1.5" fill="#f59e0b"/><circle cx="19" cy="18" r="1.5" fill="#f59e0b"/><path d="M16 3l1.2 2.2 2.5.4-1.8 1.7.4 2.5L16 8.5 13.7 10l.4-2.5L12.3 5.6l2.5-.4L16 3z" fill="#ffc800" stroke="#ca8a04" stroke-width=".8"/></svg>`,
  home: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16 4L5 14v12h7v-8h8v8h7V14L16 4z" fill="currentColor" stroke="#0d9488" stroke-width="1.5" stroke-linejoin="round"/><path d="M12 26v-8h8v8" fill="rgba(255,255,255,.35)"/><circle cx="16" cy="12" r="2" fill="#fff" opacity=".6"/></svg>`,
  mosque: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16 3v4M16 3l-1 2h2L16 3z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><ellipse cx="16" cy="14" rx="10" ry="7" fill="currentColor" opacity=".9"/><rect x="6" y="14" width="20" height="12" rx="2" fill="currentColor"/><rect x="13" y="18" width="6" height="8" rx="1" fill="rgba(255,255,255,.35)"/><path d="M4 26h24" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M8 26V20M24 26V20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`
};

const KIND_ICON_MAP = {
  name: null,
  'name-story': 'chat',
  story: 'book',
  salah: 'prayer',
  prophet: 'prophet',
  manners: 'heart',
  'cycle-review': 'burst'
};

function icon(name, extraClass) {
  const svg = NQ_ICON_SVGS[name] || NQ_ICON_SVGS.book;
  const cls = ['nq-icon', extraClass].filter(Boolean).join(' ');
  return `<span class="${cls}" aria-hidden="true">${svg}</span>`;
}

function getNameArabic(node) {
  const ex = node.lesson?.exercises?.[0];
  if (ex?.arabic) return ex.arabic;
  const id = node.lesson?.nameId;
  if (id && typeof NAMES_99 !== 'undefined') {
    const n = NAMES_99.find(x => x.id === id);
    if (n?.arabic) return n.arabic;
  }
  return node.title || '';
}

function pathNodeIcon(node, unlocked, completed) {
  if (!unlocked) return icon('lock', 'nq-icon--tile nq-icon--muted');
  if (completed) return icon('star', 'nq-icon--tile nq-icon--gold');
  if (node.kind === 'name' || node.kind === 'alphabet') {
    const letter = node.icon || node.title;
    if (node.kind === 'alphabet' && letter) {
      return `<span class="node-arabic">${letter}</span>`;
    }
    return `<span class="node-arabic">${getNameArabic(node)}</span>`;
  }
  const iconName = KIND_ICON_MAP[node.kind] || 'book';
  return icon(iconName, 'nq-icon--tile');
}

function storyAvatarHtml(character) {
  const name = (character || 'Friend').trim();
  const letter = name[0]?.toUpperCase() || '?';
  let hue = 0;
  for (let i = 0; i < name.length; i++) hue = (hue + name.charCodeAt(i) * 7) % 360;
  return `<span class="story-avatar-letter" style="--avatar-hue:${hue}">${letter}</span>`;
}

function storySceneGraphic(scene) {
  if (scene.type === 'title') return icon('book', 'nq-icon--hero');
  if (scene.type === 'lesson') return icon('burst', 'nq-icon--hero nq-icon--gold');
  return icon('burst', 'nq-icon--hero');
}

function feedbackHtml(correct, message) {
  const ic = icon(correct ? 'check' : 'cross', 'nq-icon--feedback');
  return `<span class="feedback-row">${ic}<span>${message}</span></span>`;
}

function initUiIcons() {
  const settingsBtn = document.getElementById('settingsBtn');
  if (settingsBtn && !settingsBtn.querySelector('.nq-icon')) {
    settingsBtn.innerHTML = icon('settings', 'nq-icon--settings-btn');
  }
  const badgesBtn = document.getElementById('badgesBtn');
  if (badgesBtn && !badgesBtn.querySelector('.nq-icon')) {
    badgesBtn.innerHTML = icon('badges', 'nq-icon--badges-btn');
  }
  const rewardsBtn = document.getElementById('rewardsBtn');
  if (rewardsBtn && !rewardsBtn.querySelector('.nq-icon')) {
    rewardsBtn.innerHTML = icon('shop', 'nq-icon--rewards-btn');
  }
  const mosqueHomeBtn = document.getElementById('mosqueHomeBtn');
  if (mosqueHomeBtn && !mosqueHomeBtn.querySelector('.nq-icon')) {
    mosqueHomeBtn.innerHTML = icon('mosque', 'nq-icon--mosque-btn');
  }
  const navPathBtn = document.getElementById('navPathBtn');
  if (navPathBtn && !navPathBtn.querySelector('.nq-icon')) {
    navPathBtn.insertAdjacentHTML('afterbegin', icon('book', 'app-bottom-nav__icon'));
  }
  const navMosqueBtn = document.getElementById('navMosqueBtn');
  if (navMosqueBtn && !navMosqueBtn.querySelector('.nq-icon')) {
    navMosqueBtn.insertAdjacentHTML('afterbegin', icon('mosque', 'app-bottom-nav__icon'));
  }
  document.querySelectorAll('.back-btn').forEach(btn => {
    if (!btn.querySelector('.nq-icon')) btn.innerHTML = icon('close', 'nq-icon--btn');
  });
  const replay = document.getElementById('storyReplayBtn');
  if (replay && !replay.querySelector('.nq-icon')) {
    replay.innerHTML = `${icon('replay', 'nq-icon--inline')} Replay`;
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initUiIcons);
} else {
  initUiIcons();
}
