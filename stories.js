/* ===== Islamic Stories — Duolingo-style interactive narratives ===== */

var ISLAMIC_STORIES = [
  {
    id: 'story-salam',
    title: 'The New Friend',
    subtitle: 'A story about saying Salam',
    icon: '👋',
    color: '#ff9600',
    xp: 25,
    scenes: [
      {
        type: 'title',
        title: 'The New Friend',
        subtitle: 'At the masjid on Jumu\'ah',
        emoji: '🕌'
      },
      {
        type: 'narration',
        text: 'It was sunny Jumu\'ah Friday. Amina walked to the masjid like a grown-up… until Yusuf zoomed past her on his scooter, almost colliding with a bush.',
        speak: 'It was sunny Jumu\'ah Friday. Amina walked to the masjid like a grown-up… until Yusuf zoomed past her on his scooter, almost colliding with a bush.'
      },
      {
        type: 'dialogue',
        character: 'Yusuf',
        avatar: '👦',
        side: 'left',
        text: 'Mama! EMERGENCY! There is a NEW kid at the door! What if he\'s a spy? Or a superhero in disguise?!',
        speak: 'Mama! Emergency! There is a new kid at the door! What if he is a spy? Or a superhero in disguise?'
      },
      {
        type: 'dialogue',
        character: 'Mama',
        avatar: '👩',
        side: 'right',
        text: 'Yusuf, breathe. He is probably just shy — not a secret agent. Let\'s greet him with a big smile and Salam.',
        speak: 'Yusuf, breathe. He is probably just shy — not a secret agent. Let\'s greet him with a big smile and Salam.'
      },
      {
        type: 'dialogue',
        character: 'Amina',
        avatar: '👧',
        side: 'left',
        text: 'Assalamu alaikum! Welcome to our masjid! We have cookies after — I mean, we have nice people!',
        speak: 'Assalamu alaikum! Welcome to our masjid! We have cookies after — I mean, we have nice people!'
      },
      {
        type: 'dialogue',
        character: 'New friend',
        avatar: '🧒',
        side: 'right',
        text: 'Wa alaikum assalam! I was hiding behind the plant because I was nervous. You made me laugh AND feel at home. JazakAllah khair!',
        speak: 'Wa alaikum assalam! I was hiding behind the plant because I was nervous. You made me laugh AND feel at home. JazakAllah khair!'
      },
      {
        type: 'question',
        question: 'What did Amina say to welcome the new friend?',
        options: ['Goodbye!', 'Assalamu alaikum!', 'See you never!'],
        answer: 1,
        speak: 'What did Amina say to welcome the new friend?'
      },
      {
        type: 'narration',
        text: 'The Prophet Muhammad, peace be upon him, said that spreading Salam increases love between Muslims.',
        speak: 'The Prophet Muhammad, peace be upon him, said that spreading Salam increases love between Muslims.'
      },
      {
        type: 'lesson',
        title: 'What we learned',
        text: 'A warm Salam can turn a shy stranger into a friend — even if your brother thinks everyone is a spy. Try saying Salam to someone new this week!',
        emoji: '💛'
      }
    ]
  },
  {
    id: 'story-bismillah',
    title: 'Bismillah Time',
    subtitle: 'A story about eating with barakah',
    icon: '🍎',
    color: '#58cc02',
    xp: 20,
    scenes: [
      {
        type: 'title',
        title: 'Bismillah Time',
        subtitle: 'Snack time with the family',
        emoji: '🍇'
      },
      {
        type: 'narration',
        text: 'After school, Omar burst through the door like a hungry tornado. On the table: shiny apple slices, juicy dates, and one suspicious empty spot where a cookie used to be.',
        speak: 'After school, Omar burst through the door like a hungry tornado. On the table: shiny apple slices, juicy dates, and one suspicious empty spot where a cookie used to be.'
      },
      {
        type: 'dialogue',
        character: 'Omar',
        avatar: '👦',
        side: 'left',
        text: 'FOOD! I am SO hungry I could eat the table! And the chairs! And maybe the fridge!',
        speak: 'Food! I am so hungry I could eat the table! And the chairs! And maybe the fridge!'
      },
      {
        type: 'dialogue',
        character: 'Baba',
        avatar: '👨',
        side: 'right',
        text: 'FREEZE, snack ninja! Hands off the dates. What do we say before we eat?',
        speak: 'Freeze, snack ninja! Hands off the dates. What do we say before we eat?'
      },
      {
        type: 'dialogue',
        character: 'Omar',
        avatar: '👦',
        side: 'left',
        text: 'Oh! Right! Bismillah! My brain was 100% apples and zero words.',
        speak: 'Oh! Right! Bismillah! My brain was one hundred percent apples and zero words.'
      },
      {
        type: 'narration',
        text: 'Omar said Bismillah — "In the name of Allah" — and ate with his right hand, just like the Prophet ﷺ taught us. Baba did not have to block the dates again. Victory.',
        speak: 'Omar said Bismillah — In the name of Allah — and ate with his right hand, just like the Prophet peace be upon him taught us. Baba did not have to block the dates again. Victory.'
      },
      {
        type: 'question',
        question: 'What should we say before eating?',
        options: ['Bismillah', 'Good night', 'See you later'],
        answer: 0,
        speak: 'What should we say before eating?'
      },
      {
        type: 'dialogue',
        character: 'Mama',
        avatar: '👩',
        side: 'right',
        text: 'MashaAllah! Saying Bismillah brings barakah — blessings — in our food. Also, it stops Baba from doing his snack-blocking karate.',
        speak: 'MashaAllah! Saying Bismillah brings barakah — blessings — in our food. Also, it stops Baba from doing his snack-blocking karate.'
      },
      {
        type: 'lesson',
        title: 'What we learned',
        text: 'Always say Bismillah before you eat or drink. It reminds us that everything good comes from Allah.',
        emoji: '🤲'
      }
    ]
  },
  {
    id: 'story-yunus',
    title: 'Yunus and the Whale',
    subtitle: 'A story about never giving up on dua',
    icon: '🐋',
    color: '#1cb0f6',
    xp: 30,
    scenes: [
      {
        type: 'title',
        title: 'Yunus and the Whale',
        subtitle: 'Prophet Yunus, peace be upon him',
        emoji: '🌊'
      },
      {
        type: 'narration',
        text: 'Long ago, Prophet Yunus (AS) was sent to teach his people to worship Allah alone. (Spoiler: they did NOT listen the first time — human beings, right?)',
        speak: 'Long ago, Prophet Yunus, peace be upon him, was sent to teach his people to worship Allah alone. Spoiler: they did not listen the first time.'
      },
      {
        type: 'narration',
        text: 'They did not listen. Yunus (AS) left his city feeling sad and upset.',
        speak: 'They did not listen. Yunus, peace be upon him, left his city feeling sad and upset.'
      },
      {
        type: 'narration',
        text: 'Allah sent a great whale! Yunus (AS) was inside its belly, in the deep dark ocean. No windows. No snacks. Very bad vacation.',
        speak: 'Allah sent a great whale! Yunus, peace be upon him, was inside its belly, in the deep dark ocean. No windows. No snacks. Very bad vacation.'
      },
      {
        type: 'dialogue',
        character: 'Yunus (AS)',
        avatar: '🤲',
        side: 'left',
        text: 'La ilaha illa Anta, Subhanaka, inni kuntu min adh-dhalimin.',
        speak: 'There is no god but You, Glory be to You. Indeed, I have been of the wrongdoers.'
      },
      {
        type: 'narration',
        text: 'He made a beautiful dua asking Allah for forgiveness. Allah heard him — He always hears!',
        speak: 'He made a beautiful dua asking Allah for forgiveness. Allah heard him — He always hears!'
      },
      {
        type: 'question',
        question: 'What did Prophet Yunus (AS) do inside the whale?',
        options: ['He gave up', 'He made dua to Allah', 'He went to sleep'],
        answer: 1,
        speak: 'What did Prophet Yunus, peace be upon him, do inside the whale?'
      },
      {
        type: 'narration',
        text: 'Allah saved Yunus (AS)! The whale brought him safely to the shore. His people later believed in Allah.',
        speak: 'Allah saved Yunus, peace be upon him! The whale brought him safely to the shore. His people later believed in Allah.'
      },
      {
        type: 'lesson',
        title: 'What we learned',
        text: 'No matter how dark things feel — even whale-belly dark — keep making dua. Allah is Ar-Rahman and He always hears you.',
        emoji: '🌟'
      }
    ]
  },
  {
    id: 'story-dates',
    title: 'Sharing Dates',
    subtitle: 'A story about the Prophet\'s kindness',
    icon: '🌴',
    color: '#ce82ff',
    xp: 25,
    scenes: [
      {
        type: 'title',
        title: 'Sharing Dates',
        subtitle: 'How the Prophet ﷺ treated children',
        emoji: '💛'
      },
      {
        type: 'narration',
        text: 'The Prophet Muhammad ﷺ loved children. He would play with them, make them laugh, and always be gentle.',
        speak: 'The Prophet Muhammad, peace be upon him, loved children. He would play with them, make them laugh, and always be gentle.'
      },
      {
        type: 'narration',
        text: 'One day, a little boy named Anas served the Prophet ﷺ for ten whole years.',
        speak: 'One day, a little boy named Anas served the Prophet, peace be upon him, for ten whole years.'
      },
      {
        type: 'dialogue',
        character: 'Anas',
        avatar: '👦',
        side: 'left',
        text: 'Ya Rasulullah, I brought you fresh dates! I may have taste-tested ONE. For quality control.',
        speak: 'Ya Rasulullah, I brought you fresh dates! I may have taste-tested one. For quality control.'
      },
      {
        type: 'dialogue',
        character: 'Prophet ﷺ',
        avatar: '🕌',
        side: 'right',
        text: 'JazakAllah khair, my dear Anas. Let us share these with everyone nearby.',
        speak: 'JazakAllah khair, my dear Anas. Let us share these with everyone nearby.'
      },
      {
        type: 'narration',
        text: 'The Prophet ﷺ did not keep the dates for himself. He shared them so everyone could enjoy the sweetness together.',
        speak: 'The Prophet, peace be upon him, did not keep the dates for himself. He shared them so everyone could enjoy the sweetness together.'
      },
      {
        type: 'question',
        question: 'What did the Prophet ﷺ do with the dates?',
        options: ['He ate them all alone', 'He shared them with others', 'He threw them away'],
        answer: 1,
        speak: 'What did the Prophet, peace be upon him, do with the dates?'
      },
      {
        type: 'lesson',
        title: 'What we learned',
        text: 'Sharing what you have — even something small like a date — is a beautiful sunnah. Generosity makes hearts happy!',
        emoji: '🎁'
      }
    ]
  },
  {
    id: 'story-wudu-splash',
    title: 'The Wudu Water Park',
    subtitle: 'A story about getting clean for salah',
    icon: '💦',
    color: '#1cb0f6',
    xp: 25,
    scenes: [
      {
        type: 'title',
        title: 'The Wudu Water Park',
        subtitle: 'Bathroom Olympics before maghrib',
        emoji: '🚿'
      },
      {
        type: 'narration',
        text: 'Yusuf heard the adhan and sprinted to the sink like he was late for a rocket launch. He splashed water on his face, the mirror, the ceiling, and somehow his socks.',
        speak: 'Yusuf heard the adhan and sprinted to the sink like he was late for a rocket launch. He splashed water on his face, the mirror, the ceiling, and somehow his socks.'
      },
      {
        type: 'dialogue',
        character: 'Yusuf',
        avatar: '👦',
        side: 'left',
        text: 'I am DOING wudu! This is advanced level! Watch the splash move!',
        speak: 'I am doing wudu! This is advanced level! Watch the splash move!'
      },
      {
        type: 'dialogue',
        character: 'Mama',
        avatar: '👩',
        side: 'right',
        text: 'Habibi, wudu is not a water park. We wash each part calmly — for Allah, not for a world record in splashing.',
        speak: 'Habibi, wudu is not a water park. We wash each part calmly — for Allah, not for a world record in splashing.'
      },
      {
        type: 'narration',
        text: 'Mama showed him step by step: hands, mouth, nose, face, arms, head, ears, feet. Yusuf tried again — less tsunami, more sunnah. The socks still disagreed.',
        speak: 'Mama showed him step by step: hands, mouth, nose, face, arms, head, ears, feet. Yusuf tried again — less tsunami, more sunnah. The socks still disagreed.'
      },
      {
        type: 'question',
        question: 'Why do Muslims do wudu?',
        options: ['To win splash contests', 'To get clean for salah', 'To soak the bathroom'],
        answer: 1,
        speak: 'Why do Muslims do wudu?'
      },
      {
        type: 'dialogue',
        character: 'Yusuf',
        avatar: '👦',
        side: 'left',
        text: 'Okay okay — calm wudu, dry socks, ready for salah. My face feels clean and my heart feels ready too!',
        speak: 'Okay okay — calm wudu, dry socks, ready for salah. My face feels clean and my heart feels ready too!'
      },
      {
        type: 'lesson',
        title: 'What we learned',
        text: 'Wudu helps us get ready to stand before Allah in salah. Slow and steady beats bathroom Olympics every time!',
        emoji: '💧'
      }
    ]
  },
  {
    id: 'story-lost-shoe',
    title: 'The One-Shoe Mystery',
    subtitle: 'A story about patience before Jumu\'ah',
    icon: '👟',
    color: '#ce82ff',
    xp: 25,
    scenes: [
      {
        type: 'title',
        title: 'The One-Shoe Mystery',
        subtitle: 'Friday rush at the masjid',
        emoji: '🕌'
      },
      {
        type: 'narration',
        text: 'Omar was ready for Jumu\'ah — new kufi, fresh miswak, and ONE shoe. The other shoe was missing. Not under the bed. Not in the toy box. Possibly kidnapped by a dust bunny.',
        speak: 'Omar was ready for Jumu\'ah — new kufi, fresh miswak, and one shoe. The other shoe was missing. Not under the bed. Not in the toy box. Possibly kidnapped by a dust bunny.'
      },
      {
        type: 'dialogue',
        character: 'Omar',
        avatar: '👦',
        side: 'left',
        text: 'Baba! Emergency! I can only hop to Jumu\'ah! One shoe is gone forever!',
        speak: 'Baba! Emergency! I can only hop to Jumu\'ah! One shoe is gone forever!'
      },
      {
        type: 'dialogue',
        character: 'Baba',
        avatar: '👨',
        side: 'right',
        text: 'Breathe, hopper. Check the shoe rack again. And the laundry basket. Jumu\'ah is a blessing — we go with patience, not panic.',
        speak: 'Breathe, hopper. Check the shoe rack again. And the laundry basket. Jumu\'ah is a blessing — we go with patience, not panic.'
      },
      {
        type: 'narration',
        text: 'Omar found the shoe inside his backpack — next to a banana he forgot about three weeks ago. Science project, basically.',
        speak: 'Omar found the shoe inside his backpack — next to a banana he forgot about three weeks ago. Science project, basically.'
      },
      {
        type: 'dialogue',
        character: 'Sara',
        avatar: '👧',
        side: 'right',
        text: 'You made it! I saved you a spot. Also… maybe throw that banana away before it becomes a pet.',
        speak: 'You made it! I saved you a spot. Also… maybe throw that banana away before it becomes a pet.'
      },
      {
        type: 'question',
        question: 'What special day is Jumu\'ah?',
        options: ['A boring Tuesday', 'A special Friday at the masjid', 'Shoe-hunting day only'],
        answer: 1,
        speak: 'What special day is Jumu\'ah?'
      },
      {
        type: 'lesson',
        title: 'What we learned',
        text: 'Jumu\'ah is a special Friday prayer with extra blessings. Go early, stay calm, and double-check your backpack for bananas.',
        emoji: '🌟'
      }
    ]
  },
  {
    id: 'story-honesty',
    title: 'The Lost Wallet',
    subtitle: 'A story about amanah and honesty',
    icon: '💼',
    color: '#2dd4bf',
    xp: 25,
    scenes: [
      {
        type: 'title',
        title: 'The Lost Wallet',
        subtitle: 'Doing the right thing when no one is watching',
        emoji: '✨'
      },
      {
        type: 'narration',
        text: 'Fatima found a wallet on the playground — next to a half-eaten granola bar and a very guilty-looking squirrel. Inside: coins, gum wrappers, and a school ID card.',
        speak: 'Fatima found a wallet on the playground — next to a half-eaten granola bar and a very guilty-looking squirrel. Inside: coins, gum wrappers, and a school ID card.'
      },
      {
        type: 'dialogue',
        character: 'Friend',
        avatar: '👧',
        side: 'right',
        text: 'Keep the coins! Nobody saw you! We could buy, like, FORTY stickers!',
        speak: 'Keep the coins! Nobody saw you! We could buy, like, forty stickers!'
      },
      {
        type: 'dialogue',
        character: 'Fatima',
        avatar: '👧',
        side: 'left',
        text: 'But Allah sees everything — even sneaky squirrels. This wallet is an amanah — a trust. I need to return it.',
        speak: 'But Allah sees everything — even sneaky squirrels. This wallet is an amanah — a trust. I need to return it.'
      },
      {
        type: 'narration',
        text: 'Fatima marched to the office like a tiny detective on a mission. The teacher looked up from a tower of papers and grinned.',
        speak: 'Fatima marched to the office like a tiny detective on a mission. The teacher looked up from a tower of papers and grinned.'
      },
      {
        type: 'dialogue',
        character: 'Teacher',
        avatar: '👩‍🏫',
        side: 'right',
        text: 'MashaAllah, Fatima! A boy was crying because he lost this — and his emergency snack money. You saved his day AND his chips!',
        speak: 'MashaAllah, Fatima! A boy was crying because he lost this — and his emergency snack money. You saved his day AND his chips!'
      },
      {
        type: 'question',
        question: 'Why did Fatima return the wallet?',
        options: [
          'Because she was scared of getting in trouble',
          'Because Allah sees us and honesty is important',
          'Because the coins were fake'
        ],
        answer: 1,
        speak: 'Why did Fatima return the wallet?'
      },
      {
        type: 'lesson',
        title: 'What we learned',
        text: 'Honesty is part of iman — faith. When you are truthful, even in small things, Allah is pleased with you.',
        emoji: '💚'
      }
    ]
  }
];
