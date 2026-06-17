/* ===== Achievement badges — earned vs locked ===== */

const NOOR_BADGES = [
  {
    id: 'first-step',
    icon: 'burst',
    color: '#58cc02',
    check: (p) => (p.completedPath?.length || 0) >= 1
  },
  {
    id: 'story-star',
    icon: 'book',
    color: '#ff9600',
    check: (p) => hasCompletedPathKind('story', p)
  },
  {
    id: 'name-trio',
    icon: 'star',
    color: '#1cb0f6',
    check: (p) => (p.masteredNames?.length || 0) >= 3
  },
  {
    id: 'name-scholar',
    icon: 'crown',
    color: '#ce82ff',
    check: (p) => (p.masteredNames?.length || 0) >= 10
  },
  {
    id: 'salah-starter',
    icon: 'prayer',
    color: '#2dd4bf',
    check: (p) => hasCompletedPathKind('salah', p)
  },
  {
    id: 'prophet-friend',
    icon: 'prophet',
    color: '#a855f7',
    check: (p) => hasCompletedPathKind('prophet', p)
  },
  {
    id: 'manners-star',
    icon: 'heart',
    color: '#ff6b9d',
    check: (p) => hasCompletedPathKind('manners', p)
  },
  {
    id: 'review-rookie',
    icon: 'burst',
    color: '#f59e0b',
    check: (p) => countPassedReviews(p) >= 1
  },
  {
    id: 'level-explorer',
    icon: 'section',
    color: '#14b8a6',
    check: (p) => countPassedReviews(p) >= 3
  },
  {
    id: 'path-traveler',
    icon: 'chat',
    color: '#38bdf8',
    check: (p) => (p.completedPath?.length || 0) >= 15
  },
  {
    id: 'path-hero',
    icon: 'crown',
    color: '#eab308',
    check: (p) => (p.completedPath?.length || 0) >= 50
  },
  {
    id: 'streak-spark',
    icon: 'party',
    color: '#f97316',
    check: (p) => (p.streak || 0) >= 3
  },
  {
    id: 'streak-star',
    icon: 'star',
    color: '#ef4444',
    check: (p) => (p.streak || 0) >= 7
  },
  {
    id: 'xp-rookie',
    icon: 'star',
    color: '#ffc800',
    check: (p) => (p.xp || 0) >= 100
  },
  {
    id: 'xp-champion',
    icon: 'crown',
    color: '#84cc16',
    check: (p) => (p.xp || 0) >= 500
  },
  {
    id: 'all-rounder',
    icon: 'link',
    color: '#6366f1',
    check: (p) => ['name', 'story', 'salah', 'prophet', 'manners'].every(k => hasCompletedPathKind(k, p))
  },
  {
    id: 'name-first',
    icon: 'star',
    color: '#38bdf8',
    check: (p) => (p.masteredNames?.length || 0) >= 1
  },
  {
    id: 'name-five',
    icon: 'star',
    color: '#0ea5e9',
    check: (p) => (p.masteredNames?.length || 0) >= 5
  },
  {
    id: 'name-fifteen',
    icon: 'star',
    color: '#2563eb',
    check: (p) => (p.masteredNames?.length || 0) >= 15
  },
  {
    id: 'name-twenty-five',
    icon: 'crown',
    color: '#0284c7',
    check: (p) => (p.masteredNames?.length || 0) >= 25
  },
  {
    id: 'name-fifty',
    icon: 'crown',
    color: '#0369a1',
    check: (p) => (p.masteredNames?.length || 0) >= 50
  },
  {
    id: 'name-ninety-nine',
    icon: 'burst',
    color: '#1d4ed8',
    check: (p) => (p.masteredNames?.length || 0) >= 99
  },
  {
    id: 'story-explorer',
    icon: 'book',
    color: '#fb923c',
    check: (p) => countCompletedPathKind('story', p) >= 3
  },
  {
    id: 'story-champion',
    icon: 'book',
    color: '#ea580c',
    check: (p) => countCompletedPathKind('story', p) >= 5
  },
  {
    id: 'name-story-fan',
    icon: 'book',
    color: '#f97316',
    check: (p) => countCompletedPathKind('name-story', p) >= 3
  },
  {
    id: 'name-story-start',
    icon: 'burst',
    color: '#fdba74',
    check: (p) => countCompletedPathKind('name-story', p) >= 1
  },
  {
    id: 'salah-regular',
    icon: 'prayer',
    color: '#14b8a6',
    check: (p) => countCompletedPathKind('salah', p) >= 3
  },
  {
    id: 'manners-regular',
    icon: 'heart',
    color: '#ec4899',
    check: (p) => countCompletedPathKind('manners', p) >= 3
  },
  {
    id: 'prophet-collector',
    icon: 'prophet',
    color: '#9333ea',
    check: (p) => countCompletedPathKind('prophet', p) >= 3
  },
  {
    id: 'lesson-lover',
    icon: 'section',
    color: '#8b5cf6',
    check: (p) => countCompletedPathKind('name', p) >= 10
  },
  {
    id: 'path-rookie',
    icon: 'chat',
    color: '#22c55e',
    check: (p) => (p.completedPath?.length || 0) >= 5
  },
  {
    id: 'path-adventurer',
    icon: 'chat',
    color: '#16a34a',
    check: (p) => (p.completedPath?.length || 0) >= 25
  },
  {
    id: 'path-champion',
    icon: 'crown',
    color: '#15803d',
    check: (p) => (p.completedPath?.length || 0) >= 75
  },
  {
    id: 'path-immortal',
    icon: 'burst',
    color: '#14532d',
    check: (p) => (p.completedPath?.length || 0) >= 100
  },
  {
    id: 'review-ace',
    icon: 'check',
    color: '#d97706',
    check: (p) => countPassedReviews(p) >= 5
  },
  {
    id: 'review-champion',
    icon: 'crown',
    color: '#b45309',
    check: (p) => countPassedReviews(p) >= 10
  },
  {
    id: 'streak-blaze',
    icon: 'party',
    color: '#dc2626',
    check: (p) => (p.streak || 0) >= 14
  },
  {
    id: 'streak-master',
    icon: 'party',
    color: '#991b1b',
    check: (p) => (p.streak || 0) >= 30
  },
  {
    id: 'xp-explorer',
    icon: 'star',
    color: '#ca8a04',
    check: (p) => (p.xp || 0) >= 250
  },
  {
    id: 'xp-legend',
    icon: 'crown',
    color: '#a16207',
    check: (p) => (p.xp || 0) >= 1000
  },
  {
    id: 'super-mix',
    icon: 'link',
    color: '#4f46e5',
    check: (p) => ['name', 'story', 'salah', 'prophet', 'manners'].every(k => countCompletedPathKind(k, p) >= 2)
  }
];

function getProgressForBadges() {
  if (typeof getAppProgress === 'function') return getAppProgress();
  if (typeof progress !== 'undefined') return progress;
  return { completedPath: [], masteredNames: [], streak: 0, xp: 0 };
}

function hasCompletedPathKind(kind, p) {
  return countCompletedPathKind(kind, p) >= 1;
}

function countCompletedPathKind(kind, p) {
  const completed = new Set(p.completedPath || []);
  const path = window.LEARNING_PATH || (typeof LEARNING_PATH !== 'undefined' ? LEARNING_PATH : []) || [];
  return path.filter(node => node.kind === kind && completed.has(node.id)).length;
}

function countPassedReviews(p) {
  return (p.completedPath || []).filter(id => String(id).includes('-review')).length;
}

function isBadgeEarned(badge, p) {
  try {
    return !!badge.check(p || getProgressForBadges());
  } catch {
    return false;
  }
}

function badgeLabel(key, fallback) {
  if (typeof I18n !== 'undefined') {
    const line = I18n.t(key);
    if (line && line !== key) return line;
  }
  return fallback;
}

function renderBadgeItem(badge, earned) {
  const title = earned
    ? badgeLabel(`badges.${badge.id}.title`, badge.id)
    : badgeLabel('badges.lockedName', '???');
  const subtitle = earned
    ? badgeLabel(`badges.${badge.id}.desc`, '')
    : badgeLabel(`badges.${badge.id}.hint`, 'Keep learning to unlock!');
  const art = typeof icon === 'function'
    ? `<div class="badge-item__art" style="--badge-color:${badge.color}">${icon(badge.icon, 'badge-item__glyph')}</div>`
    : '';

  return `
    <article class="badge-item${earned ? ' badge-item--earned' : ' badge-item--locked'}" data-badge="${badge.id}">
      <div class="badge-item__frame">
        ${art}
        ${earned ? '' : `<div class="badge-item__cover" aria-hidden="true">${typeof icon === 'function' ? icon('lock', 'badge-item__lock') : ''}</div>`}
        ${earned ? '<span class="badge-item__shine" aria-hidden="true"></span>' : ''}
      </div>
      <h3 class="badge-item__title">${title}</h3>
      <p class="badge-item__subtitle">${subtitle}</p>
    </article>
  `;
}

function renderBadgesModal() {
  const grid = document.getElementById('badgesGrid');
  const summary = document.getElementById('badgesSummary');
  if (!grid) return;

  const p = getProgressForBadges();
  const items = NOOR_BADGES.map(badge => ({
    badge,
    earned: isBadgeEarned(badge, p)
  }));
  const earnedCount = items.filter(x => x.earned).length;

  if (summary) {
    summary.textContent = typeof I18n !== 'undefined'
      ? I18n.t('badges.summary', { earned: earnedCount, total: NOOR_BADGES.length })
      : `${earnedCount} / ${NOOR_BADGES.length} badges earned`;
  }

  grid.innerHTML = items.map(({ badge, earned }) => renderBadgeItem(badge, earned)).join('');
}

function openBadgesModal() {
  renderBadgesModal();
  const modal = document.getElementById('badgesModal');
  if (modal) modal.hidden = false;
}

function closeBadgesModal() {
  const modal = document.getElementById('badgesModal');
  if (modal) modal.hidden = true;
}

function bindBadges() {
  document.getElementById('badgesBtn')?.addEventListener('click', openBadgesModal);
  document.getElementById('badgesCloseBtn')?.addEventListener('click', closeBadgesModal);
  document.getElementById('badgesDoneBtn')?.addEventListener('click', closeBadgesModal);
  document.getElementById('badgesModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'badgesModal') closeBadgesModal();
  });
}

function initBadges() {
  bindBadges();
  if (typeof icon === 'function') {
    const btn = document.getElementById('badgesBtn');
    if (btn && !btn.querySelector('.nq-icon')) {
      btn.innerHTML = icon('badges', 'nq-icon--badges-btn');
    }
  }
}

if (typeof window !== 'undefined') {
  window.NOOR_BADGES = NOOR_BADGES;
  window.renderBadgesModal = renderBadgesModal;
  window.openBadgesModal = openBadgesModal;
  window.initBadges = initBadges;
}
