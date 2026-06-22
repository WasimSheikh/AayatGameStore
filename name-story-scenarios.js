/* ===== Name stories (ids 7–99) — one coherent story per Name, tied to its meaning ===== */

const GROWNUP_TEACH_LINES = [
  '{grownup} grinned. "Okay, smarty-pants — today\'s Name is {trans}: {meaning}. {teaching}"',
  '{grownup} said, trying not to smile. "{trans} means {meaning}. Write that on your brain, not just your homework."',
  '{grownup} nodded. "Listen up: {trans} — {meaning}. {teaching}"',
  '{grownup} ruffled {hero}\'s hair. "{trans} means {meaning}. {teaching}"'
];

const BUDDY_REACTIONS = [
  '{buddy} whispered, "Whoa. My brain just did a tiny backflip."',
  '{buddy} said, "So Allah is even cooler than superhero movies?"',
  '{buddy} blinked. "Wait… that makes SO much sense now."',
  '{buddy} grinned. "I\'m telling everyone at recess — but the Islamic version."',
  '{buddy} nodded fast. "My heart feels bigger. Like, spiritually bigger."'
];

const NAME_GROUP_FRAMES = {
  mercy: {
    illustration: 'share-kindness',
    titles: ['Mercy Like Rain', 'Pigeons With Attitude', 'The Extra-Special Sorry'],
    subtitles: ['Even pigeons get mercy', 'A soggy park adventure', 'Kindness overload'],
    hooks: [
      'After the rain, the whole park glistened — puddles, trees, and even ants wearing tiny invisible rain boots.',
      'At the masjid bake sale, {hero} dropped a cupcake. {buddy} ate the evidence. {grownup} saw everything anyway.',
      'A stray cat waited by the door looking offended, like someone forgot its birthday.'
    ],
    wonder: [
      '{hero} asked, "Does Allah\'s mercy reach animals and kids who accidentally eat floor-cupcake?"',
      '{hero} wondered, "Can Allah\'s mercy be bigger than the whole sky — and my messy room?"',
      '{buddy} whispered, "I messed up today… is Allah still merciful, or do I need to hide under the bed?"'
    ],
    close: [
      '{hero} felt warm inside — like mercy was a cozy blanket, not just a spelling word.',
      'They made a quiet dua. The worry shrank to the size of a grape.',
      '{buddy} smiled. "So Allah cares about all of us — even people who double-dip in the hummus."'
    ]
  },
  majesty: {
    illustration: 'crown-hill',
    titles: ['The Real King', 'Paper Plate Royalty', 'Who Rules Everything?'],
    subtitles: ['Spoiler: not Ali\'s block tower', 'A lesson about greatness', 'Crowns vs. reality'],
    hooks: [
      '{hero} lay on the grass counting stars. One looked like a pizza slice. Probably not halal in space.',
      'The class made paper crowns. {buddy} declared themselves "King of the Pencil Sharpener." Very majestic.',
      '{hero} visited the masjid and stared at the high dome — bigger than {buddy}\'s entire block kingdom.'
    ],
    wonder: [
      '{hero} asked, "Who is the real King of all these stars — and pencil sharpeners?"',
      '{buddy} said, "My crown is cardboard… who is King of EVERYTHING for real?"',
      '{hero} thought, "Earth kings only rule tiny pieces. Who rules it all without a paper plate?"'
    ],
    close: [
      '{hero} felt small in a good way — like awe, not like "lost in the grocery store" small.',
      'The paper crowns looked silly now. Allah\'s majesty filled {hero}\'s heart instead.',
      '{buddy} whispered, "SubhanAllah… only Allah is the true King. My kingdom didn\'t survive bedtime."'
    ]
  },
  creation: {
    illustration: 'garden-flowers',
    titles: ['Allah the Creator', 'The Sprout Surprise', 'Made by Al-Khaliq'],
    subtitles: ['Nature\'s tiny miracles', 'Seeds are sneaky', 'Allah made it all'],
    hooks: [
      '{hero} planted a seed in a cup. Days later — BOOM — a green sprout, like a vegetable magic trick.',
      'Butterflies, clouds, and one very confident bee who acted like he owned the garden.',
      '{hero} drew the sun, moon, and mountains for homework. The moon looked like a banana. Still beautiful.'
    ],
    wonder: [
      '{hero} asked, "Who made all of this from nothing — even bananas that look like moons?"',
      '{buddy} said, "This seed had NO plant yesterday. Did someone tiny live inside?!"',
      '{hero} wondered, "Could anyone besides Allah create a whole universe — and my little brother?"'
    ],
    close: [
      '{hero} looked at the sprout with new eyes — Allah\'s signature in green.',
      'Every flower and star pointed back to the One who created them.',
      '{buddy} said, "MashaAllah — creation is like Allah left little clues everywhere. Even in dirt."'
    ]
  },
  forgiveness: {
    illustration: 'dua-hands',
    titles: ['A Fresh Start', 'The Sorry Button', 'Allah Forgives'],
    subtitles: ['Oops → dua → try again', 'Cleaning the heart', 'Hope after sorry'],
    hooks: [
      '{hero} said something mean to {buddy} and regretted it faster than a dropped ice cream.',
      'After breaking a cup, {hero} hid under the table like a furniture ninja until {grownup} called gently.',
      '{hero} forgot homework again and felt like a human disaster emoji.'
    ],
    wonder: [
      '{hero} asked, "If I say sorry to Allah, will He forgive me — even for the table-ninja thing?"',
      '{buddy} said, "I feel messy inside. Can Allah wipe it clean, like wudu for the heart?"',
      '{hero} whispered, "I don\'t want this mistake to stick forever like gum on a shoe."'
    ],
    close: [
      '{hero} made dua, said sorry, and tried again. Hope came back wearing a smile.',
      '{buddy} hugged {hero}. "Allah loves when we turn back — even disaster emojis get fresh starts."',
      'The heart felt lighter — forgiveness is real with Allah, not just a grown-up lecture.'
    ]
  },
  power: {
    illustration: 'stars-sky',
    titles: ['Allah Is Powerful', 'Thunder Burrito', 'No One Like Allah'],
    subtitles: ['Loud sky, brave heart', 'Allah\'s power', 'Trust the Strong'],
    hooks: [
      'Thunder rumbled and {hero} jumped — then pretended it was on purpose. Classic.',
      'Waves at the beach were HUGE. {buddy} ran back like the ocean was chasing homework.',
      'A strong wind bent the trees. {hero} held {buddy}\'s hand and their hat flew away anyway.'
    ],
    wonder: [
      '{hero} asked, "Who controls the thunder — and my runaway hat?"',
      '{buddy} said, "That storm is LOUD… who is stronger than all of it?"',
      '{hero} thought, "Allah must be more powerful than anything that makes me hide under blankets."'
    ],
    close: [
      'Fear shrank to pocket-size. Trust grew to backpack-size.',
      '{hero} said "SubhanAllah" and felt brave again — hat optional.',
      '{buddy} nodded. "Allah is in control — even when the sky goes BOOM."'
    ]
  },
  provision: {
    illustration: 'food-dates',
    titles: ['Allah Provides', 'Snack Emergency', 'Rizq from Allah'],
    subtitles: ['Dinner table gratitude', 'Allah gives what we need', 'Share the sandwich'],
    hooks: [
      '{hero} helped set the table. Dates, rice, warm bread — and {buddy} already sniffing like a food detective.',
      'At the grocery store, {hero} counted seventeen kinds of fruit. Allah was showing off.',
      'When {buddy} forgot lunch, {hero} shared half a sandwich — the heroic half, not the crust half.'
    ],
    wonder: [
      '{hero} asked, "Who sends us food every day — even surprise mangoes?"',
      '{buddy} said, "We worked for this food, but who gave us hands, earth, and taste buds?"',
      '{hero} wondered, "Does Allah provide for birds who never carry wallets?"'
    ],
    close: [
      'They said "Alhamdulillah" together — full bellies, full hearts.',
      '{hero} felt happy sharing. Allah provides, and we can be mini-providers too.',
      'Every meal became a reminder: rizq is a gift, not a vending machine accident.'
    ]
  },
  knowledge: {
    illustration: 'book-learn',
    titles: ['Allah Knows All', 'Brain vs. Quiz', 'The All-Knowing'],
    subtitles: ['Homework panic', 'Allah\'s knowledge', 'Study + trust'],
    hooks: [
      '{hero} studied for a quiz. Some answers were easy; others hid like socks in the laundry.',
      'In Quran class, {hero} learned a new ayah and had approximately forty questions.',
      '{buddy} asked something nobody knew. The teacher said "Great question!" which means "I also need Google."'
    ],
    wonder: [
      '{hero} asked, "Does Allah know what I\'m thinking right now — even the silly part?"',
      '{buddy} said, "Allah knows the answer even when the teacher says \'we\'ll learn tomorrow\'?"',
      '{hero} whispered, "I study, but who knows what will happen tomorrow — me or Allah?"'
    ],
    close: [
      '{hero} studied with effort and trusted Allah with the result — smart move.',
      'Knowledge felt safer knowing Al-Alim sees every try, even the messy ones.',
      '{buddy} smiled. "Allah knows everything — even what we hide behind \'I forgot\'."'
    ]
  },
  senses: {
    illustration: 'stars-sky',
    titles: ['Allah Sees and Hears', 'Secret Good Deed', 'Nothing Is Hidden'],
    subtitles: ['Spy movie, but Islamic', 'Allah is aware', 'Good deeds in secret'],
    hooks: [
      '{hero} returned extra change at the store. Nobody clapped. A pigeon nodded. Maybe.',
      'In a quiet room, {hero} made dua softly — whisper level: maximum stealth.',
      '{buddy} felt nervous inside but smiled outside. {hero} noticed the "brave face."'
    ],
    wonder: [
      '{hero} asked, "Does Allah see good deeds when nobody else posts about them?"',
      '{buddy} said, "I whispered my dua… does Allah hear whispers and mumbles?"',
      '{hero} thought, "Allah sees my heart, not just my outside-happy face."'
    ],
    close: [
      '{hero} chose honesty because Allah is As-Sami\' and Al-Basir — the Ultimate Noticer.',
      'Secret good deeds felt special — like gifts wrapped only for Allah.',
      '{buddy} said, "That makes me want to do right even when the room is empty."'
    ]
  },
  justice: {
    illustration: 'school',
    titles: ['Fair and Just', 'Swing Timer Drama', 'Allah Is Just'],
    subtitles: ['Playground court is in session', 'Allah\'s justice', 'Stand up kindly'],
    hooks: [
      'Two kids fought over the swing. {hero} suggested a timer — judge {hero}, court: the playground.',
      'During a game, {buddy} got left out. {hero} spoke up like a tiny lawyer with a juice box.',
      'Someone cheated on a quiz. {hero} felt upset — cheating is like stealing points from fairness.'
    ],
    wonder: [
      '{hero} asked, "Does Allah love when we are fair — even if it\'s not popular?"',
      '{buddy} said, "Will Allah help people treated unfairly — like left-out-on-the-swing unfair?"',
      '{hero} wondered, "Justice means Allah never wrongs anyone, right? Ever?"'
    ],
    close: [
      'They chose fairness even when it was hard. Allah loves justice — and good timers.',
      '{hero} felt proud for standing up kindly. Al-Adl sees all, even playground drama.',
      '{buddy} said, "Allah is the most Just. That makes me feel safe — like seatbelt safe."'
    ]
  },
  greatness: {
    illustration: 'crown-hill',
    titles: ['Allah Is Great', 'Tiny Me, Giant Allah', 'Allahu Akbar!'],
    subtitles: ['Worries look smaller now', 'Allah\'s greatness', 'Humble hearts'],
    hooks: [
      'From a hilltop, the town looked tiny — houses like LEGO, cars like ants with jobs.',
      'The ocean horizon seemed endless. {hero} felt very small and very impressed.',
      'In salah, {hero} stood still and thought, "Wow. Allah is REALLY great."'
    ],
    wonder: [
      '{hero} asked, "How great is Allah compared to everything on earth — including my worries?"',
      '{buddy} said, "We are small… but Allah is Al-Kabir — the Great! Bigger than big!"',
      '{hero} whispered, "Allahu Akbar — Allah is greater than my math test panic."'
    ],
    close: [
      'Humility felt sweet — like trusting the Greatest with your tiniest problems.',
      '{hero}\'s worries looked smaller next to Allah\'s greatness — math included.',
      '{buddy} grinned. "Allahu Akbar actually means something now. My brain said wow."'
    ]
  },
  beauty: {
    illustration: 'garden-flowers',
    titles: ['Beautiful Names', 'Sunset Selfie', 'Allah the Beautiful'],
    subtitles: ['No filter needed', 'Beauty in creation', 'Al-Jameel'],
    hooks: [
      'Sunset painted the sky orange and pink. {hero} stopped scrolling and actually looked up.',
      'Calligraphy on the masjid wall looked elegant — like art that also whispers "SubhanAllah."',
      '{hero} arranged flowers for iftar. One fell over immediately. Still pretty.'
    ],
    wonder: [
      '{hero} asked, "Who made beauty in the world — sunsets, flowers, and clean wudu?"',
      '{buddy} said, "Pretty things remind me of Allah… is that on purpose?"',
      '{hero} thought, "Allah is Beautiful and loves beauty — even lopsided flower pots."'
    ],
    close: [
      'Beauty became a reminder of Allah\'s Name, not just decoration for Instagram.',
      '{hero} said "SubhanAllah" at the sunset. No filter required.',
      '{buddy} nodded. "Creation reflects the Creator — even fallen flowers."'
    ]
  },
  wisdom: {
    illustration: 'book-learn',
    titles: ['Wise and Gentle', 'Rain Ruined Picnic', 'Allah\'s Wisdom'],
    subtitles: ['Plot twist from Allah', 'Allah knows best', 'Al-Hakim'],
    hooks: [
      'The picnic was cancelled because of rain. {hero}\'s sandwich sulked in the lunchbox.',
      'A lost toy turned up later in the shoe {hero} almost wore — surprise archaeology.',
      '{buddy} did not get the school play role they wanted. The tree costume was NOT the dream.'
    ],
    wonder: [
      '{hero} asked, "Does Allah have wisdom even when plans explode like wet picnic dreams?"',
      '{buddy} said, "Maybe there\'s a reason we cannot see yet — like a hidden cookie?"',
      '{hero} thought, "Allah\'s plan is wiser than my plan — even my picnic plan."'
    ],
    close: [
      'Disappointment softened into trust. Allah is Al-Hakim — wise beyond our pouts.',
      '{hero} said "Alhamdulillah anyway" and meant it a little more than yesterday.',
      '{buddy} smiled. "Allah knows what is best — even when we wanted the main role, not Tree #3."'
    ]
  },
  life: {
    illustration: 'garden-flowers',
    titles: ['The Ever-Living', 'Morning Zoomies', 'Al-Hayy'],
    subtitles: ['Allah gives life', 'Alive with purpose', 'Never sleeping'],
    hooks: [
      'Morning birds sang like they had concerts to catch. {hero} stretched and joined the vibe.',
      'A wilted plant perked up after watering — comeback of the century, plant edition.',
      '{hero} hugged {grownup} and felt grateful to be alive, not just awake-for-cereal alive.'
    ],
    wonder: [
      '{hero} asked, "Who keeps our hearts beating every second — even during boring lines?"',
      '{buddy} said, "Allah gives life to everything living — even hyper squirrels?"',
      '{hero} whispered, "Allah is Al-Hayy — always alive, never napping on the job."'
    ],
    close: [
      'Every breath felt like a gift from Al-Hayy — better than free Wi-Fi.',
      '{hero} made dua: "Thank You for life, Allah." Sincere, not robot voice.',
      '{buddy} said, "That makes me want to use my life for good stuff — not just screen time."'
    ]
  },
  strength: {
    illustration: 'crown-hill',
    titles: ['Strong and Steady', 'Try Again Power', 'Al-Qawi'],
    subtitles: ['Weak knees, strong dua', 'Strength from Allah', 'Bike crash edition'],
    hooks: [
      '{hero} tried to lift a heavy box for {grownup} and could not — yet. Muscles said "tomorrow."',
      'After falling off a bike, {hero} got back on with wobbly knees and dramatic bravery.',
      '{buddy} was nervous before a speech. Hands shaking, voice doing the wobble dance.'
    ],
    wonder: [
      '{hero} asked, "Can Allah give me strength when I feel like a wet noodle?"',
      '{buddy} said, "Who is stronger than every strong thing — including gym teachers?"',
      '{hero} thought, "Allah is Al-Qawi — I can rely on Him when my legs don\'t."'
    ],
    close: [
      '{hero} tried again with dua. Strength came step by step — not instant superhero.',
      'Weakness was okay — Allah\'s strength is enough when ours runs out.',
      '{buddy} finished the speech. "Alhamdulillah — Allah helped my wobbly voice."'
    ]
  },
  eternal: {
    illustration: 'peace-night',
    titles: ['Forever with Allah', 'Time Is Confusing', 'Al-Awwal and Al-Akhir'],
    subtitles: ['Allah is eternal', 'Before and after us', 'Night thoughts'],
    hooks: [
      'Looking at old family photos, {hero} asked about grandparents from "the olden days."',
      'Stars felt ancient. {hero} wondered if they ever get tired of twinkling.',
      'Before sleep, {hero} thought about yesterday, today, and tomorrow — brain traffic jam.'
    ],
    wonder: [
      '{hero} asked, "Allah was here before everything — and will be after my bedtime?"',
      '{buddy} said, "Time confuses me… but Allah is not confused, right?"',
      '{hero} whispered, "Allah is the First and the Last — bigger than calendars."'
    ],
    close: [
      'Time felt less scary. Allah is eternal and in control — even of confusing Tuesdays.',
      '{hero} closed eyes trusting the One who never ends — cozy, not spooky.',
      '{buddy} yawned. "Allah was with us today and will be tomorrow too. Even if I forget homework."'
    ]
  },
  oneness: {
    illustration: 'masjid',
    titles: ['One Allah', 'One Charger Rule', 'Al-Wahid and Al-Ahad'],
    subtitles: ['Tawheed for kids', 'Allah is One', 'Pure worship'],
    hooks: [
      'In class someone asked how many gods Muslims believe in. {hero} held up one finger dramatically.',
      '{hero} saw many devices but one charger that fit — one correct match, like tawheed.',
      'Stars, sun, and moon — many signs, but {hero} worships One Creator, not the decorations.'
    ],
    wonder: [
      '{hero} asked, "Why do we say Allah is One with no partners — not a team?"',
      '{buddy} said, "Only Allah deserves our best worship, right? Not my toy collection?"',
      '{hero} thought, "Al-Ahad means One — unique and alone in worthiness. Mic drop."'
    ],
    close: [
      '{hero} said clearly: "We worship Allah alone." Simple, strong, no extra gods.',
      'Tawheed felt simple and strong in the heart — like one straight path.',
      '{buddy} smiled. "One Allah — that\'s our beautiful belief. Clean and clear."'
    ]
  },
  hidden: {
    illustration: 'peace-night',
    titles: ['Seen and Unseen', 'Invisible But Real', 'Az-Zahir and Al-Batin'],
    subtitles: ['Allah knows secrets', 'Hidden wisdom', 'Trust in Allah'],
    hooks: [
      '{hero} could not see air, but felt the breeze — real though invisible, like Wi-Fi.',
      'Roots grew under the soil where nobody looked — secret plant business.',
      '{buddy} felt nervous inside but smiled outside. {hero} noticed the brave mask.'
    ],
    wonder: [
      '{hero} asked, "Allah sees what people cannot see — even secret worries?"',
      '{buddy} said, "My worry is hidden… does Allah know even when I say \'I\'m fine\'?"',
      '{hero} thought, "Allah is the Hidden and the Manifest — knows inside and outside."'
    ],
    close: [
      'Hidden feelings were safe with Allah — no need to pretend forever.',
      '{hero} made honest dua about secret worries. Relief sized: medium.',
      '{buddy} felt understood — by Allah, even if not by everyone at lunch.'
    ]
  },
  goodness: {
    illustration: 'share-kindness',
    titles: ['All Good Is from Allah', 'Kindness Chain', 'Ar-Rahman\'s gifts'],
    subtitles: ['Pass it forward', 'Allah is good', 'Share blessings'],
    hooks: [
      '{hero} helped an elderly neighbor carry groceries — slow steps, big reward feeling.',
      'A friend shared notes when {buddy} missed school — hero move, no cape required.',
      'Warm soup on a cold day felt like a hug from Allah — edible hug.'
    ],
    wonder: [
      '{hero} asked, "Does all good come from Allah — even surprise kindness?"',
      '{buddy} said, "When people are kind, is that also Allah\'s gift through them?"',
      '{hero} thought, "Every good thing traces back to Allah — like following a kindness trail."'
    ],
    close: [
      '{hero} wanted to pass goodness forward — kindness domino effect.',
      'Kindness linked hearts to Allah\'s Names — not just random nice moments.',
      '{buddy} said, "Let\'s be the reason someone says Alhamdulillah today — on purpose."'
    ]
  },
  kingdom: {
    illustration: 'crown-hill',
    titles: ['Allah\'s Kingdom', 'Museum Treasures', 'Malik-ul-Mulk'],
    subtitles: ['Who owns the world?', 'Allah\'s dominion', 'Trust the King'],
    hooks: [
      '{hero} visited a museum full of treasures — gold, jewels, crowns that would hurt to wear.',
      'A "Private Property" sign made {hero} think — but who owns the land under the sign?',
      '{buddy} said, "My house is small, but who owns the whole planet — and the moon?"'
    ],
    wonder: [
      '{hero} asked, "Does everything belong to Allah — even my favorite socks?"',
      '{buddy} said, "Kings own countries… who owns all kingdoms plus space?"',
      '{hero} whispered, "Malik-ul-Mulk — King of all dominion. Bigger than any museum."'
    ],
    close: [
      'Nothing felt permanently "mine" — all belongs to Allah. Even socks.',
      '{hero} felt safe: the true King cares for His servants — VIP treatment from Allah.',
      '{buddy} nodded. "We\'re cared for by the King of kings — not just paper crowns."'
    ]
  },
  wealth: {
    illustration: 'wallet-honest',
    titles: ['Honest Wealth', 'Found Coins', 'Al-Ghani'],
    subtitles: ['Honesty first', 'Allah is Rich', 'Trust and rizq'],
    hooks: [
      '{hero} found coins on the playground and turned them in — detective mode activated.',
      '{buddy} wanted a toy but learned to say "in sha Allah" instead of demanding NOW.',
      '{grownup} explained rizq comes from Allah, not just wallets — mind blown, gently.'
    ],
    wonder: [
      '{hero} asked, "Allah is rich — does He need our pocket change?"',
      '{buddy} said, "Why be honest about tiny coins — nobody saw me!"',
      '{hero} thought, "Allah provides in halal ways when we trust Him — not sneak ways."'
    ],
    close: [
      'Honesty felt better than any coin found — heart richer than pocket.',
      '{hero} trusted Allah\'s provision over greed — snack later, in sha Allah.',
      '{buddy} said, "Al-Ghani is free of need — we need Him, not the other way around."'
    ]
  },
  light: {
    illustration: 'stars-sky',
    titles: ['Light and Guidance', 'Lantern Hero', 'An-Nur'],
    subtitles: ['Out of darkness', 'Allah\'s light', 'Guided hearts'],
    hooks: [
      'Power went out during a storm. One lantern made the room feel safe — tiny sun in a jar.',
      '{hero} read Quran and felt calm spread inside, like someone turned on heart-lights.',
      'A dark hallway felt scary until {grownup} opened the door — brightness attack!'
    ],
    wonder: [
      '{hero} asked, "Can Allah put light in our hearts — not just lamps?"',
      '{buddy} said, "Guidance feels like seeing after being lost — with a map that actually works?"',
      '{hero} thought, "An-Nur — Allah is the Light. Better than phone flashlight."'
    ],
    close: [
      'Heart-light felt stronger than lamp-light — no batteries required.',
      '{hero} asked Allah for guidance in a short dua — GPS for the soul.',
      '{buddy} whispered, "Light on light — that\'s beautiful. Like double brightness."'
    ]
  },
  eternal2: {
    illustration: 'peace-night',
    titles: ['Always Here', 'Allah Never Leaves', 'As-Samad'],
    subtitles: ['The Eternal Refuge', 'Needing Allah', 'Hold on tight'],
    hooks: [
      '{hero} felt lonely at a new school until {buddy} sat nearby — human version of comfort.',
      'When sick in bed, {hero} needed help for everything — even reaching the remote.',
      'Everything else broke or ran out — toys, batteries, snacks, and one suspicious sock.'
    ],
    wonder: [
      '{hero} asked, "Who do we need for everything, always — even when friends are busy?"',
      '{buddy} said, "People leave… but Allah stays? Like, always always?"',
      '{hero} thought, "As-Samad — everyone needs Him; He needs none. Ultimate reliable."'
    ],
    close: [
      '{hero} clung to dua like a rope — Allah is always there, even at 3 a.m. worries.',
      'Needing Allah felt natural, not shameful — like asking for air.',
      '{buddy} said, "Allah is enough when nothing else is — even when the sock disappears."'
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
  const buddyLine = fillTemplate(pickFrom(BUDDY_REACTIONS, id, 19), vars);
  const grownupLine = fillTemplate(
    pickFrom(GROWNUP_TEACH_LINES, id, 23),
    { ...vars, trans, meaning, teaching }
  );

  return [
    { type: 'title', title, subtitle, illustration: frame.illustration },
    { type: 'narration', text: `${hook} ${wonder}` },
    { type: 'dialogue', character: buddy, side: 'left', text: buddyLine },
    {
      type: 'dialogue',
      character: grownup,
      side: 'right',
      text: grownupLine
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
