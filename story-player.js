/* ===== Story Player ===== */

let activeStory = null;
let sceneIndex = 0;
let storyCorrect = 0;
let storyQuestionTotal = 0;
let storySelectedAnswer = null;
let storyAnswered = false;

function updateVoiceToggleUI() {
  const btn = document.getElementById('voiceToggle');
  if (!btn) return;
  btn.classList.toggle('voice-on', Voiceover.enabled);
  btn.setAttribute('aria-pressed', Voiceover.enabled ? 'true' : 'false');
  const onLabel = typeof I18n !== 'undefined' ? I18n.t('story.voiceOn') : 'Voice on — tap to mute';
  const offLabel = typeof I18n !== 'undefined' ? I18n.t('story.voiceOff') : 'Voice off — tap to hear the story';
  btn.title = Voiceover.enabled ? onLabel : offLabel;
  btn.innerHTML = Voiceover.enabled
    ? `${icon('volumeOn', 'nq-icon--inline')}<span>${typeof I18n !== 'undefined' ? I18n.t('story.voiceOn').split(' — ')[0] : 'Voice on'}</span>`
    : `${icon('volumeOff', 'nq-icon--inline')}<span>${typeof I18n !== 'undefined' ? I18n.t('story.voiceOff').split(' — ')[0] : 'Voice off'}</span>`;
}

function getStorySpeakText(scene) {
  if (typeof getLocalizedStorySpeech === 'function') {
    return getLocalizedStorySpeech(scene, activeStory, sceneIndex);
  }
  if (scene.speak) return scene.speak;
  if (scene.type === 'title') {
    return `${scene.title}. ${scene.subtitle || ''}`.trim();
  }
  if (scene.type === 'dialogue') {
    return scene.text;
  }
  if (scene.type === 'lesson') {
    return `${scene.text || ''}`.trim();
  }
  if (scene.type === 'question') {
    return scene.question || '';
  }
  return scene.text || '';
}

function speakCurrentScene() {
  const rawScene = activeStory?.scenes?.[sceneIndex];
  if (!rawScene) return;
  const scene = typeof localizeScene === 'function'
    ? localizeScene(rawScene, activeStory, sceneIndex)
    : rawScene;
  const opts = getStoryVoiceOpts(scene);
  Voiceover.speak(getStorySpeakText(scene), { ...opts, scene });
}

function getStoryVoiceOpts(scene) {
  if (typeof resolveSceneVoiceProfile === 'function') {
    return resolveSceneVoiceProfile(scene);
  }
  if (!scene) return { mood: 'narrator', role: 'narrator' };
  if (scene.type === 'title') return { mood: 'title', role: 'narrator' };
  if (scene.type === 'question') return { mood: 'question', role: 'narrator' };
  if (scene.type === 'lesson') return { mood: 'lesson', role: 'narrator', rate: 0.84 };
  if (scene.type === 'dialogue') {
    const name = (scene.character || '').toLowerCase();
    const isChild = /yusuf|omar|amina|fatima|ali|sara|anas|habibi|boy|girl|kid|friend/.test(name)
      || /little|brother|sister/.test(scene.text || '');
    const isGrownup = /mama|baba|nana|nani|papa|teacher|prophet|imam|uncle|aunt/.test(name);
    const isExcited = /!|wow|yay|look|amazing|masha/i.test(scene.text || '');
    if (isExcited) return { mood: isChild ? 'childExcited' : 'excited', role: isChild ? 'childMale' : 'adultFemale' };
    if (isChild) return { mood: 'child', role: /amina|fatima|sara|girl|sister/.test(name) ? 'childFemale' : 'childMale' };
    if (isGrownup) return { mood: 'adult', role: /prophet/.test(name) ? 'prophet' : (/mama|teacher|nana/.test(name) ? 'adultFemale' : 'adultMale'), pitch: 0.96 };
    return { mood: 'adult', role: 'adultFemale' };
  }
  if (/allah|rahmaan|rahman|bismillah|salaam|dua|prophet/i.test(scene.text || '')) {
    return { mood: 'narratorSlow', role: 'narrator' };
  }
  if (/!|masha|beautiful|amazing|suddenly/i.test(scene.text || '')) return { mood: 'excited', role: 'narrator' };
  return { mood: 'narrator', role: 'narrator' };
}

function storyArtHtml(scene) {
  return typeof storyIllustrationHtml === 'function'
    ? storyIllustrationHtml(scene, activeStory, sceneIndex)
    : '';
}

function storyScenePanel(artHtml, contentHtml, extraClass) {
  const cls = ['story-scene-panel', extraClass].filter(Boolean).join(' ');
  return `
    <div class="${cls}">
      <div class="story-scene-art">${artHtml}</div>
      <div class="story-scene-text">${contentHtml}</div>
    </div>`;
}

function findStory(id) {
  const nameStory = typeof getNameKidStoryById === 'function' ? getNameKidStoryById(id) : null;
  if (nameStory) return nameStory;
  const prophetStory = typeof getProphetStoryById === 'function' ? getProphetStoryById(id) : null;
  if (prophetStory) return prophetStory;
  return ISLAMIC_STORIES.find(s => s.id === id);
}

function startStory(storyId) {
  const story = findStory(storyId);
  if (!story) return;

  Voiceover.stop();
  activeStory = story;
  delete activeStory._locationKey;
  sceneIndex = 0;
  storyCorrect = 0;
  storyQuestionTotal = story.scenes.filter(s => s.type === 'question').length;
  storySelectedAnswer = null;
  storyAnswered = false;

  showScreen('story');
  updateVoiceToggleUI();
  renderStoryScene();
}

function renderStoryScene() {
  const rawScene = activeStory.scenes[sceneIndex];
  if (!rawScene) {
    completeStory();
    return;
  }

  const scene = typeof localizeScene === 'function'
    ? localizeScene(rawScene, activeStory, sceneIndex)
    : rawScene;

  const backdropKey = typeof resolveStoryBackdrop === 'function'
    ? resolveStoryBackdrop(rawScene, activeStory, sceneIndex)
    : 'default';
  if (typeof applyStoryScreenBackground === 'function') {
    applyStoryScreenBackground(backdropKey);
  }

  const total = activeStory.scenes.length;
  const progressEl = document.getElementById('storyProgress');
  if (progressEl) progressEl.style.width = ((sceneIndex / total) * 100) + '%';

  const titleEl = document.getElementById('storyTitle');
  if (titleEl) {
    const titlePack = typeof I18n !== 'undefined' ? I18n.getStoryScenePack(activeStory.id, 0, I18n.getLang()) : null;
    titleEl.textContent = titlePack?.title || scene.title || activeStory.title;
  }

  const body = document.getElementById('storyBody');
  const continueBtn = document.getElementById('storyContinueBtn');
  const checkBtn = document.getElementById('storyCheckBtn');
  const feedback = document.getElementById('storyFeedback');

  storySelectedAnswer = null;
  storyAnswered = false;
  if (feedback) feedback.hidden = true;
  if (continueBtn) continueBtn.hidden = scene.type !== 'title' && scene.type !== 'narration' && scene.type !== 'dialogue' && scene.type !== 'lesson';
  if (checkBtn) {
    checkBtn.hidden = scene.type !== 'question';
    checkBtn.disabled = true;
  }

  body.innerHTML = '';
  body.className = 'story-body story-body--' + scene.type;

  switch (scene.type) {
    case 'title':
      body.innerHTML = `
        <div class="story-title-card story-title-card--hero">
          <div class="story-scene-art story-scene-art--hero">${storyArtHtml(scene)}</div>
          <div class="story-title-icon">${storySceneGraphic(scene)}</div>
          <h2>${scene.title}</h2>
          <p>${scene.subtitle || ''}</p>
        </div>
      `;
      if (continueBtn) continueBtn.textContent = typeof I18n !== 'undefined' ? I18n.t('story.start') : 'Start Story';
      break;

    case 'narration':
      body.innerHTML = storyScenePanel(
        storyArtHtml(scene),
        `<div class="story-narration"><p>${scene.text}</p></div>`
      );
      if (continueBtn) continueBtn.textContent = typeof I18n !== 'undefined' ? I18n.t('story.continue') : 'Continue';
      break;

    case 'dialogue':
      body.innerHTML = storyScenePanel(
        storyArtHtml(scene),
        `<div class="story-dialogue story-dialogue--${scene.side || 'left'}">
          <p class="story-speaker-name">${scene.character}</p>
          <div class="story-bubble"><p>${scene.text}</p></div>
        </div>`,
        `story-scene-panel--dialogue story-scene-panel--${scene.side || 'left'}`
      );
      if (continueBtn) continueBtn.textContent = typeof I18n !== 'undefined' ? I18n.t('story.continue') : 'Continue';
      break;

    case 'question':
      body.innerHTML = storyScenePanel(
        storyArtHtml(scene),
        `<div class="story-question-wrap">
          <p class="story-question-prompt">${typeof I18n !== 'undefined' ? I18n.t('story.quickCheck') : 'Quick check!'}</p>
          <p class="story-question-text">${scene.question}</p>
          <div class="options-grid" id="storyOptions"></div>
        </div>`,
        'story-scene-panel--question'
      );
      const grid = body.querySelector('#storyOptions');
      scene.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerHTML = `<span class="option-num">${i + 1}</span><span>${opt}</span>`;
        btn.addEventListener('click', () => selectStoryOption(btn, i));
        grid.appendChild(btn);
      });
      break;

    case 'lesson':
      body.innerHTML = storyScenePanel(
        storyArtHtml(scene),
        `<div class="story-lesson-card story-lesson-card--inline">
          <div class="story-lesson-icon">${storySceneGraphic(scene)}</div>
          <h3>${scene.title || (typeof I18n !== 'undefined' ? I18n.t('story.whatWeLearned') : 'What we learned')}</h3>
          <p>${scene.text}</p>
        </div>`,
        'story-scene-panel--lesson'
      );
      if (continueBtn) continueBtn.textContent = typeof I18n !== 'undefined' ? I18n.t('story.finishStory') : 'Finish Story';
      break;
  }

  void body.offsetWidth;
  body.classList.add('story-body--visible');
  speakCurrentScene();
}

function selectStoryOption(btn, index) {
  if (storyAnswered) return;
  document.querySelectorAll('#storyBody .option-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  storySelectedAnswer = index;
  document.getElementById('storyCheckBtn').disabled = false;
}

function checkStoryAnswer() {
  const rawScene = activeStory.scenes[sceneIndex];
  const scene = typeof localizeScene === 'function'
    ? localizeScene(rawScene, activeStory, sceneIndex)
    : rawScene;
  if (!scene || scene.type !== 'question' || storyAnswered) return;

  const correct = storySelectedAnswer === scene.answer;
  const feedback = document.getElementById('storyFeedback');
  storyAnswered = true;

  if (correct) {
    storyCorrect++;
    feedback.hidden = false;
    feedback.className = 'exercise-feedback correct-fb';
    feedback.innerHTML = feedbackHtml(true, typeof I18n !== 'undefined' ? I18n.t('lesson.correct') : 'Correct! MashaAllah!');
    document.querySelectorAll('#storyBody .option-btn').forEach((b, i) => {
      b.disabled = true;
      if (i === scene.answer) b.classList.add('correct');
    });
  } else {
    progress.hearts = Math.max(0, progress.hearts - 1);
    saveProgress();
    renderLessonHearts();
    feedback.hidden = false;
    feedback.className = 'exercise-feedback wrong-fb';
    feedback.innerHTML = feedbackHtml(false, typeof I18n !== 'undefined'
      ? I18n.t('story.answerIs', { answer: scene.options[scene.answer] })
      : `The answer is: ${scene.options[scene.answer]}`);
    document.querySelectorAll('#storyBody .option-btn').forEach((b, i) => {
      b.disabled = true;
      if (i === scene.answer) b.classList.add('correct');
      if (i === storySelectedAnswer) b.classList.add('wrong');
    });
    if (progress.hearts <= 0) {
      Voiceover.stop();
      setTimeout(() => { document.getElementById('heartsModal').hidden = false; }, 800);
    }
  }

  document.getElementById('storyCheckBtn').hidden = true;
  document.getElementById('storyContinueBtn').hidden = false;
  document.getElementById('storyContinueBtn').textContent = typeof I18n !== 'undefined' ? I18n.t('story.continue') : 'Continue';
}

function nextStoryScene() {
  sceneIndex++;
  renderStoryScene();
}

function completeStory() {
  Voiceover.stop();
  const isReplay = !!activePathNode?.isReplay;
  const finishedStory = activeStory;
  const pathNode = activePathNode;

  if (!isReplay && finishedStory && typeof startPostStoryGames === 'function') {
    if (startPostStoryGames(finishedStory, pathNode, { storyCorrect, storyQuestionTotal })) {
      activeStory = null;
      return;
    }
  }

  const xpEarned = isReplay ? 0 : (finishedStory?.xp || pathNode?.xp || 25);
  if (xpEarned > 0) progress.xp += xpEarned;
  if (typeof grantCompletionStars === 'function') {
    grantCompletionStars('story', isReplay);
  } else if (typeof setCompleteStarsDisplay === 'function') {
    setCompleteStarsDisplay(0);
  }
  if (pathNode) {
    markPathComplete(pathNode.id);
  }
  saveProgress();
  updateStreak();

  const accuracy = storyQuestionTotal > 0
    ? Math.round((storyCorrect / storyQuestionTotal) * 100)
    : 100;

  const nextName = finishedStory?.nameId && typeof NAMES_99 !== 'undefined'
    ? NAMES_99.find(n => n.id === finishedStory.nameId)?.transliteration
    : null;

  document.getElementById('completeXp').textContent = isReplay
    ? (typeof I18n !== 'undefined' ? I18n.t('complete.review') : 'Review')
    : `+${xpEarned}`;
  document.getElementById('completeAccuracy').textContent = accuracy + '%';

  const localizedTitle = typeof getLocalizedStoryTitle === 'function'
    ? getLocalizedStoryTitle(finishedStory.id)
    : finishedStory.title;

  document.getElementById('completeSubtitle').textContent = isReplay
    ? (typeof I18n !== 'undefined'
      ? I18n.t('complete.reviewSubtitle', { title: localizedTitle })
      : `Nice practice! You reviewed "${localizedTitle}".`)
    : finishedStory?.isNameStory && nextName
      ? (typeof I18n !== 'undefined'
        ? I18n.t('complete.nameStoryNext', { name: nextName })
        : `Great job! Now tap the next tile to learn ${nextName}.`)
      : finishedStory?.isProphetStory
        ? (typeof I18n !== 'undefined'
          ? I18n.t('complete.prophetStory', { prophet: finishedStory.prophetName || '' })
          : `MashaAllah! You finished the story of ${finishedStory.prophetName || 'a prophet'}.`)
        : (typeof I18n !== 'undefined'
          ? I18n.t('complete.finishedStory', { title: localizedTitle })
          : `You finished the story "${localizedTitle}"!`);

  if (pathNode?.id && typeof setLastCompleteSession === 'function') {
    setLastCompleteSession({
      kind: 'story',
      pathNodeId: pathNode.id,
      storyId: finishedStory?.id
    });
  }

  activeStory = null;
  activePathNode = null;
  showScreen('complete');
  renderStats();
  playCompleteCelebration('completeMascot');
}

function bindStoryEvents() {
  document.getElementById('storyBackBtn')?.addEventListener('click', () => {
    Voiceover.stop();
    activeStory = null;
    activePathNode = null;
    showScreen('home');
  });
  document.getElementById('voiceToggle')?.addEventListener('click', () => Voiceover.toggle());
  document.getElementById('storyReplayBtn')?.addEventListener('click', () => speakCurrentScene());
  document.getElementById('storyContinueBtn')?.addEventListener('click', nextStoryScene);
  document.getElementById('storyCheckBtn')?.addEventListener('click', checkStoryAnswer);
  updateVoiceToggleUI();
}
