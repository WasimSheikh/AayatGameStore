#!/usr/bin/env node
/**
 * Generates i18n-extended-langs.js for languages not in base locale packs.
 * Resumes from scripts/.cache-{lang}.json when present.
 * Run: node scripts/generate-extended-langs.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');

const NEW_LANGS = [
  { id: 'es', speechLang: 'es-ES', flag: '🇪🇸', label: 'Spanish', nativeLabel: 'Español', dir: 'ltr' },
  { id: 'de', speechLang: 'de-DE', flag: '🇩🇪', label: 'German', nativeLabel: 'Deutsch', dir: 'ltr' },
  { id: 'hi', speechLang: 'hi-IN', flag: '🇮🇳', label: 'Hindi', nativeLabel: 'हिन्दी', dir: 'ltr' },
  { id: 'bn', speechLang: 'bn-BD', flag: '🇧🇩', label: 'Bengali', nativeLabel: 'বাংলা', dir: 'ltr' },
  { id: 'fa', speechLang: 'fa-IR', flag: '🇮🇷', label: 'Persian', nativeLabel: 'فارسی', dir: 'rtl' },
  { id: 'ps', speechLang: 'ps-AF', flag: '🇦🇫', label: 'Pashto', nativeLabel: 'پښتو', dir: 'rtl' },
  { id: 'sw', speechLang: 'sw-KE', flag: '🇰🇪', label: 'Swahili', nativeLabel: 'Kiswahili', dir: 'ltr' },
  { id: 'ru', speechLang: 'ru-RU', flag: '🇷🇺', label: 'Russian', nativeLabel: 'Русский', dir: 'ltr' },
  { id: 'pt', speechLang: 'pt-BR', flag: '🇧🇷', label: 'Portuguese', nativeLabel: 'Português', dir: 'ltr' },
  { id: 'nl', speechLang: 'nl-NL', flag: '🇳🇱', label: 'Dutch', nativeLabel: 'Nederlands', dir: 'ltr' },
  { id: 'so', speechLang: 'so-SO', flag: '🇸🇴', label: 'Somali', nativeLabel: 'Soomaali', dir: 'ltr' },
  { id: 'ha', speechLang: 'ha-NG', flag: '🇳🇬', label: 'Hausa', nativeLabel: 'Hausa', dir: 'ltr' }
];

const cache = new Map();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function evalBlock(code, varName) {
  const re = new RegExp(`const ${varName} = (\\{[\\s\\S]*?\\n\\});`);
  const match = code.match(re);
  if (!match) throw new Error(`Could not parse ${varName}`);
  // eslint-disable-next-line no-eval
  return eval(`(${match[1]})`);
}

async function translateText(text, targetLang) {
  if (!text || typeof text !== 'string') return text;
  const trimmed = text.trim();
  if (!trimmed) return text;
  const key = `${targetLang}::${trimmed}`;
  if (cache.has(key)) return cache.get(key);

  const placeholders = [];
  let work = trimmed.replace(/\{(\w+)\}/g, (_, k) => {
    const token = `__PH${placeholders.length}__`;
    placeholders.push(`{${k}}`);
    return token;
  });

  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(work.slice(0, 450))}&langpair=en|${targetLang}`;
    const res = await fetch(url);
    const data = await res.json();
    if (data?.responseStatus === 429) {
      await sleep(3000);
      return translateText(text, targetLang);
    }
    let out = data?.responseData?.translatedText || work;
    placeholders.forEach((ph, i) => {
      out = out.replace(new RegExp(`__PH${i}__`, 'g'), ph);
      out = out.replace(new RegExp(`__PH ${i}__`, 'g'), ph);
    });
    cache.set(key, out);
    await sleep(280);
    return out;
  } catch {
    cache.set(key, trimmed);
    return trimmed;
  }
}

async function translateDeep(value, lang, onProgress) {
  if (typeof value === 'string') {
    onProgress?.();
    return translateText(value, lang);
  }
  if (Array.isArray(value)) {
    const out = [];
    for (const item of value) out.push(await translateDeep(item, lang, onProgress));
    return out;
  }
  if (value && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = await translateDeep(v, lang, onProgress);
    }
    return out;
  }
  return value;
}

function loadEnglishSources() {
  const locales = evalBlock(fs.readFileSync(path.join(ROOT, 'i18n-locales.js'), 'utf8'), 'LOCALE_PACKS');
  const uiExtra = evalBlock(fs.readFileSync(path.join(ROOT, 'i18n-ui-extra.js'), 'utf8'), 'UI_EXTRA');
  const placeExtra = evalBlock(fs.readFileSync(path.join(ROOT, 'i18n-places-extra.js'), 'utf8'), 'PLACE_EXTRA');
  const lessons = evalBlock(fs.readFileSync(path.join(ROOT, 'i18n-lessons.js'), 'utf8'), 'LESSON_CONTENT');

  const prophetCode = fs.readFileSync(path.join(ROOT, 'i18n-prophet-stories.js'), 'utf8');
  const prophetMatch = prophetCode.match(/en: buildEnglishProphetStoryPack\(\)/);
  if (!prophetMatch) throw new Error('Prophet pack missing');

  // Build prophet EN pack by evaluating helper in isolation
  const prophetStories = fs.readFileSync(path.join(ROOT, 'prophet-stories.js'), 'utf8');
  const names99 = fs.readFileSync(path.join(ROOT, 'names99.js'), 'utf8');
  // eslint-disable-next-line no-eval
  eval(prophetStories);
  // eslint-disable-next-line no-eval
  eval(names99);
  // eslint-disable-next-line no-eval
  const prophetEn = eval(`(${prophetCode.match(/function buildEnglishProphetStoryPack\(\) \{[\s\S]*?\n\}/)[0]})`)();

  return {
    ui: { ...locales.en.ui, ...uiExtra.en, ...placeExtra.en },
    nameTemplates: locales.en.nameTemplates,
    stories: locales.en.stories,
    prophetStories: prophetEn,
    nameLessonPrompts: lessons.en.nameLessonPrompts,
    lessonPacks: lessons.en.lessonPacks
  };
}

const NAME_TEMPLATE_STRINGS = {
  story: 'This Name means: {meaning}. Remember, Allah has this quality with perfect wisdom and mercy.',
  associationPrefix: 'Related to:',
  memoryHint: 'Remember: {meaning}'
};

async function buildMeaningTranslations(lang) {
  const namesCode = fs.readFileSync(path.join(ROOT, 'names99.js'), 'utf8');
  const namesMatch = namesCode.match(/const NAMES_99 = (\[[\s\S]*?\n\]);/);
  const NAMES_99 = eval(`(${namesMatch[1]})`);
  const out = {};
  for (let id = 1; id <= 99; id += 1) {
    const n = NAMES_99.find((x) => x.id === id);
    if (n?.meaning) out[String(id)] = await translateText(n.meaning, lang);
    if (id % 10 === 0) process.stdout.write('.');
  }
  return out;
}

async function buildLangPack(lang, en) {
  const cachePath = path.join(ROOT, 'scripts', `.cache-${lang.id}.json`);
  if (fs.existsSync(cachePath)) {
    console.log(`  Using cache ${cachePath}`);
    return JSON.parse(fs.readFileSync(cachePath, 'utf8'));
  }

  const pack = {};
  let count = 0;
  const tick = () => { count += 1; if (count % 25 === 0) process.stdout.write('.'); };

  console.log('  UI…');
  pack.ui = await translateDeep(en.ui, lang.id, tick);
  console.log('\n  Name templates…');
  pack.nameTemplates = await translateDeep(en.nameTemplates, lang.id, tick);
  console.log('\n  Stories…');
  pack.stories = await translateDeep(en.stories, lang.id, tick);
  console.log('\n  Prophet stories…');
  pack.prophetStories = await translateDeep(en.prophetStories, lang.id, tick);
  console.log('\n  Lessons…');
  pack.nameLessonPrompts = await translateDeep(en.nameLessonPrompts, lang.id, tick);
  pack.lessonPacks = await translateDeep(en.lessonPacks, lang.id, tick);
  console.log('\n  Name meanings…');
  pack.meaningTranslations = await buildMeaningTranslations(lang.id);
  console.log('\n  Name templates i18n…');
  pack.nameTemplates_i18n = {
    story: await translateText(NAME_TEMPLATE_STRINGS.story, lang.id),
    associationPrefix: await translateText(NAME_TEMPLATE_STRINGS.associationPrefix, lang.id),
    memoryHint: await translateText(NAME_TEMPLATE_STRINGS.memoryHint, lang.id)
  };

  fs.writeFileSync(cachePath, JSON.stringify(pack));
  return pack;
}

async function main() {
  console.log('Loading English sources…');
  const en = loadEnglishSources();
  const packs = {};

  for (const lang of NEW_LANGS) {
    console.log(`\n=== ${lang.nativeLabel} (${lang.id}) ===`);
    packs[lang.id] = await buildLangPack(lang, en);
  }

  const js = `/* AUTO-GENERATED — node scripts/generate-extended-langs.mjs */
const EXTENDED_LOCALE_PACKS = ${JSON.stringify(packs)};

function buildExtendedNameMeanings(lang, pack) {
  const templates = pack.nameTemplates_i18n;
  const nameMeanings = {};
  if (!pack.meaningTranslations || !templates || typeof NAMES_99 === 'undefined') return nameMeanings;
  for (let id = 1; id <= 99; id += 1) {
    const meaning = pack.meaningTranslations[String(id)] || '';
    const sourceName = NAMES_99.find((item) => item.id === id);
    const relatedNames = sourceName?.relatedIds
      ? sourceName.relatedIds
        .map((rid) => NAMES_99.find((item) => item.id === rid)?.transliteration)
        .filter(Boolean)
      : [];
    nameMeanings[String(id)] = {
      meaning,
      story: templates.story.replace('{meaning}', meaning),
      association: relatedNames.length
        ? templates.associationPrefix + ' ' + relatedNames.join(', ')
        : templates.associationPrefix,
      memoryHint: templates.memoryHint.replace('{meaning}', meaning)
    };
  }
  return nameMeanings;
}

function registerExtendedLocales() {
  if (typeof I18n === 'undefined') return;
  Object.keys(EXTENDED_LOCALE_PACKS).forEach((lang) => {
    const pack = EXTENDED_LOCALE_PACKS[lang];
    I18n.register(lang, {
      ui: pack.ui,
      nameTemplates: pack.nameTemplates,
      stories: { ...(pack.stories || {}), ...(pack.prophetStories || {}) },
      nameLessonPrompts: pack.nameLessonPrompts,
      lessonPacks: pack.lessonPacks,
      nameMeanings: buildExtendedNameMeanings(lang, pack)
    });
  });
}

registerExtendedLocales();
`;

  fs.writeFileSync(path.join(ROOT, 'i18n-extended-langs.js'), js);
  console.log('\nDone → i18n-extended-langs.js');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
