/* ===== Star rewards shop — earn stars, spend on treats & cosmetics ===== */

const REWARD_ITEMS = [
  {
    id: 'heart-pack',
    icon: 'heart',
    color: '#ff4b4b',
    price: 8,
    consumable: true,
    apply() {
      if (typeof progress !== 'undefined') {
        progress.hearts = 5;
        if (typeof renderLessonHearts === 'function') renderLessonHearts();
      }
    }
  },
  {
    id: 'snack-power',
    icon: 'party',
    color: '#f97316',
    price: 12,
    consumable: true,
    apply() {
      if (typeof progress !== 'undefined') {
        progress.hearts = Math.min(5, (progress.hearts || 0) + 3);
        if (typeof renderLessonHearts === 'function') renderLessonHearts();
      }
    }
  },
  {
    id: 'energy-boost',
    icon: 'burst',
    color: '#22c55e',
    price: 16,
    consumable: true,
    apply() {
      if (typeof progress !== 'undefined') {
        progress.hearts = 5;
        progress.stars = (progress.stars || 0) + 3;
        if (typeof renderLessonHearts === 'function') renderLessonHearts();
        if (typeof updateStarsDisplay === 'function') updateStarsDisplay();
      }
    }
  },
  {
    id: 'golden-crown',
    icon: 'crown',
    color: '#eab308',
    price: 20,
    consumable: false,
    apply() {}
  },
  {
    id: 'gold-frame',
    icon: 'star',
    color: '#f59e0b',
    price: 22,
    consumable: false,
    apply() {}
  },
  {
    id: 'sapphire-ring',
    icon: 'badges',
    color: '#3b82f6',
    price: 24,
    consumable: false,
    apply() {}
  },
  {
    id: 'sparkle-trail',
    icon: 'burst',
    color: '#a855f7',
    price: 25,
    consumable: false,
    apply() {}
  },
  {
    id: 'jannah-garden',
    icon: 'heart',
    color: '#10b981',
    price: 28,
    consumable: false,
    apply() {}
  },
  {
    id: 'rainbow-world',
    icon: 'party',
    color: '#ec4899',
    price: 30,
    consumable: false,
    apply() {}
  },
  {
    id: 'golden-path',
    icon: 'crown',
    color: '#fbbf24',
    price: 35,
    consumable: false,
    apply() {}
  },
  {
    id: 'dua-bubbles',
    icon: 'chat',
    color: '#06b6d4',
    price: 36,
    consumable: false,
    apply() {}
  },
  {
    id: 'party-pop',
    icon: 'party',
    color: '#14b8a6',
    price: 40,
    consumable: false,
    apply() {}
  },
  {
    id: 'fire-boost',
    icon: 'burst',
    color: '#ef4444',
    price: 42,
    consumable: false,
    apply() {}
  },
  {
    id: 'super-moon',
    icon: 'crown',
    color: '#38bdf8',
    price: 45,
    consumable: false,
    apply() {}
  },
  {
    id: 'lucky-charm',
    icon: 'link',
    color: '#84cc16',
    price: 50,
    consumable: false,
    apply() {}
  },
  {
    id: 'star-master',
    icon: 'star',
    color: '#fcd34d',
    price: 55,
    consumable: false,
    apply() {}
  }
];

function shopT(key, params, fallback) {
  if (typeof I18n !== 'undefined') {
    const line = I18n.t(key, params);
    if (line && line !== key) return line;
  }
  return fallback || key;
}

function getStarBalance() {
  const p = typeof getAppProgress === 'function' ? getAppProgress() : (typeof progress !== 'undefined' ? progress : null);
  return p?.stars || 0;
}

function ownsReward(id) {
  const p = typeof getAppProgress === 'function' ? getAppProgress() : progress;
  return (p?.ownedRewards || []).includes(id);
}

function ensureRewardProgressFields() {
  if (typeof progress === 'undefined') return;
  if (typeof progress.stars !== 'number') progress.stars = 0;
  if (!Array.isArray(progress.ownedRewards)) progress.ownedRewards = [];
  if (progress.ownedRewards.includes('starry-night')) {
    progress.ownedRewards = progress.ownedRewards
      .map((id) => (id === 'starry-night' ? 'golden-path' : id))
      .filter((id, i, arr) => arr.indexOf(id) === i);
  }
}

function updateStarsDisplay() {
  const count = getStarBalance();
  const shopBalance = document.getElementById('rewardsShopBalance');
  if (shopBalance) {
    shopBalance.textContent = shopT('rewards.balance', { count }, `${count} stars`);
  }
  const topStars = document.getElementById('starsCount');
  if (topStars) topStars.textContent = count;
}

function awardStars(amount) {
  if (!amount || amount <= 0 || typeof progress === 'undefined') return 0;
  ensureRewardProgressFields();
  let total = amount;
  if (ownsReward('lucky-charm')) total += 1;
  progress.stars += total;
  if (typeof saveProgress === 'function') saveProgress();
  else if (typeof ProgressStore !== 'undefined') ProgressStore.save(progress);
  updateStarsDisplay();
  return total;
}

function spendStars(amount) {
  ensureRewardProgressFields();
  if ((progress.stars || 0) < amount) return false;
  progress.stars -= amount;
  if (typeof saveProgress === 'function') saveProgress();
  updateStarsDisplay();
  return true;
}

function getCompletionStars(kind, isReplay) {
  if (isReplay) return 0;
  const table = { lesson: 3, story: 4, review: 6, 'story-game': 3 };
  return table[kind] || 3;
}

function showRewardToast(message, ok = true) {
  let toast = document.getElementById('rewardToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'rewardToast';
    toast.className = 'reward-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.className = `reward-toast${ok ? ' reward-toast--ok' : ' reward-toast--err'}`;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showRewardToast._timer);
  showRewardToast._timer = setTimeout(() => { toast.hidden = true; }, 2600);
}

function getOwnedRewards() {
  const p = typeof getAppProgress === 'function' ? getAppProgress() : progress;
  return p?.ownedRewards || [];
}

function applyRewardCosmetics() {
  const owned = getOwnedRewards();
  const hasRainbowWorld = owned.includes('rainbow-world');
  const body = document.body;
  if (body) {
    body.classList.toggle('reward-rainbow', hasRainbowWorld);
    body.classList.toggle('reward-golden-path', owned.includes('golden-path'));
    body.classList.toggle('reward-jannah', owned.includes('jannah-garden'));
    body.classList.toggle('reward-party', owned.includes('party-pop'));
    body.classList.toggle('reward-star-master', owned.includes('star-master'));
  }
  const home = document.getElementById('homeScreen');
  if (home) {
    home.classList.toggle('reward-rainbow-world', hasRainbowWorld);
    home.classList.toggle('reward-sparkle-home', owned.includes('sparkle-trail'));
    home.classList.toggle('reward-dua-bubbles', owned.includes('dua-bubbles'));
  }

  document.querySelectorAll('.mascot').forEach((el) => {
    el.classList.toggle('mascot--reward-crown', owned.includes('golden-crown'));
    el.classList.toggle('mascot--reward-super-moon', owned.includes('super-moon'));
  });
  document.querySelectorAll('.profile-chip').forEach((el) => {
    el.classList.toggle('profile-chip--gold', owned.includes('gold-frame'));
    el.classList.toggle('profile-chip--sapphire', owned.includes('sapphire-ring'));
  });
  document.querySelectorAll('.streak-stat').forEach((el) => {
    el.classList.toggle('reward-fire-boost', owned.includes('fire-boost'));
  });
  document.querySelectorAll('.duo-path-scene').forEach((el) => {
    el.classList.toggle('has-rainbow-world', hasRainbowWorld);
  });
}

function purchaseReward(id) {
  const item = REWARD_ITEMS.find(r => r.id === id);
  if (!item || typeof progress === 'undefined') {
    return { ok: false, reason: 'missing' };
  }
  ensureRewardProgressFields();

  if (!item.consumable && ownsReward(id)) {
    return { ok: false, reason: 'owned' };
  }
  if ((progress.stars || 0) < item.price) {
    return { ok: false, reason: 'stars' };
  }
  if (!spendStars(item.price)) {
    return { ok: false, reason: 'stars' };
  }

  if (!item.consumable && !ownsReward(id)) {
    progress.ownedRewards.push(id);
  }

  if (typeof item.apply === 'function') item.apply();
  if (typeof saveProgress === 'function') saveProgress();
  applyRewardCosmetics();
  return { ok: true, item };
}

function renderRewardShopItem(item) {
  const owned = !item.consumable && ownsReward(item.id);
  const balance = getStarBalance();
  const canAfford = balance >= item.price;
  const title = shopT(`rewards.${item.id}.title`, {}, item.id);
  const desc = shopT(`rewards.${item.id}.desc`, {}, '');
  const priceLabel = shopT('rewards.priceStars', { price: item.price }, `${item.price} stars`);

  let btnLabel = shopT('rewards.buy', {}, 'Buy');
  let btnDisabled = false;
  if (owned) {
    btnLabel = shopT('rewards.owned', {}, 'Owned');
    btnDisabled = true;
  } else if (!canAfford) {
    btnLabel = shopT('rewards.needStars', {}, 'Need more stars');
    btnDisabled = true;
  }

  const art = typeof icon === 'function'
    ? `<div class="reward-item__art" style="--reward-color:${item.color}">${icon(item.icon, 'reward-item__glyph')}</div>`
    : '';

  return `
    <article class="reward-item${owned ? ' reward-item--owned' : ''}${!canAfford && !owned ? ' reward-item--locked' : ''}" data-reward-id="${item.id}">
      ${art}
      <h3 class="reward-item__title">${title}</h3>
      <p class="reward-item__desc">${desc}</p>
      <p class="reward-item__price">${typeof icon === 'function' ? icon('star', 'reward-item__star') : '⭐'} ${priceLabel}</p>
      <button type="button" class="reward-buy-btn" data-buy-reward="${item.id}" ${btnDisabled ? 'disabled' : ''}>${btnLabel}</button>
    </article>
  `;
}

function renderRewardsShop() {
  const grid = document.getElementById('rewardsGrid');
  if (!grid) return;
  updateStarsDisplay();
  grid.innerHTML = REWARD_ITEMS.map(renderRewardShopItem).join('');
}

function openRewardsShop() {
  renderRewardsShop();
  if (typeof showScreen === 'function') showScreen('rewards');
}

function closeRewardsShop() {
  if (typeof showScreen === 'function') showScreen('home');
}

function handleRewardPurchase(id) {
  const result = purchaseReward(id);
  if (result.ok) {
    const title = shopT(`rewards.${id}.title`, {}, id);
    showRewardToast(shopT('rewards.purchased', { title }, `You got ${title}!`), true);
    renderRewardsShop();
    return;
  }
  if (result.reason === 'owned') {
    showRewardToast(shopT('rewards.alreadyOwned', {}, 'You already own that reward!'), false);
  } else if (result.reason === 'stars') {
    showRewardToast(shopT('rewards.notEnough', {}, 'Not enough stars — keep learning!'), false);
  }
  renderRewardsShop();
}

function bindRewardsShop() {
  document.getElementById('rewardsBtn')?.addEventListener('click', openRewardsShop);
  document.getElementById('rewardsBackBtn')?.addEventListener('click', closeRewardsShop);
  document.getElementById('rewardsGrid')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-buy-reward]');
    if (!btn || btn.disabled) return;
    handleRewardPurchase(btn.dataset.buyReward);
  });
}

function initRewardsShop() {
  ensureRewardProgressFields();
  bindRewardsShop();
  updateStarsDisplay();
  applyRewardCosmetics();
}

function setCompleteStarsDisplay(amount) {
  const wrap = document.getElementById('completeStarsWrap');
  const val = document.getElementById('completeStars');
  if (!wrap || !val) return;
  if (!amount) {
    wrap.hidden = true;
    return;
  }
  wrap.hidden = false;
  val.textContent = `+${amount}`;
}

if (typeof window !== 'undefined') {
  window.REWARD_ITEMS = REWARD_ITEMS;
  window.awardStars = awardStars;
  window.getStarBalance = getStarBalance;
  window.getCompletionStars = getCompletionStars;
  window.applyRewardCosmetics = applyRewardCosmetics;
  window.renderRewardsShop = renderRewardsShop;
  window.openRewardsShop = openRewardsShop;
  window.initRewardsShop = initRewardsShop;
  window.setCompleteStarsDisplay = setCompleteStarsDisplay;
  window.updateStarsDisplay = updateStarsDisplay;
}
