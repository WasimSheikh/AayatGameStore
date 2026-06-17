/* ===== Lesson content packs — salah, manners, name prompts ===== */

const LESSON_CONTENT = {
  en: {
    nameLessonPrompts: {
      learn: 'Learn the Name',
      quiz: 'What does it mean?',
      association: 'Association — connect the Names'
    },
    lessonPacks: {
      'salah-0': {
        title: 'Salah Basics',
        exercises: [
          { type: 'learn', prompt: 'Did you know?', arabic: 'صَلَاة', name: 'Salah', meaning: 'Prayer',
            story: 'Muslims pray 5 times a day to remember Allah. Salah connects our heart to our Creator!' },
          { type: 'quiz', prompt: 'Select the correct answer', question: 'How many times do Muslims pray each day?',
            options: ['3 times', '5 times', '7 times'], answer: 1 },
          { type: 'quiz', prompt: 'Select the correct answer', question: 'What do we say to start prayer?',
            options: ['Bismillah', 'Allahu Akbar', 'Alhamdulillah'], answer: 1 }
        ]
      },
      'salah-1': {
        title: 'Salah Basics',
        exercises: [
          { type: 'learn', prompt: 'New word', arabic: 'وُضُوء', name: 'Wudu', meaning: 'Ablution (washing before prayer)',
            story: 'Before Salah, we wash our hands, mouth, nose, face, arms, head, and feet. Wudu makes us clean for Allah!' },
          { type: 'tap', prompt: 'Put in order', question: 'We do Wudu BEFORE...',
            words: ['eating', 'Salah', 'sleeping', 'playing'], answer: ['Salah'] },
          { type: 'quiz', prompt: 'True or false?', question: 'Wudu means washing before prayer.',
            options: ['True', 'False'], answer: 0 }
        ]
      },
      'manners-0': {
        title: 'Islamic Manners',
        exercises: [
          { type: 'learn', prompt: 'Greeting', arabic: 'السَّلَامُ عَلَيْكُمْ', name: 'Assalamu Alaikum', meaning: 'Peace be upon you',
            story: 'The Prophet ﷺ said spreading salam increases love between Muslims. Reply: "Wa alaikum assalam!"' },
          { type: 'tap', prompt: 'Complete the greeting', question: 'Reply to: Assalamu Alaikum',
            words: ['Wa', 'alaikum', 'assalam', 'Goodbye', 'Hello'], answer: ['Wa', 'alaikum', 'assalam'] },
          { type: 'quiz', prompt: 'What does it mean?', question: 'Assalamu Alaikum means...',
            options: ['Thank you', 'Peace be upon you', 'Good night'], answer: 1 }
        ]
      },
      'manners-1': {
        title: 'Islamic Manners',
        exercises: [
          { type: 'learn', prompt: 'Good deed', arabic: 'إِحْسَان', name: 'Ihsan', meaning: 'Doing good with excellence',
            story: 'The Prophet ﷺ was the most kind person. He smiled, helped others, and was gentle with children and animals.' },
          { type: 'quiz', prompt: 'What would the Prophet ﷺ do?', question: 'A classmate drops their books. What should you do?',
            options: ['Laugh', 'Help them pick up', 'Walk away'], answer: 1 },
          { type: 'quiz', prompt: 'Select the correct answer', question: 'Ihsan means...',
            options: ['Being angry', 'Doing good with excellence', 'Being lazy'], answer: 1 }
        ]
      }
    }
  },
  ar: {
    nameLessonPrompts: {
      learn: 'تعلّم الاسم',
      quiz: 'ما معناه؟',
      association: 'الربط — اربط الأسماء'
    },
    lessonPacks: {
      'salah-0': {
        title: 'أساسيات الصلاة',
        exercises: [
          { type: 'learn', prompt: 'هل تعلم؟', arabic: 'صَلَاة', name: 'الصلاة', meaning: 'الصلاة',
            story: 'يصلي المسلمون خمس مرات في اليوم ليذكروا الله. الصلاة تربط قلوبنا بخالقنا!' },
          { type: 'quiz', prompt: 'اختر الإجابة الصحيحة', question: 'كم مرة يصلي المسلمون في اليوم؟',
            options: ['٣ مرات', '٥ مرات', '٧ مرات'], answer: 1 },
          { type: 'quiz', prompt: 'اختر الإجابة الصحيحة', question: 'ماذا نقول لبدء الصلاة؟',
            options: ['بسم الله', 'الله أكبر', 'الحمد لله'], answer: 1 }
        ]
      },
      'salah-1': {
        title: 'أساسيات الصلاة',
        exercises: [
          { type: 'learn', prompt: 'كلمة جديدة', arabic: 'وُضُوء', name: 'الوضوء', meaning: 'الطهارة قبل الصلاة',
            story: 'قبل الصلاة نغسل اليدين والفم والأنف والوجه والذراعين والرأس والقدمين. الوضوء يطهّرنا لله!' },
          { type: 'tap', prompt: 'رتّب الكلمات', question: 'نتوضأ قبل...',
            words: ['الأكل', 'الصلاة', 'النوم', 'اللعب'], answer: ['الصلاة'] },
          { type: 'quiz', prompt: 'صح أم خطأ؟', question: 'الوضوء يعني الغسل قبل الصلاة.',
            options: ['صحيح', 'خطأ'], answer: 0 }
        ]
      },
      'manners-0': {
        title: 'آداب إسلامية',
        exercises: [
          { type: 'learn', prompt: 'التحية', arabic: 'السَّلَامُ عَلَيْكُمْ', name: 'السلام عليكم', meaning: 'السلام عليكم',
            story: 'قال النبي ﷺ إن نشر السلام يزيد المحبة بين المسلمين. الجواب: "وعليكم السلام!"' },
          { type: 'tap', prompt: 'أكمل التحية', question: 'ردّ على: السلام عليكم',
            words: ['وعليكم', 'السلام', 'مع السلامة', 'مرحبًا'], answer: ['وعليكم', 'السلام'] },
          { type: 'quiz', prompt: 'ما معناها؟', question: 'السلام عليكم تعني...',
            options: ['شكرًا', 'السلام عليكم', 'تصبح على خير'], answer: 1 }
        ]
      },
      'manners-1': {
        title: 'آداب إسلامية',
        exercises: [
          { type: 'learn', prompt: 'عمل صالح', arabic: 'إِحْسَان', name: 'الإحسان', meaning: 'إتقان الخير',
            story: 'كان النبي ﷺ ألطف الناس. كان يبتسم ويساعد الآخرين ويلطف مع الأطفال والحيوانات.' },
          { type: 'quiz', prompt: 'ماذا كان يفعل النبي ﷺ؟', question: 'سقطت كتب زميلك. ماذا تفعل؟',
            options: ['تضحك', 'تساعده في جمعها', 'تمشي بعيدًا'], answer: 1 },
          { type: 'quiz', prompt: 'اختر الإجابة الصحيحة', question: 'الإحسان يعني...',
            options: ['الغضب', 'إتقان الخير', 'الكسل'], answer: 1 }
        ]
      }
    }
  },
  ur: {
    nameLessonPrompts: {
      learn: 'نام سیکھیں',
      quiz: 'اس کا مطلب کیا ہے؟',
      association: 'رابطہ — ناموں کو جوڑیں'
    },
    lessonPacks: {
      'salah-0': {
        title: 'نماز کی بنیادیں',
        exercises: [
          { type: 'learn', prompt: 'کیا آپ جانتے ہیں؟', arabic: 'صَلَاة', name: 'نماز', meaning: 'عبادت',
            story: 'مسلمان دن میں پانچ بار نماز پڑھتے ہیں تاکہ اللہ کو یاد کریں۔ نماز ہمارے دل کو خالق سے جوڑتی ہے!' },
          { type: 'quiz', prompt: 'صحیح جواب چنیں', question: 'مسلمان دن میں کتنی بار نماز پڑھتے ہیں؟',
            options: ['۳ بار', '۵ بار', '۷ بار'], answer: 1 },
          { type: 'quiz', prompt: 'صحیح جواب چنیں', question: 'نماز شروع کرنے کے لیے کیا کہتے ہیں؟',
            options: ['بسم اللہ', 'اللہ اکبر', 'الحمد للہ'], answer: 1 }
        ]
      },
      'salah-1': {
        title: 'نماز کی بنیادیں',
        exercises: [
          { type: 'learn', prompt: 'نیا لفظ', arabic: 'وُضُوء', name: 'وضو', meaning: 'نماز سے پہلے طہارت',
            story: 'نماز سے پہلے ہم ہاتھ، منہ، ناک، چہرہ، بازو، سر اور پاؤں دھوتے ہیں۔ وضو ہمیں اللہ کے لیے پاک کرتا ہے!' },
          { type: 'tap', prompt: 'ترتیب دیں', question: 'ہم وضو کرتے ہیں اس سے پہلے...',
            words: ['کھانا', 'نماز', 'سونا', 'کھیلنا'], answer: ['نماز'] },
          { type: 'quiz', prompt: 'صحیح یا غلط؟', question: 'وضو کا مطلب نماز سے پہلے دھونا ہے۔',
            options: ['صحیح', 'غلط'], answer: 0 }
        ]
      },
      'manners-0': {
        title: 'اسلامی آداب',
        exercises: [
          { type: 'learn', prompt: 'سلام', arabic: 'السَّلَامُ عَلَيْكُمْ', name: 'السلام علیکم', meaning: 'تم پر سلامتی ہو',
            story: 'نبی ﷺ نے فرمایا سلام پھیلانے سے مسلمانوں میں محبت بڑھتی ہے۔ جواب: "وعلیکم السلام!"' },
          { type: 'tap', prompt: 'سلام مکمل کریں', question: 'جواب دیں: السلام علیکم',
            words: ['وعلیکم', 'السلام', 'خدا حافظ', 'ہیلو'], answer: ['وعلیکم', 'السلام'] },
          { type: 'quiz', prompt: 'اس کا مطلب؟', question: 'السلام علیکم کا مطلب ہے...',
            options: ['شکریہ', 'تم پر سلامتی ہو', 'شب بخیر'], answer: 1 }
        ]
      },
      'manners-1': {
        title: 'اسلامی آداب',
        exercises: [
          { type: 'learn', prompt: 'اچھا عمل', arabic: 'إِحْسَان', name: 'احسان', meaning: 'بہترین طریقے سے نیکی کرنا',
            story: 'نبی ﷺ سب سے زیادہ مہربان تھے۔ مسکراتے، مدد کرتے، بچوں اور جانوروں کے ساتھ نرمی سے پیش آتے۔' },
          { type: 'quiz', prompt: 'نبی ﷺ کیا کرتے؟', question: 'ہم جماعت کے کتب گر گئیں۔ آپ کیا کریں گے؟',
            options: ['ہنسیں', 'اٹھانے میں مدد کریں', 'چلے جائیں'], answer: 1 },
          { type: 'quiz', prompt: 'صحیح جواب چنیں', question: 'احسان کا مطلب ہے...',
            options: ['غصہ', 'بہترین طریقے سے نیکی', 'سستی'], answer: 1 }
        ]
      }
    }
  },
  tr: {
    nameLessonPrompts: {
      learn: 'İsmi öğren',
      quiz: 'Ne anlama geliyor?',
      association: 'Bağlantı — isimleri eşleştir'
    },
    lessonPacks: {
      'salah-0': {
        title: 'Namaz Temelleri',
        exercises: [
          { type: 'learn', prompt: 'Biliyor muydun?', arabic: 'صَلَاة', name: 'Salah', meaning: 'Namaz',
            story: 'Müslümanlar Allah\'ı hatırlamak için günde 5 kez namaz kılar. Namaz kalbimizi Yaratıcımıza bağlar!' },
          { type: 'quiz', prompt: 'Doğru cevabı seç', question: 'Müslümanlar günde kaç kez namaz kılar?',
            options: ['3 kez', '5 kez', '7 kez'], answer: 1 },
          { type: 'quiz', prompt: 'Doğru cevabı seç', question: 'Namaza başlarken ne deriz?',
            options: ['Bismillah', 'Allahu Ekber', 'Elhamdülillah'], answer: 1 }
        ]
      },
      'salah-1': {
        title: 'Namaz Temelleri',
        exercises: [
          { type: 'learn', prompt: 'Yeni kelime', arabic: 'وُضُوء', name: 'Abdest', meaning: 'Namazdan önce temizlik',
            story: 'Namazdan önce ellerimizi, ağzımızı, burnumuzu, yüzümüzü, kollarımızı, başımızı ve ayaklarımızı yıkarız.' },
          { type: 'tap', prompt: 'Sıraya koy', question: 'Abdesti neyden ÖNCE alırız?',
            words: ['yemek', 'namaz', 'uyku', 'oyun'], answer: ['namaz'] },
          { type: 'quiz', prompt: 'Doğru mu yanlış mı?', question: 'Abdest namazdan önce yıkanmak demektir.',
            options: ['Doğru', 'Yanlış'], answer: 0 }
        ]
      },
      'manners-0': {
        title: 'İslami Adab',
        exercises: [
          { type: 'learn', prompt: 'Selam', arabic: 'السَّلَامُ عَلَيْكُمْ', name: 'Esselamü Aleyküm', meaning: 'Selam size olsun',
            story: 'Peygamber ﷺ selamı yaymanın Müslümanlar arasında sevgiyi artırdığını söyledi. Cevap: "Ve aleykümselam!"' },
          { type: 'tap', prompt: 'Selamı tamamla', question: 'Cevap ver: Esselamü Aleyküm',
            words: ['Ve', 'aleyküm', 'selam', 'Hoşça kal', 'Merhaba'], answer: ['Ve', 'aleyküm', 'selam'] },
          { type: 'quiz', prompt: 'Ne anlama geliyor?', question: 'Esselamü Aleyküm şu anlama gelir...',
            options: ['Teşekkürler', 'Selam size olsun', 'İyi geceler'], answer: 1 }
        ]
      },
      'manners-1': {
        title: 'İslami Adab',
        exercises: [
          { type: 'learn', prompt: 'İyi davranış', arabic: 'إِحْسَان', name: 'İhsan', meaning: 'Güzelce iyilik yapmak',
            story: 'Peygamber ﷺ en nazik insandı. Gülümser, yardım eder, çocuklara ve hayvanlara şefkatle davranırdı.' },
          { type: 'quiz', prompt: 'Peygamber ﷺ ne yapardı?', question: 'Sınıf arkadaşının kitapları düştü. Ne yapmalısın?',
            options: ['Gülersin', 'Toplamasına yardım edersin', 'Uzaklaşırsın'], answer: 1 },
          { type: 'quiz', prompt: 'Doğru cevabı seç', question: 'İhsan şu anlama gelir...',
            options: ['Kızmak', 'Güzelce iyilik yapmak', 'Tembellik'], answer: 1 }
        ]
      }
    }
  },
  id: {
    nameLessonPrompts: {
      learn: 'Pelajari Nama',
      quiz: 'Apa artinya?',
      association: 'Hubungan — hubungkan Nama-Nama'
    },
    lessonPacks: {
      'salah-0': {
        title: 'Dasar Salat',
        exercises: [
          { type: 'learn', prompt: 'Tahukah kamu?', arabic: 'صَلَاة', name: 'Salat', meaning: 'Shalat',
            story: 'Muslim shalat 5 kali sehari untuk mengingat Allah. Salat menghubungkan hati kita dengan Pencipta!' },
          { type: 'quiz', prompt: 'Pilih jawaban benar', question: 'Berapa kali Muslim shalat setiap hari?',
            options: ['3 kali', '5 kali', '7 kali'], answer: 1 },
          { type: 'quiz', prompt: 'Pilih jawaban benar', question: 'Apa yang kita ucapkan untuk memulai shalat?',
            options: ['Bismillah', 'Allahu Akbar', 'Alhamdulillah'], answer: 1 }
        ]
      },
      'salah-1': {
        title: 'Dasar Salat',
        exercises: [
          { type: 'learn', prompt: 'Kata baru', arabic: 'وُضُوء', name: 'Wudu', meaning: 'Bersuci sebelum shalat',
            story: 'Sebelum shalat kita mencuci tangan, mulut, hidung, wajah, lengan, kepala, dan kaki. Wudu menyucikan kita untuk Allah!' },
          { type: 'tap', prompt: 'Susun kata', question: 'Kita berwudu SEBELUM...',
            words: ['makan', 'shalat', 'tidur', 'bermain'], answer: ['shalat'] },
          { type: 'quiz', prompt: 'Benar atau salah?', question: 'Wudu berarti mencuci sebelum shalat.',
            options: ['Benar', 'Salah'], answer: 0 }
        ]
      },
      'manners-0': {
        title: 'Adab Islami',
        exercises: [
          { type: 'learn', prompt: 'Salam', arabic: 'السَّلَامُ عَلَيْكُمْ', name: 'Assalamu Alaikum', meaning: 'Semoga keselamatan atasmu',
            story: 'Nabi ﷺ bersabda menyebarkan salam menambah cinta antar Muslim. Jawab: "Wa alaikum assalam!"' },
          { type: 'tap', prompt: 'Lengkapi salam', question: 'Balas: Assalamu Alaikum',
            words: ['Wa', 'alaikum', 'assalam', 'Selamat tinggal', 'Halo'], answer: ['Wa', 'alaikum', 'assalam'] },
          { type: 'quiz', prompt: 'Apa artinya?', question: 'Assalamu Alaikum berarti...',
            options: ['Terima kasih', 'Semoga keselamatan atasmu', 'Selamat malam'], answer: 1 }
        ]
      },
      'manners-1': {
        title: 'Adab Islami',
        exercises: [
          { type: 'learn', prompt: 'Kebaikan', arabic: 'إِحْسَان', name: 'Ihsan', meaning: 'Berbuat baik dengan sempurna',
            story: 'Nabi ﷺ adalah orang paling baik. Dia tersenyum, menolong, dan lembut pada anak-anak dan hewan.' },
          { type: 'quiz', prompt: 'Apa yang Nabi ﷺ lakukan?', question: 'Buku teman sekelas jatuh. Apa yang harus kamu lakukan?',
            options: ['Tertawa', 'Bantu mengambilnya', 'Pergi'], answer: 1 },
          { type: 'quiz', prompt: 'Pilih jawaban benar', question: 'Ihsan berarti...',
            options: ['Marah', 'Berbuat baik dengan sempurna', 'Malas'], answer: 1 }
        ]
      }
    }
  },
  fr: {
    nameLessonPrompts: {
      learn: 'Apprends le Nom',
      quiz: 'Que signifie-t-il ?',
      association: 'Association — relie les Noms'
    },
    lessonPacks: {
      'salah-0': {
        title: 'Les bases de la Salat',
        exercises: [
          { type: 'learn', prompt: 'Le savais-tu ?', arabic: 'صَلَاة', name: 'Salah', meaning: 'La prière',
            story: 'Les musulmans prient 5 fois par jour pour se souvenir d\'Allah. La Salat relie notre cœur à notre Créateur !' },
          { type: 'quiz', prompt: 'Choisis la bonne réponse', question: 'Combien de fois les musulmans prient-ils par jour ?',
            options: ['3 fois', '5 fois', '7 fois'], answer: 1 },
          { type: 'quiz', prompt: 'Choisis la bonne réponse', question: 'Que dit-on pour commencer la prière ?',
            options: ['Bismillah', 'Allahu Akbar', 'Alhamdulillah'], answer: 1 }
        ]
      },
      'salah-1': {
        title: 'Les bases de la Salat',
        exercises: [
          { type: 'learn', prompt: 'Nouveau mot', arabic: 'وُضُوء', name: 'Wudu', meaning: 'Ablutions avant la prière',
            story: 'Avant la Salat, on lave les mains, la bouche, le nez, le visage, les bras, la tête et les pieds.' },
          { type: 'tap', prompt: 'Mets dans l\'ordre', question: 'On fait le wudu AVANT...',
            words: ['manger', 'la prière', 'dormir', 'jouer'], answer: ['la prière'] },
          { type: 'quiz', prompt: 'Vrai ou faux ?', question: 'Wudu signifie se laver avant la prière.',
            options: ['Vrai', 'Faux'], answer: 0 }
        ]
      },
      'manners-0': {
        title: 'Bonnes manières islamiques',
        exercises: [
          { type: 'learn', prompt: 'Salutation', arabic: 'السَّلَامُ عَلَيْكُمْ', name: 'Assalamu Alaikum', meaning: 'Que la paix soit sur toi',
            story: 'Le Prophète ﷺ a dit que répandre le salam augmente l\'amour entre musulmans. Réponse : « Wa alaikum assalam ! »' },
          { type: 'tap', prompt: 'Complète le salam', question: 'Réponds à : Assalamu Alaikum',
            words: ['Wa', 'alaikum', 'assalam', 'Au revoir', 'Bonjour'], answer: ['Wa', 'alaikum', 'assalam'] },
          { type: 'quiz', prompt: 'Que signifie-t-il ?', question: 'Assalamu Alaikum signifie...',
            options: ['Merci', 'Que la paix soit sur toi', 'Bonne nuit'], answer: 1 }
        ]
      },
      'manners-1': {
        title: 'Bonnes manières islamiques',
        exercises: [
          { type: 'learn', prompt: 'Bonne action', arabic: 'إِحْسَان', name: 'Ihsan', meaning: 'Faire le bien avec excellence',
            story: 'Le Prophète ﷺ était la personne la plus gentille. Il souriait, aidait et était doux avec les enfants et les animaux.' },
          { type: 'quiz', prompt: 'Que ferait le Prophète ﷺ ?', question: 'Un camarade fait tomber ses livres. Que dois-tu faire ?',
            options: ['Rire', 'L\'aider à les ramasser', 'Partir'], answer: 1 },
          { type: 'quiz', prompt: 'Choisis la bonne réponse', question: 'Ihsan signifie...',
            options: ['Être en colère', 'Faire le bien avec excellence', 'Être paresseux'], answer: 1 }
        ]
      }
    }
  },
  ms: {
    nameLessonPrompts: {
      learn: 'Pelajari Nama',
      quiz: 'Apakah maksudnya?',
      association: 'Hubungan — hubungkan Nama-Nama'
    },
    lessonPacks: {
      'salah-0': {
        title: 'Asas Solat',
        exercises: [
          { type: 'learn', prompt: 'Tahukah anda?', arabic: 'صَلَاة', name: 'Solat', meaning: 'Sembahyang',
            story: 'Muslim solat 5 kali sehari untuk mengingati Allah. Solat menghubungkan hati kita dengan Pencipta!' },
          { type: 'quiz', prompt: 'Pilih jawapan betul', question: 'Berapa kali Muslim solat setiap hari?',
            options: ['3 kali', '5 kali', '7 kali'], answer: 1 },
          { type: 'quiz', prompt: 'Pilih jawapan betul', question: 'Apa yang kita ucapkan untuk memulakan solat?',
            options: ['Bismillah', 'Allahu Akbar', 'Alhamdulillah'], answer: 1 }
        ]
      },
      'salah-1': {
        title: 'Asas Solat',
        exercises: [
          { type: 'learn', prompt: 'Perkataan baru', arabic: 'وُضُوء', name: 'Wuduk', meaning: 'Bersuci sebelum solat',
            story: 'Sebelum solat kita mencuci tangan, mulut, hidung, muka, lengan, kepala dan kaki. Wuduk menyucikan kita untuk Allah!' },
          { type: 'tap', prompt: 'Susun perkataan', question: 'Kita berwuduk SEBELUM...',
            words: ['makan', 'solat', 'tidur', 'bermain'], answer: ['solat'] },
          { type: 'quiz', prompt: 'Betul atau salah?', question: 'Wuduk bermaksud mencuci sebelum solat.',
            options: ['Betul', 'Salah'], answer: 0 }
        ]
      },
      'manners-0': {
        title: 'Adab Islam',
        exercises: [
          { type: 'learn', prompt: 'Salam', arabic: 'السَّلَامُ عَلَيْكُمْ', name: 'Assalamu Alaikum', meaning: 'Semoga keamanan ke atas kamu',
            story: 'Nabi ﷺ berkata menyebarkan salam menambah kasih sayang antara Muslim. Jawab: "Wa alaikum assalam!"' },
          { type: 'tap', prompt: 'Lengkapkan salam', question: 'Balas: Assalamu Alaikum',
            words: ['Wa', 'alaikum', 'assalam', 'Selamat tinggal', 'Hello'], answer: ['Wa', 'alaikum', 'assalam'] },
          { type: 'quiz', prompt: 'Apakah maksudnya?', question: 'Assalamu Alaikum bermaksud...',
            options: ['Terima kasih', 'Semoga keamanan ke atas kamu', 'Selamat malam'], answer: 1 }
        ]
      },
      'manners-1': {
        title: 'Adab Islam',
        exercises: [
          { type: 'learn', prompt: 'Amal baik', arabic: 'إِحْسَان', name: 'Ihsan', meaning: 'Berbuat baik dengan sempurna',
            story: 'Nabi ﷺ adalah orang paling penyayang. Baginda tersenyum, menolong dan lembut dengan kanak-kanak dan haiwan.' },
          { type: 'quiz', prompt: 'Apa yang Nabi ﷺ lakukan?', question: 'Buku rakan sekelas jatuh. Apa yang perlu anda buat?',
            options: ['Ketawa', 'Bantu mengutipnya', 'Pergi'], answer: 1 },
          { type: 'quiz', prompt: 'Pilih jawapan betul', question: 'Ihsan bermaksud...',
            options: ['Marah', 'Berbuat baik dengan sempurna', 'Malas'], answer: 1 }
        ]
      }
    }
  }
};

Object.keys(LESSON_CONTENT).forEach((lang) => {
  I18n.register(lang, LESSON_CONTENT[lang]);
});
