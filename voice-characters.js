/* ===== Expressive character voices for story read-aloud ===== */

const CHARACTER_VOICE_PROFILES = {
  amina:    { role: 'childFemale', pitch: 1.38, rate: 1.04, volume: 1,    express: 'cheerful',   mood: 'child' },
  yusuf:    { role: 'childMale',   pitch: 1.44, rate: 1.08, volume: 1,    express: 'playful',    mood: 'childExcited' },
  omar:     { role: 'childMale',   pitch: 1.34, rate: 1.02, volume: 1,    express: 'energetic',  mood: 'child' },
  fatima:   { role: 'childFemale', pitch: 1.3,  rate: 0.97, volume: 1,    express: 'thoughtful', mood: 'child' },
  anas:     { role: 'childMale',   pitch: 1.42, rate: 1.03, volume: 1,    express: 'sweet',      mood: 'child' },
  sara:     { role: 'childFemale', pitch: 1.36, rate: 1.01, volume: 1,    express: 'cheerful',   mood: 'child' },
  ali:      { role: 'childMale',   pitch: 1.32, rate: 1.0,  volume: 1,    express: 'brave',      mood: 'child' },
  mama:     { role: 'adultFemale', pitch: 1.04, rate: 0.87, volume: 1,    express: 'warm',       mood: 'adult' },
  baba:     { role: 'adultMale',   pitch: 0.9,  rate: 0.85, volume: 1,    express: 'calm',       mood: 'adult' },
  nana:     { role: 'elderFemale', pitch: 0.96, rate: 0.82, volume: 0.98, express: 'gentle',     mood: 'adult' },
  nani:     { role: 'elderFemale', pitch: 0.96, rate: 0.82, volume: 0.98, express: 'gentle',     mood: 'adult' },
  teacher:  { role: 'adultFemale', pitch: 0.98, rate: 0.9,  volume: 1,    express: 'kind',       mood: 'adult' },
  prophet:  { role: 'prophet',     pitch: 0.82, rate: 0.76, volume: 1,    express: 'reverent',   mood: 'narratorSlow' },
  yunus:    { role: 'prophet',     pitch: 0.84, rate: 0.78, volume: 1,    express: 'reverent',   mood: 'narratorSlow' },
  friend:   { role: 'teenMale',    pitch: 1.12, rate: 0.96, volume: 0.98, express: 'shy',        mood: 'child' },
  stranger: { role: 'adultMale',   pitch: 0.94, rate: 0.9,  volume: 1,    express: 'friendly',   mood: 'adult' },
  narrator: { role: 'narrator',    pitch: 1.08, rate: 0.9,  volume: 1,    express: 'storyteller', mood: 'narrator' }
};

const CHARACTER_NAME_ALIASES = [
  ['prophet muhammad', 'prophet'],
  ['prophet ﷺ', 'prophet'],
  ['prophet', 'prophet'],
  ['rasulullah', 'prophet'],
  ['ya rasulullah', 'prophet'],
  ['mother', 'mama'],
  ['mum', 'mama'],
  ['mom', 'mama'],
  ['ummi', 'mama'],
  ['father', 'baba'],
  ['dad', 'baba'],
  ['abbi', 'baba'],
  ['classmate', 'friend'],
  ['new friend', 'friend'],
  ['neighbor', 'stranger'],
  ['imam', 'teacher']
];

const VOICE_ROLE_PICK = {
  narrator:    { prefer: /samantha|karen|zira|victoria|fiona|moira|kate|susan|serena|tessa|hazel|sophie|google.*english.*female|microsoft.*aria|jenny|sonia/i, avoid: /male|daniel|alex|fred|bruce|ralph|david|james|mark|aaron|guy/i },
  childFemale: { prefer: /zira|samantha|karen|victoria|allison|ava|nicky|sophie|kate|serena|flo|susan|google.*english.*female/i, avoid: /male|daniel|alex|fred|grandpa|bruce|david|james/i },
  childMale:   { prefer: /tom|junior|ralph|reed|rocko|eddy|aaron|guy|daniel|alex|google.*english.*male/i, avoid: /female|samantha|karen|zira|victoria|fiona|moira/i },
  teenMale:    { prefer: /tom|daniel|alex|aaron|guy|james|david|google.*english.*male/i, avoid: /female|samantha|karen|grandpa/i },
  adultFemale: { prefer: /samantha|karen|zira|victoria|fiona|moira|kate|susan|serena|tessa|hazel|sonia|google.*english.*female/i, avoid: /male|daniel|alex|fred|bruce|ralph|david|james/i },
  adultMale:   { prefer: /daniel|alex|fred|tom|bruce|ralph|david|james|mark|aaron|guy|google.*english.*male/i, avoid: /female|samantha|karen|zira|victoria|fiona/i },
  elderFemale: { prefer: /karen|victoria|susan|martha|moira|serena|grandma|flo/i, avoid: /male|daniel|alex|fred|tom/i },
  prophet:     { prefer: /daniel|alex|james|david|fred|bruce|ralph|google.*english.*male|microsoft.*guy/i, avoid: /female|samantha|karen|zira|junior|child|kid/i }
};

const EXPRESSION_LEADS = {
  cheerful:   ['Yay!', 'Oh!', 'Hehe,'],
  playful:    ['Hehe!', 'Ooh!', 'Yay!'],
  energetic:  ['Wow!', 'Whoa!', 'Oh boy!'],
  thoughtful: ['Hmm,', 'Well,'],
  sweet:      ['Oh!', ''],
  brave:      ['', ''],
  warm:       ['', 'My dear,'],
  calm:       ['', ''],
  gentle:     ['', ''],
  kind:       ['', ''],
  reverent:   ['', ''],
  shy:        ['Um,', 'Oh,'],
  friendly:   ['', ''],
  storyteller:['', '']
};

const _roleVoiceCache = new Map();

function normalizeCharacterKey(name) {
  return String(name || '')
    .toLowerCase()
    .replace(/[ﷺ]/g, '')
    .replace(/\(as\)|\(ra\)|\(swt\)/gi, '')
    .replace(/[^a-z0-9\s'-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function resolveCharacterId(character, scene) {
  let key = normalizeCharacterKey(character);
  if (!key && scene?.text) {
    const t = scene.text.toLowerCase();
    if (/habibi|habibti/.test(t)) return 'mama';
  }
  if (!key) return null;

  for (const [alias, id] of CHARACTER_NAME_ALIASES) {
    if (key === alias || key.includes(alias)) return id;
  }
  for (const id of Object.keys(CHARACTER_VOICE_PROFILES)) {
    if (id === 'narrator') continue;
    if (key === id || key.startsWith(id + ' ') || key.includes(' ' + id)) return id;
  }
  if (/boy|girl|kid|child|little/.test(key)) return /girl|sister/.test(key) ? 'amina' : 'omar';
  if (/uncle|aunt|grand/.test(key)) return /aunt|nani|nana/.test(key) ? 'nana' : 'baba';
  return null;
}

function resolveCharacterProfile(character, scene) {
  const id = resolveCharacterId(character, scene);
  if (id && CHARACTER_VOICE_PROFILES[id]) {
    return { ...CHARACTER_VOICE_PROFILES[id], characterId: id };
  }
  return null;
}

function resolveSceneVoiceProfile(scene) {
  if (!scene) return { ...CHARACTER_VOICE_PROFILES.narrator, characterId: 'narrator' };

  if (scene.type === 'dialogue') {
    const profile = resolveCharacterProfile(scene.character, scene);
    if (profile) {
      const text = scene.text || '';
      const excited = /!|wow|yay|look|amazing|masha/i.test(text);
      if (excited && /child/i.test(profile.role)) {
        return { ...profile, rate: Math.min(profile.rate + 0.04, 1.12), pitch: Math.min(profile.pitch + 0.04, 1.5), mood: 'childExcited' };
      }
      return profile;
    }
    const name = normalizeCharacterKey(scene.character);
    const isChild = /yusuf|omar|amina|fatima|anas|boy|girl|kid|friend/.test(name)
      || /little|brother|sister/.test(scene.text || '');
    return isChild
      ? { ...CHARACTER_VOICE_PROFILES.omar, characterId: 'omar' }
      : { ...CHARACTER_VOICE_PROFILES.mama, characterId: 'mama' };
  }

  if (scene.type === 'title') {
    return { ...CHARACTER_VOICE_PROFILES.narrator, pitch: 1.12, rate: 0.84, express: 'storyteller', mood: 'title' };
  }
  if (scene.type === 'lesson') {
    return { ...CHARACTER_VOICE_PROFILES.narrator, pitch: 1.1, rate: 0.84, express: 'warm', mood: 'lesson' };
  }
  if (scene.type === 'question') {
    return { ...CHARACTER_VOICE_PROFILES.narrator, pitch: 1.14, rate: 0.92, express: 'playful', mood: 'question' };
  }

  const text = scene.text || '';
  if (/prophet|allah|rahmaan|dua|whale|suddenly|forgiveness/i.test(text)) {
    return { ...CHARACTER_VOICE_PROFILES.narrator, rate: 0.84, pitch: 1.04, express: 'storyteller', mood: 'narratorSlow' };
  }
  if (/!|masha|beautiful|amazing|happy|laugh/i.test(text)) {
    return { ...CHARACTER_VOICE_PROFILES.narrator, pitch: 1.12, rate: 0.94, express: 'cheerful', mood: 'excited' };
  }
  return { ...CHARACTER_VOICE_PROFILES.narrator, characterId: 'narrator' };
}

function scoreVoiceForRole(voice, rolePick) {
  const n = voice.name.toLowerCase();
  let score = 0;
  if (rolePick.prefer && rolePick.prefer.test(n)) score += 24;
  if (rolePick.avoid && rolePick.avoid.test(n)) score -= 28;
  if (/premium|enhanced|natural|neural|siri/i.test(n)) score += 10;
  if (voice.localService) score += 3;
  if (/compact|espeak|robot|cellos|whisper|bad news|bells|boing|junior|organ|zarvox|trinoids|bahh|bubbles|deranged|hysterical|princess|ralph/i.test(n)) score -= 30;
  return score;
}

function pickVoiceForRole(voices, role, langId) {
  const cacheKey = `${langId || 'en'}:${role}`;
  if (_roleVoiceCache.has(cacheKey)) {
    const cached = _roleVoiceCache.get(cacheKey);
    if (voices.some(v => v.name === cached?.name)) return cached;
  }

  const lang = langId || 'en';
  const meta = typeof I18n !== 'undefined' ? I18n.getLanguageMeta(lang) : { speechLang: 'en-US' };
  const prefix = meta.speechLang.split('-')[0].toLowerCase();

  const langPool = voices.filter((v) => {
    const code = (v.lang || '').toLowerCase().replace('_', '-');
    return code.startsWith(prefix);
  });
  const pool = langPool.length
    ? langPool
    : voices.filter(v => (v.lang || '').toLowerCase().startsWith('en'));
  if (!pool.length) return voices[0] || null;

  const rolePick = VOICE_ROLE_PICK[role] || VOICE_ROLE_PICK.narrator;
  const picked = [...pool].sort((a, b) => scoreVoiceForRole(b, rolePick) - scoreVoiceForRole(a, rolePick))[0];
  if (picked) _roleVoiceCache.set(cacheKey, picked);
  return picked;
}

function pickLeadForExpression(express, text) {
  const leads = EXPRESSION_LEADS[express] || EXPRESSION_LEADS.storyteller;
  if (!leads.length || !text) return '';
  if (/^(oh|wow|yay|um|hmm|hehe|whoa)/i.test(text.trim())) return '';
  if (text.length < 18) return leads[0] || '';
  if (/!/.test(text) && Math.random() < 0.45) return leads[Math.min(1, leads.length - 1)] || leads[0];
  return '';
}

function enhanceExpressiveSpeech(text, profile) {
  if (!text) return '';
  let t = text.trim();
  const express = profile?.express || 'storyteller';

  const lead = pickLeadForExpression(express, t);
  if (lead) t = `${lead} ${t.charAt(0).toLowerCase()}${t.slice(1)}`;

  if (express === 'reverent') {
    t = t.replace(/\b(my dear|habibi|habibti|khayran|ya rasoolullah)\b/gi, ', $1,');
  }
  if (express === 'shy') {
    t = t.replace(/^(\w)/, ', $1');
  }
  if (express === 'warm' && /\b(wait|listen|remember|habibi)\b/i.test(t)) {
    t = t.replace(/\b(wait|listen|remember)\b/i, (m) => `${m},`);
  }
  if (express === 'playful' || express === 'cheerful' || express === 'energetic') {
    t = t.replace(/\b(look|wow|yay)\b/gi, (m) => `${m}!`);
  }
  if (express === 'storyteller' && /long ago|one day|suddenly|then,/i.test(t)) {
    t = t.replace(/\b(Long ago|One day|Suddenly)\b/gi, (m) => `... ${m}`);
  }

  t = t
    .replace(/\s*!\s*/g, '! ')
    .replace(/\?+/g, '?')
    .replace(/\s{2,}/g, ' ')
    .trim();

  return t;
}

function getSpeechPauseMs(profile) {
  const role = profile?.role || 'narrator';
  const express = profile?.express || '';
  if (role === 'prophet' || express === 'reverent') return 460;
  if (express === 'thoughtful' || express === 'gentle') return 400;
  if (express === 'playful' || express === 'energetic' || express === 'cheerful') return 220;
  if (profile?.mood === 'childExcited') return 200;
  return 300;
}

if (typeof window !== 'undefined') {
  window.resolveCharacterProfile = resolveCharacterProfile;
  window.resolveSceneVoiceProfile = resolveSceneVoiceProfile;
  window.pickVoiceForRole = pickVoiceForRole;
  window.enhanceExpressiveSpeech = enhanceExpressiveSpeech;
  window.getSpeechPauseMs = getSpeechPauseMs;
}
