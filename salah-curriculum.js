/* ===== Salah lesson progression — one new topic per path cycle ===== */

const SALAH_COLORS = ['#1cb0f6', '#2dd4bf', '#0ea5e9', '#14b8a6', '#38bdf8', '#06b6d4'];

function buildSalahLesson(def, index) {
  const {
    reviewQuestion,
    reviewOptions,
    reviewAnswer,
    linkPairs,
    tap,
    ...learnFields
  } = def.learn;

  const learn = {
    type: 'learn',
    ...learnFields,
    reviewQuestion,
    reviewOptions,
    reviewAnswer,
    linkPairs
  };

  const exercises = [learn];
  if (tap) {
    exercises.push({
      type: 'tap',
      prompt: tap.prompt || 'Put in order',
      illustration: learnFields.illustration,
      question: tap.question,
      words: tap.words,
      answer: tap.answer
    });
  }
  exercises.push(
    { type: 'quiz', prompt: 'What does it mean?' },
    { type: 'quiz', prompt: 'From what you learned' }
  );

  return {
    title: def.title,
    icon: def.icon || '🕌',
    color: def.color || SALAH_COLORS[index % SALAH_COLORS.length],
    xp: 20,
    lessonType: 'salah',
    lessonKey: def.lessonKey || `salah-${index}`,
    exercises
  };
}

const SALAH_LESSON_DEFS = [
  {
    title: 'What is Salah?',
    lessonKey: 'salah-0',
    learn: {
      prompt: 'Did you know?',
      arabic: 'صَلَاة',
      name: 'Salah',
      meaning: 'Prayer',
      illustration: 'masjid',
      story: 'Muslims pray 5 times a day to remember Allah. Salah connects our heart to our Creator!',
      reviewQuestion: 'How many times do Muslims pray each day?',
      reviewOptions: ['3 times', '5 times', '7 times'],
      reviewAnswer: 1,
      linkPairs: [
        { left: 'الله أكبر', right: 'Allahu Akbar' },
        { left: '٥', right: '5 times a day' }
      ]
    }
  },
  {
    title: 'Wudu — Getting Clean',
    lessonKey: 'salah-1',
    icon: '💧',
    learn: {
      prompt: 'New word',
      arabic: 'وُضُوء',
      name: 'Wudu',
      meaning: 'Ablution (washing before prayer)',
      illustration: 'wudu-home',
      story: 'Before Salah, we wash hands, mouth, nose, face, arms, head, and feet. Wudu makes us clean for Allah!',
      reviewQuestion: 'Wudu means washing before prayer.',
      reviewOptions: ['True', 'False'],
      reviewAnswer: 0,
      linkPairs: [
        { left: 'يَد', right: 'Hands' },
        { left: 'وَجْه', right: 'Face' }
      ],
      tap: {
        prompt: 'Put in order',
        question: 'We do Wudu BEFORE...',
        words: ['eating', 'Salah', 'sleeping', 'playing'],
        answer: ['Salah']
      }
    }
  },
  {
    title: 'Facing the Qiblah',
    lessonKey: 'salah-2',
    learn: {
      prompt: 'New word',
      arabic: 'الْقِبْلَة',
      name: 'Qiblah',
      meaning: 'Direction of the Kaaba',
      illustration: 'masjid',
      story: 'Wherever we are in the world, we face the Kaaba in Makkah when we pray. That direction is called the Qiblah!',
      reviewQuestion: 'Which direction do Muslims face during Salah?',
      reviewOptions: ['Any direction they like', 'Toward the Kaaba (Qiblah)', 'Always toward the sun'],
      reviewAnswer: 1,
      linkPairs: [
        { left: 'مَكَّة', right: 'Makkah' },
        { left: 'كَعْبَة', right: 'Kaaba' }
      ]
    }
  },
  {
    title: 'The Five Daily Prayers',
    lessonKey: 'salah-3',
    learn: {
      prompt: 'Five special times',
      arabic: 'الصَّلَوَاتُ الْخَمْس',
      name: 'Five Salah',
      meaning: 'The five daily prayers',
      illustration: 'peace-night',
      story: 'Allah gave us five prayers spread through the day and night — so we never go too long without remembering Him!',
      reviewQuestion: 'Muslims have ___ prayers each day.',
      reviewOptions: ['Three', 'Five', 'Ten'],
      reviewAnswer: 1
    }
  },
  {
    title: 'Allahu Akbar',
    lessonKey: 'salah-4',
    learn: {
      prompt: 'Words of prayer',
      arabic: 'اللهُ أَكْبَر',
      name: 'Allahu Akbar',
      meaning: 'Allah is the Greatest',
      illustration: 'dua-hands',
      story: 'We start Salah by saying "Allahu Akbar" — Allah is Greater than anything in the whole world!',
      reviewQuestion: 'What do we say to begin Salah?',
      reviewOptions: ['Good morning', 'Allahu Akbar', 'See you later'],
      reviewAnswer: 1,
      linkPairs: [
        { left: 'صَلَاة', right: 'Salah (Prayer)' },
        { left: 'اللهُ أَكْبَر', right: 'Allah is the Greatest' }
      ]
    }
  },
  {
    title: 'Fajr — Morning Prayer',
    lessonKey: 'salah-5',
    icon: '🌅',
    learn: {
      prompt: 'Prayer time',
      arabic: 'الْفَجْر',
      name: 'Fajr',
      meaning: 'Dawn prayer',
      illustration: 'peace-night',
      story: 'Fajr is the prayer before sunrise. The Prophet ﷺ said the two rakahs before Fajr are better than the whole world!',
      reviewQuestion: 'When is Fajr prayed?',
      reviewOptions: ['At noon', 'Before sunrise', 'After sunset'],
      reviewAnswer: 1
    }
  },
  {
    title: 'Dhuhr — Midday Prayer',
    lessonKey: 'salah-6',
    icon: '☀️',
    learn: {
      prompt: 'Prayer time',
      arabic: 'الظُّهْر',
      name: 'Dhuhr',
      meaning: 'Midday prayer',
      illustration: 'masjid',
      story: 'When the sun passes its highest point, it is time for Dhuhr. We pause our day to thank Allah!',
      reviewQuestion: 'Dhuhr is prayed around...',
      reviewOptions: ['Midday', 'Midnight', 'Only on Fridays'],
      reviewAnswer: 0
    }
  },
  {
    title: 'Asr — Afternoon Prayer',
    lessonKey: 'salah-7',
    icon: '🌤️',
    learn: {
      prompt: 'Prayer time',
      arabic: 'الْعَصْر',
      name: 'Asr',
      meaning: 'Afternoon prayer',
      illustration: 'school',
      story: 'Asr comes in the afternoon. Even when we are busy with school or play, Allah loves when we stop to pray!',
      reviewQuestion: 'Asr is the ___ prayer.',
      reviewOptions: ['Morning', 'Afternoon', 'Night'],
      reviewAnswer: 1
    }
  },
  {
    title: 'Maghrib — Sunset Prayer',
    lessonKey: 'salah-8',
    icon: '🌇',
    learn: {
      prompt: 'Prayer time',
      arabic: 'الْمَغْرِب',
      name: 'Maghrib',
      meaning: 'Sunset prayer',
      illustration: 'peace-night',
      story: 'Maghrib is prayed right after the sun sets. The sky changes colors — and we turn to Allah with gratitude!',
      reviewQuestion: 'Maghrib is prayed when the sun...',
      reviewOptions: ['Rises', 'Sets', 'Is at noon'],
      reviewAnswer: 1
    }
  },
  {
    title: 'Isha — Night Prayer',
    lessonKey: 'salah-9',
    icon: '🌙',
    learn: {
      prompt: 'Prayer time',
      arabic: 'الْعِشَاء',
      name: 'Isha',
      meaning: 'Night prayer',
      illustration: 'peace-night',
      story: 'Isha is the last prayer of the day. Before sleep, we end our day talking to Allah — what a beautiful habit!',
      reviewQuestion: 'Isha is prayed at...',
      reviewOptions: ['Night', 'Only in Ramadan', 'Never on weekdays'],
      reviewAnswer: 0
    }
  },
  {
    title: 'The Adhan',
    lessonKey: 'salah-10',
    icon: '🔔',
    learn: {
      prompt: 'Call to prayer',
      arabic: 'الْأَذَان',
      name: 'Adhan',
      meaning: 'Call to prayer',
      illustration: 'masjid',
      story: 'The Adhan is the beautiful call that tells Muslims: "Come to Salah! Come to success!" Bilal رضي الله عنه was the first muadhin!',
      reviewQuestion: 'The Adhan tells us to...',
      reviewOptions: ['Go shopping', 'Come to Salah', 'Start eating'],
      reviewAnswer: 1,
      linkPairs: [
        { left: 'حَيَّ عَلَى الصَّلَاة', right: 'Come to prayer' },
        { left: 'الْأَذَان', right: 'Call to prayer' }
      ]
    }
  },
  {
    title: 'Ruku — Bowing',
    lessonKey: 'salah-11',
    learn: {
      prompt: 'Movement in Salah',
      arabic: 'الرُّكُوع',
      name: 'Ruku',
      meaning: 'Bowing in prayer',
      illustration: 'dua-hands',
      story: 'In Ruku we bow with our back straight and say "Subhana Rabbiyal Adheem" — Glory to my Lord, the Most Great!',
      reviewQuestion: 'In Ruku we...',
      reviewOptions: ['Bow down', 'Run in circles', 'Sit and eat'],
      reviewAnswer: 0
    }
  },
  {
    title: 'Sujud — Prostration',
    lessonKey: 'salah-12',
    learn: {
      prompt: 'Movement in Salah',
      arabic: 'السُّجُود',
      name: 'Sujud',
      meaning: 'Prostration (forehead on ground)',
      illustration: 'dua-hands',
      story: 'Sujud is when our forehead touches the ground. The Prophet ﷺ said a believer is closest to Allah in sujud!',
      reviewQuestion: 'In Sujud, we put our ___ on the ground.',
      reviewOptions: ['Feet only', 'Forehead', 'Elbows in the air'],
      reviewAnswer: 1
    }
  },
  {
    title: 'Surah Al-Fatiha',
    lessonKey: 'salah-13',
    learn: {
      prompt: 'Quran in Salah',
      arabic: 'الْفَاتِحَة',
      name: 'Al-Fatiha',
      meaning: 'The Opening chapter',
      illustration: 'book-learn',
      story: 'Every rakah of Salah includes Al-Fatiha — the greatest surah in the Quran. It praises Allah and asks for guidance!',
      reviewQuestion: 'Al-Fatiha is recited...',
      reviewOptions: ['Never in Salah', 'In every rakah of Salah', 'Only once a year'],
      reviewAnswer: 1
    }
  },
  {
    title: 'Khushu — Focused Heart',
    lessonKey: 'salah-14',
    learn: {
      prompt: 'Beautiful Salah',
      arabic: 'خُشُوع',
      name: 'Khushu',
      meaning: 'Humility and focus in prayer',
      illustration: 'peace-night',
      story: 'Khushu means praying with a calm, focused heart — really feeling that we are standing before Allah.',
      reviewQuestion: 'Khushu means praying with...',
      reviewOptions: ['A loud TV on', 'Focus and humility', 'Eyes on your phone'],
      reviewAnswer: 1
    }
  },
  {
    title: 'Praying in Jamaah',
    lessonKey: 'salah-15',
    learn: {
      prompt: 'Together',
      arabic: 'جَمَاعَة',
      name: 'Jamaah',
      meaning: 'Praying together in congregation',
      illustration: 'masjid',
      story: 'Praying in jamaah at the masjid brings extra reward. Standing shoulder to shoulder shows we are one ummah!',
      reviewQuestion: 'Jamaah means praying...',
      reviewOptions: ['Alone in secret always', 'Together in congregation', 'Only while running'],
      reviewAnswer: 1
    }
  },
  {
    title: 'The Masjid',
    lessonKey: 'salah-16',
    learn: {
      prompt: 'House of Allah',
      arabic: 'مَسْجِد',
      name: 'Masjid',
      meaning: 'Mosque — place of prayer',
      illustration: 'masjid',
      story: 'The masjid is Allah\'s house on earth. We keep it clean, speak softly, and come to pray and learn!',
      reviewQuestion: 'A masjid is a place for...',
      reviewOptions: ['Prayer and remembering Allah', 'Playing loud games only', 'Throwing trash'],
      reviewAnswer: 0
    }
  },
  {
    title: 'Ending with Salam',
    lessonKey: 'salah-17',
    learn: {
      prompt: 'Finishing Salah',
      arabic: 'السَّلَام',
      name: 'Salam',
      meaning: 'Peace — greeting to end prayer',
      illustration: 'share-kindness',
      story: 'We finish Salah by turning our head and saying "Assalamu alaikum wa rahmatullah" — peace be upon you!',
      reviewQuestion: 'We end Salah by saying...',
      reviewOptions: ['Assalamu alaikum', 'Goodbye forever', 'Nothing at all'],
      reviewAnswer: 0,
      linkPairs: [
        { left: 'السَّلَامُ عَلَيْكُمْ', right: 'Peace be upon you' },
        { left: 'السَّلَام', right: 'Peace' }
      ]
    }
  },
  {
    title: 'Jumuah — Friday Prayer',
    lessonKey: 'salah-18',
    learn: {
      prompt: 'Special day',
      arabic: 'الْجُمُعَة',
      name: 'Jumuah',
      meaning: 'Friday congregational prayer',
      illustration: 'masjid',
      story: 'Friday is the best day of the week! Muslims gather for Jumuah prayer and listen to the khutbah.',
      reviewQuestion: 'Jumuah is the special prayer on...',
      reviewOptions: ['Monday', 'Friday', 'Sunday only'],
      reviewAnswer: 1
    }
  },
  {
    title: 'Clean for Salah',
    lessonKey: 'salah-19',
    icon: '✨',
    learn: {
      prompt: 'Getting ready',
      arabic: 'طُهْر',
      name: 'Taharah',
      meaning: 'Cleanliness for worship',
      illustration: 'wudu-home',
      story: 'We wear clean clothes and pray in a clean place. Allah loves those who keep themselves pure for Salah!',
      reviewQuestion: 'Before Salah we should wear...',
      reviewOptions: ['Dirty muddy clothes', 'Clean clothes', 'Shoes on our head'],
      reviewAnswer: 1
    }
  },
  {
    title: 'Niyyah — Intention',
    lessonKey: 'salah-20',
    learn: {
      prompt: 'In your heart',
      arabic: 'نِيَّة',
      name: 'Niyyah',
      meaning: 'Intention in the heart',
      illustration: 'dua-hands',
      story: 'Before Salah, we make niyyah in our heart — we intend to pray for Allah alone, not to show off.',
      reviewQuestion: 'Niyyah is made...',
      reviewOptions: ['In the heart', 'By shouting at the sky', 'By counting money'],
      reviewAnswer: 0
    }
  },
  {
    title: 'Tashahhud — Sitting',
    lessonKey: 'salah-21',
    learn: {
      prompt: 'Part of Salah',
      arabic: 'التَّشَهُّد',
      name: 'Tashahhud',
      meaning: 'Testimony while sitting in prayer',
      illustration: 'dua-hands',
      story: 'In the last rakah we sit and recite Tashahhud — sending peace on the Prophet ﷺ and praising Allah.',
      reviewQuestion: 'Tashahhud is recited while...',
      reviewOptions: ['Sitting in prayer', 'Swimming', 'Jumping rope'],
      reviewAnswer: 0
    }
  },
  {
    title: 'Wudu Washes Sins',
    lessonKey: 'salah-22',
    learn: {
      prompt: 'Mercy of Allah',
      arabic: 'مَغْفِرَة',
      name: 'Maghfirah',
      meaning: 'Forgiveness',
      illustration: 'wudu-home',
      story: 'The Prophet ﷺ said when a Muslim does wudu properly, sins fall away like leaves from a tree!',
      reviewQuestion: 'Doing wudu properly helps wash away...',
      reviewOptions: ['Homework', 'Small sins', 'The masjid walls'],
      reviewAnswer: 1
    }
  },
  {
    title: 'Learning Salah Early',
    lessonKey: 'salah-23',
    learn: {
      prompt: 'Start young',
      arabic: 'تَعَلُّم',
      name: 'Learning Salah',
      meaning: 'Practice from a young age',
      illustration: 'family-hug',
      story: 'The Prophet ﷺ said: "Teach your children Salah at seven." Learning early makes it a lifelong friend!',
      reviewQuestion: 'It is good to learn Salah when we are...',
      reviewOptions: ['Young and practicing step by step', 'Never — skip it entirely', 'Only after age 100'],
      reviewAnswer: 0
    }
  },
  {
    title: 'The Iqamah',
    lessonKey: 'salah-24',
    icon: '📢',
    learn: {
      prompt: 'Second call',
      arabic: 'الْإِقَامَة',
      name: 'Iqamah',
      meaning: 'Call to stand for prayer',
      illustration: 'masjid',
      story: 'After the Adhan, the Iqamah is called right before Salah starts: "Prayer has begun — come to success!"',
      reviewQuestion: 'The Iqamah is called...',
      reviewOptions: ['Right before Salah begins', 'One week before Salah', 'Never in a masjid'],
      reviewAnswer: 0
    }
  },
  {
    title: 'Qiyam — Standing',
    lessonKey: 'salah-25',
    learn: {
      prompt: 'Position in Salah',
      arabic: 'الْقِيَام',
      name: 'Qiyam',
      meaning: 'Standing in prayer',
      illustration: 'dua-hands',
      story: 'In Qiyam we stand before Allah with hands folded, reciting Quran. Standing straight shows respect!',
      reviewQuestion: 'In Qiyam we stand and...',
      reviewOptions: ['Recite Quran', 'Sleep on the floor', 'Eat a snack'],
      reviewAnswer: 0
    }
  },
  {
    title: 'Sunnah Prayers',
    lessonKey: 'salah-26',
    learn: {
      prompt: 'Extra reward',
      arabic: 'سُنَّة',
      name: 'Sunnah',
      meaning: 'Extra prayers the Prophet ﷺ did',
      illustration: 'masjid',
      story: 'Sunnah prayers are extra rakahs before or after the fard prayer — like a gift of love to Allah!',
      reviewQuestion: 'Sunnah prayers are...',
      reviewOptions: ['Extra prayers for more reward', 'A type of food', 'Only for adults who never pray'],
      reviewAnswer: 0
    }
  },
  {
    title: 'The Prayer Rug',
    lessonKey: 'salah-27',
    learn: {
      prompt: 'Sajadah',
      arabic: 'سَجَّادَة',
      name: 'Sajadah',
      meaning: 'Prayer rug',
      illustration: 'masjid',
      story: 'A sajadah is a clean rug we pray on. It helps us find a tidy spot to worship wherever we are!',
      reviewQuestion: 'A sajadah is used for...',
      reviewOptions: ['Praying on a clean surface', 'Cooking soup', 'Flying a kite'],
      reviewAnswer: 0
    }
  },
  {
    title: 'Dua After Salah',
    lessonKey: 'salah-28',
    learn: {
      prompt: 'Still talking to Allah',
      arabic: 'دُعَاء',
      name: 'Dua',
      meaning: 'Personal supplication',
      illustration: 'dua-hands',
      story: 'After Salah is a special time for dua! We ask Allah for help, thank Him, and pray for our family and ummah.',
      reviewQuestion: 'After Salah is a good time for...',
      reviewOptions: ['Dua — asking Allah', 'Ignoring Allah', 'Only watching videos'],
      reviewAnswer: 0
    }
  },
  {
    title: 'The Prophet Loved Salah',
    lessonKey: 'salah-29',
    learn: {
      prompt: 'Best example',
      arabic: 'حُبّ',
      name: 'Love of Salah',
      meaning: 'The Prophet\'s devotion to prayer',
      illustration: 'family-hug',
      story: 'The Prophet ﷺ loved Salah so much! When something worried him, he would find comfort in prayer.',
      reviewQuestion: 'When worried, the Prophet ﷺ found comfort in...',
      reviewOptions: ['Salah', 'Throwing things', 'Running away from Allah'],
      reviewAnswer: 0
    }
  },
  {
    title: 'Slow & Calm Salah',
    lessonKey: 'salah-30',
    learn: {
      prompt: 'Quality over speed',
      arabic: 'طُمَأْنِينَة',
      name: 'Tuma\'ninah',
      meaning: 'Calmness in each movement',
      illustration: 'peace-night',
      story: 'Salah is not a race! We pause calmly in each position so our body and heart can feel the prayer.',
      reviewQuestion: 'In Salah we should move...',
      reviewOptions: ['Calmly with pause in each position', 'As fast as a rocket', 'Without any movements'],
      reviewAnswer: 0
    }
  },
  {
    title: 'Helping at Prayer Time',
    lessonKey: 'salah-31',
    learn: {
      prompt: 'Good manners',
      arabic: 'إِذَان',
      name: 'Respect at Salah',
      meaning: 'Not disturbing others who pray',
      illustration: 'share-kindness',
      story: 'When others pray, we speak softly and do not run in front of them. Respecting Salah is part of good adab!',
      reviewQuestion: 'When someone is praying we should...',
      reviewOptions: ['Be quiet and respectful', 'Shout their name loudly', 'Jump in front of them'],
      reviewAnswer: 0
    }
  },
  {
    title: 'Shukr After Salah',
    lessonKey: 'salah-32',
    learn: {
      prompt: 'Thank Allah',
      arabic: 'شُكْر',
      name: 'Shukr',
      meaning: 'Gratitude',
      illustration: 'dua-hands',
      story: 'After finishing Salah we say "Astaghfirullah" three times and feel grateful — Allah let us worship Him!',
      reviewQuestion: 'After Salah we feel...',
      reviewOptions: ['Grateful to Allah', 'Angry at the masjid', 'Too tired to ever pray again'],
      reviewAnswer: 0
    }
  }
];

function getSalahLessonPool() {
  return SALAH_LESSON_DEFS.map((def, index) => buildSalahLesson(def, index));
}

if (typeof window !== 'undefined') {
  window.getSalahLessonPool = getSalahLessonPool;
  window.SALAH_LESSON_DEFS = SALAH_LESSON_DEFS;
}
