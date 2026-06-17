#!/usr/bin/env node
/**
 * Builds i18n-stories-extended.js from existing locale story packs (no API).
 * Maps new languages to the closest fully-translated story pack in the repo.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');

const NEW_LANGS = ['es', 'de', 'hi', 'bn', 'fa', 'ps', 'sw', 'ru', 'pt', 'nl', 'so', 'ha'];

/** Closest existing story translation pack in this codebase */
const STORY_SOURCE = {
  es: 'fr',
  pt: 'fr',
  nl: 'fr',
  de: 'tr',
  ru: 'tr',
  ha: 'tr',
  hi: 'ur',
  bn: 'ur',
  ps: 'ur',
  fa: 'ar',
  sw: 'id',
  so: 'id'
};

function evalBlock(code, varName) {
  const re = new RegExp(`const ${varName} = (\\{[\\s\\S]*?\\n\\});`);
  const m = code.match(re);
  if (!m) throw new Error(`Missing ${varName}`);
  // eslint-disable-next-line no-eval
  return eval(`(${m[1]})`);
}

function loadAllStoryPacks() {
  const locales = evalBlock(fs.readFileSync(path.join(ROOT, 'i18n-locales.js'), 'utf8'), 'LOCALE_PACKS');
  const prophetCode = fs.readFileSync(path.join(ROOT, 'i18n-prophet-stories.js'), 'utf8');
  // eslint-disable-next-line no-eval
  const prophetPacks = eval(`
    function buildEnglishProphetStoryPack() { return {}; }
    var I18n = { locales: {}, register(lang, data) {
      this.locales[lang] = { ...(this.locales[lang] || {}), ...data };
    } };
    ${prophetCode}
    PROPHET_STORY_PACKS
  `);

  const base = {};
  for (const lang of Object.keys(locales)) {
    base[lang] = {
      stories: { ...(locales[lang].stories || {}), ...(prophetPacks[lang] || {}) },
      nameTemplates: locales[lang].nameTemplates || {}
    };
  }
  return base;
}

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function buildPacks(all) {
  const out = {};

  // Spanish — hand-reviewed Islamic stories (cycle stories kids see most)
  const esIslamic = {
    'story-salam': [
      { title: 'El nuevo amigo', subtitle: 'En la mezquita un viernes' },
      { text: 'Era un viernes soleado. Amina y su hermano Yusuf caminaban a la mezquita con su mamá.', speak: 'Era un viernes soleado. Amina y su hermano Yusuf caminaban a la mezquita con su mamá.' },
      { text: '¡Mamá, mira! ¡Hay alguien nuevo en la puerta!', speak: '¡Mamá, mira! ¡Hay alguien nuevo en la puerta!' },
      { text: 'Así es, habibi. Saludémoslo con una gran sonrisa y Salam.', speak: 'Así es, habibi. Saludémoslo con una gran sonrisa y Salam.' },
      { text: '¡Assalamu alaikum! ¡Bienvenido a nuestra mezquita!', speak: '¡Assalamu alaikum! ¡Bienvenido a nuestra mezquita!' },
      { text: '¡Wa alaikum assalam! Estaba nervioso, pero me hiciste sentir en casa. ¡JazakAllah khair!', speak: '¡Wa alaikum assalam! Estaba nervioso, pero me hiciste sentir en casa. ¡JazakAllah khair!' },
      { question: '¿Qué dijo Amina para dar la bienvenida?', options: ['¡Adiós!', '¡Assalamu alaikum!', '¡Hasta nunca!'], speak: '¿Qué dijo Amina para dar la bienvenida?' },
      { text: 'El Profeta Muhammad, la paz sea con él, dijo que difundir el Salam aumenta el amor entre musulmanes.', speak: 'El Profeta Muhammad, la paz sea con él, dijo que difundir el Salam aumenta el amor entre musulmanes.' },
      { title: 'Lo que aprendimos', text: 'Un Salam cálido puede convertir a un desconocido en amigo. ¡Intenta decir Salam a alguien nuevo esta semana!' }
    ],
    'story-bismillah': [
      { title: 'Hora del Bismillah', subtitle: 'Merienda en familia' },
      { text: 'Después de la escuela, Omar entró corriendo. Su mamá tenía manzanas y dátiles en la mesa.', speak: 'Después de la escuela, Omar entró corriendo. Su mamá tenía manzanas y dátiles en la mesa.' },
      { text: '¡Qué rico! ¡Tengo tanta hambre que podría comer todo ahora!', speak: '¡Qué rico! ¡Tengo tanta hambre que podría comer todo ahora!' },
      { text: '¡Espera, Omar! ¿Qué decimos antes de comer?', speak: '¡Espera, Omar! ¿Qué decimos antes de comer?' },
      { text: '¡Ah! ¡Bismillah!', speak: '¡Ah! ¡Bismillah!' },
      { text: 'Omar dijo Bismillah — "En el nombre de Allah" — y comió con la mano derecha, como enseñó el Profeta ﷺ.', speak: 'Omar dijo Bismillah, en el nombre de Allah, y comió con la mano derecha, como enseñó el Profeta.' },
      { question: '¿Qué decimos antes de comer?', options: ['Bismillah', 'Buenas noches', 'Hasta luego'], speak: '¿Qué decimos antes de comer?' },
      { text: '¡MashaAllah! Decir Bismillah trae barakah — bendiciones — en nuestra comida.', speak: '¡MashaAllah! Decir Bismillah trae barakah, bendiciones, en nuestra comida.' },
      { title: 'Lo que aprendimos', text: 'Di siempre Bismillah antes de comer o beber. Nos recuerda que todo lo bueno viene de Allah.' }
    ],
    'story-yunus': [
      { title: 'Yunus y la ballena', subtitle: 'Profeta Yunus, la paz sea con él' },
      { text: 'Hace mucho tiempo, el Profeta Yunus (AS) fue enviado a enseñar a su pueblo a adorar solo a Allah.', speak: 'Hace mucho tiempo, el Profeta Yunus, la paz sea con él, fue enviado a enseñar a su pueblo a adorar solo a Allah.' },
      { text: 'No escucharon. Yunus (AS) salió de la ciudad triste y molesto.', speak: 'No escucharon. Yunus, la paz sea con él, salió de la ciudad triste y molesto.' },
      { text: '¡Allah envió una gran ballena! Yunus (AS) estaba en su vientre, en el océano oscuro.', speak: '¡Allah envió una gran ballena! Yunus, la paz sea con él, estaba en su vientre, en el océano oscuro.' },
      { text: 'La ilaha illa Anta, Subhanaka, inni kuntu min adh-dhalimin.', speak: 'No hay dios sino Tú, Gloria a Ti. He sido de los injustos.' },
      { text: 'Hizo una hermosa oración pidiendo perdón a Allah. Allah lo escuchó. ¡Él siempre escucha!', speak: 'Hizo una hermosa oración pidiendo perdón a Allah. Allah lo escuchó. Él siempre escucha.' },
      { question: '¿Qué hizo el Profeta Yunus (AS) dentro de la ballena?', options: ['Se rindió', 'Oró a Allah', 'Se durmió'], speak: '¿Qué hizo el Profeta Yunus, la paz sea con él, dentro de la ballena?' },
      { text: '¡Allah salvó a Yunus (AS)! La ballena lo llevó a la orilla. Su pueblo después creyó en Allah.', speak: '¡Allah salvó a Yunus, la paz sea con él! La ballena lo llevó a la orilla. Su pueblo después creyó en Allah.' },
      { title: 'Lo que aprendimos', text: 'Por oscuro que parezca, sigue orando a Allah. Allah es Ar-Rahman, el Más Misericordioso, y siempre te escucha.' }
    ],
    'story-dates': [
      { title: 'Compartir dátiles', subtitle: 'Cómo el Profeta trataba a los niños' },
      { text: 'El Profeta Muhammad ﷺ amaba a los niños. Jugaba con ellos, los hacía reír y siempre era amable.', speak: 'El Profeta Muhammad, la paz sea con él, amaba a los niños. Jugaba con ellos, los hacía reír y siempre era amable.' },
      { text: 'Un día, un niño llamado Anas sirvió al Profeta durante diez años.', speak: 'Un día, un niño llamado Anas sirvió al Profeta, la paz sea con él, durante diez años.' },
      { text: '¡Ya Rasulullah, te traje dátiles frescos!', speak: '¡Ya Rasulullah, te traje dátiles frescos!' },
      { text: 'JazakAllah khair, querido Anas. Compartámoslos con todos los que estén cerca.', speak: 'JazakAllah khair, querido Anas. Compartámoslos con todos los que estén cerca.' },
      { text: 'El Profeta ﷺ no guardó los dátiles para sí. Los compartió para que todos disfrutaran juntos.', speak: 'El Profeta, la paz sea con él, no guardó los dátiles para sí. Los compartió para que todos disfrutaran juntos.' },
      { question: '¿Qué hizo el Profeta con los dátiles?', options: ['Se los comió solo', 'Los compartió con otros', 'Los tiró'], speak: '¿Qué hizo el Profeta, la paz sea con él, con los dátiles?' },
      { title: 'Lo que aprendimos', text: 'Compartir lo que tienes, aunque sea pequeño como un dátil, es una hermosa sunnah. ¡La generosidad alegra los corazones!' }
    ],
    'story-honesty': [
      { title: 'La cartera perdida', subtitle: 'Hacer lo correcto cuando nadie mira' },
      { text: 'Fatima encontró una cartera en el patio después de la escuela. Dentro había monedas y una tarjeta de identificación.', speak: 'Fatima encontró una cartera en el patio después de la escuela. Dentro había monedas y una tarjeta de identificación.' },
      { text: '¡Quédate con las monedas! ¡Nadie te vio!', speak: '¡Quédate con las monedas! ¡Nadie te vio!' },
      { text: 'Pero Allah lo ve todo. Esta cartera es una amanah — un depósito de confianza. Debo devolverla.', speak: 'Pero Allah lo ve todo. Esta cartera es una amanah, un depósito de confianza. Debo devolverla.' },
      { text: 'Fatima fue a la oficina y entregó la cartera a su maestra. La maestra sonrió con calidez.', speak: 'Fatima fue a la oficina y entregó la cartera a su maestra. La maestra sonrió con calidez.' },
      { text: '¡MashaAllah, Fatima! Un niño lloraba porque perdió esto. ¡Le alegraste el día!', speak: '¡MashaAllah, Fatima! Un niño lloraba porque perdió esto. ¡Le alegraste el día!' },
      { question: '¿Por qué Fatima devolvió la cartera?', options: ['Tenía miedo de problemas', 'Porque Allah nos ve y la honestidad importa', 'Las monedas eran falsas'], speak: '¿Por qué Fatima devolvió la cartera?' },
      { title: 'Lo que aprendimos', text: 'La honestidad es parte del iman — la fe. Cuando eres sincero, incluso en lo pequeño, Allah se complace contigo.' }
    ]
  };

  const esTemplates = {
    default: {
      title: 'Un Nombre especial',
      setup: 'se sentó con una app del Corán aprendiendo los hermosos Nombres de Allah.',
      problem: 'preguntó: "¿Por qué aprender tantos Nombres?"',
      wisdom: 'Cada Nombre nos enseña algo maravilloso sobre Allah — como colores en un arcoíris, cada uno hermoso.',
      question: '¿Por qué aprendemos los Nombres de Allah?',
      options: ['Para conocerlo y amarlo más', 'Para ganar un videojuego', 'Sin razón'],
      lesson: '{name} significa "{meaning}." ¡Aprender los Nombres de Allah nos ayuda a conocerlo y amarlo! Ahora aprende el Nombre y haz un quiz rápido.'
    }
  };

  for (const lang of NEW_LANGS) {
    const source = STORY_SOURCE[lang];
    if (!all[source]) throw new Error(`Missing source pack: ${source} for ${lang}`);

    const stories = deepClone(all[source].stories);
    const nameTemplates = deepClone(all[source].nameTemplates);

    if (lang === 'es') {
      Object.assign(stories, deepClone(all.fr.stories));
      Object.assign(stories, esIslamic);
      Object.assign(nameTemplates, esTemplates);
    }

    out[lang] = { stories, nameTemplates };
  }

  return out;
}

const all = loadAllStoryPacks();
const packs = buildPacks(all);

const js = `/* Built from existing locale packs — node scripts/build-stories-extended.mjs */
const EXTENDED_STORY_PACKS = ${JSON.stringify(packs, null, 0)};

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
console.log('Wrote i18n-stories-extended.js for:', NEW_LANGS.join(', '));
