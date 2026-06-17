/* ===== Unique name-story parts — one distinct mix per Name of Allah (ids 7–99) ===== */

const NAME_STORY_PLACES = [
  { title: 'Bake Sale Blizzard', subtitle: 'Masjid fundraiser day', illustration: 'food-dates', open: 'helped at the masjid bake sale. Cupcakes were lined up like a tiny edible army.' },
  { title: 'The Hamster Handoff', subtitle: 'School assembly', illustration: 'school', open: 'got chosen to hold the class hamster during assembly. The hamster looked like it had secret plans.' },
  { title: 'Soccer Mud Mission', subtitle: 'After-school practice', illustration: 'park-rain', open: 'played soccer after rain. The field was less grass and more chocolate pudding.' },
  { title: 'The Lost Kufi', subtitle: 'Before Jumu\'ah', illustration: 'masjid', open: 'got ready for Jumu\'ah early. Everything was perfect except one missing kufi.' },
  { title: 'Science Fair Volcano', subtitle: 'School gym', illustration: 'school', open: 'visited the school science fair. A volcano demo bubbled like it wanted attention.' },
  { title: 'Grocery Aisle Adventure', subtitle: 'Shopping with Mama', illustration: 'default', open: 'walked every grocery aisle twice. Yusuf called it "tactical snack recon."' },
  { title: 'The Sleepover Tent', subtitle: 'Backyard campout', illustration: 'peace-night', open: 'camped in the backyard. The tent had one job: stay up. It wobbled.' },
  { title: 'Library Whisper War', subtitle: 'Quiet zone, loud feelings', illustration: 'book-learn', open: 'went to the library for homework. Someone\'s pencil case sang every time it opened.' },
  { title: 'The Broken Crayon', subtitle: 'Art class drama', illustration: 'school', open: 'started art class with one perfect blue crayon. By minute two, it snapped in half.' },
  { title: 'Rainbow Puddle Jump', subtitle: 'Walk home from school', illustration: 'park-rain', open: 'walked home in light rain. Puddles looked like tiny mirrors wearing hats.' },
  { title: 'The Stuck Zipper', subtitle: 'Winter coat emergency', illustration: 'default', open: 'tried to zip a winter coat. The zipper laughed and refused teamwork.' },
  { title: 'Quran Class Quiz', subtitle: 'Sunday school surprise', illustration: 'book-learn', open: 'arrived early for Quran class. The whiteboard still had yesterday\'s doodles.' },
  { title: 'The Pizza Slice Debate', subtitle: 'Family dinner', illustration: 'food-dates', open: 'sat down for pizza night. Everyone had strong opinions about the last slice.' },
  { title: 'Kite Tree Rescue', subtitle: 'Windy park afternoon', illustration: 'park-rain', open: 'flew a kite at the park. The kite chose a tree branch as its new home.' },
  { title: 'The Spilled Paint', subtitle: 'Craft table chaos', illustration: 'school', open: 'painted a masjid poster for class. The paint cup tipped like a slow-motion waterfall.' },
  { title: 'Bus Stop Mystery', subtitle: 'Waiting in the cold', illustration: 'default', open: 'waited at the bus stop. A squirrel stared like it knew the schedule better.' },
  { title: 'The Bee Buzz', subtitle: 'Garden picnic', illustration: 'garden-flowers', open: 'had a picnic in the garden. A bee checked out the watermelon — politely, but still.' },
  { title: 'Moon Sightings', subtitle: 'Looking for the hilal', illustration: 'stars-sky', open: 'stood on the balcony to spot the moon. Clouds kept photobombing.' },
  { title: 'The Toy Swap', subtitle: 'Playdate negotiations', illustration: 'share-kindness', open: 'hosted a playdate. Toy sharing turned into a tiny United Nations meeting.' },
  { title: 'Wudu Splash Zone', subtitle: 'Getting ready for maghrib', illustration: 'default', open: 'did wudu before maghrib. Water went everywhere except where it was supposed to.' },
  { title: 'The Missing Sock', subtitle: 'Laundry day detective', illustration: 'default', open: 'helped sort laundry. One sock had vanished into another dimension — probably.' },
  { title: 'Field Trip Bus', subtitle: 'Museum day', illustration: 'school', open: 'boarded the field-trip bus. Seat 12 made a squeak every bump.' },
  { title: 'The Cookie Timer', subtitle: 'Baking with Nana', illustration: 'food-dates', open: 'baked cookies with Nana. The oven timer became the most exciting sound on earth.' },
  { title: 'Snowball Truce', subtitle: 'Winter break fun', illustration: 'default', open: 'built a snow fort with friends. Someone signed a peace treaty in snow writing.' },
  { title: 'The Class Pet', subtitle: 'Fish tank watch', illustration: 'school', open: 'fed the class fish. The fish always looked surprised, even at breakfast.' },
  { title: 'Eid Gift Wrap', subtitle: 'Last-minute ribbons', illustration: 'share-kindness', open: 'wrapped Eid gifts at the kitchen table. Tape stuck to everything including elbows.' },
  { title: 'The Stuck Slide', subtitle: 'Playground rescue', illustration: 'park-rain', open: 'went down the playground slide. A younger kid got stuck halfway — classic slide traffic jam.' },
  { title: 'Phone on Silent', subtitle: 'Masjid manners lesson', illustration: 'masjid', open: 'entered the masjid and heard a phone ring. Everyone did the slow-motion pocket pat.' },
  { title: 'The Plant Project', subtitle: 'Growing beans in a cup', illustration: 'garden-flowers', open: 'checked a bean plant in a cup daily. Day three: still dirt. Day four: tiny green hero.' },
  { title: 'Neighborhood Cleanup', subtitle: 'Community day', illustration: 'share-kindness', open: 'joined a neighborhood cleanup. Found three bottle caps and one mystery glove.' }
];

const NAME_STORY_PROBLEMS = [
  { tag: 'Cookie Crisis', setup: 'The biggest cookie had their name on it — mentally.', hero: 'said, "I should donate it… but my stomach is voting no."', wisdom: 'Sometimes the kind choice is hard — and Allah sees the effort in our heart.' },
  { tag: 'Hamster Panic', setup: 'The hamster wriggled free for two whole seconds.', hero: 'yelled, "CODE BROWN — I mean, CODE HAMSTER!"', wisdom: 'Even small responsibilities matter. Allah loves when we try our best.' },
  { tag: 'Mud Slide', setup: 'Slipped and landed in mud right before photos.', hero: 'groaned, "I look like a chocolate statue. Send help."', wisdom: 'Mistakes happen. What matters is getting back up with a good attitude.' },
  { tag: 'Kufi Hunt', setup: 'Could not find the kufi anywhere.', hero: 'asked, "Did the laundry eat it? It eats socks, why not kufis?"', wisdom: 'When we stay patient, Allah helps things work out.' },
  { tag: 'Volcano Scare', setup: 'The volcano fizzed over the table edge.', hero: 'shouted, "It\'s alive! Run! …Okay walk, we\'re in a school."', wisdom: 'Allah is in control even when things feel messy and loud.' },
  { tag: 'Cart Crash', setup: 'Accidentally bumped a cart into a cereal display.', hero: 'whispered, "I am invisible. I am a ghost. Nobody saw that."', wisdom: 'Honesty is better than hiding. Allah loves truthful hearts.' },
  { tag: 'Tent Collapse', setup: 'The tent pole popped out with a dramatic flop.', hero: 'said, "Our camp became a blanket burrito. Still counts?"', wisdom: 'Hard moments can still become good memories when we stay calm.' },
  { tag: 'Library Giggle', setup: 'Could not stop laughing at a silly typo in a book.', hero: 'bit their lip so hard it looked like a cartoon.', wisdom: 'Allah gave us joy — we just choose the right time and place.' },
  { tag: 'Crayon Drama', setup: 'The broken crayon ruined the sky part of the drawing.', hero: 'sighed, "My sky is now… modern art."', wisdom: 'We can fix things with creativity and patience.' },
  { tag: 'Puddle Soak', setup: 'Jumped one puddle too many. Socks surrendered.', hero: 'said, "My feet are soup. Delicious, terrible soup."', wisdom: 'Fun is good — and Allah loves those who laugh with kindness.' },
  { tag: 'Zipper Battle', setup: 'The zipper stuck at chin level.', hero: 'mumbled through fabric, "Help. I am a coat monster now."', wisdom: 'Asking for help is smart, not weak.' },
  { tag: 'Quiz Worry', setup: 'Forgot one answer and panic-blinked at the ceiling.', hero: 'thought, "Ceiling, do you know Surah Al-Fatiha? No? Me neither right now."', wisdom: 'We prepare, we try, and we trust Allah with the result.' },
  { tag: 'Last Slice', setup: 'Everyone wanted the last pizza slice.', hero: 'declared, "I call international peace talks!"', wisdom: 'Sharing fairly is a small act of justice Allah loves.' },
  { tag: 'Kite Stuck', setup: 'The kite string snapped and the kite hugged a tree.', hero: 'said, "Congratulations, tree. You win flying today."', wisdom: 'When plans fail, we can still try again with patience.' },
  { tag: 'Paint Disaster', setup: 'Green paint landed on a white shoe.', hero: 'gasped, "My shoe joined the art project without permission!"', wisdom: 'Accidents teach us to slow down and be careful.' },
  { tag: 'Late Bus', setup: 'The bus was late and toes were freezing.', hero: 'grumbled, "My patience is a raisin — tiny and wrinkly."', wisdom: 'Allah knows the perfect timing for everything.' },
  { tag: 'Bee Visit', setup: 'A bee hovered over the watermelon slice.', hero: 'froze like a statue and whispered, "You may pass, your majesty."', wisdom: 'Allah made every creature with a purpose — even busy bees.' },
  { tag: 'Cloud Moon', setup: 'The moon hid behind clouds again.', hero: 'asked, "Moon, are you playing hide-and-seek?"', wisdom: 'Some things take time. Allah\'s timing is always right.' },
  { tag: 'Toy Fight', setup: 'Two friends wanted the same toy truck.', hero: 'offered, "What if we both drive it and nobody crashes? …Much?"', wisdom: 'Peace is better than winning every argument.' },
  { tag: 'Water Splash', setup: 'Splashed water outside the sink during wudu.', hero: 'said, "I was doing advanced level wudu. The floor disagreed."', wisdom: 'Getting ready for salah is a gift — slow and calm works best.' },
  { tag: 'Sock Mystery', setup: 'Found only one sock after washing.', hero: 'announced, "The dryer is a sock restaurant. It keeps the tips."', wisdom: 'Allah provides what we need, even if it looks different than we planned.' },
  { tag: 'Bus Squeak', setup: 'The bus seat squeaked every time they shifted.', hero: 'whispered, "Stop moving. You\'re betraying us."', wisdom: 'Little annoyances teach us patience with ourselves and others.' },
  { tag: 'Burnt Edge', setup: 'One cookie batch edge got a little too crispy.', hero: 'said, "These are crunchy edition. Limited release."', wisdom: 'We can turn mistakes into something still good.' },
  { tag: 'Snowball Ambush', setup: 'Got hit by a surprise snowball from behind.', hero: 'laughed, "Okay, war has begun. But no ice balls — rules!"', wisdom: 'Play fair, even when you\'re excited.' },
  { tag: 'Fish Stare', setup: 'The class fish stared during a test.', hero: 'thought, "Bro, I don\'t know the answer either."', wisdom: 'Allah sees us always — that helps us choose what is right.' },
  { tag: 'Tape Tangle', setup: 'Gift wrap tape stuck to their hair.', hero: 'said, "I am now part of the ribbon. Festive."', wisdom: 'Laughing at yourself is a kind of strength.' },
  { tag: 'Slide Traffic', setup: 'Had to help a kid unstuck on the slide.', hero: 'called, "Slide traffic! One at a time, please!"', wisdom: 'Helping others is always worth stopping for.' },
  { tag: 'Ringing Phone', setup: 'A phone rang during quiet time.', hero: 'winced, "That sound is louder than my conscience."', wisdom: 'Respecting quiet spaces shows respect for Allah\'s house.' },
  { tag: 'Dead Plant?', setup: 'Thought the bean plant was dead for days.', hero: 'sighed, "Rest in peace, little bean." Then it sprouted.', wisdom: 'Allah gives life when we least expect it.' },
  { tag: 'Trash Hero', setup: 'Did not want to pick up the mystery glove.', hero: 'said, "What if it\'s haunted? …Fine, I\'ll grab it."', wisdom: 'Small good deeds clean the world and the heart.' }
];

const NAME_STORY_MIDS = [
  'Everyone paused. Then {buddy} snorted and tried to turn it into a lesson — badly.',
  '{buddy} said, "This is going in the family group chat." {hero} begged, "Please no."',
  'A stranger smiled kindly, like they had seen this exact chaos before.',
  'For a second everything felt embarrassing. Then somehow it became funny instead.',
  '{buddy} handed over a napkin, a prayer, and a very serious pep talk.',
  'The grown-ups did not panic. That helped more than anything.',
  'Birds chirped like they were commenting on the situation.',
  'Someone said "Alhamdulillah anyway" and somehow that made sense.',
  'The mess got cleaned up together — faster with teamwork.',
  '{hero} took a breath, said sorry where needed, and tried again.',
  'A little kid laughed, not meanly — just because life is silly sometimes.',
  '{buddy} made a joke so bad it was actually excellent.',
  'The problem did not vanish, but the worry in {hero}\'s chest got smaller.',
  'They made dua quickly — short, honest, and hopeful.',
  'Even the pet/hamster/plant situation calmed down. Mostly.',
  'The teacher gave a thumbs-up for effort, not perfection.',
  'Mama/Baba/Nana passed out snacks like peace treaties.',
  'Clouds shifted, timing changed, and things worked out fine.',
  '{hero} shared instead of hoarding. Faces lit up.',
  'They found a clever fix nobody thought of at first.',
  'The squad high-fived — awkwardly but sincerely.',
  'Silence returned. It felt like a win.',
  'Someone said "MashaAllah" and meant it.',
  '{buddy} whispered, "You did good, actually."',
  'The day kept going — and this moment became a story, not a disaster.',
  '{hero} learned the hard part and laughed at the easy part.',
  'Even a small kindness turned the mood around.',
  'They remembered Allah sees effort, not just shiny results.',
  'The fix was simpler than the panic suggested.',
  'By the end, {hero} was glad it happened — a little.'
];

const NAME_STORY_BUDDY = [
  'That was wild. Also, you handled it better than I would!',
  'I thought we were doomed. We were only slightly doomed.',
  'Can we never do that again? …Actually, that was kind of fun.',
  'You looked like a cartoon character. Respect.',
  'I\'m telling everyone you were brave. Exaggerated, but still true.',
  'My stomach hurts from laughing. Worth it.',
  'Okay but WHY did that happen to us specifically?',
  'Next time, we bring backup snacks. Rule one.',
  'That was embarrassing… but also legendary.',
  'I would have cried. You problem-solved like a boss.',
  'Can we put this in a comic book? Title: Us.',
  'Honestly? MashaAllah. Messy, but mashaAllah.',
  'I learned something. Mostly that life is ridiculous.',
  'Your face was priceless. Sorry. Love you.',
  'We survived. That counts as an adventure.',
  'Allah really saw all of that, huh? …Good.',
  'I\'m proud of you. Don\'t let it go to your head.',
  'That was harder than homework. And homework is mean.',
  'You fixed it! I just watched and ate chips.',
  'Teamwork! I held the bag. Very important job.',
  'I thought only TV characters had days like this.',
  'Wait — that actually taught me something real.',
  'Not gonna lie, I was scared. You stayed calm.',
  'Best worst day ever.',
  'Remind me to make dua before we try that again.',
  'Your grown-up is right. Annoyingly right.',
  'I\'m still giggling. Is that allowed?',
  'That story beats any video game level.',
  'New rule: we always tell the truth after chaos.',
  'Okay, now I get why Names of Allah matter.'
];

function pickPlaceIndex(nameId, len) {
  return ((nameId + 1 + (nameId >> 2)) % len + len) % len;
}

function pickProblemIndex(nameId, len) {
  return ((nameId + 1 + (nameId << 1)) % len + len) % len;
}

function pickNameStoryIndex(nameId, salt, len) {
  return ((nameId * salt * 17 + salt * 13 + (nameId >> 1)) % len + len) % len;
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
  const id = name.id;
  const place = NAME_STORY_PLACES[pickPlaceIndex(id, NAME_STORY_PLACES.length)];
  const problem = NAME_STORY_PROBLEMS[pickProblemIndex(id, NAME_STORY_PROBLEMS.length)];
  const midTpl = NAME_STORY_MIDS[pickNameStoryIndex(id, 7, NAME_STORY_MIDS.length)];
  const buddyLine = NAME_STORY_BUDDY[pickNameStoryIndex(id, 11, NAME_STORY_BUDDY.length)];
  const hero = cast.hero;
  const buddy = cast.buddy;
  const grownup = cast.grownup;
  const trans = name.transliteration;
  const meaning = name.meaning;

  const title = `${place.title} — ${problem.tag}`;
  const subtitle = place.subtitle;
  const mid = midTpl.replace(/\{hero\}/g, hero).replace(/\{buddy\}/g, buddy);
  const quiz = shuffleOptions(name, meaning);
  const template = id % 5;

  const wisdom = `${grownup} smiled. "${trans} means ${meaning}. ${problem.wisdom}"`;
  const lessonExtra = `${trans} (${name.arabic}) — ${meaning}. ${name.story || ''}`.trim();

  const scenes = [];

  scenes.push({ type: 'title', title, subtitle, illustration: place.illustration });

  if (template === 0) {
    scenes.push({ type: 'narration', text: `${hero} ${place.open} ${problem.setup}` });
    scenes.push({ type: 'dialogue', character: hero, side: 'left', text: `${hero} ${problem.hero}` });
    scenes.push({ type: 'dialogue', character: buddy, side: 'right', text: `${buddy} ${buddyLine}` });
    scenes.push({ type: 'narration', text: mid });
    scenes.push({ type: 'dialogue', character: grownup, side: 'right', text: wisdom });
  } else if (template === 1) {
    scenes.push({ type: 'narration', text: `${hero} ${place.open}` });
    scenes.push({ type: 'dialogue', character: buddy, side: 'left', text: `${buddy} ${buddyLine}` });
    scenes.push({ type: 'dialogue', character: hero, side: 'right', text: `${hero} ${problem.hero}` });
    scenes.push({ type: 'narration', text: `${problem.setup} ${mid}` });
    scenes.push({ type: 'dialogue', character: grownup, side: 'left', text: wisdom });
  } else if (template === 2) {
    scenes.push({ type: 'dialogue', character: hero, side: 'left', text: `${hero} ${problem.hero}` });
    scenes.push({ type: 'narration', text: `${place.open} ${problem.setup}` });
    scenes.push({ type: 'dialogue', character: grownup, side: 'right', text: wisdom });
    scenes.push({ type: 'dialogue', character: buddy, side: 'left', text: `${buddy} ${buddyLine}` });
    scenes.push({ type: 'narration', text: mid });
  } else if (template === 3) {
    scenes.push({ type: 'narration', text: `${hero} ${place.open}` });
    scenes.push({ type: 'narration', text: problem.setup });
    scenes.push({ type: 'dialogue', character: hero, side: 'left', text: `${hero} ${problem.hero}` });
    scenes.push({ type: 'dialogue', character: buddy, side: 'right', text: `${buddy} ${buddyLine}` });
    scenes.push({ type: 'dialogue', character: grownup, side: 'right', text: wisdom });
    scenes.push({ type: 'narration', text: mid });
  } else {
    scenes.push({ type: 'narration', text: `${hero} and ${buddy} — ${place.open.charAt(0).toLowerCase()}${place.open.slice(1)}` });
    scenes.push({ type: 'dialogue', character: hero, side: 'left', text: `${hero} ${problem.hero}` });
    scenes.push({ type: 'dialogue', character: buddy, side: 'right', text: `${buddy} ${buddyLine}` });
    scenes.push({ type: 'narration', text: mid });
    scenes.push({ type: 'question', question: `What does ${trans} mean?`, options: quiz.options, answer: quiz.answer });
    scenes.push({ type: 'dialogue', character: grownup, side: 'right', text: wisdom });
    scenes.push({
      type: 'lesson',
      title: `Meet ${trans}`,
      text: lessonExtra + ' Next, learn the Name and try a quick quiz!'
    });
    return scenes;
  }

  scenes.push({
    type: 'question',
    question: `What does ${trans} mean?`,
    options: quiz.options,
    answer: quiz.answer
  });

  return scenes;
}

function buildUniqueNameStory(name, storyMeta, lessonScene) {
  const cast = typeof KID_CASTS !== 'undefined' ? KID_CASTS[name.id % KID_CASTS.length] : { hero: 'Amina', buddy: 'Yusuf', grownup: 'Mama' };
  const scenes = buildUniqueNameStoryScenes(name, cast);
  const titleScene = scenes.find(s => s.type === 'title');
  const title = titleScene?.title || `Story of ${name.transliteration}`;
  const subtitle = titleScene?.subtitle || `Discover ${name.transliteration}`;

  const hasLesson = scenes.some(s => s.type === 'lesson');
  if (!hasLesson) {
    scenes.push(lessonScene(name, `${name.transliteration} (${name.arabic}) means "${name.meaning}." ${name.story || ''} Next, learn the Name and try a quick quiz!`));
  }

  return {
    ...storyMeta(name, title, subtitle),
    scenes
  };
}

if (typeof window !== 'undefined') {
  window.buildUniqueNameStory = buildUniqueNameStory;
}
