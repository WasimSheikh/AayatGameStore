/* ===== Arabic read-aloud helpers for lesson questions ===== */

function hasArabicText(text) {
  return /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(String(text || ''));
}

function extractArabicText(text) {
  const parts = String(text || '').match(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\s]+/g);
  return parts ? parts.join(' ').replace(/\s+/g, ' ').trim() : '';
}

function escapeAttr(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;');
}

function arabicReadLabel() {
  if (typeof I18n !== 'undefined') {
    const line = I18n.t('lesson.readArabic');
    if (line && line !== 'lesson.readArabic') return line;
  }
  return 'Listen to Arabic';
}

function arabicReadButtonHtml(text, extraClass = '') {
  const arabic = extractArabicText(text) || (hasArabicText(text) ? String(text).trim() : '');
  if (!arabic) return '';
  const label = arabicReadLabel();
  const iconHtml = typeof icon === 'function'
    ? icon('volumeOn', 'nq-icon--inline')
    : '🔊';
  const cls = ['arabic-read-btn', extraClass].filter(Boolean).join(' ');
  return `<button type="button" class="${cls}" data-arabic="${escapeAttr(arabic)}" aria-label="${escapeAttr(label)}" title="${escapeAttr(label)}">${iconHtml}</button>`;
}

function questionWithReadHtml(text, className = 'exercise-question') {
  const readBtn = arabicReadButtonHtml(text);
  if (!readBtn) {
    return `<div class="${className}">${text || ''}</div>`;
  }
  return `<div class="exercise-question-row has-arabic-read">
    <div class="${className}">${text || ''}</div>
    ${readBtn}
  </div>`;
}

function bindArabicReadButtons(root) {
  const el = root || document.getElementById('lessonScreen') || document.getElementById('exerciseBody');
  if (!el || el.dataset.arabicReadBound === '1') return;
  el.dataset.arabicReadBound = '1';
  el.addEventListener('click', (e) => {
    const btn = e.target.closest('.arabic-read-btn');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    const text = btn.getAttribute('data-arabic');
    if (text && typeof Voiceover !== 'undefined' && typeof Voiceover.speakArabic === 'function') {
      Voiceover.speakArabic(text);
    }
  });
}

if (typeof window !== 'undefined') {
  window.hasArabicText = hasArabicText;
  window.extractArabicText = extractArabicText;
  window.arabicReadButtonHtml = arabicReadButtonHtml;
  window.questionWithReadHtml = questionWithReadHtml;
  window.bindArabicReadButtons = bindArabicReadButtons;
}
