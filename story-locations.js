/* ===== Story location backdrops — scenery that matches where the story happens ===== */

const STORY_LOCATION_PALETTES = {
  'park-rain':    { sky: '#dbeafe', ground: '#86efac', accent: '#60a5fa', screen: 'linear-gradient(180deg, #dbeafe 0%, #bbf7d0 52%, #f0fdf4 100%)' },
  masjid:         { sky: '#fef3c7', ground: '#6ee7b7', accent: '#14b8a6', screen: 'linear-gradient(180deg, #fef9c3 0%, #ccfbf1 48%, #fff 100%)' },
  'garden-flowers': { sky: '#fbcfe8', ground: '#bbf7d0', accent: '#f472b6', screen: 'linear-gradient(180deg, #fce7f3 0%, #ecfccb 50%, #fff 100%)' },
  'food-dates':   { sky: '#fff7ed', ground: '#fed7aa', accent: '#fb923c', screen: 'linear-gradient(180deg, #fff7ed 0%, #ffedd5 55%, #fff 100%)' },
  'peace-night':  { sky: '#1e1b4b', ground: '#312e81', accent: '#6366f1', screen: 'linear-gradient(180deg, #1e1b4b 0%, #312e81 45%, #4c1d95 100%)' },
  'ocean-whale':  { sky: '#0ea5e9', ground: '#0284c7', accent: '#38bdf8', screen: 'linear-gradient(180deg, #7dd3fc 0%, #0ea5e9 50%, #0369a1 100%)' },
  school:         { sky: '#dbeafe', ground: '#bfdbfe', accent: '#93c5fd', screen: 'linear-gradient(180deg, #dbeafe 0%, #e0e7ff 55%, #fff 100%)' },
  'family-hug':   { sky: '#fce7f3', ground: '#fbcfe8', accent: '#f472b6', screen: 'linear-gradient(180deg, #fdf2f8 0%, #fce7f3 55%, #fff 100%)' },
  'crown-hill':   { sky: '#e0e7ff', ground: '#86efac', accent: '#a855f7', screen: 'linear-gradient(180deg, #e0e7ff 0%, #bbf7d0 55%, #fff 100%)' },
  'wudu-home':    { sky: '#ecfdf5', ground: '#a7f3d0', accent: '#2dd4bf', screen: 'linear-gradient(180deg, #ecfdf5 0%, #ccfbf1 55%, #fff 100%)' },
  'wallet-honest': { sky: '#ecfdf5', ground: '#86efac', accent: '#2dd4bf', screen: 'linear-gradient(180deg, #ecfdf5 0%, #d1fae5 55%, #fff 100%)' },
  'stars-sky':    { sky: '#312e81', ground: '#1e1b4b', accent: '#fde047', screen: 'linear-gradient(180deg, #312e81 0%, #4338ca 50%, #1e1b4b 100%)' },
  'share-kindness': { sky: '#fef3c7', ground: '#fde68a', accent: '#f472b6', screen: 'linear-gradient(180deg, #fef3c7 0%, #fde68a 55%, #fff 100%)' },
  'dua-hands':    { sky: '#ede9fe', ground: '#ddd6fe', accent: '#a78bfa', screen: 'linear-gradient(180deg, #ede9fe 0%, #e9d5ff 55%, #fff 100%)' },
  'book-learn':   { sky: '#f0fdf4', ground: '#bbf7d0', accent: '#86efac', screen: 'linear-gradient(180deg, #f0fdf4 0%, #dcfce7 55%, #fff 100%)' },
  default:        { sky: '#e0f2fe', ground: '#bbf7d0', accent: '#86efac', screen: 'linear-gradient(180deg, #e0f2fe 0%, #fef9c3 55%, #fff 100%)' }
};

const GENERIC_SCENE_KEYS = new Set(['default', 'stars-sky', 'book-learn', 'dua-hands']);

function getStoryLocationPalette(key) {
  return STORY_LOCATION_PALETTES[key] || STORY_LOCATION_PALETTES.default;
}

/** Cute date palm with hanging date clusters — for orchard / food-dates locations */
function drawDatePalm(cx, groundY, scale, mirror) {
  const s = scale || 1;
  const flip = mirror ? -1 : 1;
  const th = 88 * s;
  const tw = 12 * s;

  const frond = (angle, len, curve) => {
    const rad = (angle * Math.PI) / 180;
    const ex = Math.sin(rad) * len;
    const ey = -Math.cos(rad) * len;
    const cx2 = ex * 0.45 + curve * flip;
    const cy2 = ey * 0.55 - 18 * s;
    return `<path d="M0 ${-th} Q ${cx2} ${cy2} ${ex} ${ey}" stroke="#15803d" stroke-width="${6 * s}" fill="none" stroke-linecap="round"/>`;
  };

  const dateCluster = (x, y, rx, ry) => `
    <ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#78350f" stroke="#451a03" stroke-width="1.2"/>
    <ellipse cx="${x - rx * 0.35}" cy="${y - ry * 0.2}" rx="${rx * 0.55}" ry="${ry * 0.5}" fill="#92400e"/>
    <ellipse cx="${x + rx * 0.3}" cy="${y + ry * 0.15}" rx="${rx * 0.5}" ry="${ry * 0.45}" fill="#a16207"/>
    <ellipse cx="${x}" cy="${y - ry * 0.45}" rx="${rx * 0.4}" ry="${ry * 0.35}" fill="#78350f"/>`;

  const rings = Array.from({ length: 5 }, (_, i) => {
    const y = -th + 14 * s + i * 16 * s;
    return `<ellipse cx="0" cy="${y}" rx="${tw * 0.55}" ry="${2 * s}" fill="#78350f" opacity=".45"/>`;
  }).join('');

  return `
    <g class="stage-date-palm" transform="translate(${cx}, ${groundY}) scale(${flip * s}, ${s})">
      ${frond(-55, 72, -12)}${frond(-28, 78, -6)}${frond(0, 82, 0)}
      ${frond(28, 78, 6)}${frond(55, 72, 12)}${frond(-80, 58, -18)}${frond(80, 58, 18)}
      <rect x="${-tw / 2}" y="${-th}" width="${tw}" height="${th}" rx="${tw / 2}" fill="#92400e" stroke="#78350f" stroke-width="2"/>
      ${rings}
      ${dateCluster(-42, -58, 11, 14)}
      ${dateCluster(38, -52, 10, 13)}
      ${dateCluster(-8, -68, 9, 12)}
      <ellipse cx="0" cy="${-th - 4}" rx="${14 * s}" ry="${8 * s}" fill="#166534" opacity=".5"/>
    </g>`;
}

function drawDateOrchardGround() {
  return `
    <path d="M0 310 Q75 285 150 300 Q225 315 300 292 L300 420 L0 420Z" fill="#d97706" opacity=".35"/>
    <path d="M0 322 Q80 305 150 318 Q220 332 300 312 L300 420 L0 420Z" fill="#ca8a04" opacity=".45"/>
    <ellipse cx="150" cy="328" rx="120" ry="18" fill="#92400e" opacity=".15"/>`;
}

function resolveStoryBackdrop(scene, story, sceneIndex) {
  if (scene?.illustration) return scene.illustration;

  if (story && !story._locationKey) {
    let locked = 'default';
    const withArt = (story.scenes || []).find(s => s.illustration);
    if (withArt) {
      locked = withArt.illustration;
    } else if (typeof guessStoryIllustration === 'function') {
      const titleScene = story.scenes?.find(s => s.type === 'title') || story.scenes?.[0];
      locked = guessStoryIllustration(titleScene, story);
      if (GENERIC_SCENE_KEYS.has(locked)) {
        for (const s of story.scenes || []) {
          if (s.type !== 'narration' && s.type !== 'dialogue') continue;
          const g = guessStoryIllustration(s, { title: '', subtitle: '' });
          if (!GENERIC_SCENE_KEYS.has(g)) { locked = g; break; }
        }
      }
    }
    story._locationKey = locked;
  }

  return story?._locationKey || 'default';
}

function applyStoryScreenBackground(key) {
  const screen = document.getElementById('storyScreen');
  if (!screen) return;
  const palette = getStoryLocationPalette(key);
  screen.dataset.location = key;
  screen.style.background = palette.screen;
}

function getStageScenery(key) {
  const W = 300;
  const G = 340;

  const clouds = `
    <ellipse cx="70" cy="72" rx="52" ry="30" fill="#fff" opacity=".88"/>
    <ellipse cx="95" cy="62" rx="34" ry="26" fill="#fff" opacity=".9"/>
    <ellipse cx="200" cy="88" rx="44" ry="26" fill="#fff" opacity=".8"/>`;

  const sun = `<circle cx="248" cy="58" r="42" fill="#fef08a" opacity=".92"/>
    <circle cx="248" cy="58" r="52" fill="#fde047" opacity=".25"/>`;

  const trees = `
    <rect x="24" y="248" width="18" height="70" rx="6" fill="#92400e"/>
    <ellipse cx="33" cy="230" rx="38" ry="44" fill="#16a34a"/>
    <ellipse cx="33" cy="210" rx="30" ry="34" fill="#22c55e"/>
    <rect x="248" y="255" width="20" height="78" rx="6" fill="#78350f"/>
    <ellipse cx="258" cy="235" rx="42" ry="48" fill="#15803d"/>
    <ellipse cx="258" cy="212" rx="34" ry="38" fill="#22c55e"/>`;

  const scenery = {
    masjid: `
      ${sun}
      ${clouds}
      <rect x="38" y="248" width="224" height="88" rx="8" fill="#fef9c3" stroke="#d97706" stroke-width="3"/>
      <rect x="52" y="262" width="44" height="58" rx="22" fill="#a7f3d0" stroke="#14b8a6" stroke-width="2.5"/>
      <rect x="108" y="262" width="52" height="62" rx="26" fill="#a7f3d0" stroke="#14b8a6" stroke-width="2.5"/>
      <rect x="172" y="262" width="44" height="58" rx="22" fill="#a7f3d0" stroke="#14b8a6" stroke-width="2.5"/>
      <ellipse cx="78" cy="232" rx="34" ry="26" fill="#2dd4bf" stroke="#0f766e" stroke-width="2"/>
      <ellipse cx="150" cy="218" rx="48" ry="34" fill="#14b8a6" stroke="#0f766e" stroke-width="2.5"/>
      <ellipse cx="222" cy="232" rx="34" ry="26" fill="#2dd4bf" stroke="#0f766e" stroke-width="2"/>
      <path d="M150 198 L158 178 L166 198 Z" fill="#fbbf24"/>
      <rect x="18" y="210" width="16" height="72" rx="4" fill="#fde68a" stroke="#d97706" stroke-width="2"/>
      <rect x="266" y="200" width="16" height="82" rx="4" fill="#fde68a" stroke="#d97706" stroke-width="2"/>
      <ellipse cx="26" cy="202" rx="12" ry="10" fill="#14b8a6"/>
      <ellipse cx="274" cy="192" rx="12" ry="10" fill="#14b8a6"/>
      <rect x="0" y="318" width="300" height="62" fill="#a7f3d0" opacity=".45"/>
      <path d="M0 330h300M0 348h300M0 366h300" stroke="#6ee7b7" stroke-width="1" opacity=".6"/>`,

    'park-rain': `
      ${sun}
      ${clouds}
      ${trees}
      <rect x="108" y="278" width="64" height="12" rx="4" fill="#92400e" stroke="#78350f" stroke-width="2"/>
      <rect x="114" y="290" width="6" height="18" fill="#78350f"/><rect x="160" y="290" width="6" height="18" fill="#78350f"/>
      <g class="park-play-kids">
        <circle cx="118" cy="292" r="14" fill="#fde68a" stroke="#d97706" stroke-width="2"/>
        <rect x="108" y="306" width="20" height="24" rx="8" fill="#60a5fa" stroke="#334155" stroke-width="2"/>
        <circle cx="158" cy="298" r="13" fill="#fecaca" stroke="#d97706" stroke-width="2"/>
        <rect x="149" y="311" width="18" height="22" rx="7" fill="#f472b6" stroke="#334155" stroke-width="2"/>
        <circle cx="188" cy="290" r="13" fill="#fcd34d" stroke="#d97706" stroke-width="2"/>
        <rect x="179" y="303" width="18" height="24" rx="7" fill="#34d399" stroke="#334155" stroke-width="2"/>
      </g>
      <path d="M90 155l4 14M108 150l4 14M126 156l4 14M144 152l4 14" stroke="#60a5fa" stroke-width="3" stroke-linecap="round" opacity=".7"/>`,

    'garden-flowers': `
      ${sun}
      ${clouds}
      <rect x="32" y="268" width="10" height="58" rx="4" fill="#15803d"/>
      <circle cx="37" cy="248" r="22" fill="#f472b6"/><circle cx="37" cy="248" r="9" fill="#fde047"/>
      <rect x="78" y="258" width="12" height="68" rx="4" fill="#16a34a"/>
      <circle cx="84" cy="238" r="26" fill="#c084fc"/><circle cx="84" cy="238" r="10" fill="#fde047"/>
      <rect x="128" y="272" width="10" height="54" rx="4" fill="#22c55e"/>
      <circle cx="133" cy="256" r="20" fill="#fde047"/><circle cx="133" cy="256" r="8" fill="#fbbf24"/>
      <rect x="168" y="260" width="11" height="62" rx="4" fill="#15803d"/>
      <circle cx="174" cy="242" r="24" fill="#fb7185"/><circle cx="174" cy="242" r="9" fill="#fde047"/>
      <rect x="218" y="266" width="10" height="56" rx="4" fill="#16a34a"/>
      <circle cx="223" cy="250" r="21" fill="#38bdf8"/><circle cx="223" cy="250" r="8" fill="#fef08a"/>
      <ellipse cx="70" cy="175" rx="16" ry="12" fill="#f472b6" opacity=".85" transform="rotate(-20 70 175)"/>
      <ellipse cx="82" cy="175" rx="16" ry="12" fill="#c084fc" opacity=".85" transform="rotate(20 82 175)"/>
      <ellipse cx="230" cy="165" rx="15" ry="11" fill="#38bdf8" opacity=".85" transform="rotate(-18 230 165)"/>
      <ellipse cx="242" cy="165" rx="15" ry="11" fill="#a855f7" opacity=".85" transform="rotate(18 242 165)"/>`,

    'ocean-whale': `
      <circle cx="240" cy="50" r="16" fill="#fef9c3" opacity=".9"/>
      <circle cx="50" cy="40" r="2" fill="#fff" opacity=".7"/><circle cx="120" cy="28" r="1.5" fill="#fff" opacity=".6"/>
      <path d="M0 220 Q60 200 120 215 Q180 230 240 210 Q270 200 300 218 L300 380 L0 380Z" fill="#0284c7" opacity=".55"/>
      <path d="M0 260 Q80 235 150 252 Q220 268 300 245 L300 380 L0 380Z" fill="#0369a1" opacity=".45"/>
      <path d="M0 295 Q70 280 140 290 Q210 300 300 285 L300 380 L0 380Z" fill="#0ea5e9" opacity=".35"/>
      <ellipse cx="175" cy="248" rx="62" ry="34" fill="#334155" stroke="#1e293b" stroke-width="2"/>
      <circle cx="210" cy="232" r="5" fill="#fff"/>
      <path d="M112 248 Q95 220 78 238" stroke="#64748b" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M140 210 Q155 195 170 208" stroke="#7dd3fc" stroke-width="3" fill="none" opacity=".8"/>`,

    school: `
      ${sun}
      ${clouds}
      <rect x="55" y="175" width="190" height="110" rx="8" fill="#fef08a" stroke="#ca8a04" stroke-width="3"/>
      <path d="M40 175 L150 115 L260 175" fill="#ef4444" stroke="#dc2626" stroke-width="2"/>
      <rect x="130" y="220" width="40" height="65" rx="4" fill="#92400e" stroke="#78350f" stroke-width="2"/>
      <rect x="78" y="195" width="28" height="22" rx="3" fill="#7dd3fc" stroke="#38bdf8" stroke-width="2"/>
      <rect x="118" y="195" width="28" height="22" rx="3" fill="#7dd3fc" stroke="#38bdf8" stroke-width="2"/>
      <rect x="158" y="195" width="28" height="22" rx="3" fill="#7dd3fc" stroke="#38bdf8" stroke-width="2"/>
      <rect x="198" y="195" width="28" height="22" rx="3" fill="#7dd3fc" stroke="#38bdf8" stroke-width="2"/>
      <rect x="0" y="300" width="300" height="80" fill="#86efac" opacity=".35"/>
      <line x1="0" y1="318" x2="300" y2="318" stroke="#4ade80" stroke-width="2" opacity=".5"/>`,

    'food-dates': `
      <circle cx="248" cy="52" r="38" fill="#fef08a" opacity=".92"/>
      <circle cx="248" cy="52" r="48" fill="#fde047" opacity=".22"/>
      <ellipse cx="70" cy="78" rx="48" ry="28" fill="#fff" opacity=".85"/>
      <ellipse cx="95" cy="68" rx="32" ry="22" fill="#fff" opacity=".9"/>
      <ellipse cx="210" cy="92" rx="40" ry="24" fill="#fff" opacity=".78"/>
      ${drawDateOrchardGround()}
      ${drawDatePalm(42, 318, 1.05, false)}
      ${drawDatePalm(150, 312, 1.2, false)}
      ${drawDatePalm(258, 318, 1.0, true)}
      <rect x="118" y="296" width="64" height="10" rx="4" fill="#d97706" stroke="#92400e" stroke-width="1.5"/>
      <ellipse cx="132" cy="288" rx="7" ry="9" fill="#78350f"/><ellipse cx="150" cy="284" rx="8" ry="10" fill="#92400e"/>
      <ellipse cx="168" cy="288" rx="7" ry="9" fill="#78350f"/>
      <path d="M126 296 Q150 276 174 296" fill="none" stroke="#a16207" stroke-width="2" opacity=".5"/>`,

    'family-hug': `
      <rect x="0" y="0" width="300" height="200" fill="#fce7f3" opacity=".4"/>
      <rect x="30" y="140" width="240" height="120" rx="10" fill="#fbcfe8" stroke="#f9a8d4" stroke-width="2"/>
      <rect x="50" y="200" width="200" height="55" rx="16" fill="#f472b6" stroke="#db2777" stroke-width="2.5"/>
      <rect x="60" y="210" width="180" height="38" rx="12" fill="#fda4af" opacity=".6"/>
      <rect x="220" y="60" width="50" height="70" rx="6" fill="#bfdbfe" stroke="#60a5fa" stroke-width="2"/>
      <circle cx="245" cy="78" r="14" fill="#fef08a" opacity=".5"/>
      <ellipse cx="80" cy="100" rx="28" ry="40" fill="#fde047" opacity=".25"/>
      <path d="M40 80 Q80 40 120 70" stroke="#fbbf24" stroke-width="3" fill="none" opacity=".4"/>`,

    'crown-hill': `
      ${sun}
      ${clouds}
      <path d="M0 290 Q75 240 150 265 Q225 290 300 255 L300 380 L0 380Z" fill="#4ade80" opacity=".7"/>
      <path d="M0 310 Q80 275 150 295 Q220 315 300 290 L300 380 L0 380Z" fill="#22c55e" opacity=".8"/>
      <path d="M100 30l5 14h14l-11 9 4 14-12-8-12 8 4-14-11-9h14z" fill="#fde047" opacity=".9"/>
      <path d="M200 50l4 10h10l-8 6 3 10-9-6-9 6 3-10-8-6h10z" fill="#fde047" opacity=".7"/>
      <rect x="118" y="268" width="64" height="10" rx="3" fill="#fbbf24" stroke="#d97706" stroke-width="1.5"/>
      <path d="M126 268 L134 248 L142 268 Z" fill="#fbbf24" stroke="#d97706" stroke-width="1.5"/>
      <path d="M142 268 L150 244 L158 268 Z" fill="#fbbf24" stroke="#d97706" stroke-width="1.5"/>
      <path d="M158 268 L166 248 L174 268 Z" fill="#fbbf24" stroke="#d97706" stroke-width="1.5"/>`,

    'wudu-home': `
      <rect x="15" y="25" width="270" height="250" rx="14" fill="#fff" stroke="#6ee7b7" stroke-width="3" opacity=".85"/>
      <rect x="40" y="200" width="220" height="90" rx="8" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="2"/>
      <ellipse cx="150" cy="175" rx="55" ry="28" fill="#e0f2fe" stroke="#38bdf8" stroke-width="3"/>
      <ellipse cx="150" cy="172" rx="42" ry="18" fill="#bae6fd" opacity=".6"/>
      <path d="M90 140 Q100 100 110 140 M190 140 Q200 100 210 140" stroke="#7dd3fc" stroke-width="5" stroke-linecap="round" opacity=".7"/>
      <circle cx="230" cy="55" r="18" fill="#fef08a" opacity=".35"/>
      <rect x="55" y="55" width="40" height="50" rx="4" fill="#d1fae5" stroke="#34d399" stroke-width="2"/>`,

    'peace-night': `
      <circle cx="230" cy="55" r="28" fill="#fef9c3" opacity=".95"/>
      <circle cx="40" cy="35" r="2" fill="#fff"/><circle cx="90" cy="22" r="1.5" fill="#fff"/>
      <circle cx="160" cy="40" r="2" fill="#fff"/><circle cx="260" cy="30" r="1.5" fill="#fff"/>
      <circle cx="200" cy="70" r="1.5" fill="#fff"/>
      <rect x="40" y="200" width="220" height="90" rx="10" fill="#4338ca" stroke="#6366f1" stroke-width="2"/>
      <rect x="55" y="185" width="190" height="50" rx="8" fill="#4f46e5" stroke="#818cf8" stroke-width="2"/>
      <ellipse cx="150" cy="210" rx="40" ry="22" fill="#312e81" stroke="#6366f1" stroke-width="2"/>
      <path d="M100 120 Q150 90 200 120" stroke="#c4b5fd" stroke-width="4" fill="none" opacity=".5"/>
      <ellipse cx="150" cy="300" rx="120" ry="20" fill="#1e1b4b" opacity=".4"/>`,

    'wallet-honest': `
      ${sun}
      <rect x="0" y="300" width="300" height="80" fill="#86efac" opacity=".5"/>
      <rect x="180" y="200" width="14" height="50" fill="#94a3b8" rx="3"/>
      <rect x="100" y="220" width="100" height="8" rx="4" fill="#cbd5e1"/>
      <rect x="95" y="228" width="8" height="30" fill="#64748b"/><rect x="197" y="228" width="8" height="30" fill="#64748b"/>
      <ellipse cx="60" cy="310" rx="35" ry="12" fill="#4ade80" opacity=".6"/>
      <ellipse cx="240" cy="308" rx="40" ry="14" fill="#22c55e" opacity=".5"/>
      <rect x="120" y="275" width="60" height="8" rx="3" fill="#92400e"/>`,

    'stars-sky': `
      <circle cx="30" cy="30" r="2" fill="#fff"/><circle cx="80" cy="20" r="1.5" fill="#fff"/>
      <circle cx="150" cy="35" r="2" fill="#fff"/><circle cx="220" cy="25" r="1.5" fill="#fff"/>
      <circle cx="270" cy="45" r="2" fill="#fff"/><circle cx="110" cy="55" r="1.5" fill="#fff"/>
      <path d="M150 50l4 10h10l-8 6 3 10-9-6-9 6 3-10-8-6h10z" fill="#fde047"/>
      <circle cx="230" cy="65" r="20" fill="#fef9c3" opacity=".85"/>
      <path d="M0 280 Q80 250 150 270 Q220 290 300 265 L300 380 L0 380Z" fill="#1e1b4b" opacity=".6"/>`,

    'share-kindness': `
      ${sun}
      ${clouds}
      <ellipse cx="150" cy="310" rx="130" ry="22" fill="#fde68a" opacity=".5"/>
      <rect x="95" y="278" width="110" height="12" rx="4" fill="#92400e"/>
      <rect x="100" y="290" width="8" height="20" fill="#78350f"/><rect x="192" y="290" width="8" height="20" fill="#78350f"/>
      <circle cx="115" cy="255" r="16" fill="#fcd34d"/><circle cx="185" cy="255" r="16" fill="#fdba74"/>
      <path d="M130 268 L150 285 L170 268" fill="#f472b6" opacity=".8"/>`,

    'dua-hands': `
      <ellipse cx="150" cy="90" rx="50" ry="22" fill="#fef08a" opacity=".35"/>
      <rect x="50" y="220" width="200" height="70" rx="12" fill="#ddd6fe" stroke="#a78bfa" stroke-width="2"/>
      <path d="M90 200 Q120 160 150 175 Q180 160 210 200" fill="#c4b5fd" opacity=".4"/>
      <circle cx="75" cy="60" r="2" fill="#fde047" opacity=".6"/><circle cx="225" cy="70" r="2" fill="#fde047" opacity=".6"/>
      <rect x="20" y="30" width="8" height="120" rx="3" fill="#a78bfa" opacity=".3"/>
      <rect x="272" y="30" width="8" height="120" rx="3" fill="#a78bfa" opacity=".3"/>`,

    'book-learn': `
      ${sun}
      <rect x="45" y="160" width="210" height="100" rx="10" fill="#fff" stroke="#86efac" stroke-width="3"/>
      <line x1="150" y1="160" x2="150" y2="260" stroke="#bbf7d0" stroke-width="2"/>
      <rect x="62" y="180" width="70" height="6" rx="3" fill="#86efac"/><rect x="62" y="196" width="55" height="5" rx="2" fill="#bbf7d0"/>
      <rect x="162" y="180" width="70" height="6" rx="3" fill="#86efac"/><rect x="162" y="196" width="60" height="5" rx="2" fill="#bbf7d0"/>
      <rect x="62" y="220" width="50" height="5" rx="2" fill="#bbf7d0"/><rect x="162" y="220" width="65" height="5" rx="2" fill="#bbf7d0"/>
      <rect x="115" y="130" width="70" height="50" rx="6" fill="#d97706" stroke="#92400e" stroke-width="2"/>
      <path d="M130 130 L150 110 L170 130" fill="#92400e"/>`,

    default: `
      ${sun}
      ${clouds}
      ${trees}
      <path d="M0 300 Q80 275 150 290 Q220 305 300 285 L300 380 L0 380Z" fill="#4ade80" opacity=".35"/>`
  };

  return scenery[key] || scenery.default;
}

function buildStageBackdropSvg(key) {
  const W = 300;
  const G = 340;
  const palette = getStoryLocationPalette(key);
  const { sky, ground } = palette;
  const scenery = getStageScenery(key);

  return `
    <defs>
      <linearGradient id="stageSky-${key}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${sky}"/>
        <stop offset="100%" stop-color="${ground}"/>
      </linearGradient>
    </defs>
    <rect width="${W}" height="${W + 80}" rx="22" fill="url(#stageSky-${key})"/>
    ${scenery}
    <ellipse cx="${W / 2}" cy="${G + 18}" rx="${W * 0.46}" ry="28" fill="${ground}" opacity=".9"/>
    <ellipse cx="${W / 2}" cy="${G + 22}" rx="${W * 0.38}" ry="12" fill="#000" opacity=".06"/>`;
}

if (typeof window !== 'undefined') {
  window.resolveStoryBackdrop = resolveStoryBackdrop;
  window.applyStoryScreenBackground = applyStoryScreenBackground;
  window.buildStageBackdropSvg = buildStageBackdropSvg;
  window.getStoryLocationPalette = getStoryLocationPalette;
}
