/* ===== Name stories (ids 7–99) — one coherent story per Name, tied to its meaning ===== */

const NAME_GROUP_FRAMES = {
  mercy: {
    illustration: 'share-kindness',
    titles: ['Mercy Like Rain', 'A Kindness Reminder', 'Mercy for Everyone'],
    subtitles: ['Allah\'s mercy reaches far', 'A gentle lesson', 'Kindness all around'],
    hooks: [
      'After the rain, the whole park glistened — puddles, trees, and even the tiniest ants had something to drink.',
      'At the masjid bake sale, everyone shared cupcakes, even the kid who forgot his money.',
      'A stray cat waited by the door. {hero} left water and crumbs without being asked.'
    ],
    wonder: [
      '{hero} asked, "Does Allah\'s mercy reach animals and people who make mistakes too?"',
      '{hero} wondered, "Can Allah\'s mercy be bigger than the whole sky?"',
      '{buddy} whispered, "I messed up today… is Allah still merciful?"'
    ],
    close: [
      '{hero} felt warm inside — like mercy was not just a word, but something real from Allah.',
      'They made a quiet dua. The worry felt smaller, and hope felt bigger.',
      '{buddy} smiled. "So Allah cares about all of us — not just perfect people."'
    ]
  },
  majesty: {
    illustration: 'crown-hill',
    titles: ['The Real King', 'Stars and Majesty', 'Who Rules Everything?'],
    subtitles: ['Looking up at the sky', 'A lesson about greatness', 'Allah\'s majesty'],
    hooks: [
      '{hero} lay on the grass counting stars. Each one looked tiny, but together they filled the sky.',
      'The class made paper crowns. Everyone laughed about who was "king of the classroom."',
      '{hero} visited the masjid and stared at the high dome — quiet, peaceful, and huge.'
    ],
    wonder: [
      '{hero} asked, "Who is the real King of all these stars and worlds?"',
      '{buddy} said, "My crown is cardboard… who is King of everything for real?"',
      '{hero} thought, "Kings on earth only rule small places. Who rules it all?"'
    ],
    close: [
      '{hero} felt small in a good way — awed by how great Allah is.',
      'The paper crowns seemed silly now. Allah\'s majesty filled {hero}\'s heart instead.',
      '{buddy} whispered, "SubhanAllah… only Allah is the true King."'
    ]
  },
  creation: {
    illustration: 'garden-flowers',
    titles: ['Allah the Creator', 'Seeds and Stars', 'Made by Al-Khaliq'],
    subtitles: ['Nature all around', 'Signs of creation', 'Allah made it all'],
    hooks: [
      '{hero} planted a seed in a cup. Days later, a green sprout appeared like a tiny miracle.',
      'Butterflies, clouds, and bees — the garden felt alive with Allah\'s creation.',
      '{hero} drew the sun, moon, and mountains for homework. So much beauty in one page!'
    ],
    wonder: [
      '{hero} asked, "Who made all of this from nothing?"',
      '{buddy} said, "This seed had no plant inside it yesterday. How?"',
      '{hero} wondered, "Could anyone besides Allah create a whole universe?"'
    ],
    close: [
      '{hero} looked at the sprout with new eyes — a sign of Al-Khaliq.',
      'Every flower and every star pointed back to the One who created them.',
      '{buddy} said, "MashaAllah — creation is like Allah\'s signature everywhere."'
    ]
  },
  forgiveness: {
    illustration: 'dua-hands',
    titles: ['A Fresh Start', 'Sorry and Forgiveness', 'Allah Forgives'],
    subtitles: ['A mistake and a dua', 'Cleaning the heart', 'Hope after sorry'],
    hooks: [
      '{hero} said something mean to {buddy} and regretted it right away.',
      'After breaking a cup by accident, {hero} hid until {grownup} called gently.',
      '{hero} forgot homework again and felt like a failure.'
    ],
    wonder: [
      '{hero} asked, "If I say sorry to Allah, will He forgive me?"',
      '{buddy} said, "I feel messy inside. Can Allah wipe it clean?"',
      '{hero} whispered, "I don\'t want this mistake to stay forever."'
    ],
    close: [
      '{hero} made dua, said sorry, and tried again. Hope came back.',
      '{buddy} hugged {hero}. "Allah loves those who turn back to Him."',
      'The heart felt lighter — forgiveness is real with Allah.'
    ]
  },
  power: {
    illustration: 'stars-sky',
    titles: ['Allah Is Powerful', 'Storms and Strength', 'No One Like Allah'],
    subtitles: ['Thunder in the distance', 'Allah\'s power', 'Trusting the Strong'],
    hooks: [
      'Thunder rumbled and {hero} watched lightning flash far away — powerful and awe-inspiring.',
      'Waves at the beach were huge. {hero} stepped back, amazed by the ocean.',
      'A strong wind bent the trees. {hero} held {buddy}\'s hand on the walk home.'
    ],
    wonder: [
      '{hero} asked, "Who controls the thunder and the sea?"',
      '{buddy} said, "That storm is loud… who is stronger than all of it?"',
      '{hero} thought, "Allah must be more powerful than anything I fear."'
    ],
    close: [
      'Fear shrank and trust grew. Allah\'s power protects those who believe.',
      '{hero} said "SubhanAllah" and felt brave again.',
      '{buddy} nodded. "Allah is in control — even when things look scary."'
    ]
  },
  provision: {
    illustration: 'food-dates',
    titles: ['Allah Provides', 'Food and Gratitude', 'Rizq from Allah'],
    subtitles: ['Dinner table gratitude', 'Allah gives what we need', 'Thankful hearts'],
    hooks: [
      '{hero} helped set the table. Dates, rice, and warm bread — alhamdulillah for food!',
      'At the grocery store, {hero} noticed how many kinds of fruit Allah placed on earth.',
      'When {buddy} forgot lunch, {hero} shared half a sandwich without being asked.'
    ],
    wonder: [
      '{hero} asked, "Who sends us food and rizq every day?"',
      '{buddy} said, "We worked for this food, but who gave us the ability and the earth?"',
      '{hero} wondered, "Does Allah provide for birds and fish too?"'
    ],
    close: [
      'They said "Alhamdulillah" together — grateful for Allah\'s provision.',
      '{hero} felt happy sharing. Allah provides, and we can share too.',
      'Every meal became a small reminder of Allah\'s care.'
    ]
  },
  knowledge: {
    illustration: 'book-learn',
    titles: ['Allah Knows All', 'Questions and Answers', 'The All-Knowing'],
    subtitles: ['Homework and wonder', 'Allah\'s knowledge', 'Learning with trust'],
    hooks: [
      '{hero} studied for a quiz. Some answers came easily, others were hard.',
      'In Quran class, {hero} learned a new ayah and felt curious about its meaning.',
      '{buddy} asked a question nobody in class could answer.'
    ],
    wonder: [
      '{hero} asked, "Does Allah know what I\'m thinking right now?"',
      '{buddy} said, "Allah knows the answer even when the teacher doesn\'t?"',
      '{hero} whispered, "I prepare, but who knows what will happen tomorrow?"'
    ],
    close: [
      '{hero} studied with effort and trusted Allah with the result.',
      'Knowledge felt safer knowing Al-Alim sees every effort.',
      '{buddy} smiled. "Allah knows everything — even what we hide in our hearts."'
    ]
  },
  senses: {
    illustration: 'stars-sky',
    titles: ['Allah Sees and Hears', 'Aware of Everything', 'Nothing Is Hidden'],
    subtitles: ['Quiet honesty', 'Allah is aware', 'Doing good in secret'],
    hooks: [
      '{hero} returned extra change at the store without anyone watching.',
      'In a quiet room, {hero} made dua softly — no one else could hear.',
      '{buddy} admitted a mistake before anyone found out.'
    ],
    wonder: [
      '{hero} asked, "Does Allah see good deeds even when nobody else does?"',
      '{buddy} said, "I whispered my dua… does Allah hear whispers?"',
      '{hero} thought, "Allah sees my heart, not just my outside."'
    ],
    close: [
      '{hero} chose honesty because Allah is As-Sami\' and Al-Basir.',
      'Secret good deeds felt special — a gift for Allah alone.',
      '{buddy} said, "That makes me want to do the right thing even when alone."'
    ]
  },
  justice: {
    illustration: 'school',
    titles: ['Fair and Just', 'Standing Up for Fairness', 'Allah Is Just'],
    subtitles: ['Playground fairness', 'Allah\'s justice', 'Choosing what\'s right'],
    hooks: [
      'Two kids argued over turns on the swing. {hero} suggested a fair timer.',
      'During a game, {buddy} was left out. {hero} spoke up kindly.',
      'Someone cheated on a quiz. {hero} felt upset inside.'
    ],
    wonder: [
      '{hero} asked, "Does Allah love when we are fair?"',
      '{buddy} said, "Will Allah help people who were treated unfairly?"',
      '{hero} wondered, "Justice means Allah never wrongs anyone, right?"'
    ],
    close: [
      'They chose fairness even when it was hard. Allah loves justice.',
      '{hero} felt proud for standing up kindly — Al-Adl sees all.',
      '{buddy} said, "Allah is the most Just. That makes me feel safe."'
    ]
  },
  greatness: {
    illustration: 'crown-hill',
    titles: ['Allah Is Great', 'Small Me, Great Allah', 'Signs of Greatness'],
    subtitles: ['Feeling awe', 'Allah\'s greatness', 'Humble hearts'],
    hooks: [
      'From a hilltop, {hero} saw the town look tiny — houses like toy blocks.',
      'The ocean horizon seemed endless. {hero} felt very small.',
      'In salah, {hero} stood still and felt how great Allah is.'
    ],
    wonder: [
      '{hero} asked, "How great is Allah compared to everything on earth?"',
      '{buddy} said, "We are small… but Allah is Al-Kabir — the Great!"',
      '{hero} whispered, "Allahu Akbar — Allah is greater than my worries."'
    ],
    close: [
      'Humility felt sweet — trusting the Greatest.',
      '{hero}\'s problems looked smaller next to Allah\'s greatness.',
      '{buddy} grinned. "Allahu Akbar really means something now."'
    ]
  },
  beauty: {
    illustration: 'garden-flowers',
    titles: ['Beautiful Names', 'Beauty Around Us', 'Allah the Beautiful'],
    subtitles: ['Sunset colors', 'Beauty in creation', 'Al-Jameel'],
    hooks: [
      'Sunset painted the sky orange and pink. {hero} stopped to watch.',
      'Calligraphy on the masjid wall looked elegant and peaceful.',
      '{hero} arranged flowers for the iftar table — simple and lovely.'
    ],
    wonder: [
      '{hero} asked, "Who made beauty in the world?"',
      '{buddy} said, "Pretty things remind me of Allah… is that on purpose?"',
      '{hero} thought, "Allah is Beautiful and loves beauty."'
    ],
    close: [
      'Beauty became a reminder of Allah\'s Name, not just decoration.',
      '{hero} said "SubhanAllah" at the sunset.',
      '{buddy} nodded. "Creation reflects the Creator."'
    ]
  },
  wisdom: {
    illustration: 'book-learn',
    titles: ['Wise and Gentle', 'Allah\'s Wisdom', 'Trust the Plan'],
    subtitles: ['When plans change', 'Allah knows best', 'Al-Hakim'],
    hooks: [
      'The picnic was cancelled because of rain. {hero} was disappointed.',
      'A lost toy turned up later in a place {hero} never checked.',
      '{buddy} did not get the role they wanted in the school play.'
    ],
    wonder: [
      '{hero} asked, "Does Allah have wisdom even when things go wrong?"',
      '{buddy} said, "Maybe there\'s a reason we cannot see yet?"',
      '{hero} thought, "Allah\'s plan is wiser than my plan."'
    ],
    close: [
      'Disappointment softened into trust. Allah is Al-Hakim.',
      '{hero} said "Alhamdulillah anyway" and meant it a little more.',
      '{buddy} smiled. "Allah knows what is best for us."'
    ]
  },
  life: {
    illustration: 'garden-flowers',
    titles: ['The Ever-Living', 'Life and Gratitude', 'Al-Hayy'],
    subtitles: ['Morning energy', 'Allah gives life', 'Alive with purpose'],
    hooks: [
      'Morning birds sang and the world felt awake. {hero} stretched and smiled.',
      'A wilted plant perked up after watering — life returned!',
      '{hero} hugged {grownup} and felt grateful to be alive.'
    ],
    wonder: [
      '{hero} asked, "Who keeps our hearts beating every second?"',
      '{buddy} said, "Allah gives life to everything living?"',
      '{hero} whispered, "Allah is Al-Hayy — always alive, never sleeping."'
    ],
    close: [
      'Every breath felt like a gift from Al-Hayy.',
      '{hero} made dua: "Thank You for life, Allah."',
      '{buddy} said, "That makes me want to use my life in good ways."'
    ]
  },
  strength: {
    illustration: 'crown-hill',
    titles: ['Strong and Steady', 'Allah\'s Strength', 'When We Feel Weak'],
    subtitles: ['Trying again', 'Strength from Allah', 'Al-Qawi'],
    hooks: [
      '{hero} tried to lift a heavy box for {grownup} and could not — yet.',
      'After falling off a bike, {hero} got back on with shaky knees.',
      '{buddy} was nervous before a speech. Hands trembling, heart racing.'
    ],
    wonder: [
      '{hero} asked, "Can Allah give me strength when I feel weak?"',
      '{buddy} said, "Who is stronger than every strong thing?"',
      '{hero} thought, "Allah is Al-Qawi — I can rely on Him."'
    ],
    close: [
      '{hero} tried again with dua. Strength came step by step.',
      'Weakness was okay — Allah\'s strength is enough.',
      '{buddy} finished the speech. "Alhamdulillah — Allah helped me."'
    ]
  },
  eternal: {
    illustration: 'peace-night',
    titles: ['Forever with Allah', 'Before and After', 'Al-Awwal and Al-Akhir'],
    subtitles: ['Night thoughts', 'Allah is eternal', 'Time and trust'],
    hooks: [
      'Looking at old family photos, {hero} asked about grandparents long ago.',
      'Stars felt ancient. {hero} wondered how long they had been shining.',
      'Before sleep, {hero} thought about yesterday, today, and tomorrow.'
    ],
    wonder: [
      '{hero} asked, "Allah was here before everything — and will be after?"',
      '{buddy} said, "Time confuses me… but Allah is not confused."',
      '{hero} whispered, "Allah is the First and the Last."'
    ],
    close: [
      'Time felt less scary. Allah is eternal and in control.',
      '{hero} closed eyes trusting the One who never ends.',
      '{buddy} yawned. "Allah was with us today and will be tomorrow too."'
    ]
  },
  oneness: {
    illustration: 'masjid',
    titles: ['One Allah', 'No Partners', 'Al-Wahid and Al-Ahad'],
    subtitles: ['Tawheed for kids', 'Allah is One', 'Pure worship'],
    hooks: [
      'In class someone asked how many gods Muslims believe in.',
      '{hero} saw many devices but one charger that fit — one right match.',
      'Stars, sun, and moon — many signs, but {hero} worships One Creator.'
    ],
    wonder: [
      '{hero} asked, "Why do we say Allah is One with no partners?"',
      '{buddy} said, "Only Allah deserves our best worship, right?"',
      '{hero} thought, "Al-Ahad means One — unique and alone in worthiness."'
    ],
    close: [
      '{hero} said clearly: "We worship Allah alone."',
      'Tawheed felt simple and strong in the heart.',
      '{buddy} smiled. "One Allah — that\'s our beautiful belief."'
    ]
  },
  hidden: {
    illustration: 'peace-night',
    titles: ['Seen and Unseen', 'Allah Knows Hidden Things', 'Az-Zahir and Al-Batin'],
    subtitles: ['Beyond what eyes see', 'Hidden wisdom', 'Trust in Allah'],
    hooks: [
      '{hero} could not see air, but felt the breeze — real though invisible.',
      'Roots grew under the soil where nobody looked.',
      '{buddy} felt nervous inside but smiled outside. {hero} noticed.'
    ],
    wonder: [
      '{hero} asked, "Allah sees what people cannot see?"',
      '{buddy} said, "My worry is hidden… does Allah know?"',
      '{hero} thought, "Allah is the Hidden and the Manifest."'
    ],
    close: [
      'Hidden feelings were safe with Allah.',
      '{hero} made honest dua about secret worries.',
      '{buddy} felt understood — by Allah, even if not by everyone.'
    ]
  },
  goodness: {
    illustration: 'share-kindness',
    titles: ['All Good Is from Allah', 'Kindness Flows', 'Ar-Rahman\'s gifts'],
    subtitles: ['Good deeds', 'Allah is good', 'Sharing blessings'],
    hooks: [
      '{hero} helped an elderly neighbor carry groceries up the steps.',
      'A friend shared notes when {buddy} missed school — pure kindness.',
      'Warm soup on a cold day felt like a hug from Allah.'
    ],
    wonder: [
      '{hero} asked, "Does all good come from Allah?"',
      '{buddy} said, "When people are kind, is that also Allah\'s gift?"',
      '{hero} thought, "Every good thing traces back to Allah."'
    ],
    close: [
      '{hero} wanted to pass goodness forward.',
      'Kindness linked hearts to Allah\'s Names.',
      '{buddy} said, "Let\'s be reason someone says Alhamdulillah today."'
    ]
  },
  kingdom: {
    illustration: 'crown-hill',
    titles: ['Allah\'s Kingdom', 'Owner of Everything', 'Malik-ul-Mulk'],
    subtitles: ['Who owns the world?', 'Allah\'s dominion', 'Trust the King'],
    hooks: [
      '{hero} visited a museum full of treasures — gold, jewels, ancient crowns.',
      'A "Private Property" sign made {hero} think about who owns the land.',
      '{buddy} said, "My house is small, but who owns the whole planet?"'
    ],
    wonder: [
      '{hero} asked, "Does everything belong to Allah?"',
      '{buddy} said, "Kings own countries… who owns all kingdoms?"',
      '{hero} whispered, "Malik-ul-Mulk — King of all dominion."'
    ],
    close: [
      'Nothing felt permanently "mine" — all belongs to Allah.',
      '{hero} felt safe: the true King cares for His servants.',
      '{buddy} nodded. "We\'re cared for by the King of kings."'
    ]
  },
  wealth: {
    illustration: 'wallet-honest',
    titles: ['Honest Wealth', 'Trust and Rizq', 'Al-Ghani'],
    subtitles: ['Finding money', 'Allah is Rich', 'Honesty first'],
    hooks: [
      '{hero} found coins on the playground and turned them in to the teacher.',
      '{buddy} wanted a toy but learned to say "in sha Allah" instead of demanding.',
      '{grownup} explained that rizq comes from Allah, not just wallets.'
    ],
    wonder: [
      '{hero} asked, "Allah is rich — does He need our money?"',
      '{buddy} said, "Why be honest about small coins?"',
      '{hero} thought, "Allah provides in halal ways when we trust Him."'
    ],
    close: [
      'Honesty felt better than any coin found.',
      '{hero} trusted Allah\'s provision over greed.',
      '{buddy} said, "Al-Ghani is free of need — we need Him."'
    ]
  },
  light: {
    illustration: 'stars-sky',
    titles: ['Light and Guidance', 'An-Nur', 'Out of Darkness'],
    subtitles: ['Lantern glow', 'Allah\'s light', 'Guided hearts'],
    hooks: [
      'Power went out during a storm. One lantern made the room feel safe.',
      '{hero} read Quran and felt calm spread inside, like light.',
      'A dark hallway felt scary until {grownup} opened the door to brightness.'
    ],
    wonder: [
      '{hero} asked, "Can Allah put light in our hearts?"',
      '{buddy} said, "Guidance feels like seeing after being lost?"',
      '{hero} thought, "An-Nur — Allah is the Light."'
    ],
    close: [
      'Heart-light felt stronger than lamp-light.',
      '{hero} asked Allah for guidance in a short dua.',
      '{buddy} whispered, "Light on light — that\'s a beautiful idea."'
    ]
  },
  eternal2: {
    illustration: 'peace-night',
    titles: ['Always Here', 'Allah Never Leaves', 'As-Samad'],
    subtitles: ['Needing Allah', 'The Eternal Refuge', 'Hold on to Allah'],
    hooks: [
      '{hero} felt lonely at a new school until {buddy} sat nearby.',
      'When sick in bed, {hero} needed help for every little thing.',
      'Everything else broke or ran out — toys, batteries, snacks.'
    ],
    wonder: [
      '{hero} asked, "Who do we need for everything, always?"',
      '{buddy} said, "People leave… but Allah stays?"',
      '{hero} thought, "As-Samad — everyone needs Him; He needs none."'
    ],
    close: [
      '{hero} clung to dua like a rope — Allah is always there.',
      'Needing Allah felt natural, not shameful.',
      '{buddy} said, "Allah is enough when nothing else is."'
    ]
  }
};

function pickFrom(arr, nameId, salt) {
  if (!arr?.length) return '';
  const idx = ((nameId * salt * 17 + salt * 13) % arr.length + arr.length) % arr.length;
  return arr[idx];
}

function fillTemplate(str, vars) {
  return String(str).replace(/\{(\w+)\}/g, (_, key) => vars[key] ?? '');
}

function getDistractorMeanings(name, count) {
  if (typeof NAMES_99 === 'undefined') return ['Something else', 'Nothing'];
  const pool = NAMES_99.filter(n => n.id !== name.id && n.meaning !== name.meaning);
  const related = new Set(name.relatedIds || []);
  const relatedPool = pool.filter(n => related.has(n.id));
  const source = relatedPool.length >= count ? relatedPool : pool;
  const picked = [];
  for (let i = 0; i < source.length && picked.length < count; i++) {
    const idx = (name.id * 13 + i * 5) % source.length;
    const m = source[idx].meaning;
    if (!picked.includes(m)) picked.push(m);
  }
  while (picked.length < count) picked.push('Something else');
  return picked.slice(0, count);
}

function shuffleOptions(name, correct) {
  const wrong = getDistractorMeanings(name, 2);
  const options = [correct, ...wrong];
  for (let i = options.length - 1; i > 0; i--) {
    const j = (name.id + i * 7) % (i + 1);
    [options[i], options[j]] = [options[j], options[i]];
  }
  return { options, answer: options.indexOf(correct) };
}

function buildUniqueNameStoryScenes(name, cast) {
  const hero = cast.hero;
  const buddy = cast.buddy;
  const grownup = cast.grownup;
  const trans = name.transliteration;
  const meaning = name.meaning;
  const vars = { hero, buddy, grownup };
  const group = name.group || 'mercy';
  const frame = NAME_GROUP_FRAMES[group] || NAME_GROUP_FRAMES.mercy;
  const id = name.id;

  const title = pickFrom(frame.titles, id, 3);
  const subtitle = pickFrom(frame.subtitles, id, 5);
  const hook = fillTemplate(pickFrom(frame.hooks, id, 7), vars);
  const wonder = fillTemplate(pickFrom(frame.wonder, id, 11), vars);
  const close = fillTemplate(pickFrom(frame.close, id, 13), vars);
  const teaching = (name.story || `${trans} means ${meaning}.`).trim();
  const quiz = shuffleOptions(name, meaning);

  return [
    { type: 'title', title, subtitle, illustration: frame.illustration },
    { type: 'narration', text: `${hook} ${wonder}` },
    {
      type: 'dialogue',
      character: grownup,
      side: 'right',
      text: `${grownup} smiled. "Today we learn ${trans} — ${meaning}. ${teaching}"`
    },
    { type: 'narration', text: close },
    {
      type: 'question',
      question: `What does ${trans} mean?`,
      options: quiz.options,
      answer: quiz.answer
    },
    {
      type: 'lesson',
      title: `Meet ${trans}`,
      text: `${trans} (${name.arabic}) means "${meaning}." Tap the Name lesson next to practice!`
    }
  ];
}

function buildUniqueNameStory(name, storyMeta) {
  const cast = typeof KID_CASTS !== 'undefined'
    ? KID_CASTS[name.id % KID_CASTS.length]
    : { hero: 'Amina', buddy: 'Yusuf', grownup: 'Mama' };
  const scenes = buildUniqueNameStoryScenes(name, cast);
  const titleScene = scenes.find(s => s.type === 'title');

  return {
    ...storyMeta(
      name,
      titleScene?.title || `Story of ${name.transliteration}`,
      titleScene?.subtitle || `Discover ${name.transliteration}`
    ),
    scenes
  };
}

if (typeof window !== 'undefined') {
  window.buildUniqueNameStory = buildUniqueNameStory;
}
