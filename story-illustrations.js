/* ===== Cute story scene illustrations (inline SVG) ===== */

const STORY_ILLUSTRATION_SVGS = {
  'park-rain': `<svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="140" rx="16" fill="#dbeafe"/><ellipse cx="100" cy="118" rx="90" ry="18" fill="#86efac"/><rect x="20" y="88" width="36" height="32" rx="4" fill="#a16207"/><rect x="24" y="92" width="28" height="24" rx="2" fill="#fde68a"/><circle cx="150" cy="32" r="22" fill="#fef08a" opacity=".9"/><path d="M40 55 Q70 20 100 40 Q130 60 160 35" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M55 70l4 12M65 68l4 12M75 70l4 12M85 72l4 12" stroke="#60a5fa" stroke-width="2" stroke-linecap="round"/><circle cx="118" cy="95" r="10" fill="#fbbf24"/><path d="M112 98c2-6 8-8 12-4" stroke="#92400e" stroke-width="1.5" fill="none"/><ellipse cx="108" cy="102" rx="8" ry="3" fill="#f59e0b"/></svg>`,
  'family-hug': `<svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="140" rx="16" fill="#fce7f3"/><ellipse cx="100" cy="120" rx="88" ry="14" fill="#fbcfe8"/><circle cx="78" cy="62" r="22" fill="#fcd34d"/><circle cx="122" cy="58" r="26" fill="#fdba74"/><circle cx="100" cy="78" r="18" fill="#fde68a"/><path d="M62 95 Q78 72 100 82 Q122 72 138 95" fill="#60a5fa"/><path d="M88 88 Q100 98 112 88" stroke="#92400e" stroke-width="2" fill="none"/><circle cx="72" cy="58" r="3" fill="#2d2d2d"/><circle cx="84" cy="58" r="3" fill="#2d2d2d"/><circle cx="114" cy="54" r="3" fill="#2d2d2d"/><circle cx="128" cy="54" r="3" fill="#2d2d2d"/></svg>`,
  'crown-hill': `<svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="140" rx="16" fill="#e0e7ff"/><circle cx="165" cy="28" r="18" fill="#fef08a"/><path d="M0 95 Q50 70 100 85 Q150 100 200 80 L200 140 L0 140Z" fill="#86efac"/><path d="M0 105 Q60 88 120 98 Q160 105 200 92 L200 140 L0 140Z" fill="#4ade80"/><circle cx="100" cy="55" r="24" fill="#fcd34d"/><path d="M86 48l4 10 10-2-2 10 8 6-10 2-4 10-4-10-10-2 8-6-2-10 10 2z" fill="#fbbf24" stroke="#d97706" stroke-width="1"/><circle cx="92" cy="52" r="2.5" fill="#2d2d2d"/><circle cx="108" cy="52" r="2.5" fill="#2d2d2d"/><path d="M94 62 Q100 68 106 62" stroke="#92400e" stroke-width="2" fill="none"/></svg>`,
  'wudu-home': `<svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="140" rx="16" fill="#ecfdf5"/><rect x="24" y="30" width="152" height="90" rx="8" fill="#fff" stroke="#6ee7b7" stroke-width="3"/><ellipse cx="100" cy="118" rx="80" ry="12" fill="#a7f3d0"/><circle cx="100" cy="58" r="20" fill="#fde68a"/><path d="M70 95 Q100 75 130 95" fill="#38bdf8"/><path d="M55 70 Q65 50 75 65 M125 65 Q135 50 145 70" stroke="#7dd3fc" stroke-width="4" stroke-linecap="round"/><circle cx="92" cy="55" r="2" fill="#2d2d2d"/><circle cx="108" cy="55" r="2" fill="#2d2d2d"/><path d="M60 40 Q100 20 140 40" stroke="#bae6fd" stroke-width="6" fill="none" stroke-linecap="round"/></svg>`,
  'peace-night': `<svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="140" rx="16" fill="#1e1b4b"/><circle cx="160" cy="30" r="14" fill="#fef9c3"/><circle cx="40" cy="22" r="2" fill="#fff"/><circle cx="80" cy="15" r="1.5" fill="#fff"/><circle cx="120" cy="25" r="2" fill="#fff"/><rect x="30" y="70" width="140" height="50" rx="6" fill="#312e81"/><rect x="50" y="55" width="100" height="40" rx="4" fill="#4338ca"/><circle cx="100" cy="72" r="14" fill="#fde68a"/><path d="M94 74 Q100 80 106 74" stroke="#92400e" stroke-width="1.5" fill="none"/><path d="M100 50 Q110 35 120 45" stroke="#c4b5fd" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
  'masjid': `<svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="140" rx="16" fill="#fef3c7"/><circle cx="170" cy="28" r="20" fill="#fde047"/><ellipse cx="100" cy="118" rx="90" ry="14" fill="#86efac"/><rect x="55" y="70" width="90" height="45" rx="4" fill="#fef9c3" stroke="#d97706" stroke-width="2"/><path d="M45 70 Q100 20 155 70" fill="#14b8a6"/><circle cx="100" cy="48" r="12" fill="#2dd4bf"/><rect x="92" y="85" width="16" height="30" rx="2" fill="#92400e"/><circle cx="72" cy="95" r="8" fill="#fcd34d"/><circle cx="128" cy="95" r="8" fill="#fcd34d"/></svg>`,
  'school': `<svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="140" rx="16" fill="#dbeafe"/><rect x="40" y="45" width="120" height="70" rx="6" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/><path d="M30 45 L100 15 L170 45" fill="#ef4444"/><rect x="70" y="75" width="24" height="40" rx="2" fill="#92400e"/><rect x="55" y="58" width="18" height="14" rx="2" fill="#7dd3fc"/><rect x="85" y="58" width="18" height="14" rx="2" fill="#7dd3fc"/><rect x="115" y="58" width="18" height="14" rx="2" fill="#7dd3fc"/><circle cx="100" cy="108" r="16" fill="#fcd34d"/><circle cx="94" cy="106" r="2" fill="#2d2d2d"/><circle cx="106" cy="106" r="2" fill="#2d2d2d"/></svg>`,
  'ocean-whale': `<svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="140" rx="16" fill="#0ea5e9"/><path d="M0 80 Q40 60 80 75 Q120 90 160 70 Q180 62 200 68 L200 140 L0 140Z" fill="#0284c7"/><ellipse cx="110" cy="78" rx="48" ry="28" fill="#334155"/><circle cx="138" cy="68" r="4" fill="#fff"/><path d="M62 78 Q55 65 48 72" stroke="#64748b" stroke-width="3" fill="none"/><path d="M90 55 Q100 45 110 55" stroke="#7dd3fc" stroke-width="3" fill="none"/><circle cx="30" cy="40" r="8" fill="#fff" opacity=".5"/></svg>`,
  'food-dates': `<svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="140" rx="16" fill="#fff7ed"/><circle cx="168" cy="26" r="16" fill="#fef08a"/><ellipse cx="100" cy="118" rx="88" ry="14" fill="#fed7aa"/><rect x="88" y="108" width="6" height="28" rx="2" fill="#92400e"/><rect x="28" y="112" width="5" height="22" rx="2" fill="#92400e"/><rect x="158" y="110" width="5" height="24" rx="2" fill="#92400e"/><path d="M91 108 Q60 75 35 82" stroke="#15803d" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M94 108 Q100 70 106 108" stroke="#22c55e" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M91 108 Q120 72 145 80" stroke="#15803d" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M33 82 Q28 68 38 62" stroke="#166534" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M163 80 Q168 66 158 60" stroke="#166534" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="48" cy="78" rx="8" ry="10" fill="#78350f"/><ellipse cx="56" cy="74" rx="6" ry="8" fill="#92400e"/><ellipse cx="130" cy="72" rx="8" ry="10" fill="#78350f"/><ellipse cx="138" cy="68" rx="6" ry="8" fill="#92400e"/><ellipse cx="162" cy="76" rx="7" ry="9" fill="#78350f"/><ellipse cx="100" cy="58" rx="7" ry="9" fill="#92400e"/><ellipse cx="92" cy="62" rx="5" ry="7" fill="#78350f"/><rect x="72" y="98" width="56" height="8" rx="3" fill="#d97706"/><ellipse cx="88" cy="92" rx="6" ry="8" fill="#78350f"/><ellipse cx="100" cy="90" rx="7" ry="9" fill="#92400e"/><ellipse cx="112" cy="92" rx="6" ry="8" fill="#78350f"/></svg>`,
  'wallet-honest': `<svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="140" rx="16" fill="#ecfdf5"/><ellipse cx="100" cy="115" rx="85" ry="14" fill="#86efac"/><rect x="30" y="35" width="140" height="55" rx="8" fill="#fde68a" stroke="#ca8a04" stroke-width="2"/><rect x="70" y="55" width="60" height="35" rx="6" fill="#92400e"/><circle cx="100" cy="72" r="8" fill="#fbbf24"/><circle cx="100" cy="38" r="18" fill="#fcd34d"/><path d="M92 40 Q100 48 108 40" stroke="#92400e" stroke-width="1.5" fill="none"/></svg>`,
  'stars-sky': `<svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="140" rx="16" fill="#312e81"/><circle cx="30" cy="25" r="2" fill="#fff"/><circle cx="70" cy="18" r="1.5" fill="#fff"/><circle cx="150" cy="22" r="2" fill="#fff"/><circle cx="180" cy="40" r="1.5" fill="#fff"/><path d="M100 30l3 8h8l-6 5 2 8-7-5-7 5 2-8-6-5h8z" fill="#fde047"/><circle cx="100" cy="85" r="22" fill="#fcd34d"/><circle cx="92" cy="82" r="3" fill="#2d2d2d"/><circle cx="108" cy="82" r="3" fill="#2d2d2d"/><path d="M0 110 Q60 90 120 100 Q160 105 200 95 L200 140 L0 140Z" fill="#1e1b4b"/></svg>`,
  'garden-flowers': `<svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="140" rx="16" fill="#ecfccb"/><circle cx="165" cy="28" r="18" fill="#fef08a"/><ellipse cx="100" cy="118" rx="90" ry="14" fill="#86efac"/><circle cx="60" cy="85" r="12" fill="#f472b6"/><circle cx="60" cy="85" r="5" fill="#fde047"/><circle cx="100" cy="75" r="14" fill="#c084fc"/><circle cx="100" cy="75" r="6" fill="#fde047"/><circle cx="140" cy="88" r="11" fill="#fb7185"/><circle cx="140" cy="88" r="4" fill="#fde047"/><rect x="58" y="88" width="4" height="25" fill="#22c55e"/><rect x="98" y="82" width="4" height="32" fill="#22c55e"/><rect x="138" y="92" width="4" height="22" fill="#22c55e"/></svg>`,
  'share-kindness': `<svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="140" rx="16" fill="#fef3c7"/><ellipse cx="100" cy="118" rx="88" ry="14" fill="#fde68a"/><circle cx="70" cy="65" r="20" fill="#fcd34d"/><circle cx="130" cy="65" r="20" fill="#fdba74"/><path d="M82 78 L100 92 L118 78" fill="#f472b6"/><rect x="88" y="92" width="24" height="18" rx="4" fill="#92400e"/><circle cx="64" cy="62" r="2.5" fill="#2d2d2d"/><circle cx="76" cy="62" r="2.5" fill="#2d2d2d"/><circle cx="124" cy="62" r="2.5" fill="#2d2d2d"/><circle cx="136" cy="62" r="2.5" fill="#2d2d2d"/></svg>`,
  'dua-hands': `<svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="140" rx="16" fill="#ede9fe"/><circle cx="100" cy="35" r="16" fill="#fef08a" opacity=".8"/><path d="M55 95 Q75 55 100 70 Q125 55 145 95" fill="#fcd34d"/><ellipse cx="72" cy="88" rx="14" ry="20" fill="#fde68a" transform="rotate(-15 72 88)"/><ellipse cx="128" cy="88" rx="14" ry="20" fill="#fde68a" transform="rotate(15 128 88)"/><circle cx="100" cy="58" r="16" fill="#fcd34d"/><circle cx="94" cy="56" r="2" fill="#2d2d2d"/><circle cx="106" cy="56" r="2" fill="#2d2d2d"/></svg>`,
  'book-learn': `<svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="140" rx="16" fill="#f0fdf4"/><rect x="45" y="35" width="110" height="75" rx="8" fill="#fff" stroke="#86efac" stroke-width="3"/><path d="M100 35 L100 110" stroke="#bbf7d0" stroke-width="2"/><rect x="58" y="50" width="30" height="4" rx="2" fill="#86efac"/><rect x="58" y="62" width="24" height="4" rx="2" fill="#bbf7d0"/><rect x="112" y="50" width="30" height="4" rx="2" fill="#86efac"/><circle cx="100" cy="22" r="12" fill="#fcd34d"/><path d="M94 24 Q100 30 106 24" stroke="#92400e" stroke-width="1.5" fill="none"/></svg>`,
  default: `<svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="140" rx="16" fill="#f0f9ff"/><circle cx="165" cy="30" r="18" fill="#fef08a"/><ellipse cx="100" cy="115" rx="85" ry="16" fill="#86efac"/><path d="M0 90 Q50 70 100 82 Q150 95 200 78 L200 140 L0 140Z" fill="#4ade80"/><circle cx="100" cy="55" r="24" fill="#fcd34d"/><circle cx="90" cy="50" r="4" fill="#2d2d2d"/><circle cx="110" cy="50" r="4" fill="#2d2d2d"/><path d="M90 62 Q100 72 110 62" stroke="#92400e" stroke-width="2" fill="none"/><path d="M100 30l4 10h10l-8 6 3 10-9-6-9 6 3-10-8-6h10z" fill="#fbbf24"/></svg>`
};

const ILLUSTRATION_KEYWORDS = [
  ['park-rain', /\brain\b|\bcloud|\bstorm\b|\bpark\b|\bbird\b|\bsparrow\b|\bpigeon\b|\bbench\b/i],
  ['family-hug', /\bhug\b|\bhot chocolate\b|\bmistake\b|\btry again\b|\braheem\b|special mercy/i],
  ['crown-hill', /\bking\b|\bcrown\b|\bstars?\b|\bmalik\b|\bhill\b|classroom.*crown/i],
  ['wudu-home', /\bwudu\b|\bwash\b|\bpure\b|\bquddus\b|clean heart|\bmaghrib\b/i],
  ['peace-night', /\bscared\b|\bthunder\b|\bblanket\b|\bworr|\bdark hallway\b|bad dream|salam.*peace/i],
  ['masjid', /\bmasjid\b|\bjumu|\bfriday\b|\bsalah\b|\bprayer\b|\bassalamu\b/i],
  ['school', /\bschool\b|\bclass\b|\bquiz\b|\bhomework\b|\brecess\b|\bclassmate\b|\bteacher\b/i],
  ['ocean-whale', /\bwhale\b|\bocean\b|\byunus\b|\bwave\b|\bship\b|\bark\b|\bboat\b|\bnuh\b/i],
  ['food-dates', /\bdates?\b|\bbismillah\b|\beat\b|\bsnack\b|\bapple\b|\bhungry\b|\bfood\b|\bcookie\b|\bchocolate\b/i],
  ['wallet-honest', /\bwallet\b|\bhonest\b|\blost\b|\bfound\b|\bamanah\b|\btrust\b/i],
  ['stars-sky', /\bstars?\b|\bsky\b|\bgalaxy\b|\bnight\b|\bmoon\b|counting star/i],
  ['garden-flowers', /\bgarden\b|\bflower\b|\bplant\b|\bseed\b|\bsprout\b|nature walk|\bcaterpillar\b/i],
  ['share-kindness', /\bshare\b|\bkind\b|\bcharity\b|\bneighbor\b|\bgreet\b|\bsalam\b|new friend|\bwelcome\b/i],
  ['dua-hands', /\bdua\b|\bpray\b|\bforgive\b|\bwhisper\b|\bdhikr\b|\bhands\b/i],
  ['book-learn', /\blearn\b|name of allah|\bquran\b|meet ar-|meet al-/i]
];

function guessStoryIllustration(scene, story) {
  if (scene?.illustration && STORY_ILLUSTRATION_SVGS[scene.illustration]) {
    return scene.illustration;
  }
  if (story?.illustration && scene?.type === 'title') return story.illustration;

  const parts = [
    scene?.subtitle,
    scene?.text,
    scene?.question,
    scene?.title
  ];
  if (scene?.type === 'title') {
    parts.push(story?.subtitle, story?.title);
  }
  const blob = parts.filter(Boolean).join(' ');

  for (const [key, pattern] of ILLUSTRATION_KEYWORDS) {
    if (pattern.test(blob)) return key;
  }
  if (scene?.type === 'lesson') return 'book-learn';
  if (scene?.type === 'question') return 'stars-sky';
  return 'default';
}

function storyIllustrationHtml(scene, story, sceneIndex) {
  if (typeof buildStoryCharacterStage === 'function') {
    return buildStoryCharacterStage(scene, story, sceneIndex);
  }
  const key = guessStoryIllustration(scene, story);
  const svg = STORY_ILLUSTRATION_SVGS[key] || STORY_ILLUSTRATION_SVGS.default;
  return `<div class="story-illustration story-illustration--${key}" aria-hidden="true">${svg}</div>`;
}

if (typeof window !== 'undefined') {
  window.storyIllustrationHtml = storyIllustrationHtml;
  window.guessStoryIllustration = guessStoryIllustration;
}
