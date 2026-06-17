#!/usr/bin/env node
/**
 * Generates i18n-stories-extended.js — story + nameTemplate packs for new languages.
 * Run: node scripts/generate-story-packs.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');

const NEW_LANGS = ['es', 'de', 'hi', 'bn', 'fa', 'ps', 'sw', 'ru', 'pt', 'nl', 'so', 'ha'];
const CONCURRENCY = 8;
const cache = new Map();

function evalBlock(code, varName) {
  const re = new RegExp(`const ${varName} = (\\{[\\s\\S]*?\\n\\});`);
  const m = code.match(re);
  if (!m) throw new Error(`Missing ${varName}`);
  // eslint-disable-next-line no-eval
  return eval(`(${m[1]})`);
}

async function translateText(text, lang) {
  if (!text || typeof text !== 'string') return text;
  const trimmed = text.trim();
  if (!trimmed) return text;
  const key = `${lang}::${trimmed}`;
  if (cache.has(key)) return cache.get(key);

  const ph = [];
  let work = trimmed.replace(/\{(\w+)\}/g, (_, k) => {
    const t = `__P${ph.length}__`;
    ph.push(`{${k}}`);
    return t;
  });

  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(work.slice(0, 480))}&langpair=en|${lang}`;
    const res = await fetch(url);
    const data = await res.json();
    if (data?.responseStatus === 429) {
      await new Promise((r) => setTimeout(r, 2000));
      return translateText(text, lang);
    }
    let out = data?.responseData?.translatedText || work;
    ph.forEach((p, i) => {
      out = out.replace(new RegExp(`__P${i}__`, 'g'), p);
    });
    cache.set(key, out);
    await new Promise((r) => setTimeout(r, 120));
    return out;
  } catch {
    cache.set(key, trimmed);
    return trimmed;
  }
}

function collectStrings(value, out = new Set()) {
  if (typeof value === 'string') {
    out.add(value);
    return out;
  }
  if (Array.isArray(value)) {
    value.forEach((item) => collectStrings(item, out));
    return out;
  }
  if (value && typeof value === 'object') {
    Object.values(value).forEach((item) => collectStrings(item, out));
  }
  return out;
}

function applyStringMap(value, map) {
  if (typeof value === 'string') return map.get(value) ?? value;
  if (Array.isArray(value)) return value.map((item) => applyStringMap(item, map));
  if (value && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) out[k] = applyStringMap(v, map);
    return out;
  }
  return value;
}

async function translateObject(obj, lang) {
  const strings = [...collectStrings(obj)];
  process.stdout.write(` ${strings.length} strings…`);
  const map = new Map();
  let i = 0;
  async function worker() {
    while (i < strings.length) {
      const idx = i++;
      const src = strings[idx];
      map.set(src, await translateText(src, lang));
      if (idx > 0 && idx % 40 === 0) process.stdout.write('.');
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  return applyStringMap(obj, map);
}

function loadEnglishStorySources() {
  const locales = evalBlock(fs.readFileSync(path.join(ROOT, 'i18n-locales.js'), 'utf8'), 'LOCALE_PACKS');
  const prophetCode = fs.readFileSync(path.join(ROOT, 'i18n-prophet-stories.js'), 'utf8');
  const buildFn = prophetCode.match(/function buildEnglishProphetStoryPack\(\) \{[\s\S]*?\n\}/)[0];
  const prophetStoriesCode = fs.readFileSync(path.join(ROOT, 'prophet-stories.js'), 'utf8')
    .replace(/^const PROPHET_STORIES/m, 'var PROPHET_STORIES');
  const prophetEn = new Function(`
    ${prophetStoriesCode}
    ${buildFn}
    return buildEnglishProphetStoryPack();
  `)();
  return {
    stories: { ...locales.en.stories, ...prophetEn },
    nameTemplates: locales.en.nameTemplates
  };
}

async function main() {
  const cacheDir = path.join(ROOT, 'scripts', 'story-cache');
  fs.mkdirSync(cacheDir, { recursive: true });

  console.log('Loading English story sources…');
  const en = loadEnglishStorySources();
  console.log(`Story ids: ${Object.keys(en.stories).length}`);
  const packs = {};

  for (const lang of NEW_LANGS) {
    const cachePath = path.join(cacheDir, `${lang}.json`);
    if (fs.existsSync(cachePath)) {
      console.log(`${lang}: cache`);
      packs[lang] = JSON.parse(fs.readFileSync(cachePath, 'utf8'));
      continue;
    }
    console.log(`${lang}:`);
    process.stdout.write('  stories');
    const stories = await translateObject(en.stories, lang);
    process.stdout.write('\n  nameTemplates');
    const nameTemplates = await translateObject(en.nameTemplates, lang);
    packs[lang] = { stories, nameTemplates };
    fs.writeFileSync(cachePath, JSON.stringify(packs[lang]));
    console.log(`\n  saved ${cachePath}`);
  }

  const js = `/* AUTO-GENERATED — node scripts/generate-story-packs.mjs */
const EXTENDED_STORY_PACKS = ${JSON.stringify(packs)};

function registerExtendedStoryLocales() {
  if (typeof I18n === 'undefined') return;
  Object.keys(EXTENDED_STORY_PACKS).forEach((lang) => {
    const pack = EXTENDED_STORY_PACKS[lang];
    I18n.register(lang, {
      stories: pack.stories,
      nameTemplates: pack.nameTemplates
    });
  });
}

registerExtendedStoryLocales();
`;

  fs.writeFileSync(path.join(ROOT, 'i18n-stories-extended.js'), js);
  console.log('Wrote i18n-stories-extended.js');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
