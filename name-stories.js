/* ===== Name Stories — kid-friendly tales before each Name of Allah ===== */

const NAME_STORY_COLORS = ['#58cc02', '#1cb0f6', '#ffc800', '#ce82ff', '#ff9600', '#2dd4bf', '#ff6b9d', '#a855f7'];

const KID_CASTS = [
  { hero: 'Amina', buddy: 'Yusuf', grownup: 'Mama' },
  { hero: 'Omar', buddy: 'Sara', grownup: 'Baba' },
  { hero: 'Fatima', buddy: 'Ali', grownup: 'Nana' }
];

function storyMeta(name, title, subtitle) {
  return {
    id: `name-story-${name.id}`,
    title,
    subtitle: subtitle || `Get ready to learn ${name.transliteration}!`,
    color: NAME_STORY_COLORS[(name.id - 1) % NAME_STORY_COLORS.length],
    xp: 10,
    nameId: name.id,
    isNameStory: true
  };
}

function lessonScene(name, extra) {
  return {
    type: 'lesson',
    title: `Meet ${name.transliteration}`,
    text: extra || `Great job! Tap the ${name.transliteration} lesson next to learn the Arabic and try a quiz!`
  };
}

/* Hand-crafted stories for the first names kids encounter */
const NAME_STORY_CUSTOM = {
  1: (name) => ({
    ...storyMeta(name, 'Rain for Everyone', 'How mercy reaches every creature'),
    scenes: [
      { type: 'title', title: 'Rain for Everyone', subtitle: 'A windy day at the park', illustration: 'park-rain' },
      { type: 'narration', text: 'Dark clouds rolled in while Amina and Yusuf played at the park. Pigeons huddled under a bench looking offended. A tiny sparrow sat still — its wing was hurt, and Yusuf was already planning a bird hospital.', cast: ['Amina', 'Yusuf'], pose: 'walk', props: ['bench', 'pigeons', 'bird-broken-wing'] },
      { type: 'dialogue', character: 'Yusuf', side: 'left', pose: 'excited', text: 'Mama! That bird is doing a sad face! Can we adopt it? I\'ll share my bed! Well… the bottom bunk!', props: ['bird-broken-wing'] },
      { type: 'dialogue', character: 'Mama', side: 'right', pose: 'kind', text: 'Allah cares for every creature, habibi — even pigeons with attitude. He sends rain for the trees, food for the fish, and mercy for all of us.' },
      { type: 'narration', text: 'Mama gently placed crumbs near the sparrow. Yusuf tried to teach the pigeons a "thank-you dance." They ignored him. Then soft rain began — watering the whole park like a gentle hug from the sky.', cast: ['Mama', 'Yusuf'], pose: 'kind', props: ['crumbs', 'bird-broken-wing', 'rain'] },
      { type: 'question', question: 'Who does Allah\'s mercy reach?', options: ['Only grown-ups', 'Everyone and every creature', 'Only people who are perfect'], answer: 1 },
      lessonScene(name, 'Ar-Rahman means The Most Merciful. Like rain that falls on the whole park, Allah\'s mercy reaches EVERYONE — people, animals, and you!')
    ]
  }),

  2: (name) => ({
    ...storyMeta(name, 'The Extra Hug', 'Special mercy for believers'),
    scenes: [
      { type: 'title', title: 'The Extra Hug', subtitle: 'A rough day at school' },
      { type: 'narration', text: 'Omar forgot his homework — his cat sat on it, then his baby cousin drew a mustache on it. His best friend was absent. He flopped on the carpet like a sad pancake.', cast: ['Omar'], pose: 'sad' },
      { type: 'dialogue', character: 'Omar', side: 'left', pose: 'sad', text: 'Baba, my day is officially the worst. I am a disaster kid. Level: maximum.' },
      { type: 'dialogue', character: 'Baba', side: 'right', pose: 'kind', text: 'Disaster kids still get mercy. Allah is Ar-Raheem — He gives EXTRA special mercy to those who believe and try again. Dua, hot chocolate, try tomorrow. Deal?' },
      { type: 'narration', text: 'Baba made hot chocolate with mini marshmallows — the fancy kind. Omar prayed two rakahs. His chest felt lighter, like an extra warm hug from Allah. The homework mustache still existed, but somehow it was funny now.', cast: ['Omar', 'Baba'], pose: 'pray' },
      { type: 'question', question: 'What should Omar do when he makes a mistake?', options: ['Give up forever', 'Ask Allah for help and try again', 'Hide and never tell anyone'], answer: 1 },
      lessonScene(name, 'Ar-Raheem means The Especially Merciful — like a parent\'s extra hug when you need it most. Allah\'s special mercy is for believers who turn back to Him.')
    ]
  }),

  3: (name) => ({
    ...storyMeta(name, 'The Tiny King', 'Who really rules everything?'),
    scenes: [
      { type: 'title', title: 'The Tiny King', subtitle: 'A school project about kings' },
      { type: 'narration', text: 'Fatima\'s class made crown crafts. Everyone wanted to be "king of the classroom" — even for one minute. The teacher\'s crown was just a paper plate with glitter. Very royal.' },
      { type: 'dialogue', character: 'Ali', side: 'left', text: 'I\'m king of the blocks! This corner is MY kingdom! Bow before the block tower! …Please?' },
      { type: 'dialogue', character: 'Nana', side: 'right', text: 'Cute crowns! But every king on earth rules only a tiny piece of land. Al-Malik is the TRUE King of all the heavens and the earth — no paper plate required.' },
      { type: 'narration', text: 'That night Fatima stared at the stars. So many worlds above her — and Allah is King of ALL of it. Ali\'s block kingdom did not even survive bedtime.', cast: ['Fatima', 'Ali'], pose: 'walk' },
      { type: 'question', question: 'Who is the real King of everything?', options: ['The loudest kid in class', 'Al-Malik — Allah', 'Whoever has the biggest crown'], answer: 1 },
      lessonScene(name, 'Al-Malik means The King. No matter how big someone seems on earth, Allah is the King who rules every star, every ocean, and every heart.')
    ]
  }),

  4: (name) => ({
    ...storyMeta(name, 'The Clean Heart', 'Pure and perfect is Allah'),
    scenes: [
      { type: 'title', title: 'The Clean Heart', subtitle: 'Wudu before maghrib' },
      { type: 'narration', text: 'Amina splashed water during wudu and giggled. Yusuf had mud on his elbows, knees, and somehow his EARS from soccer — classic Yusuf.', cast: ['Amina', 'Yusuf'], pose: 'walk' },
      { type: 'dialogue', character: 'Mama', side: 'right', text: 'We wash to get clean for salah. Allah is Al-Quddus — perfectly Pure. No sin, no flaw, no mistake. The angels praise Him day and night — probably on beat.' },
      { type: 'dialogue', character: 'Amina', side: 'left', text: 'So when I feel messy inside after being mean, I can say sorry to Allah? Even if I accidentally called Yusuf "stinky feet" — which I totally did not do, ever, definitely not twice?' },
      { type: 'dialogue', character: 'Mama', side: 'right', text: 'Yes! He loves when we come back with a clean heart.' },
      { type: 'question', question: 'Al-Quddus means Allah is…', options: ['Sometimes forgetful', 'Perfectly Pure and Holy', 'Only kind on Fridays'], answer: 1 },
      lessonScene(name, 'Al-Quddus means The Pure and Holy. Allah is perfectly clean from any fault. We try to keep our hearts clean too — with sorry, salah, and good deeds.')
    ]
  }),

  5: (name) => ({
    ...storyMeta(name, 'The Worry Cloud', 'Finding peace again'),
    scenes: [
      { type: 'title', title: 'The Worry Cloud', subtitle: 'Night-time fears' },
      { type: 'narration', text: 'Omar heard thunder and hid under his blanket like a burrito. His mind raced with "what ifs" — what if the thunder was actually a giant stomach growling?', cast: ['Omar'], pose: 'sad' },
      { type: 'dialogue', character: 'Sara', side: 'left', text: 'I get scared too. Last week I thought my closet was a dragon. It was just my winter coat. Want to make dua together?' },
      { type: 'dialogue', character: 'Baba', side: 'right', text: 'Allah is As-Salam — the Source of Peace. Peace doesn\'t mean nothing scary exists. It means your heart can feel calm because Allah is in control — even of loud sky rumbles.' },
      { type: 'narration', text: 'They prayed together. Omar\'s shoulders dropped. The storm was still loud, but his heart felt quiet inside — like a cozy burrito, but less panicky.', cast: ['Omar', 'Baba', 'Sara'], pose: 'pray' },
      { type: 'question', question: 'Where does true peace come from?', options: ['From Allah — As-Salam', 'From hiding forever', 'From never feeling scared'], answer: 0 },
      lessonScene(name, 'As-Salam means The Source of Peace. When your heart feels calm after dua, that peace is a gift from Allah.')
    ]
  }),

  6: (name) => ({
    ...storyMeta(name, 'The Dark Hallway', 'Allah keeps believers safe'),
    scenes: [
      { type: 'title', title: 'The Dark Hallway', subtitle: 'Sleepover at Nana\'s' },
      { type: 'narration', text: 'Fatima walked to the kitchen at night. The hallway was dark. Her imagination painted shadow monsters on the wall — one looked suspiciously like a coat with arms.', cast: ['Fatima'], pose: 'walk' },
      { type: 'dialogue', character: 'Fatima', side: 'left', text: 'Nana, I\'m scared! What if something bad is out there? What if it wants my leftover pizza?' },
      { type: 'dialogue', character: 'Nana', side: 'right', text: 'Say "A\'udhu billah." Allah is Al-Mu\'min — He gives safety and security to those who trust Him. Also, the coat-monster is not real. I checked.' },
      { type: 'narration', text: 'Fatima whispered dhikr all the way to the kitchen. The shadows were just coats on a hook — one was waving because the fan was on. Her heart felt braver. The pizza was still there. Victory.', cast: ['Fatima', 'Nana'], pose: 'walk' },
      { type: 'question', question: 'Al-Mu\'min helps believers feel…', options: ['Hungry', 'Safe and secure', 'Sleepy only'], answer: 1 },
      lessonScene(name, 'Al-Mu\'min means The Giver of Safety. Allah wraps believers in security when they remember Him — even in a dark hallway.')
    ]
  })
};


function buildNameKidStory(name) {
  if (NAME_STORY_CUSTOM[name.id]) {
    return NAME_STORY_CUSTOM[name.id](name);
  }
  if (typeof buildUniqueNameStory === 'function') {
    return buildUniqueNameStory(name, storyMeta, lessonScene);
  }
  return {
    ...storyMeta(name, `Story of ${name.transliteration}`, `Discover ${name.transliteration}`),
    scenes: [
      { type: 'title', title: `Story of ${name.transliteration}`, subtitle: name.meaning },
      lessonScene(name)
    ]
  };
}

var NAME_KID_STORIES = [];

function initNameStories() {
  if (typeof NAMES_99 === 'undefined') return;
  NAME_KID_STORIES = NAMES_99.map(buildNameKidStory);
}

function getNameKidStoryById(id) {
  if (!NAME_KID_STORIES.length) initNameStories();
  return NAME_KID_STORIES.find(s => s.id === id) || null;
}

function getNameKidStoryForName(nameId) {
  return getNameKidStoryById(`name-story-${nameId}`);
}

if (typeof window !== 'undefined') {
  window.buildNameKidStory = buildNameKidStory;
  window.getNameKidStoryById = getNameKidStoryById;
  window.getNameKidStoryForName = getNameKidStoryForName;
  window.initNameStories = initNameStories;
  window.NAME_KID_STORIES = NAME_KID_STORIES;
}

initNameStories();
