/* ===== Alphabet trace & write exercises (canvas) ===== */

const drawState = {
  round: 1,
  maxRounds: 3,
  inkLength: 0,
  mode: 'trace',
  drawing: false,
  lastX: 0,
  lastY: 0,
  activeEx: null
};

const MIN_INK_LENGTH = 350;

function drawT(key, params, fallback) {
  if (typeof I18n !== 'undefined') {
    const line = I18n.t(key, params);
    if (line && line !== key) return line;
  }
  return fallback || key;
}

function getDrawEncouragement(type, ex) {
  const enc = typeof UserSettings !== 'undefined' ? UserSettings.getEncourager() : 'moon';
  const hints = {
    needMore: [
      drawT('alphabet.hintNeedMore', { letter: ex.letter }, 'Trace on top of the gray letter — follow the shape!'),
      drawT('alphabet.hintSlow', { name: ex.letterName || '' }, 'Slow down and follow the gray lines with your finger or mouse.'),
      drawT(`encourager.${enc}.hint0`, {}, 'You can do it! Try again on the gray letter.')
    ],
    helpTrace: [
      drawT('alphabet.helpTrace', { letter: ex.letter, name: ex.letterName || '' }, `Start at the top of ${ex.letter} and trace the gray letter 3 times.`),
      drawT('alphabet.helpTrace2', {}, 'Use your finger or mouse like a pencil. Cover the gray shape!')
    ],
    helpWrite: [
      drawT('alphabet.helpWrite', { letter: ex.letter, name: ex.letterName || '' }, `Remember ${ex.letterName}? Write ${ex.letter} in the box from memory!`),
      drawT('alphabet.helpWrite2', {}, 'Picture the letter in your mind, then draw it big in the middle.')
    ],
    success: [
      drawT('alphabet.greatLetter', { letter: ex.letter }, 'MashaAllah! Beautiful letter!'),
      drawT(`encourager.${enc}.correct0`, {}, 'Amazing! Keep going!')
    ]
  };
  const pool = hints[type] || hints.needMore;
  return pool[Math.floor(Math.random() * pool.length)];
}

function showDrawSpeech(message, mood) {
  if (typeof setSpeech === 'function') setSpeech('lessonSpeech', message);
  if (typeof setMascotMood === 'function') setMascotMood('lessonMascot', mood || 'idle');
}

function updateDrawRoundLabel(ex) {
  const el = document.getElementById('drawRoundLabel');
  if (!el) return;
  const key = drawState.mode === 'write' ? 'alphabet.writeRound' : 'alphabet.traceRound';
  el.textContent = drawT(key, {
    round: drawState.round,
    total: drawState.maxRounds,
    name: ex.letterName || ex.letter
  }, `${drawState.mode === 'write' ? 'Write' : 'Trace'} ${drawState.round} of ${drawState.maxRounds}`);
}

function getDrawCanvas() {
  return document.getElementById('drawCanvas');
}

function drawGuideLetter(ctx, letter, alpha, w, h) {
  if (alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = `bold ${Math.min(w, h) * 0.52}px Amiri, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#64748b';
  ctx.fillText(letter, w / 2, h / 2 + 8);
  ctx.restore();
}

function letterStepBarHtml(activeStep) {
  const steps = [
    drawT('alphabet.stepMeet', {}, 'Meet'),
    drawT('alphabet.stepTrace', {}, 'Trace'),
    drawT('alphabet.stepWrite', {}, 'Write')
  ];
  const cells = steps.map((label, i) => {
    const cls = i === activeStep ? 'letter-step letter-step--active'
      : i < activeStep ? 'letter-step letter-step--done'
      : 'letter-step';
    return `<div class="${cls}"><span class="letter-step__num">${i + 1}</span><span class="letter-step__label">${label}</span></div>`;
  }).join('');
  return `<div class="letter-step-bar" role="tablist" aria-label="Letter practice steps">${cells}</div>`;
}

function redrawDrawCanvas(ex, showGuide) {
  const canvas = getDrawCanvas();
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2;
  ctx.strokeRect(8, 8, w - 16, h - 16);

  const alpha = showGuide && drawState.mode === 'trace' ? 0.38 : 0;
  if (alpha > 0) drawGuideLetter(ctx, ex.letter, alpha, w, h);
}

function resetDrawInk() {
  drawState.inkLength = 0;
  drawState.drawing = false;
}

function bindDrawCanvas(ex) {
  const canvas = getDrawCanvas();
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const start = (x, y) => {
    drawState.drawing = true;
    drawState.lastX = x;
    drawState.lastY = y;
  };

  const move = (x, y) => {
    if (!drawState.drawing) return;
    ctx.strokeStyle = '#1cb0f6';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(drawState.lastX, drawState.lastY);
    ctx.lineTo(x, y);
    ctx.stroke();
    const dx = x - drawState.lastX;
    const dy = y - drawState.lastY;
    drawState.inkLength += Math.sqrt(dx * dx + dy * dy);
    drawState.lastX = x;
    drawState.lastY = y;
    const doneBtn = document.getElementById('drawDoneBtn');
    if (doneBtn) doneBtn.disabled = drawState.inkLength < MIN_INK_LENGTH * 0.4;
  };

  const end = () => { drawState.drawing = false; };

  const pos = (e) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const touch = e.touches?.[0];
    const cx = touch ? touch.clientX : e.clientX;
    const cy = touch ? touch.clientY : e.clientY;
    return { x: (cx - rect.left) * scaleX, y: (cy - rect.top) * scaleY };
  };

  canvas.onmousedown = (e) => { e.preventDefault(); const p = pos(e); start(p.x, p.y); };
  canvas.onmousemove = (e) => { if (!drawState.drawing) return; const p = pos(e); move(p.x, p.y); };
  canvas.onmouseup = end;
  canvas.onmouseleave = end;
  canvas.ontouchstart = (e) => { e.preventDefault(); const p = pos(e); start(p.x, p.y); };
  canvas.ontouchmove = (e) => { e.preventDefault(); if (!drawState.drawing) return; const p = pos(e); move(p.x, p.y); };
  canvas.ontouchend = end;
}

function finishDrawRound(ex) {
  if (drawState.inkLength < MIN_INK_LENGTH) {
    showDrawSpeech(getDrawEncouragement('needMore', ex), 'sad');
    const hint = document.getElementById('drawHint');
    if (hint) hint.textContent = getDrawEncouragement('needMore', ex);
    return;
  }

  showDrawSpeech(getDrawEncouragement('success', ex), 'happy');
  drawState.round++;

  if (drawState.round > drawState.maxRounds) {
    if (typeof incrementLessonCorrect === 'function') incrementLessonCorrect();
    const feedback = document.getElementById('exerciseFeedback');
    if (feedback) {
      feedback.hidden = false;
      feedback.className = 'exercise-feedback correct-fb';
      const msg = drawT('alphabet.roundsDone', { letter: ex.letter }, `Great job writing ${ex.letter}!`);
      feedback.innerHTML = typeof feedbackHtml === 'function'
        ? feedbackHtml(true, msg)
        : msg;
    }
    const checkBtn = document.getElementById('checkBtn');
    const contBtn = document.getElementById('continueBtn');
    if (checkBtn) checkBtn.hidden = true;
    if (contBtn) contBtn.hidden = false;
    return;
  }

  resetDrawInk();
  updateDrawRoundLabel(ex);
  redrawDrawCanvas(ex, drawState.mode === 'trace');
  const doneBtn = document.getElementById('drawDoneBtn');
  if (doneBtn) doneBtn.disabled = true;
  const hint = document.getElementById('drawHint');
  if (hint) hint.textContent = '';
}

function renderDrawExercise(body, ex, mode) {
  drawState.round = 1;
  drawState.maxRounds = ex.rounds || 3;
  drawState.mode = mode;
  drawState.activeEx = ex;
  resetDrawInk();

  const intro = mode === 'write'
    ? drawT('alphabet.writeIntro', { letter: ex.letter, name: ex.letterName || '' }, `Write ${ex.letter} on your own — no gray guide!`)
    : drawT('alphabet.traceIntro', { letter: ex.letter }, `Trace over the gray ${ex.letter} with your finger or mouse.`);

  const stepIndex = mode === 'write' ? 2 : 1;

  body.innerHTML = `
    <div class="draw-exercise">
      ${letterStepBarHtml(stepIndex)}
      <p class="exercise-question draw-intro">${intro}</p>
      <p class="draw-round-label" id="drawRoundLabel"></p>
      <div class="draw-canvas-wrap">
        <canvas id="drawCanvas" class="draw-canvas" width="300" height="300" aria-label="${mode === 'write' ? 'Write letter' : 'Trace letter'}"></canvas>
      </div>
      <div class="draw-actions">
        <button type="button" class="secondary-btn draw-help-btn" id="drawHelpBtn">${drawT('alphabet.needHelp', {}, 'Need help?')}</button>
        <button type="button" class="primary-btn draw-done-btn" id="drawDoneBtn" disabled>${drawT('alphabet.imDone', {}, "I'm done!")}</button>
      </div>
      <p class="draw-hint" id="drawHint" role="status"></p>
    </div>
  `;

  updateDrawRoundLabel(ex);
  redrawDrawCanvas(ex, mode === 'trace');
  bindDrawCanvas(ex);

  document.getElementById('drawDoneBtn')?.addEventListener('click', () => finishDrawRound(ex));
  document.getElementById('drawHelpBtn')?.addEventListener('click', () => {
    const hintType = mode === 'write' ? 'helpWrite' : 'helpTrace';
    const msg = getDrawEncouragement(hintType, ex);
    showDrawSpeech(msg, 'idle');
    const hint = document.getElementById('drawHint');
    if (hint) hint.textContent = msg;
  });

  showDrawSpeech(intro, 'idle');
}

function renderTraceExercise(body, ex) {
  renderDrawExercise(body, ex, 'trace');
}

function renderWriteExercise(body, ex) {
  renderDrawExercise(body, ex, 'write');
}

function buildLetterSlideCards(ex) {
  return [
    {
      key: 'letter',
      title: drawT('alphabet.slideCardLetter', { name: ex.letterName || '' }, `This is ${ex.letterName || 'the letter'}`),
      body: `<div class="letter-slide-arabic">${ex.letter}</div>
        <p class="letter-slide-name">${ex.letterName || ''}</p>
        <p class="letter-slide-sub">${ex.transliteration || ex.letterName || ''}</p>`
    },
    {
      key: 'sound',
      title: drawT('alphabet.slideCardSound', {}, 'How it sounds'),
      body: `<div class="letter-slide-sound-chip">${ex.sound || ''}</div>
        <p class="letter-slide-tip">${drawT('alphabet.slideSoundTip', { sound: ex.sound || '', name: ex.letterName || '' }, `Say "${ex.sound}" like in ${ex.letterName}.`)}</p>`
    },
    {
      key: 'example',
      title: drawT('alphabet.slideCardExample', {}, 'See it in a word'),
      body: `<div class="letter-slide-example-ar">${ex.exampleArabic || ex.letter}</div>
        <p class="letter-slide-example-word">${ex.exampleWord || ''}</p>`
    }
  ];
}

function renderLetterSlideExercise(body, ex) {
  const cards = buildLetterSlideCards(ex);
  let slideIndex = 0;

  body.innerHTML = `
    <div class="letter-slide-exercise">
      ${letterStepBarHtml(0)}
      <p class="exercise-question letter-slide-intro">${drawT('alphabet.slideIntro', { letter: ex.letter, name: ex.letterName || '' }, `Swipe to meet ${ex.letter} (${ex.letterName})!`)}</p>
      <div class="letter-slide-viewport" id="letterSlideViewport">
        <div class="letter-slide-track" id="letterSlideTrack"></div>
      </div>
      <div class="letter-slide-dots" id="letterSlideDots"></div>
      <div class="letter-slide-nav">
        <button type="button" class="secondary-btn letter-slide-prev" id="letterSlidePrev" hidden>${drawT('alphabet.slideBack', {}, 'Back')}</button>
        <button type="button" class="primary-btn letter-slide-next" id="letterSlideNext">${drawT('alphabet.slideNext', {}, 'Next')}</button>
      </div>
    </div>
  `;

  const track = document.getElementById('letterSlideTrack');
  const dotsEl = document.getElementById('letterSlideDots');
  if (!track || !dotsEl) return;

  track.innerHTML = cards.map((card, i) => `
    <div class="letter-slide-card" data-index="${i}">
      <p class="letter-slide-card-title">${card.title}</p>
      <div class="letter-slide-card-body">${card.body}</div>
    </div>
  `).join('');

  dotsEl.innerHTML = cards.map((_, i) =>
    `<button type="button" class="letter-slide-dot${i === 0 ? ' letter-slide-dot--active' : ''}" data-index="${i}" aria-label="Slide ${i + 1}"></button>`
  ).join('');

  const prevBtn = document.getElementById('letterSlidePrev');
  const nextBtn = document.getElementById('letterSlideNext');
  const contBtn = document.getElementById('continueBtn');

  function updateSlide() {
    track.style.transform = `translateX(-${slideIndex * 100}%)`;
    dotsEl.querySelectorAll('.letter-slide-dot').forEach((dot, i) => {
      dot.classList.toggle('letter-slide-dot--active', i === slideIndex);
    });
    if (prevBtn) prevBtn.hidden = slideIndex === 0;
    const onLast = slideIndex >= cards.length - 1;
    if (nextBtn) {
      nextBtn.textContent = onLast
        ? drawT('alphabet.slideDone', {}, 'Start tracing')
        : drawT('alphabet.slideNext', {}, 'Next');
    }
    showDrawSpeech(cards[slideIndex].title, 'idle');
  }

  function goTo(i) {
    slideIndex = Math.max(0, Math.min(cards.length - 1, i));
    updateSlide();
  }

  prevBtn?.addEventListener('click', () => goTo(slideIndex - 1));
  nextBtn?.addEventListener('click', () => {
    if (slideIndex >= cards.length - 1) {
      if (typeof incrementLessonCorrect === 'function') incrementLessonCorrect();
      if (contBtn) contBtn.click();
      return;
    }
    goTo(slideIndex + 1);
  });
  dotsEl.querySelectorAll('.letter-slide-dot').forEach((dot) => {
    dot.addEventListener('click', () => goTo(Number(dot.dataset.index)));
  });

  let touchStartX = 0;
  const viewport = document.getElementById('letterSlideViewport');
  viewport?.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });
  viewport?.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) < 40) return;
    if (dx < 0) goTo(slideIndex + 1);
    else goTo(slideIndex - 1);
  }, { passive: true });

  if (contBtn) contBtn.hidden = true;
  updateSlide();
}

if (typeof window !== 'undefined') {
  window.renderTraceExercise = renderTraceExercise;
  window.renderWriteExercise = renderWriteExercise;
  window.renderLetterSlideExercise = renderLetterSlideExercise;
  window.drawState = drawState;
}
