/* ===== Story character stage — cute people acting out scenes ===== */

const CHARACTER_CAST = {
  amina:  { skin: '#fde68a', hair: '#92400e', outfit: '#60a5fa', hijab: '#f472b6', child: true, hairStyle: 'curly' },
  yusuf:  { skin: '#fcd34d', hair: '#78350f', outfit: '#34d399', child: true, hairStyle: 'curly' },
  omar:   { skin: '#fdba74', hair: '#1f2937', outfit: '#38bdf8', child: true, hairStyle: 'curly' },
  fatima: { skin: '#fde68a', hair: '#713f12', outfit: '#c084fc', hijab: '#a855f7', child: true, hairStyle: 'curly' },
  sara:   { skin: '#fecaca', hair: '#7c2d12', outfit: '#fb7185', hijab: '#ec4899', child: true, hairStyle: 'curly' },
  ali:    { skin: '#fcd34d', hair: '#44403c', outfit: '#4ade80', child: true, hairStyle: 'curly' },
  anas:   { skin: '#fdba74', hair: '#292524', outfit: '#fbbf24', child: true, hairStyle: 'curly' },
  mama:   { skin: '#fdba74', hair: '#3f2c20', outfit: '#818cf8', hijab: '#6366f1', adult: true, hairStyle: 'curly' },
  baba:   { skin: '#d4a574', hair: '#1c1917', outfit: '#64748b', beard: true, adult: true, hairStyle: 'short' },
  nana:   { skin: '#e7c8a0', hair: '#57534e', outfit: '#f9a8d4', hijab: '#db2777', adult: true, hairStyle: 'curly' },
  teacher:{ skin: '#fcd34d', hair: '#422006', outfit: '#2dd4bf', hijab: '#14b8a6', adult: true, hairStyle: 'curly' },
  friend: { skin: '#fde68a', hair: '#a16207', outfit: '#f97316', child: true, hairStyle: 'curly' },
  default:{ skin: '#fde68a', hair: '#92400e', outfit: '#58cc02', child: true, hairStyle: 'curly' }
};

function resolveCharacterKey(name) {
  const n = (name || '').toLowerCase().replace(/[^a-z]/g, '');
  if (n.includes('amina')) return 'amina';
  if (n.includes('yusuf')) return 'yusuf';
  if (n.includes('omar')) return 'omar';
  if (n.includes('fatima')) return 'fatima';
  if (n.includes('sara')) return 'sara';
  if (n.includes('ali')) return 'ali';
  if (n.includes('anas')) return 'anas';
  if (n.includes('mama') || n.includes('mother')) return 'mama';
  if (n.includes('baba') || n.includes('father')) return 'baba';
  if (n.includes('nana') || n.includes('grandma')) return 'nana';
  if (n.includes('teacher')) return 'teacher';
  if (n.includes('yunus')) return 'default';
  if (n.includes('friend')) return 'friend';
  return 'default';
}

function getProfile(name) {
  return { ...CHARACTER_CAST[resolveCharacterKey(name)] };
}

function guessScenePose(scene) {
  if (scene?.pose) return scene.pose;
  const t = `${scene?.text || ''} ${scene?.subtitle || ''}`.toLowerCase();
  if (/assalamu|salam|welcome|wa alaikum|greet|hello/.test(t)) return 'wave';
  if (/dua|pray|forgive|subhan|alhamd|hands together/.test(t)) return 'pray';
  if (/eat|hungry|bismillah|date|apple|snack|food|table/.test(t)) return 'eat';
  if (/scared|nervous|afraid|thunder|dark|worried|hide/.test(t)) return 'scared';
  if (/sad|upset|cried|mistake|sorry|felt bad/.test(t)) return 'sad';
  if (/share|help|pick up|charity|kind|hug|love/.test(t)) return 'kind';
  if (/look!|wow|yay|amazing|run|excited/.test(t)) return 'excited';
  if (/walk|going|path|park|masjid|school/.test(t)) return 'walk';
  if (/learn|meet|lesson|name/.test(t)) return 'learn';
  if (scene?.type === 'dialogue') return 'talk';
  if (scene?.type === 'question') return 'think';
  if (scene?.type === 'title') return 'wave';
  return 'happy';
}

function extractCastFromText(text) {
  const found = [];
  const checks = [
    ['Amina', 'Amina'], ['Yusuf', 'Yusuf'], ['Omar', 'Omar'], ['Fatima', 'Fatima'],
    ['Sara', 'Sara'], ['Ali', 'Ali'], ['Anas', 'Anas'], ['Mama', 'Mama'], ['Baba', 'Baba'],
    ['Nana', 'Nana'], ['mama', 'Mama'], ['baba', 'Baba'], ['brother', 'Yusuf'], ['sister', 'Amina']
  ];
  const blob = text || '';
  checks.forEach(([needle, label]) => {
    if (blob.includes(needle) && !found.includes(label)) found.push(label);
  });
  return found.slice(0, 3);
}

function getStageCast(scene, story) {
  if (scene.cast?.length) return scene.cast;
  if (scene.type === 'dialogue' && scene.character) return [scene.character];
  if (scene.type === 'title') {
    const fromStory = (story?.scenes || [])
      .filter(s => s.type === 'dialogue' && s.character)
      .map(s => s.character);
    return [...new Set(fromStory)].slice(0, 3);
  }
  const fromText = extractCastFromText(scene.text);
  if (fromText.length) return fromText;
  return ['Friend'];
}

function shadeHex(hex, amount) {
  const n = parseInt(hex.replace('#', ''), 16);
  const r = Math.min(255, Math.max(0, (n >> 16) + amount));
  const g = Math.min(255, Math.max(0, ((n >> 8) & 0xff) + amount));
  const b = Math.min(255, Math.max(0, (n & 0xff) + amount));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

function charUid(name, x) {
  return `${resolveCharacterKey(name)}${Math.round(x)}`;
}

function drawFaceDefs(profile, uid) {
  const skin = profile.skin;
  const skinDark = shadeHex(skin, -28);
  const skinLight = shadeHex(skin, 22);
  const outfit = profile.outfit;
  const outfitDark = shadeHex(outfit, -35);
  const outfitLight = shadeHex(outfit, 30);
  const hair = profile.hair;
  const hairLight = shadeHex(hair, 25);
  const iris = profile.child ? '#5c4033' : '#3d2914';
  return `
    <radialGradient id="skin-${uid}" cx="38%" cy="32%" r="72%">
      <stop offset="0%" stop-color="${skinLight}"/>
      <stop offset="55%" stop-color="${skin}"/>
      <stop offset="100%" stop-color="${skinDark}"/>
    </radialGradient>
    <radialGradient id="outfit-${uid}" cx="35%" cy="25%" r="85%">
      <stop offset="0%" stop-color="${outfitLight}"/>
      <stop offset="100%" stop-color="${outfitDark}"/>
    </radialGradient>
    <radialGradient id="hair-${uid}" cx="40%" cy="30%" r="70%">
      <stop offset="0%" stop-color="${hairLight}"/>
      <stop offset="100%" stop-color="${hair}"/>
    </radialGradient>
    <radialGradient id="iris-${uid}" cx="42%" cy="38%" r="58%">
      <stop offset="0%" stop-color="${shadeHex(iris, 40)}"/>
      <stop offset="45%" stop-color="${iris}"/>
      <stop offset="100%" stop-color="#1a120b"/>
    </radialGradient>`;
}

function drawFace(skin, mood, cx, cy, r, uid) {
  const eyeY = cy - r * 0.02;
  const eyeW = r * 0.34;
  const eyeH = r * 0.36;
  const lidDrop = mood === 'sad' || mood === 'scared' ? r * 0.06 : 0;
  const mouth =
    mood === 'sad' ? `M ${cx - r * 0.2} ${cy + r * 0.48} Q ${cx} ${cy + r * 0.36} ${cx + r * 0.2} ${cy + r * 0.48}`
    : mood === 'scared' ? `M ${cx - r * 0.14} ${cy + r * 0.5} Q ${cx} ${cy + r * 0.58} ${cx + r * 0.14} ${cy + r * 0.5}`
    : mood === 'talk' || mood === 'excited' ? `M ${cx - r * 0.16} ${cy + r * 0.44} Q ${cx} ${cy + r * 0.62} ${cx + r * 0.16} ${cy + r * 0.44}`
    : `M ${cx - r * 0.18} ${cy + r * 0.46} Q ${cx} ${cy + r * 0.54} ${cx + r * 0.18} ${cy + r * 0.46}`;
  const mouthFill = (mood === 'talk' || mood === 'excited')
    ? `<ellipse cx="${cx}" cy="${cy + r * 0.52}" rx="${r * 0.13}" ry="${r * 0.09}" fill="#9f1239" opacity=".82"/>`
    : '';
  const brow = mood === 'sad' || mood === 'scared'
    ? `<path d="M ${cx - r * 0.38} ${cy - r * 0.18} Q ${cx - r * 0.18} ${cy - r * 0.32 - lidDrop} ${cx - r * 0.02} ${cy - r * 0.14}" stroke="#4a3728" stroke-width="2.8" fill="none" stroke-linecap="round"/>
         <path d="M ${cx + r * 0.02} ${cy - r * 0.14} Q ${cx + r * 0.18} ${cy - r * 0.32 - lidDrop} ${cx + r * 0.38} ${cy - r * 0.18}" stroke="#4a3728" stroke-width="2.8" fill="none" stroke-linecap="round"/>`
    : `<path d="M ${cx - r * 0.34} ${cy - r * 0.2} Q ${cx - r * 0.18} ${cy - r * 0.28} ${cx - r * 0.04} ${cy - r * 0.2}" stroke="#4a3728" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".55"/>
         <path d="M ${cx + r * 0.04} ${cy - r * 0.2} Q ${cx + r * 0.18} ${cy - r * 0.28} ${cx + r * 0.34} ${cy - r * 0.2}" stroke="#4a3728" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".55"/>`;
  const blush = mood === 'happy' || mood === 'kind' || mood === 'wave' || mood === 'excited'
    ? `<ellipse cx="${cx - r * 0.42}" cy="${cy + r * 0.18}" rx="${r * 0.16}" ry="${r * 0.09}" fill="#fb7185" opacity=".35"/>
         <ellipse cx="${cx + r * 0.42}" cy="${cy + r * 0.18}" rx="${r * 0.16}" ry="${r * 0.09}" fill="#fb7185" opacity=".35"/>`
    : '';

  const drawEye = (side) => {
    const ex = cx + side * r * 0.31;
    const sclera = `<ellipse cx="${ex}" cy="${eyeY + lidDrop * 0.5}" rx="${eyeW * 0.52}" ry="${eyeH * 0.54}" fill="#fff" stroke="#cbd5e1" stroke-width="1.2"/>
      <ellipse cx="${ex}" cy="${eyeY + lidDrop * 0.5}" rx="${eyeW * 0.44}" ry="${eyeH * 0.46}" fill="url(#iris-${uid})"/>
      <circle cx="${ex + side * r * 0.02}" cy="${eyeY + r * 0.06 + lidDrop * 0.5}" r="${r * 0.11}" fill="#0f172a"/>
      <circle cx="${ex - side * r * 0.05}" cy="${eyeY - r * 0.04 + lidDrop * 0.5}" r="${r * 0.045}" fill="#fff" opacity=".95"/>
      <circle cx="${ex + side * r * 0.07}" cy="${eyeY + r * 0.08 + lidDrop * 0.5}" r="${r * 0.022}" fill="#fff" opacity=".7"/>
      <path d="M ${ex - eyeW * 0.5} ${eyeY - eyeH * 0.35 + lidDrop} Q ${ex} ${eyeY - eyeH * 0.62 + lidDrop} ${ex + eyeW * 0.5} ${eyeY - eyeH * 0.35 + lidDrop}" fill="none" stroke="#4a3728" stroke-width="2.5" stroke-linecap="round"/>`;
    return sclera;
  };

  return `
    <path d="M ${cx - r * 0.78} ${cy + r * 0.42} Q ${cx - r * 0.88} ${cy - r * 0.08} ${cx - r * 0.68} ${cy - r * 0.62}
           Q ${cx - r * 0.22} ${cy - r * 1.02} ${cx} ${cy - r * 1.06}
           Q ${cx + r * 0.22} ${cy - r * 1.02} ${cx + r * 0.68} ${cy - r * 0.62}
           Q ${cx + r * 0.88} ${cy - r * 0.08} ${cx + r * 0.78} ${cy + r * 0.42}
           Q ${cx} ${cy + r * 0.78} ${cx - r * 0.78} ${cy + r * 0.42} Z"
      fill="url(#skin-${uid})" stroke="${shadeHex(skin, -40)}" stroke-width="2"/>
    <ellipse cx="${cx - r * 0.48}" cy="${cy + r * 0.12}" rx="${r * 0.1}" ry="${r * 0.06}" fill="#fff" opacity=".14"/>
    <ellipse cx="${cx}" cy="${cy + r * 0.28}" rx="${r * 0.08}" ry="${r * 0.05}" fill="${shadeHex(skin, -18)}" opacity=".32"/>
    <path d="M ${cx - r * 0.12} ${cy + r * 0.34} Q ${cx} ${cy + r * 0.4} ${cx + r * 0.12} ${cy + r * 0.34}" fill="none" stroke="${shadeHex(skin, -22)}" stroke-width="1.2" opacity=".45"/>
    ${blush}
    ${drawEye(-1)}
    ${drawEye(1)}
    ${brow}
    ${mouthFill}
    <path d="${mouth}" stroke="#7c2d12" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
}

function drawCurlyCurls(profile, cx, cy, r, layer, uid) {
  const h = profile.hair;
  const dark = shadeHex(h, -30);
  const light = shadeHex(h, 18);
  const volume = layer === 'back'
    ? `<path d="M ${cx - r * 0.95} ${cy + r * 0.2} Q ${cx - r * 1.05} ${cy - r * 0.45} ${cx - r * 0.62} ${cy - r * 0.95}
         Q ${cx} ${cy - r * 1.22} ${cx + r * 0.62} ${cy - r * 0.95}
         Q ${cx + r * 1.05} ${cy - r * 0.45} ${cx + r * 0.95} ${cy + r * 0.2}
         Q ${cx} ${cy + r * 0.08} ${cx - r * 0.95} ${cy + r * 0.2} Z"
        fill="url(#hair-${uid})" stroke="${dark}" stroke-width="2"/>`
    : `<path d="M ${cx - r * 0.78} ${cy + r * 0.08} Q ${cx - r * 0.55} ${cy - r * 0.72} ${cx - r * 0.18} ${cy - r * 0.92}
         Q ${cx} ${cy - r * 1.02} ${cx + r * 0.18} ${cy - r * 0.92}
         Q ${cx + r * 0.55} ${cy - r * 0.72} ${cx + r * 0.78} ${cy + r * 0.08} Z"
        fill="url(#hair-${uid})" stroke="${dark}" stroke-width="1.8"/>`;

  const locks = layer === 'back'
    ? [
        [-0.68, -0.42, -0.55, -0.88, -0.35, -0.62],
        [-0.38, -0.72, -0.2, -1.05, 0, -0.78],
        [0, -0.78, 0.2, -1.08, 0.38, -0.72],
        [0.68, -0.42, 0.55, -0.88, 0.35, -0.62],
        [-0.82, -0.05, -0.92, -0.35, -0.72, -0.12],
        [0.82, -0.05, 0.92, -0.35, 0.72, -0.12]
      ]
    : [
        [-0.48, -0.55, -0.35, -0.82, -0.18, -0.58],
        [-0.15, -0.68, 0, -0.95, 0.15, -0.68],
        [0.48, -0.55, 0.35, -0.82, 0.18, -0.58],
        [-0.58, -0.18, -0.48, -0.42, -0.32, -0.22],
        [0.58, -0.18, 0.48, -0.42, 0.32, -0.22]
      ];

  const strands = locks.map(([x1, y1, x2, y2, x3, y3]) => {
    const px1 = cx + x1 * r; const py1 = cy + y1 * r;
    const px2 = cx + x2 * r; const py2 = cy + y2 * r;
    const px3 = cx + x3 * r; const py3 = cy + y3 * r;
    return `<path d="M ${px1} ${py1} Q ${px2} ${py2} ${px3} ${py3}" fill="none" stroke="${dark}" stroke-width="${r * 0.14}" stroke-linecap="round"/>
      <ellipse cx="${px3}" cy="${py3}" rx="${r * 0.11}" ry="${r * 0.14}" fill="url(#hair-${uid})" stroke="${dark}" stroke-width="1.2"/>
      <ellipse cx="${px2}" cy="${py2}" rx="${r * 0.07}" ry="${r * 0.09}" fill="${light}" opacity=".35"/>`;
  }).join('');

  return volume + strands;
}

function drawHairBack(profile, cx, cy, r, uid) {
  if (profile.hijab) {
    return drawCurlyCurls(profile, cx, cy - r * 0.05, r, 'back', uid);
  }
  if (profile.hairStyle === 'short') {
    const dark = shadeHex(profile.hair, -30);
    return `<path d="M ${cx - r * 0.88} ${cy + r * 0.18} Q ${cx - r * 0.72} ${cy - r * 0.55} ${cx - r * 0.35} ${cy - r * 0.82}
           Q ${cx} ${cy - r * 0.9} ${cx + r * 0.35} ${cy - r * 0.82}
           Q ${cx + r * 0.72} ${cy - r * 0.55} ${cx + r * 0.88} ${cy + r * 0.18}
           Q ${cx} ${cy - r * 0.35} ${cx - r * 0.88} ${cy + r * 0.18} Z"
          fill="url(#hair-${uid})" stroke="${dark}" stroke-width="2"/>
      <path d="M ${cx - r * 0.55} ${cy - r * 0.72} Q ${cx - r * 0.28} ${cy - r * 0.88} ${cx - r * 0.05} ${cy - r * 0.62}" fill="none" stroke="${dark}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M ${cx + r * 0.05} ${cy - r * 0.62} Q ${cx + r * 0.28} ${cy - r * 0.88} ${cx + r * 0.55} ${cy - r * 0.72}" fill="none" stroke="${dark}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M ${cx - r * 0.12} ${cy - r * 0.78} Q ${cx} ${cy - r * 0.95} ${cx + r * 0.12} ${cy - r * 0.78}" fill="none" stroke="${shadeHex(profile.hair, 15)}" stroke-width="2" stroke-linecap="round"/>`;
  }
  return drawCurlyCurls(profile, cx, cy, r, 'back', uid);
}

function drawHairFront(profile, cx, cy, r, uid) {
  if (profile.hijab) {
    const hij = profile.hijab;
    const hijDark = shadeHex(hij, -35);
    const hijLight = shadeHex(hij, 25);
    return `
      <path d="M ${cx - r * 0.82} ${cy - r * 0.35} Q ${cx} ${cy - r * 1.28} ${cx + r * 0.82} ${cy - r * 0.35}
             L ${cx + r * 0.95} ${cy + r * 0.05} Q ${cx + r * 0.6} ${cy + r * 0.28} ${cx + r * 0.4} ${cy - r * 0.08}
             L ${cx - r * 0.4} ${cy - r * 0.08} Q ${cx - r * 0.6} ${cy + r * 0.28} ${cx - r * 0.95} ${cy + r * 0.05} Z"
            fill="${hij}" stroke="${hijDark}" stroke-width="2.5"/>
      <path d="M ${cx - r * 0.35} ${cy - r * 0.55} Q ${cx} ${cy - r * 0.95} ${cx + r * 0.35} ${cy - r * 0.55}" fill="none" stroke="${hijLight}" stroke-width="3" opacity=".35" stroke-linecap="round"/>
      <path d="M ${cx - r * 0.58} ${cy - r * 0.05} Q ${cx - r * 0.62} ${cy + r * 0.12} ${cx - r * 0.48} ${cy + r * 0.18}" fill="none" stroke="${hijDark}" stroke-width="2" opacity=".4"/>
      <path d="M ${cx + r * 0.58} ${cy - r * 0.05} Q ${cx + r * 0.62} ${cy + r * 0.12} ${cx + r * 0.48} ${cy + r * 0.18}" fill="none" stroke="${hijDark}" stroke-width="2" opacity=".4"/>
      <path d="M ${cx - r * 0.52} ${cy + r * 0.02} Q ${cx - r * 0.48} ${cy - r * 0.18} ${cx - r * 0.38} ${cy - r * 0.05}" fill="none" stroke="${shadeHex(profile.hair, -20)}" stroke-width="${r * 0.1}" stroke-linecap="round"/>
      <path d="M ${cx + r * 0.52} ${cy + r * 0.02} Q ${cx + r * 0.48} ${cy - r * 0.18} ${cx + r * 0.38} ${cy - r * 0.05}" fill="none" stroke="${shadeHex(profile.hair, -20)}" stroke-width="${r * 0.1}" stroke-linecap="round"/>
      <ellipse cx="${cx - r * 0.55}" cy="${cy - r * 0.02}" rx="${r * 0.16}" ry="${r * 0.22}" fill="url(#hair-${uid})" stroke="${shadeHex(profile.hair, -25)}" stroke-width="1.4"/>
      <ellipse cx="${cx + r * 0.55}" cy="${cy - r * 0.02}" rx="${r * 0.16}" ry="${r * 0.22}" fill="url(#hair-${uid})" stroke="${shadeHex(profile.hair, -25)}" stroke-width="1.4"/>`;
  }
  if (profile.hairStyle === 'short') {
    const dark = shadeHex(profile.hair, -30);
    return `<path d="M ${cx - r * 0.76} ${cy + r * 0.14} Q ${cx - r * 0.42} ${cy - r * 0.72} ${cx} ${cy - r * 0.66}
           Q ${cx + r * 0.42} ${cy - r * 0.72} ${cx + r * 0.76} ${cy + r * 0.14} Z"
          fill="url(#hair-${uid})" stroke="${dark}" stroke-width="2"/>
      <path d="M ${cx - r * 0.35} ${cy - r * 0.55} Q ${cx} ${cy - r * 0.78} ${cx + r * 0.35} ${cy - r * 0.55}" fill="none" stroke="${shadeHex(profile.hair, 12)}" stroke-width="1.8" stroke-linecap="round"/>`;
  }
  return drawCurlyCurls(profile, cx, cy, r, 'front', uid);
}

function drawHair(profile, cx, cy, r, uid) {
  return drawHairBack(profile, cx, cy, r, uid) + drawHairFront(profile, cx, cy, r, uid);
}

function humanHand(x, y, angle, r, skin) {
  const skinDark = shadeHex(skin, -35);
  const skinLight = shadeHex(skin, 12);
  return `
    <g transform="rotate(${angle} ${x} ${y})">
      <ellipse cx="${x}" cy="${y}" rx="${r * 1.05}" ry="${r * 0.82}" fill="${skinLight}" stroke="${skinDark}" stroke-width="1.5"/>
      <ellipse cx="${x - r * 0.35}" cy="${y - r * 0.55}" rx="${r * 0.18}" ry="${r * 0.34}" fill="${skinLight}" stroke="${skinDark}" stroke-width="1"/>
      <ellipse cx="${x - r * 0.12}" cy="${y - r * 0.62}" rx="${r * 0.16}" ry="${r * 0.36}" fill="${skinLight}" stroke="${skinDark}" stroke-width="1"/>
      <ellipse cx="${x + r * 0.12}" cy="${y - r * 0.6}" rx="${r * 0.16}" ry="${r * 0.34}" fill="${skinLight}" stroke="${skinDark}" stroke-width="1"/>
      <ellipse cx="${x + r * 0.34}" cy="${y - r * 0.52}" rx="${r * 0.15}" ry="${r * 0.3}" fill="${skinLight}" stroke="${skinDark}" stroke-width="1"/>
      <ellipse cx="${x - r * 0.15}" cy="${y - r * 0.08}" rx="${r * 0.28}" ry="${r * 0.2}" fill="#fff" opacity=".18"/>
    </g>`;
}

function drawArmSegment(x1, y1, x2, y2, w, fill, strokeColor, skin, handAngle) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const len = Math.hypot(x2 - x1, y2 - y1);
  const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  const hr = w * 0.62;
  return `
    <rect x="${mx - w / 2}" y="${my - len / 2}" width="${w}" height="${len}" rx="${w / 2}"
      fill="${fill}" stroke="${strokeColor}" stroke-width="1.6"
      transform="rotate(${angle + 90} ${mx} ${my})"/>
    <circle cx="${x1}" cy="${y1}" r="${w * 0.42}" fill="${fill}" stroke="${strokeColor}" stroke-width="1.2"/>
    <circle cx="${x2}" cy="${y2}" r="${w * 0.38}" fill="${shadeHex(skin, 6)}" stroke="${shadeHex(skin, -30)}" stroke-width="1.2"/>
    ${humanHand(x2, y2, handAngle, hr, skin)}`;
}

function drawArms(pose, outfit, skin, cx, bodyTop, bodyW, bodyH, uid) {
  const fill = `url(#outfit-${uid})`;
  const stroke = shadeHex(outfit, -45);
  const sw = bodyW * 0.17;
  const shoulderY = bodyTop + bodyH * 0.14;
  const leftShoulder = { x: cx - bodyW * 0.42, y: shoulderY };
  const rightShoulder = { x: cx + bodyW * 0.42, y: shoulderY };

  if (pose === 'wave') {
    const lElbow = { x: leftShoulder.x - bodyW * 0.08, y: shoulderY + bodyH * 0.38 };
    const lHand = { x: lElbow.x + bodyW * 0.04, y: lElbow.y + bodyH * 0.28 };
    const rElbow = { x: rightShoulder.x + bodyW * 0.18, y: shoulderY - bodyH * 0.12 };
    const rHand = { x: rElbow.x + bodyW * 0.22, y: rElbow.y - bodyH * 0.28 };
    return `
      ${drawArmSegment(leftShoulder.x, leftShoulder.y, lElbow.x, lElbow.y, sw, fill, stroke, skin, -8)}
      ${drawArmSegment(lElbow.x, lElbow.y, lHand.x, lHand.y, sw * 0.9, fill, stroke, skin, 12)}
      ${drawArmSegment(rightShoulder.x, rightShoulder.y, rElbow.x, rElbow.y, sw, fill, stroke, skin, -42)}
      ${drawArmSegment(rElbow.x, rElbow.y, rHand.x, rHand.y, sw * 0.88, fill, stroke, skin, -18)}`;
  }
  if (pose === 'pray' || pose === 'dua') {
    const lElbow = { x: cx - bodyW * 0.22, y: shoulderY + bodyH * 0.22 };
    const rElbow = { x: cx + bodyW * 0.22, y: shoulderY + bodyH * 0.22 };
    const handY = shoulderY + bodyH * 0.08;
    return `
      ${drawArmSegment(leftShoulder.x, leftShoulder.y, lElbow.x, lElbow.y, sw, fill, stroke, skin, 24)}
      ${drawArmSegment(lElbow.x, lElbow.y, cx - bodyW * 0.1, handY, sw * 0.88, fill, stroke, skin, 8)}
      ${drawArmSegment(rightShoulder.x, rightShoulder.y, rElbow.x, rElbow.y, sw, fill, stroke, skin, -24)}
      ${drawArmSegment(rElbow.x, rElbow.y, cx + bodyW * 0.1, handY, sw * 0.88, fill, stroke, skin, -8)}`;
  }
  if (pose === 'excited' || pose === 'point') {
    const lElbow = { x: leftShoulder.x - bodyW * 0.12, y: shoulderY + bodyH * 0.18 };
    const lHand = { x: lElbow.x - bodyW * 0.06, y: lElbow.y + bodyH * 0.24 };
    const rElbow = { x: rightShoulder.x + bodyW * 0.14, y: shoulderY - bodyH * 0.08 };
    const rHand = { x: rElbow.x + bodyW * 0.24, y: rElbow.y - bodyH * 0.3 };
    return `
      ${drawArmSegment(leftShoulder.x, leftShoulder.y, lElbow.x, lElbow.y, sw, fill, stroke, skin, 10)}
      ${drawArmSegment(lElbow.x, lElbow.y, lHand.x, lHand.y, sw * 0.9, fill, stroke, skin, 6)}
      ${drawArmSegment(rightShoulder.x, rightShoulder.y, rElbow.x, rElbow.y, sw, fill, stroke, skin, -55)}
      ${drawArmSegment(rElbow.x, rElbow.y, rHand.x, rHand.y, sw * 0.88, fill, stroke, skin, -12)}`;
  }
  if (pose === 'kind' || pose === 'hug') {
    const lElbow = { x: cx - bodyW * 0.08, y: shoulderY + bodyH * 0.32 };
    const rElbow = { x: cx + bodyW * 0.08, y: shoulderY + bodyH * 0.32 };
    const handY = shoulderY + bodyH * 0.42;
    return `
      ${drawArmSegment(leftShoulder.x, leftShoulder.y, lElbow.x, lElbow.y, sw, fill, stroke, skin, 38)}
      ${drawArmSegment(lElbow.x, lElbow.y, cx - bodyW * 0.02, handY, sw * 0.9, fill, stroke, skin, 18)}
      ${drawArmSegment(rightShoulder.x, rightShoulder.y, rElbow.x, rElbow.y, sw, fill, stroke, skin, -38)}
      ${drawArmSegment(rElbow.x, rElbow.y, cx + bodyW * 0.02, handY, sw * 0.9, fill, stroke, skin, -18)}`;
  }
  if (pose === 'eat') {
    const lHand = { x: leftShoulder.x + bodyW * 0.02, y: shoulderY + bodyH * 0.42 };
    const rElbow = { x: rightShoulder.x + bodyW * 0.1, y: shoulderY + bodyH * 0.2 };
    const rHand = { x: rElbow.x + bodyW * 0.12, y: rElbow.y - bodyH * 0.08 };
    return `
      ${drawArmSegment(leftShoulder.x, leftShoulder.y, lHand.x, lHand.y, sw, fill, stroke, skin, 4)}
      ${drawArmSegment(rightShoulder.x, rightShoulder.y, rElbow.x, rElbow.y, sw, fill, stroke, skin, -28)}
      ${drawArmSegment(rElbow.x, rElbow.y, rHand.x, rHand.y, sw * 0.88, fill, stroke, skin, -10)}
      <ellipse cx="${rHand.x + 10}" cy="${rHand.y - 6}" rx="9" ry="7" fill="#78350f" stroke="#451a03" stroke-width="1.4"/>`;
  }
  if (pose === 'scared') {
    const lElbow = { x: leftShoulder.x - bodyW * 0.06, y: shoulderY + bodyH * 0.28 };
    const rElbow = { x: rightShoulder.x + bodyW * 0.06, y: shoulderY + bodyH * 0.28 };
    const handY = shoulderY + bodyH * 0.46;
    return `
      ${drawArmSegment(leftShoulder.x, leftShoulder.y, lElbow.x, lElbow.y, sw, fill, stroke, skin, 22)}
      ${drawArmSegment(lElbow.x, lElbow.y, cx - bodyW * 0.18, handY, sw * 0.9, fill, stroke, skin, 10)}
      ${drawArmSegment(rightShoulder.x, rightShoulder.y, rElbow.x, rElbow.y, sw, fill, stroke, skin, -22)}
      ${drawArmSegment(rElbow.x, rElbow.y, cx + bodyW * 0.18, handY, sw * 0.9, fill, stroke, skin, -10)}`;
  }
  if (pose === 'think') {
    const lHand = { x: leftShoulder.x + bodyW * 0.02, y: shoulderY + bodyH * 0.4 };
    const rElbow = { x: rightShoulder.x + bodyW * 0.08, y: shoulderY + bodyH * 0.16 };
    const rHand = { x: rElbow.x + bodyW * 0.06, y: rElbow.y - bodyH * 0.12 };
    return `
      ${drawArmSegment(leftShoulder.x, leftShoulder.y, lHand.x, lHand.y, sw, fill, stroke, skin, 6)}
      ${drawArmSegment(rightShoulder.x, rightShoulder.y, rElbow.x, rElbow.y, sw, fill, stroke, skin, -18)}
      ${drawArmSegment(rElbow.x, rElbow.y, rHand.x, rHand.y, sw * 0.88, fill, stroke, skin, -24)}`;
  }
  const lElbow = { x: leftShoulder.x - bodyW * 0.04, y: shoulderY + bodyH * 0.34 };
  const lHand = { x: lElbow.x + bodyW * 0.02, y: lElbow.y + bodyH * 0.26 };
  const rElbow = { x: rightShoulder.x + bodyW * 0.04, y: shoulderY + bodyH * 0.34 };
  const rHand = { x: rElbow.x - bodyW * 0.02, y: rElbow.y + bodyH * 0.26 };
  return `
    ${drawArmSegment(leftShoulder.x, leftShoulder.y, lElbow.x, lElbow.y, sw, fill, stroke, skin, 8)}
    ${drawArmSegment(lElbow.x, lElbow.y, lHand.x, lHand.y, sw * 0.9, fill, stroke, skin, 4)}
    ${drawArmSegment(rightShoulder.x, rightShoulder.y, rElbow.x, rElbow.y, sw, fill, stroke, skin, -8)}
    ${drawArmSegment(rElbow.x, rElbow.y, rHand.x, rHand.y, sw * 0.9, fill, stroke, skin, -4)}`;
}

const STAGE_W = 300;
const STAGE_H = 380;
const STAGE_GROUND = 340;

function drawHumanLegs(cx, groundY, bodyH, bodyW, scale, pants, pantsDark, shoeW) {
  const hipY = groundY - bodyH * 0.08;
  const kneeY = groundY - bodyH * 0.38;
  const ankleY = groundY + 2;
  const lw = bodyW * 0.2;
  const leftHip = cx - bodyW * 0.16;
  const rightHip = cx + bodyW * 0.16;
  const leftKnee = leftHip - bodyW * 0.02;
  const rightKnee = rightHip + bodyW * 0.02;
  const leftAnkle = leftHip - bodyW * 0.04;
  const rightAnkle = rightHip + bodyW * 0.04;

  const legSeg = (x1, y1, x2, y2, w) => {
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const len = Math.hypot(x2 - x1, y2 - y1);
    const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
    return `<rect x="${mx - w / 2}" y="${my - len / 2}" width="${w}" height="${len}" rx="${w * 0.42}"
      fill="${pants}" stroke="${pantsDark}" stroke-width="1.8"
      transform="rotate(${angle + 90} ${mx} ${my})"/>`;
  };

  return `
    ${legSeg(leftHip, hipY, leftKnee, kneeY, lw)}
    ${legSeg(leftKnee, kneeY, leftAnkle, ankleY, lw * 0.88)}
    ${legSeg(rightHip, hipY, rightKnee, kneeY, lw)}
    ${legSeg(rightKnee, kneeY, rightAnkle, ankleY, lw * 0.88)}
    <ellipse cx="${leftAnkle}" cy="${groundY + 7 * scale}" rx="${shoeW * 0.62}" ry="8" fill="#1e293b" stroke="#0f172a" stroke-width="1.5"/>
    <ellipse cx="${rightAnkle}" cy="${groundY + 7 * scale}" rx="${shoeW * 0.62}" ry="8" fill="#1e293b" stroke="#0f172a" stroke-width="1.5"/>
    <ellipse cx="${leftAnkle}" cy="${groundY + 9 * scale}" rx="${shoeW * 0.44}" ry="3" fill="#475569" opacity=".6"/>
    <ellipse cx="${rightAnkle}" cy="${groundY + 9 * scale}" rx="${shoeW * 0.44}" ry="3" fill="#475569" opacity=".6"/>`;
}

function drawCharacter(name, pose, x, groundY, scale) {
  const profile = getProfile(name);
  const uid = charUid(name, x);
  scale *= profile.adult ? 1.12 : profile.child === false ? 1 : 0.98;
  const cx = x;
  const r = 28 * scale;
  const bodyW = profile.adult ? 46 * scale : 42 * scale;
  const bodyH = profile.adult ? 56 * scale : 52 * scale;
  const headCy = groundY - bodyH - r * 1.48;
  const bodyTop = groundY - bodyH - r * 0.22;
  const neckY = headCy + r * 0.68;
  const mood = ['sad', 'scared'].includes(pose) ? pose
    : pose === 'talk' ? 'talk'
    : pose === 'excited' || pose === 'wave' ? 'excited'
    : pose === 'kind' ? 'happy'
    : 'happy';

  const pants = shadeHex('#334155', profile.child ? 0 : -15);
  const pantsDark = shadeHex(pants, -25);
  const shoeW = bodyW * 0.28;

  const legs = drawHumanLegs(cx, groundY, bodyH, bodyW, scale, pants, pantsDark, shoeW);

  const beard = profile.beard
    ? `<path d="M ${cx - r * 0.32} ${headCy + r * 0.38} Q ${cx - r * 0.18} ${headCy + r * 0.62} ${cx} ${headCy + r * 0.68}
           Q ${cx + r * 0.18} ${headCy + r * 0.62} ${cx + r * 0.32} ${headCy + r * 0.38}
           Q ${cx} ${headCy + r * 0.52} ${cx - r * 0.32} ${headCy + r * 0.38} Z" fill="#3f3f46" opacity=".9" stroke="#27272a" stroke-width="1.5"/>
      <path d="M ${cx - r * 0.2} ${headCy + r * 0.48} Q ${cx - r * 0.08} ${headCy + r * 0.58} ${cx} ${headCy + r * 0.55}" fill="none" stroke="#52525b" stroke-width="1.2" opacity=".5"/>
      <path d="M ${cx + r * 0.2} ${headCy + r * 0.48} Q ${cx + r * 0.08} ${headCy + r * 0.58} ${cx} ${headCy + r * 0.55}" fill="none" stroke="#52525b" stroke-width="1.2" opacity=".5"/>`
    : '';

  const shadow = `
    <ellipse cx="${cx}" cy="${groundY + 12 * scale}" rx="${bodyW * 0.62}" ry="9" fill="#000" opacity=".18"/>
    <ellipse cx="${cx}" cy="${groundY + 12 * scale}" rx="${bodyW * 0.38}" ry="5" fill="#000" opacity=".08"/>`;

  const torso = `
    <path d="M ${cx - bodyW * 0.5} ${bodyTop + bodyH * 0.18} Q ${cx - bodyW * 0.58} ${bodyTop + bodyH * 0.04} ${cx - bodyW * 0.4} ${bodyTop}
           L ${cx + bodyW * 0.4} ${bodyTop} Q ${cx + bodyW * 0.58} ${bodyTop + bodyH * 0.04} ${cx + bodyW * 0.5} ${bodyTop + bodyH * 0.18}
           L ${cx + bodyW * 0.38} ${bodyTop + bodyH * 0.92} Q ${cx} ${bodyTop + bodyH * 1.02} ${cx - bodyW * 0.38} ${bodyTop + bodyH * 0.92} Z"
          fill="url(#outfit-${uid})" stroke="${shadeHex(profile.outfit, -45)}" stroke-width="2.5"/>
    <path d="M ${cx - bodyW * 0.34} ${bodyTop} Q ${cx} ${bodyTop + bodyH * 0.06} ${cx + bodyW * 0.34} ${bodyTop}" fill="none" stroke="${shadeHex(profile.outfit, 22)}" stroke-width="2.5" opacity=".35"/>
    <path d="M ${cx - bodyW * 0.14} ${bodyTop + bodyH * 0.02} L ${cx + bodyW * 0.14} ${bodyTop + bodyH * 0.02} L ${cx + bodyW * 0.1} ${bodyTop + bodyH * 0.14}
           L ${cx - bodyW * 0.1} ${bodyTop + bodyH * 0.14} Z" fill="${shadeHex(profile.outfit, 20)}" opacity=".38"/>
    <ellipse cx="${cx - bodyW * 0.26}" cy="${bodyTop + bodyH * 0.38}" rx="${bodyW * 0.09}" ry="${bodyH * 0.12}" fill="#fff" opacity=".08"/>`;

  const neck = `
    <path d="M ${cx - r * 0.2} ${neckY} Q ${cx - r * 0.24} ${neckY + r * 0.18} ${cx - r * 0.14} ${neckY + r * 0.28}
           L ${cx + r * 0.14} ${neckY + r * 0.28} Q ${cx + r * 0.24} ${neckY + r * 0.18} ${cx + r * 0.2} ${neckY} Z"
      fill="url(#skin-${uid})" stroke="${shadeHex(profile.skin, -35)}" stroke-width="1.5"/>`;

  return `
    <g class="story-actor story-actor--movie story-actor--human" data-character="${name}">
      <defs>${drawFaceDefs(profile, uid)}</defs>
      ${shadow}
      ${legs}
      ${torso}
      ${drawArms(pose, profile.outfit, profile.skin, cx, bodyTop, bodyW, bodyH, uid)}
      ${neck}
      ${drawHairBack(profile, cx, headCy, r, uid)}
      ${drawFace(profile.skin, mood, cx, headCy, r, uid)}
      ${drawHairFront(profile, cx, headCy, r, uid)}
      ${beard}
    </g>`;
}

function stageBackdrop(key) {
  return typeof buildStageBackdropSvg === 'function'
    ? buildStageBackdropSvg(key)
    : `<rect width="${STAGE_W}" height="${STAGE_H}" rx="22" fill="#e0f2fe"/>`;
}

function guessSceneProps(scene, story) {
  if (scene?.prop) return [scene.prop].flat();
  if (scene?.props?.length) return scene.props;

  const t = [
    scene?.text, scene?.subtitle, scene?.question, scene?.title,
    story?.title, story?.subtitle
  ].filter(Boolean).join(' ').toLowerCase();

  const found = [];
  if (/sparrow|bird.*hurt|hurt.*wing|broken wing|could not fly|wing was hurt|tiny bird/.test(t)) {
    found.push('bird-broken-wing');
  }
  if (/pigeon/.test(t)) found.push('pigeons');
  if (/crumb/.test(t)) found.push('crumbs');
  if (/bench/.test(t)) found.push('bench');
  if (/rain|drizzle|watering/.test(t) && /cloud|rain|gentle/.test(t)) found.push('rain');
  if (/whale|yunus/.test(t)) found.push('whale');
  if (/ark|boat|nuh/.test(t)) found.push('ark');
  if (/wallet|lost.*found/.test(t)) found.push('wallet');
  if (/date|bismillah|snack|apple/.test(t) && /eat|food|hungry|table/.test(t)) found.push('food');
  if (/camel/.test(t)) found.push('camel');
  return found;
}

function drawBrokenWingBird(x, y, scale) {
  const s = scale || 1;
  return `
    <g class="story-prop story-prop--bird-broken" transform="translate(${x}, ${y}) scale(${s})">
      <ellipse cx="0" cy="14" rx="22" ry="14" fill="#fbbf24" stroke="#d97706" stroke-width="2"/>
      <circle cx="16" cy="-2" r="11" fill="#fbbf24" stroke="#d97706" stroke-width="2"/>
      <circle cx="19" cy="-4" r="2.5" fill="#1f2937"/>
      <circle cx="20" cy="-5" r="1" fill="#fff"/>
      <path d="M 22 -2 L 28 0 L 22 2 Z" fill="#f59e0b"/>
      <ellipse cx="-8" cy="8" rx="14" ry="9" fill="#fde68a" stroke="#ca8a04" stroke-width="1.5" transform="rotate(-18)"/>
      <path d="M 2 6 Q 14 18 26 22 Q 18 12 10 8" fill="#fcd34d" stroke="#d97706" stroke-width="1.5" opacity=".9"/>
      <path d="M -4 10 Q -18 28 -8 34" fill="none" stroke="#92400e" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="-10" cy="32" rx="5" ry="3" fill="#fbbf24" stroke="#d97706" stroke-width="1.2" transform="rotate(40)"/>
      <text x="0" y="-18" text-anchor="middle" font-size="9" font-weight="800" fill="#dc2626" font-family="Nunito,sans-serif">!</text>
    </g>`;
}

function drawPigeons(x, y) {
  return `
    <g class="story-prop story-prop--pigeons" transform="translate(${x}, ${y})">
      <ellipse cx="0" cy="0" rx="10" ry="7" fill="#94a3b8" stroke="#64748b" stroke-width="1.5"/>
      <circle cx="8" cy="-4" r="5" fill="#94a3b8" stroke="#64748b" stroke-width="1.2"/>
      <ellipse cx="-6" cy="2" rx="8" ry="5" fill="#a8a29e" stroke="#78716c" stroke-width="1.2" transform="rotate(12)"/>
      <circle cx="-2" cy="-2" r="4" fill="#a8a29e" stroke="#78716c" stroke-width="1"/>
    </g>`;
}

function drawBench(x, y) {
  return `
    <g class="story-prop story-prop--bench" transform="translate(${x}, ${y})">
      <rect x="0" y="0" width="56" height="10" rx="3" fill="#92400e" stroke="#78350f" stroke-width="2"/>
      <rect x="6" y="10" width="5" height="16" fill="#78350f" rx="1"/>
      <rect x="45" y="10" width="5" height="16" fill="#78350f" rx="1"/>
    </g>`;
}

function drawCrumbs(x, y) {
  return `
    <g class="story-prop story-prop--crumbs" transform="translate(${x}, ${y})">
      <circle cx="0" cy="0" r="3" fill="#d97706"/>
      <circle cx="8" cy="4" r="2.5" fill="#b45309"/>
      <circle cx="14" cy="-2" r="2" fill="#d97706"/>
      <circle cx="20" cy="3" r="3" fill="#92400e"/>
    </g>`;
}

function drawRainDrops() {
  let drops = '';
  const pts = [[40, 120], [80, 95], [120, 130], [160, 100], [200, 125], [240, 90], [270, 115]];
  pts.forEach(([x, y], i) => {
    drops += `<line x1="${x}" y1="${y}" x2="${x - 4}" y2="${y + 14}" stroke="#60a5fa" stroke-width="2.5" stroke-linecap="round" opacity="${0.5 + (i % 3) * 0.15}"/>`;
  });
  return `<g class="story-prop story-prop--rain">${drops}</g>`;
}

function drawSceneProps(scene, story) {
  const kinds = guessSceneProps(scene, story);
  if (!kinds.length) return '';

  const parts = [];
  kinds.forEach(kind => {
    switch (kind) {
      case 'bird-broken-wing':
        parts.push(drawBrokenWingBird(200, 298, 1.15));
        break;
      case 'pigeons':
        parts.push(drawPigeons(42, 312));
        parts.push(drawPigeons(58, 318));
        break;
      case 'bench':
        parts.push(drawBench(28, 318));
        break;
      case 'crumbs':
        parts.push(drawCrumbs(188, 328));
        break;
      case 'rain':
        parts.push(drawRainDrops());
        break;
      case 'whale':
        parts.push(`<ellipse cx="200" cy="310" rx="55" ry="28" fill="#475569" stroke="#334155" stroke-width="2.5"/>
          <circle cx="228" cy="300" r="4" fill="#fff"/><path d="M145 308 Q130 290 118 300" stroke="#64748b" stroke-width="3" fill="none"/>`);
        break;
      case 'ark':
        parts.push(`<path d="M160 320 Q200 280 240 320 L250 335 L150 335 Z" fill="#92400e" stroke="#78350f" stroke-width="2"/>
          <rect x="175" y="300" width="50" height="22" rx="4" fill="#a16207" stroke="#78350f" stroke-width="1.5"/>`);
        break;
      case 'wallet':
        parts.push(`<rect x="175" y="310" width="44" height="28" rx="6" fill="#92400e" stroke="#78350f" stroke-width="2"/>
          <circle cx="197" cy="324" r="6" fill="#fbbf24"/>`);
        break;
      case 'food':
        parts.push(`<rect x="168" y="322" width="50" height="8" rx="3" fill="#d97706"/>
          <circle cx="180" cy="316" r="6" fill="#78350f"/><circle cx="197" cy="314" r="6" fill="#92400e"/><circle cx="214" cy="316" r="6" fill="#78350f"/>`);
        break;
      case 'camel':
        parts.push(`<ellipse cx="210" cy="318" rx="30" ry="18" fill="#d4a574" stroke="#92400e" stroke-width="2"/>
          <circle cx="232" cy="302" r="10" fill="#d4a574" stroke="#92400e" stroke-width="1.5"/>`);
        break;
      default:
        break;
    }
  });
  return parts.join('');
}

function getMentionedName(scene, story) {
  if (typeof NAMES_99 === 'undefined' || !NAMES_99.length) return null;

  if (scene?.type === 'lesson' && story?.nameId) {
    return NAMES_99.find(n => n.id === story.nameId) || null;
  }

  const blob = [
    scene?.text,
    scene?.title,
    scene?.question,
    scene?.subtitle,
    ...(scene?.options || [])
  ].filter(Boolean).join(' ');

  if (!blob) return null;

  for (const n of NAMES_99) {
    if (n.transliteration && blob.includes(n.transliteration)) return n;
    if (n.arabic && blob.includes(n.arabic)) return n;
  }
  return null;
}

const NAME_GROUP_COLORS = {
  mercy: '#58cc02',
  power: '#a855f7',
  knowledge: '#1cb0f6',
  creation: '#2dd4bf',
  provision: '#ff9600',
  justice: '#6366f1',
  beauty: '#ec4899',
  protection: '#14b8a6',
  default: '#ce82ff'
};

function drawNameSparkles(color) {
  const pts = [[55, 75], [245, 88], [72, 145], [228, 130], [150, 55], [38, 200], [262, 195]];
  return pts.map(([x, y], i) =>
    `<path d="M ${x} ${y} l3 8 8 2-6 5 2 8-7-5-7 5 2-8-6-5 8-2 3-8z" fill="${i % 2 ? color : '#fde047'}" opacity="${0.55 + (i % 3) * 0.15}" class="name-sparkle name-sparkle--${i}"/>`
  ).join('');
}

function buildCuteNameOfAllahStage(name, scene, story, sceneIndex) {
  const accent = NAME_GROUP_COLORS[name.group] || story?.color || NAME_GROUP_COLORS.default;
  const bgKey = typeof resolveStoryBackdrop === 'function'
    ? resolveStoryBackdrop(scene, story, sceneIndex)
    : (typeof guessStoryIllustration === 'function' ? guessStoryIllustration(scene, story) : 'default');
  const gid = `nameGlow-${name.id}`;
  const arabic = name.arabic || '';
  const label = name.transliteration || '';
  const meaning = name.meaning || '';

  const svg = `
    <svg viewBox="0 0 ${STAGE_W} ${STAGE_H}" xmlns="http://www.w3.org/2000/svg" class="story-stage-svg story-stage-svg--name" preserveAspectRatio="xMidYMid meet">
      ${stageBackdrop(bgKey)}
      <defs>
        <radialGradient id="${gid}" cx="50%" cy="42%" r="55%">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.35"/>
          <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx="${STAGE_W / 2}" cy="175" rx="130" ry="120" fill="url(#${gid})"/>
      ${drawNameSparkles(accent)}
      <path d="M ${STAGE_W / 2} 68 L ${STAGE_W / 2 + 8} 88 L ${STAGE_W / 2 + 28} 88 L ${STAGE_W / 2 + 12} 100 L ${STAGE_W / 2 + 18} 120 L ${STAGE_W / 2} 108 L ${STAGE_W / 2 - 18} 120 L ${STAGE_W / 2 - 12} 100 L ${STAGE_W / 2 - 28} 88 L ${STAGE_W / 2 - 8} 88 Z" fill="#fde047" stroke="#f59e0b" stroke-width="2"/>
      <g class="name-card-glow">
        <rect x="32" y="118" width="236" height="188" rx="28" fill="#fff" stroke="${accent}" stroke-width="5" opacity=".96"/>
        <rect x="44" y="130" width="212" height="164" rx="22" fill="${accent}" opacity=".08"/>
        <path d="M 52 148 Q 150 118 248 148" fill="none" stroke="${accent}" stroke-width="3" stroke-linecap="round" opacity=".45"/>
        <path d="M 52 276 Q 150 306 248 276" fill="none" stroke="${accent}" stroke-width="3" stroke-linecap="round" opacity=".45"/>
        <text x="${STAGE_W / 2}" y="210" text-anchor="middle" font-size="46" font-weight="700" fill="${accent}" font-family="Georgia, 'Traditional Arabic', serif" direction="rtl">${arabic}</text>
        <text x="${STAGE_W / 2}" y="248" text-anchor="middle" font-size="22" font-weight="800" fill="#4c1d95" font-family="Nunito, sans-serif">${label}</text>
        <rect x="62" y="262" width="176" height="36" rx="18" fill="${accent}" opacity=".18" stroke="${accent}" stroke-width="2"/>
        <text x="${STAGE_W / 2}" y="286" text-anchor="middle" font-size="14" font-weight="800" fill="#334155" font-family="Nunito, sans-serif">${meaning}</text>
      </g>
      <circle cx="68" cy="318" r="14" fill="none" stroke="${accent}" stroke-width="2.5" opacity=".5"/>
      <circle cx="68" cy="318" r="9" fill="${accent}" opacity=".2"/>
      <circle cx="232" cy="318" r="14" fill="none" stroke="${accent}" stroke-width="2.5" opacity=".5"/>
      <circle cx="232" cy="318" r="9" fill="${accent}" opacity=".2"/>
      <path d="M 150 328 c-10 0-18 8-18 18 h36 c0-10-8-18-18-18z" fill="${accent}" opacity=".25"/>
      <circle cx="150" cy="324" r="5" fill="#fde047"/>
    </svg>`;

  return `<div class="story-character-stage story-character-stage--tall story-character-stage--name-of-allah story-character-stage--${bgKey}" data-name="${label}" aria-hidden="true">${svg}</div>`;
}

function buildStoryCharacterStage(scene, story, sceneIndex) {
  const mentionedName = getMentionedName(scene, story);
  if (mentionedName) {
    return buildCuteNameOfAllahStage(mentionedName, scene, story, sceneIndex);
  }

  const pose = guessScenePose(scene);
  const cast = getStageCast(scene, story);
  const bgKey = typeof resolveStoryBackdrop === 'function'
    ? resolveStoryBackdrop(scene, story, sceneIndex ?? 0)
    : (typeof guessStoryIllustration === 'function' ? guessStoryIllustration(scene, story) : 'default');

  const count = cast.length;
  const positions = count === 1 ? [STAGE_W / 2]
    : count === 2 ? [STAGE_W * 0.32, STAGE_W * 0.68]
    : [STAGE_W * 0.22, STAGE_W / 2, STAGE_W * 0.78];
  const scales = count === 1 ? [1.35]
    : count === 2 ? [1.18, 1.18]
    : [1.05, 1.2, 1.05];

  const actors = cast.map((name, i) => {
    const charPose = scene.type === 'dialogue' ? pose : (i === 1 && count > 1 ? 'talk' : pose);
    return drawCharacter(name, charPose, positions[i], STAGE_GROUND, scales[i]);
  }).join('');

  const props = drawSceneProps(scene, story) || (
    pose === 'eat'
      ? `<rect x="118" y="268" width="64" height="10" rx="4" fill="#d97706" stroke="#92400e" stroke-width="1.5"/><circle cx="132" cy="262" r="7" fill="#78350f"/><circle cx="150" cy="258" r="7" fill="#92400e"/><circle cx="168" cy="262" r="7" fill="#78350f"/>`
      : pose === 'pray' || pose === 'dua'
        ? `<ellipse cx="${STAGE_W / 2}" cy="80" rx="36" ry="14" fill="#fef08a" opacity=".4"/>`
        : bgKey === 'masjid'
          ? `<path d="M220 250 Q150 190 80 250" fill="#14b8a6" opacity=".5"/>`
          : ''
  );

  const svg = `
    <svg viewBox="0 0 ${STAGE_W} ${STAGE_H}" xmlns="http://www.w3.org/2000/svg" class="story-stage-svg" preserveAspectRatio="xMidYMid meet">
      ${stageBackdrop(bgKey)}
      ${props}
      ${actors}
    </svg>`;

  return `<div class="story-character-stage story-character-stage--tall story-character-stage--${pose} story-character-stage--${bgKey}" aria-hidden="true">${svg}</div>`;
}

if (typeof window !== 'undefined') {
  window.buildStoryCharacterStage = buildStoryCharacterStage;
  window.buildCuteNameOfAllahStage = buildCuteNameOfAllahStage;
  window.getMentionedName = getMentionedName;
  window.guessScenePose = guessScenePose;
}
