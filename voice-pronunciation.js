/* ===== Speech pronunciation — kid-friendly read-aloud with Arabic accent ===== */

const ISLAMIC_PRONUNCIATIONS = [
  ['Assalamu o Alaikum', 'Assalaamu alaykum'],
  ['Assalam o Alaikum', 'Assalaamu alaykum'],
  ['Assalamu Alaikum', 'Assalaamu alaykum'],
  ['Assalamu alaikum', 'Assalaamu alaykum'],
  ['As-salamu alaykum', 'Assalaamu alaykum'],
  ['Wa alaikum assalam', 'Wa alaykum assalaam'],
  ['Wa alaikum salam', 'Wa alaykum salaam'],
  ['Bismillah', 'Bismillah'],
  ['Bismillahir Rahmanir Raheem', 'Bismillahir Rahmaanir Raheem'],
  ['Alhamdulillah', 'Alhamdulillah'],
  ['Alhamdu lillah', 'Alhamdulillah'],
  ['SubhanAllah', 'Subhaanallah'],
  ['Subhan Allah', 'Subhaanallah'],
  ['MashaAllah', 'Mashaa Allah'],
  ['Masha Allah', 'Mashaa Allah'],
  ['InshaAllah', 'Inshaa Allah'],
  ['In sha Allah', 'Inshaa Allah'],
  ['JazakAllah khair', 'Jazakallahu khayran'],
  ['Jazak Allah khair', 'Jazakallahu khayran'],
  ['JazakAllah', 'Jazakallah'],
  ['Astaghfirullah', 'Astaghfirullah'],
  ['La ilaha illallah', 'Laa ilaaha illallaah'],
  ['Allahu Akbar', 'Allaahu Akbar'],
  ['Allah', 'Allaah'],
  ['Salam', 'Salaam'],
  ['sunnah', 'sunnah'],
  ['Sunnah', 'Sunnah'],
  ['dua', 'doo-aa'],
  ['Dua', 'Doo-aa'],
  ['masjid', 'masjid'],
  ['Masjid', 'Masjid'],
  ['salah', 'salaah'],
  ['Salah', 'Salaah'],
  ['rakahs', 'rakaahs'],
  ['rakah', 'rakaah'],
  ['rak\'ahs', 'rakaahs'],
  ['rak\'ah', 'rakaah'],
  ['wudu', 'wudoo'],
  ['Wudu', 'Wudoo'],
  ['maghrib', 'maghrib'],
  ['Maghrib', 'Maghrib'],
  ['fajr', 'fajr'],
  ['isha', 'ishaa'],
  ['Isha', 'Ishaa'],
  ['Quran', 'Qur-aan'],
  ['Qur\'an', 'Qur-aan'],
  ['habibi', 'habeebi'],
  ['Habibi', 'Habeebi'],
  ['habibti', 'habibti'],
  ['Habibti', 'Habibti'],
  ['amanah', 'amaanah'],
  ['Amanah', 'Amaanah'],
  ['barakah', 'barakah'],
  ['Barakah', 'Barakah'],
  ['Ummah', 'Ummah'],
  ['ummah', 'ummah'],
  ['Muslims', 'Muslims'],
  ['Muslim', 'Muslim'],
  ['Rasulullah', 'Rasoolullah'],
  ['Ya Rasulullah', 'Ya Rasoolullah'],
  ['Muhammad', 'Muhammad'],
  ['Yunus', 'Yoonus'],
  ['Sulaiman', 'Sulaymaan'],
  ['Ibrahim', 'Ibraaheem'],
  ['Ismail', 'Ismaa-eel'],
  ['Yusuf', 'Yoosuf'],
  ['Musa', 'Moosa'],
  ['Isa', 'Eesa'],
  ['Nuh', 'Nooh'],
  ['Adam', 'Aadam'],
  ['Hawwa', 'Hawwaa'],
  ['Khadija', 'Khadijah'],
  ['Aisha', 'Aa-ishah'],
  ['Fatima', 'Faatimah'],
  ['Ali', 'Alee'],
  ['Omar', 'Umar'],
  ['Uthman', 'Uthmaan'],
  ['Abu Bakr', 'Abu Bakr'],
  ['Khidr', 'Khidr'],
  ['Jibreel', 'Jibreel'],
  ['Makkah', 'Makkah'],
  ['Madinah', 'Madinah'],
  ['Kaaba', 'Kaabah'],
  ['Ka\'bah', 'Kaabah'],
  ['Hajj', 'Hajj'],
  ['Umrah', 'Umrah'],
  ['Ramadan', 'Ramadaan'],
  ['Eid', 'Eed'],
  ['Laylatul Qadr', 'Laylatul Qadr'],
  ['Taqwa', 'Taqwaa'],
  ['taqwa', 'taqwaa'],
  ['iman', 'eemaan'],
  ['Iman', 'Eemaan'],
  ['shahada', 'shahaadah'],
  ['Shahada', 'Shahaadah'],
  ['zakat', 'zakaat'],
  ['Zakat', 'Zakaat'],
  ['sawm', 'sawm'],
  ['halal', 'halaal'],
  ['Halal', 'Halaal'],
  ['haram', 'haraam'],
  ['Haram', 'Haraam'],
  ['inshallah', 'inshaa Allah'],
  ['mashallah', 'mashaa Allah'],
  ['subhanallah', 'subhaanallah'],
  ['alhamdulillah', 'alhamdulillah']
];

function phoneticizeAllahName(transliteration) {
  if (!transliteration) return transliteration;
  let t = transliteration.trim();
  const fixes = {
    'Ar-Rahman': 'Ar-Rahmaan',
    'Ar-Raheem': 'Ar-Raheem',
    'Al-Malik': 'Al-Maaleek',
    'Al-Quddus': 'Al-Quddoos',
    'As-Salam': 'As-Salaam',
    'Al-Mu\'min': 'Al-Moo-min',
    'Al-Muhaymin': 'Al-Muhaymin',
    'Al-Aziz': 'Al-Azeez',
    'Al-Jabbar': 'Al-Jabbaar',
    'Al-Mutakabbir': 'Al-Mutakabbir',
    'Al-Khaliq': 'Al-Khaaliq',
    'Al-Bari': 'Al-Baari',
    'Al-Musawwir': 'Al-Musawwir',
    'Al-Ghaffar': 'Al-Ghaffaar',
    'Al-Qahhar': 'Al-Qahhaar',
    'Al-Wahhab': 'Al-Wahhaab',
    'Al-Razzaq': 'Ar-Razzaaq',
    'Al-Fattah': 'Al-Fattaah',
    'Al-Alim': 'Al-Aleem',
    'Al-Hakim': 'Al-Hakeem',
    'Al-Latif': 'Al-Lateef',
    'Al-Khabir': 'Al-Khabeer',
    'Al-Halim': 'Al-Haleem',
    'Al-Azim': 'Al-Azeem',
    'Al-Ghafur': 'Al-Ghafoor',
    'Al-Shakur': 'Ash-Shakoor',
    'Al-Ali': 'Al-Aliyy',
    'Al-Kabir': 'Al-Kabeer',
    'Al-Hafiz': 'Al-Hafeez',
    'Al-Muqit': 'Al-Muqeet',
    'Al-Hasib': 'Al-Haseeb',
    'Al-Jalil': 'Al-Jaleel',
    'Al-Karim': 'Al-Kareem',
    'Al-Raqib': 'Ar-Raqeeb',
    'Al-Mujib': 'Al-Mujeeb',
    'Al-Wasi': 'Al-Waasi',
    'Al-Hakam': 'Al-Hakam',
    'Al-Wadud': 'Al-Wadood',
    'Al-Majid': 'Al-Majeed',
    'Al-Ba\'ith': 'Al-Baa-ith',
    'Al-Shahid': 'Ash-Shaheed',
    'Al-Haqq': 'Al-Haqq',
    'Al-Wakil': 'Al-Wakeel',
    'Al-Qawi': 'Al-Qawiyy',
    'Al-Matin': 'Al-Mateen',
    'Al-Wali': 'Al-Waliyy',
    'Al-Hamid': 'Al-Hameed',
    'Al-Muhsi': 'Al-Muhsi',
    'Al-Mubdi': 'Al-Mubdi',
    'Al-Mu\'id': 'Al-Moo-id',
    'Al-Muhyi': 'Al-Muhyi',
    'Al-Mumit': 'Al-Mumeet',
    'Al-Hayy': 'Al-Hayy',
    'Al-Qayyum': 'Al-Qayyoom',
    'Al-Wajid': 'Al-Waajid',
    'Al-Majid': 'Al-Majeed',
    'Al-Wahid': 'Al-Waahid',
    'Al-Ahad': 'Al-Ahad',
    'Al-Samad': 'As-Samad',
    'Al-Qadir': 'Al-Qaadir',
    'Al-Muqtadir': 'Al-Muqtadir',
    'Al-Muqaddim': 'Al-Muqaddim',
    'Al-Mu\'akhkhir': 'Al-Mu-akhkhir',
    'Al-Awwal': 'Al-Awwal',
    'Al-Akhir': 'Al-Aakhir',
    'Al-Zahir': 'Az-Zaahir',
    'Al-Batin': 'Al-Baatin',
    'Al-Wali': 'Al-Waliyy',
    'Al-Muta\'ali': 'Al-Mutaa-ali',
    'Al-Barr': 'Al-Barr',
    'Al-Tawwab': 'At-Tawwaab',
    'Al-Muntaqim': 'Al-Muntaqim',
    'Al-Afu': 'Al-Afuww',
    'Al-Ra\'uf': 'Ar-Ra-oof',
    'Malik al-Mulk': 'Maalik al-Mulk',
    'Dhul-Jalali wal-Ikram': 'Dhul-Jalaali wal-Ikraam',
    'Al-Muqsit': 'Al-Muqsit',
    'Al-Jami': 'Al-Jaami',
    'Al-Ghani': 'Al-Ghaniyy',
    'Al-Mughni': 'Al-Mughni',
    'Al-Mani': 'Al-Maani',
    'Al-Darr': 'Ad-Daarr',
    'Al-Nafi': 'An-Naafi',
    'Al-Nur': 'An-Noor',
    'Al-Hadi': 'Al-Haadi',
    'Al-Badi': 'Al-Badee',
    'Al-Baqi': 'Al-Baaqi',
    'Al-Warith': 'Al-Waarith',
    'Al-Rashid': 'Ar-Rasheed',
    'Al-Sabur': 'As-Saboor'
  };
  if (fixes[t]) return fixes[t];
  return t
    .replace(/Al-([A-Za-z])/g, (_, c) => `Al-${c}`)
    .replace(/Ar-([A-Za-z])/g, (_, c) => `Ar-${c}`)
    .replace(/ee/g, 'ee')
    .replace(/oo/g, 'oo');
}

function buildNamePronunciationMap() {
  const map = new Map();
  if (typeof NAMES_99 !== 'undefined') {
    NAMES_99.forEach((n) => {
      if (n.transliteration) {
        map.set(n.transliteration, phoneticizeAllahName(n.transliteration));
      }
    });
  }
  return map;
}

let _namePronMap = null;
function getNamePronunciationMap() {
  if (!_namePronMap) _namePronMap = buildNamePronunciationMap();
  return _namePronMap;
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function applyPhraseMap(text, entries) {
  let out = text;
  const sorted = [...entries].sort((a, b) => b[0].length - a[0].length);
  for (const [from, to] of sorted) {
    out = out.replace(new RegExp(`(?<![A-Za-z])${escapeRegExp(from)}(?![A-Za-z])`, 'gi'), (m) => {
      if (m === m.toUpperCase()) return to.toUpperCase();
      if (m[0] === m[0].toUpperCase()) return to.charAt(0).toUpperCase() + to.slice(1);
      return to;
    });
  }
  return out;
}

function stripArabicScript(text) {
  return text.replace(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]+/g, '').replace(/\(\s*\)/g, '');
}

function tidySpeechPunctuation(text) {
  return text
    .replace(/,\s*([.!?])/g, '$1')
    .replace(/([.!?])\s*,/g, '$1')
    .replace(/^\s*,\s*/, '')
    .replace(/\s+,/g, ',')
    .replace(/,\s*,/g, ', ')
    .replace(/\s{2,}/g, ' ')
    .replace(/\.\s+([a-z])/g, (_, c) => `. ${c.toUpperCase()}`)
    .trim();
}

function addNaturalPauses(text) {
  const guarded = [];
  let t = text;

  const shield = (phrase) => {
    const id = `__G${guarded.length}__`;
    guarded.push([id, phrase]);
    return id;
  };

  const guardList = [
    'Mashaa Allah', 'Subhaanallah', 'Inshaa Allah', 'Alhamdulillah',
    'Jazakallahu khayran', 'Bismillah', 'Assalaamu alaykum', 'Wa alaykum assalaam',
    'Laa ilaaha illallaah', 'Allaahu Akbar', 'Astaghfirullah', 'Bismillahir Rahmaanir Raheem'
  ];

  guardList.sort((a, b) => b.length - a.length).forEach((phrase) => {
    t = t.replace(new RegExp(escapeRegExp(phrase), 'gi'), () => shield(phrase));
  });

  const pauseBefore = [
    'Assalaamu alaykum', 'Wa alaykum assalaam', 'Bismillah', 'Alhamdulillah',
    'Subhaanallah', 'Mashaa Allah', 'Inshaa Allah', 'Jazakallahu khayran'
  ];
  pauseBefore.forEach((phrase) => {
    t = t.replace(new RegExp(`\\b(${escapeRegExp(phrase)})\\b`, 'gi'), ', $1');
  });

  t = t.replace(/\b(Allaah)\b/gi, (match, _p, offset, whole) => {
    const before = whole.slice(Math.max(0, offset - 10), offset).toLowerCase();
    if (/mashaa\s*$|subhaan|inshaa\s*$|jazakallahu\s*$|alhamdu|illaah$/.test(before)) return match;
    return `, ${match}`;
  });

  guarded.forEach(([id, phrase]) => { t = t.split(id).join(phrase); });
  return tidySpeechPunctuation(t);
}

function prepareSpeechText(text) {
  if (!text) return '';
  let t = stripArabicScript(String(text));
  t = applyPhraseMap(t, ISLAMIC_PRONUNCIATIONS);
  const nameMap = getNamePronunciationMap();
  const nameEntries = [...nameMap.entries()].sort((a, b) => b[0].length - a[0].length);
  t = applyPhraseMap(t, nameEntries);
  t = t
    .replace(/ﷺ/g, ', peace be upon him,')
    .replace(/\(AS\)/gi, ', peace be upon him,')
    .replace(/\(RA\)/gi, ', may Allah be pleased with them,')
    .replace(/\(SWT\)/gi, ', the Exalted,')
    .replace(/\s*—\s*/g, '. ')
    .replace(/\.\.\./g, '. ')
    .replace(/\s+/g, ' ')
  t = addNaturalPauses(t);
  return t.trim();
}

function buildSceneSpeakText(scene, story) {
  if (scene?.speak) return prepareSpeechText(scene.speak);

  if (scene?.type === 'title') {
    return prepareSpeechText(`${scene.title}. ${scene.subtitle || ''}`.trim());
  }

  if (scene?.type === 'dialogue') {
    return prepareSpeechText(scene.text || '');
  }

  if (scene?.type === 'lesson') {
    const lead = scene.title ? `${scene.title}. ` : '';
    return prepareSpeechText(`${lead}${scene.text || ''}`);
  }

  if (scene?.type === 'question') {
    return prepareSpeechText(scene.question || '');
  }

  return prepareSpeechText(scene?.text || '');
}

if (typeof window !== 'undefined') {
  window.prepareSpeechText = prepareSpeechText;
  window.buildSceneSpeakText = buildSceneSpeakText;
  window.phoneticizeAllahName = phoneticizeAllahName;
}
