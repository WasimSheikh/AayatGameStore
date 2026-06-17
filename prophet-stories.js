/* ===== Prophet Stories — kid-friendly interactive narratives ===== */

const PROPHET_STORY_COLORS = ['#a855f7', '#ce82ff', '#8b5cf6', '#6366f1', '#7c3aed', '#9333ea'];

function prophetMeta(slug, title, subtitle, prophetName, colorIdx, xp) {
  return {
    id: `prophet-${slug}`,
    title,
    subtitle,
    prophetName,
    color: PROPHET_STORY_COLORS[colorIdx % PROPHET_STORY_COLORS.length],
    xp: xp || 25,
    isProphetStory: true
  };
}

function prophetLesson(prophetName, text) {
  return {
    type: 'lesson',
    title: `What we learned about ${prophetName}`,
    text
  };
}

const PROPHET_STORIES = [
  {
    ...prophetMeta('adam', 'The First Prophet', 'How Allah taught Adam (AS)', 'Prophet Adam (AS)', 0, 25),
    scenes: [
      { type: 'title', title: 'The First Prophet', subtitle: 'Prophet Adam, peace be upon him' },
      { type: 'narration', text: 'Long ago, Allah created the very first human — Prophet Adam (AS). He placed him in a beautiful garden full of trees, rivers, and gentle animals.', illustration: 'garden-flowers', pose: 'walk' },
      { type: 'narration', text: 'Allah taught Adam (AS) the names of everything — every bird, every flower, every star. No one knew more than him at that time!', cast: ['Teacher'], pose: 'learn' },
      { type: 'dialogue', character: 'Teacher', side: 'right', pose: 'talk', text: 'Allah made Adam (AS) the first prophet. A prophet is someone Allah sends to teach people what is good and true.' },
      { type: 'dialogue', character: 'Omar', side: 'left', pose: 'excited', text: 'So he was the first person AND the first prophet? Wow!' },
      { type: 'narration', text: 'Adam (AS) learned to thank Allah, to be kind, and to worship his Creator alone. These are lessons for us too!', cast: ['Sara', 'Omar'], pose: 'learn' },
      { type: 'question', question: 'Who was the first prophet?', options: ['Prophet Musa (AS)', 'Prophet Adam (AS)', 'Prophet Isa (AS)'], answer: 1 },
      prophetLesson('Prophet Adam (AS)', 'Adam (AS) was the first human and the first prophet. Allah taught him and honored him. We learn from every prophet to worship Allah alone.')
    ]
  },

  {
    ...prophetMeta('nuh', 'The Great Ark', 'Prophet Nuh (AS) never gave up', 'Prophet Nuh (AS)', 1, 25),
    scenes: [
      { type: 'title', title: 'The Great Ark', subtitle: '950 years of patience', illustration: 'ocean-whale' },
      { type: 'narration', text: 'Prophet Nuh (AS) called his people to worship Allah alone for many, many years — far longer than anyone you know has been alive!', pose: 'walk' },
      { type: 'dialogue', character: 'Nana', side: 'right', pose: 'kind', text: 'Most people laughed at Nuh (AS). They made fun of him. But he kept inviting them with a patient heart.' },
      { type: 'narration', text: 'Allah told Nuh (AS) to build a huge ark — a strong boat. People stared and joked: "A boat in the desert? Silly!"', illustration: 'ocean-whale', pose: 'walk' },
      { type: 'dialogue', character: 'Fatima', side: 'left', pose: 'think', text: 'They did not trust him. But Nuh (AS) trusted Allah, right?' },
      { type: 'dialogue', character: 'Nana', side: 'right', pose: 'talk', text: 'Exactly! When the flood came, Nuh (AS) saved the believers and the animals on the ark. Allah always protects those who believe.' },
      { type: 'question', question: 'What did Prophet Nuh (AS) build?', options: ['A palace', 'An ark (big boat)', 'A school'], answer: 1 },
      prophetLesson('Prophet Nuh (AS)', 'Nuh (AS) preached with amazing patience. When we keep doing good even when others laugh, we follow his beautiful example.')
    ]
  },

  {
    ...prophetMeta('ibrahim', 'Friend of Allah', 'Prophet Ibrahim (AS) and the stars', 'Prophet Ibrahim (AS)', 2, 28),
    scenes: [
      { type: 'title', title: 'Friend of Allah', subtitle: 'Looking at the night sky', illustration: 'stars-sky' },
      { type: 'narration', text: 'When Ibrahim (AS) was young, his people worshipped idols — stone statues that could not hear or help anyone.', illustration: 'stars-sky', pose: 'think' },
      { type: 'narration', text: 'One clear night, Ibrahim (AS) looked up. He saw a bright star and said, "Is that my lord?" Then the star set and disappeared.' },
      { type: 'dialogue', character: 'Baba', side: 'right', pose: 'talk', text: 'The moon rose big and glowing. Still, it went away too. Ibrahim (AS) knew: anything that disappears cannot be God.' },
      { type: 'dialogue', character: 'Yusuf', side: 'left', pose: 'excited', text: 'Then he saw the sun! It was huge! But even the sun set at night.' },
      { type: 'narration', text: 'Ibrahim (AS) said: "I turn my face to Allah, who created the heavens and the earth." Allah loved his honest searching and called him His close friend — Khaleelullah.', cast: ['Baba', 'Yusuf'], pose: 'learn' },
      { type: 'question', question: 'Why did Ibrahim (AS) not worship the sun or moon?', options: ['They were too bright', 'They disappear — only Allah is always there', 'He was afraid of the dark'], answer: 1 },
      prophetLesson('Prophet Ibrahim (AS)', 'Ibrahim (AS) used his mind and heart to find Allah. He is called the Friend of Allah. We can be close to Allah by trusting Him and doing good.')
    ]
  },

  {
    ...prophetMeta('ismail', 'The Well of Zamzam', 'Hajar and baby Ismail (AS)', 'Prophet Ismail (AS)', 3, 25),
    scenes: [
      { type: 'title', title: 'The Well of Zamzam', subtitle: 'Trust in the dry desert', illustration: 'default' },
      { type: 'narration', text: 'Allah tested Ibrahim (AS) and his wife Hajar with a hard journey. She carried baby Ismail (AS) into a hot, empty valley — the place we now call Makkah.', pose: 'walk' },
      { type: 'narration', text: 'Food and water ran out. Baby Ismail (AS) cried from thirst. Hajar ran between two hills — Safa and Marwa — searching for help.', cast: ['Mama'], pose: 'scared' },
      { type: 'dialogue', character: 'Mama', side: 'right', pose: 'kind', text: 'She trusted Allah completely. She did not sit still in fear — she kept moving, making dua, hoping.' },
      { type: 'narration', text: 'Allah sent the angel Jibreel (AS). He struck the ground and water gushed out — Zamzam! It saved Ismail (AS) and his mother.', pose: 'kind' },
      { type: 'dialogue', character: 'Amina', side: 'left', pose: 'excited', text: 'That water is still there today! Millions of people drink it during Hajj!' },
      { type: 'question', question: 'What did Allah provide in the desert?', options: ['A palace', 'The Zamzam well', 'A golden tree'], answer: 1 },
      prophetLesson('Prophet Ismail (AS)', 'Ismail (AS) grew up to be a prophet. His mother\'s trust in Allah in the hardest moment teaches us: keep making dua and never give up hope.')
    ]
  },

  {
    ...prophetMeta('musa', 'The Baby in the Basket', 'Allah protects Prophet Musa (AS)', 'Prophet Musa (AS)', 4, 28),
    scenes: [
      { type: 'title', title: 'The Baby in the Basket', subtitle: 'A brave mother\'s trust', illustration: 'ocean-whale' },
      { type: 'narration', text: 'In the land of Egypt, a cruel king called Firawn hurt the believers. When Musa (AS) was born, his mother was afraid for his life.', pose: 'scared' },
      { type: 'narration', text: 'Allah inspired her heart: put baby Musa in a basket and float him on the river Nile. Trust Me, Allah said.', cast: ['Mama'], pose: 'kind' },
      { type: 'dialogue', character: 'Mama', side: 'right', pose: 'kind', text: 'Can you imagine how hard that was? She loved her baby so much — but she trusted Allah even more.' },
      { type: 'narration', text: 'The basket floated gently through the reeds. Allah guided it right to the palace — where Musa (AS) was raised safely until he grew into a great prophet.', illustration: 'ocean-whale', pose: 'walk' },
      { type: 'dialogue', character: 'Sara', side: 'left', pose: 'excited', text: 'Allah had a plan the whole time! Musa (AS) later freed his people from Firawn!' },
      { type: 'question', question: 'How did Allah protect baby Musa (AS)?', options: ['A magic spell', 'The river carried him safely by Allah\'s plan', 'He hid in a cave forever'], answer: 1 },
      prophetLesson('Prophet Musa (AS)', 'Musa (AS) became a mighty prophet who spoke to Allah and stood up to Firawn. When life feels scary, remember: Allah protects those who trust Him.')
    ]
  },

  {
    ...prophetMeta('yusuf', 'The Beautiful Dream', 'Prophet Yusuf (AS) stays patient', 'Prophet Yusuf (AS)', 5, 28),
    scenes: [
      { type: 'title', title: 'The Beautiful Dream', subtitle: 'Eleven stars bowing down', illustration: 'stars-sky' },
      { type: 'narration', text: 'Young Yusuf (AS) had a dream: eleven stars, the sun, and the moon bowed to him. He told his father Yaqub (AS), another prophet.', illustration: 'stars-sky', pose: 'learn' },
      { type: 'dialogue', character: 'Baba', side: 'right', pose: 'talk', text: 'His brothers were jealous. They threw him in a well and lied to their father. Yusuf (AS) was taken far away as a slave.' },
      { type: 'dialogue', character: 'Omar', side: 'left', pose: 'sad', text: 'That is so unfair! Did he give up?' },
      { type: 'narration', text: 'Yusuf (AS) stayed honest and patient through every hard test — even in prison. He never stopped trusting Allah.', cast: ['Omar'], pose: 'think' },
      { type: 'narration', text: 'Years later, Allah raised him to a high position in Egypt. His dream came true! He forgave his brothers and hugged them.', pose: 'kind' },
      { type: 'question', question: 'What made Yusuf (AS) special through hard times?', options: ['He got revenge', 'He stayed patient and forgave', 'He ran away forever'], answer: 1 },
      prophetLesson('Prophet Yusuf (AS)', 'Yusuf (AS) is called the most beautiful story in the Quran. Patience, honesty, and forgiveness can turn pain into something beautiful.')
    ]
  },

  {
    ...prophetMeta('yunus', 'Inside the Whale', 'Prophet Yunus (AS) makes dua', 'Prophet Yunus (AS)', 6, 25),
    scenes: [
      { type: 'title', title: 'Inside the Whale', subtitle: 'Never stop making dua', illustration: 'ocean-whale' },
      { type: 'narration', text: 'Prophet Yunus (AS) was sent to teach his people. When they ignored him, he left upset — without waiting for Allah\'s command.', illustration: 'ocean-whale', pose: 'sad' },
      { type: 'narration', text: 'A great whale swallowed him in the deep, dark ocean. There was no friend, no light — only Allah.', pose: 'scared' },
      { type: 'dialogue', character: 'Yunus (AS)', side: 'left', pose: 'pray', text: 'La ilaha illa Anta, Subhanaka, inni kuntu min adh-dhalimin. There is no god but You — I was wrong.' },
      { type: 'dialogue', character: 'Teacher', side: 'right', pose: 'kind', text: 'Allah heard his dua in the belly of the whale. He forgave him and brought him safely to the shore.' },
      { type: 'narration', text: 'Later, his whole people believed! Yunus (AS) learned that Allah\'s mercy is bigger than any mistake.', pose: 'kind' },
      { type: 'question', question: 'What did Yunus (AS) do inside the whale?', options: ['He slept', 'He made dua to Allah', 'He gave up'], answer: 1 },
      prophetLesson('Prophet Yunus (AS)', 'No matter how dark it feels, keep talking to Allah. His mercy reaches us even in the deepest places.')
    ]
  },

  {
    ...prophetMeta('sulaiman', 'The Talking Ants', 'Prophet Sulaiman (AS) hears the smallest voice', 'Prophet Sulaiman (AS)', 7, 25),
    scenes: [
      { type: 'title', title: 'The Talking Ants', subtitle: 'A kingdom like no other', illustration: 'garden-flowers' },
      { type: 'narration', text: 'Allah gave Prophet Sulaiman (AS) a amazing kingdom. He understood the speech of birds and animals — a gift no king on earth had!', illustration: 'garden-flowers', pose: 'walk' },
      { type: 'narration', text: 'One day his army marched through a valley. A tiny ant queen cried out: "Ants! Go inside your homes so Sulaiman\'s army does not crush you!"', pose: 'excited' },
      { type: 'dialogue', character: 'Teacher', side: 'right', pose: 'talk', text: 'Sulaiman (AS) heard the ant — the tiniest creature — and smiled. He stopped his army so the ants would be safe.' },
      { type: 'dialogue', character: 'Fatima', side: 'left', pose: 'excited', text: 'Even with all that power, he cared about a little ant!' },
      { type: 'narration', text: 'Sulaiman (AS) thanked Allah for every blessing and asked to be grateful until his last breath.', cast: ['Fatima', 'Ali'], pose: 'learn' },
      { type: 'question', question: 'Why did Sulaiman (AS) stop his army?', options: ['He was tired', 'To protect the tiny ants', 'He got lost'], answer: 1 },
      prophetLesson('Prophet Sulaiman (AS)', 'Real strength is being gentle with those who are small and weak. Sulaiman (AS) used his power with mercy and gratitude.')
    ]
  },

  {
    ...prophetMeta('isa', 'The Kind Miracle', 'Prophet Isa (AS) heals by Allah\'s leave', 'Prophet Isa (AS)', 8, 25),
    scenes: [
      { type: 'title', title: 'The Kind Miracle', subtitle: 'Born with a special sign', illustration: 'peace-night' },
      { type: 'narration', text: 'Prophet Isa (AS) was born to Maryam (AS), a righteous woman loved by Allah. His birth itself was a miracle — a sign of Allah\'s power.', pose: 'kind' },
      { type: 'narration', text: 'As a baby, Isa (AS) spoke from the cradle with Allah\'s permission, defending his mother and teaching the truth.', cast: ['Teacher'], pose: 'learn' },
      { type: 'dialogue', character: 'Teacher', side: 'right', pose: 'talk', text: 'When he grew up, Isa (AS) healed the sick and helped the poor — always saying: by Allah\'s permission, not by my own power.' },
      { type: 'dialogue', character: 'Amina', side: 'left', pose: 'think', text: 'So the miracle comes from Allah, not from the prophet himself?' },
      { type: 'dialogue', character: 'Teacher', side: 'right', pose: 'kind', text: 'Yes! Every prophet teaches the same message: worship Allah alone and be good to people.' },
      { type: 'question', question: 'Where did Isa\'s (AS) miracles come from?', options: ['From himself', 'From Allah\'s permission', 'From magic tricks'], answer: 1 },
      prophetLesson('Prophet Isa (AS)', 'Isa (AS) was kind, honest, and devoted to Allah. Muslims love and respect him as a great prophet — not God, but a beloved servant of Allah.')
    ]
  },

  {
    ...prophetMeta('dawud', 'The Brave Shepherd', 'Prophet Dawud (AS) stands up to a giant', 'Prophet Dawud (AS)', 9, 25),
    scenes: [
      { type: 'title', title: 'The Brave Shepherd', subtitle: 'Small but courageous', illustration: 'default' },
      { type: 'narration', text: 'Dawud (AS) was a young shepherd boy who watched his sheep carefully. He practiced slingshots to protect them from wild animals.', pose: 'walk' },
      { type: 'narration', text: 'An army faced a huge warrior named Jalut (Goliath). Everyone was terrified — except Dawud (AS).', cast: ['Omar'], pose: 'scared' },
      { type: 'dialogue', character: 'Baba', side: 'right', pose: 'talk', text: 'Dawud (AS) said: Allah helped me against wolves. He will help me now. He put his trust in Allah, not in size or armor.' },
      { type: 'narration', text: 'With Allah\'s help, Dawud (AS) defeated Jalut. He became a king and prophet who ruled with justice.', pose: 'excited' },
      { type: 'question', question: 'What made Dawud (AS) brave?', options: ['Heavy armor', 'Trust in Allah', 'A big army'], answer: 1 },
      prophetLesson('Prophet Dawud (AS)', 'Dawud (AS) shows us that courage means trusting Allah and standing up for what is right — even when you feel small.')
    ]
  },

  {
    ...prophetMeta('ayyub', 'The Patient Heart', 'Prophet Ayyub (AS) never stopped trusting', 'Prophet Ayyub (AS)', 10, 25),
    scenes: [
      { type: 'title', title: 'The Patient Heart', subtitle: 'When life gets really hard', illustration: 'peace-night' },
      { type: 'narration', text: 'Prophet Ayyub (AS) had a beautiful life — a loving family, good health, and wealth. He always thanked Allah.', pose: 'happy' },
      { type: 'narration', text: 'Then one test after another came. He lost his health and his riches. Some friends even turned away. But Ayyub (AS) never blamed Allah.', cast: ['Sara'], pose: 'sad' },
      { type: 'dialogue', character: 'Nana', side: 'right', pose: 'kind', text: 'He kept making dua: "Harm has touched me, and You are the Most Merciful." He knew Allah was listening.' },
      { type: 'narration', text: 'Allah answered! He restored Ayyub\'s health and doubled his blessings. Patience turned pain into joy.', pose: 'kind' },
      { type: 'question', question: 'What did Ayyub (AS) do during hard times?', options: ['He stopped believing', 'He stayed patient and kept making dua', 'He got angry at everyone'], answer: 1 },
      prophetLesson('Prophet Ayyub (AS)', 'Sabrun jameel — beautiful patience. When tests come, we can cry, make dua, and trust that Allah has a plan.')
    ]
  },

  {
    ...prophetMeta('salih', 'The Special Camel', 'Prophet Salih (AS) and the people of Thamud', 'Prophet Salih (AS)', 11, 25),
    scenes: [
      { type: 'title', title: 'The Special Camel', subtitle: 'A sign from Allah', illustration: 'default' },
      { type: 'narration', text: 'Prophet Salih (AS) lived among the people of Thamud, who carved homes from mountains. They were strong but proud and unfair.', pose: 'walk' },
      { type: 'narration', text: 'They demanded a miracle. Allah sent a huge, beautiful she-camel from the rocks — a clear sign no one could deny.', pose: 'excited' },
      { type: 'dialogue', character: 'Teacher', side: 'right', pose: 'talk', text: 'Salih (AS) said: let the camel drink on her day, and you drink on yours. Share fairly. But some people were cruel to the camel.' },
      { type: 'dialogue', character: 'Ali', side: 'left', pose: 'sad', text: 'They hurt Allah\'s sign! That was so wrong.' },
      { type: 'narration', text: 'Because they rejected the truth and harmed the camel, they lost everything. Salih (AS) and the believers were saved.', pose: 'sad' },
      { type: 'question', question: 'What did Salih (AS) ask his people to do?', options: ['Worship idols', 'Be fair and believe in Allah', 'Leave the mountains'], answer: 1 },
      prophetLesson('Prophet Salih (AS)', 'Allah sends signs to guide us. Salih (AS) teaches us to be fair, gentle to animals, and listen when truth is clear.')
    ]
  },

  {
    ...prophetMeta('muhammad', 'The Trustworthy One', 'Prophet Muhammad ﷺ as a boy', 'Prophet Muhammad ﷺ', 0, 30),
    scenes: [
      { type: 'title', title: 'The Trustworthy One', subtitle: 'They called him Al-Amin', illustration: 'masjid' },
      { type: 'narration', text: 'Even before he became a prophet, Muhammad ﷺ was known in Makkah as Al-Amin — the Trustworthy One. Everyone respected his honesty.', illustration: 'masjid', pose: 'walk' },
      { type: 'narration', text: 'As a boy, he worked as a shepherd. He cared for sheep gently, just like he later cared for people.', pose: 'kind' },
      { type: 'dialogue', character: 'Baba', side: 'right', pose: 'talk', text: 'Once, people stored their valuables with him because they trusted him completely — even his enemies called him truthful!' },
      { type: 'dialogue', character: 'Yusuf', side: 'left', pose: 'think', text: 'So he was honest even when nobody was watching?' },
      { type: 'dialogue', character: 'Baba', side: 'right', pose: 'kind', text: 'Especially then! Allah sees everything. Later, at age 40, he received the Quran and became the last prophet for all of us.' },
      { type: 'narration', text: 'We say sallallahu alayhi wa sallam — peace and blessings upon him — whenever we mention his name.', cast: ['Yusuf', 'Baba'], pose: 'learn' },
      { type: 'question', question: 'What nickname did people give Muhammad ﷺ?', options: ['The Fast Runner', 'Al-Amin (The Trustworthy)', 'The Quiet One'], answer: 1 },
      prophetLesson('Prophet Muhammad ﷺ', 'The Prophet ﷺ was honest, kind, and brave. We follow his sunnah — the beautiful way he lived — in how we speak, pray, and treat others.')
    ]
  },

  {
    ...prophetMeta('zakariyya', 'The Dua for a Son', 'Prophet Zakariyya (AS) and Yahya (AS)', 'Prophet Zakariyya (AS)', 2, 25),
    scenes: [
      { type: 'title', title: 'The Dua for a Son', subtitle: 'Never too old for hope', illustration: 'dua-hands' },
      { type: 'narration', text: 'Prophet Zakariyya (AS) was very old. He and his wife had no children, but his heart still longed to serve Allah in a special way.', illustration: 'dua-hands', pose: 'pray' },
      { type: 'dialogue', character: 'Mama', side: 'right', pose: 'kind', text: 'He saw Maryam (AS) cared for with amazing blessings. It reminded him to ask Allah — even for things that seem impossible.' },
      { type: 'narration', text: 'He made a quiet, sincere dua in the prayer corner. Allah answered! He gave him a son — Yahya (AS) — who also became a prophet.', pose: 'pray' },
      { type: 'dialogue', character: 'Amina', side: 'left', pose: 'excited', text: 'So we should keep asking Allah, even when it feels impossible?' },
      { type: 'dialogue', character: 'Mama', side: 'right', pose: 'talk', text: 'Yes, habibi. Allah hears every whisper. His timing is always perfect.' },
      { type: 'question', question: 'What did Zakariyya (AS) do when he wanted something?', options: ['He complained to people', 'He made sincere dua to Allah', 'He gave up'], answer: 1 },
      prophetLesson('Prophet Zakariyya (AS)', 'Zakariyya (AS) teaches us that dua opens doors we cannot see. Keep asking Allah with a hopeful heart.')
    ]
  },

  {
    ...prophetMeta('ilyas', 'The Honest Helper', 'Prophet Ilyas (AS) calls people back', 'Prophet Ilyas (AS)', 4, 22),
    scenes: [
      { type: 'title', title: 'The Honest Helper', subtitle: 'Standing up for truth', illustration: 'masjid' },
      { type: 'narration', text: 'Prophet Ilyas (AS) lived among people who forgot Allah and worshipped a false god called Baal. He spoke clearly and bravely.', illustration: 'masjid', pose: 'talk' },
      { type: 'dialogue', character: 'Teacher', side: 'right', pose: 'talk', text: 'He did not yell to show off. He invited with wisdom: come back to Allah, who gives rain, food, and life.' },
      { type: 'narration', text: 'Some people listened and changed. Others refused. Ilyas (AS) kept going — prophets never stop caring.', cast: ['Omar', 'Sara'], pose: 'learn' },
      { type: 'question', question: 'What did Ilyas (AS) invite people to do?', options: ['Worship idols', 'Return to worshipping Allah alone', 'Hide in caves'], answer: 1 },
      prophetLesson('Prophet Ilyas (AS)', 'Ilyas (AS) reminds us to speak up for truth with kindness — and to worship Allah alone.')
    ]
  }
];

function getProphetStoryById(id) {
  return PROPHET_STORIES.find(s => s.id === id) || null;
}

function getProphetStoryForCycle(cycleIndex) {
  return PROPHET_STORIES[cycleIndex % PROPHET_STORIES.length];
}

if (typeof window !== 'undefined') {
  window.PROPHET_STORIES = PROPHET_STORIES;
  window.getProphetStoryById = getProphetStoryById;
  window.getProphetStoryForCycle = getProphetStoryForCycle;
}
