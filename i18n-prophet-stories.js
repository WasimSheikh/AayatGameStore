/* ===== Prophet story locale packs ===== */

function buildEnglishProphetStoryPack() {
  if (typeof PROPHET_STORIES === 'undefined' || !Array.isArray(PROPHET_STORIES)) return {};

  const copySceneForPack = (scene) => {
    const out = {};
    if (scene.title) out.title = scene.title;
    if (scene.subtitle) out.subtitle = scene.subtitle;
    if (scene.text) out.text = scene.text;
    if (scene.question) out.question = scene.question;
    if (Array.isArray(scene.options)) out.options = [...scene.options];
    if (scene.speak) out.speak = scene.speak;
    return out;
  };

  return PROPHET_STORIES.reduce((acc, story) => {
    acc[story.id] = (story.scenes || []).map(copySceneForPack);
    return acc;
  }, {});
}

const PROPHET_STORY_PACKS = {
  en: buildEnglishProphetStoryPack(),

  ar: {
    'prophet-adam': [
      { title: 'أول نبي', subtitle: 'النبي آدم عليه السلام' },
      { text: 'منذ زمن بعيد، خلق الله أول إنسان وهو النبي آدم عليه السلام، وأسكنه جنة جميلة مليئة بالأشجار والأنهار والحيوانات اللطيفة.' },
      { text: 'علّم الله آدم عليه السلام أسماء كل شيء: الطيور والزهور والنجوم. في ذلك الوقت لم يكن أحد أعلم منه!' },
      { text: 'جعل الله آدم عليه السلام أول نبي. والنبي هو من يرسله الله ليعلّم الناس الخير والحق.' },
      { text: 'إذًا كان أول إنسان وأول نبي أيضًا؟ واو!' },
      { text: 'تعلّم آدم عليه السلام شكر الله، واللطف، وعبادة الخالق وحده. وهذه دروس لنا جميعًا.' },
      { question: 'من كان أول نبي؟', options: ['النبي موسى عليه السلام', 'النبي آدم عليه السلام', 'النبي عيسى عليه السلام'] },
      { title: 'ما تعلّمناه عن النبي آدم عليه السلام', text: 'كان آدم عليه السلام أول إنسان وأول نبي. علّمه الله وكرّمه، ونتعلّم من الأنبياء جميعًا عبادة الله وحده.' }
    ],
    'prophet-nuh': [
      { title: 'السفينة العظيمة', subtitle: '٩٥٠ سنة من الصبر' },
      { text: 'دعا النبي نوح عليه السلام قومه لعبادة الله وحده سنين طويلة جدًا، أطول من عمر أي شخص نعرفه اليوم.' },
      { text: 'معظم الناس سخروا من نوح عليه السلام، لكنه واصل دعوتهم بقلب صبور.' },
      { text: 'أمر الله نوحًا عليه السلام أن يبني سفينة ضخمة وقوية، فتعجّب الناس وقالوا: سفينة في الصحراء؟' },
      { text: 'لم يصدقوه، لكن نوحًا عليه السلام وثق بالله، أليس كذلك؟' },
      { text: 'بلى! وعندما جاء الطوفان، أنجى الله المؤمنين والحيوانات في السفينة. الله يحفظ من يؤمن به.' },
      { question: 'ماذا بنى النبي نوح عليه السلام؟', options: ['قصرًا', 'سفينة كبيرة', 'مدرسة'] },
      { title: 'ما تعلّمناه عن النبي نوح عليه السلام', text: 'دعا نوح عليه السلام بصبر عظيم. وعندما نفعل الخير رغم سخرية الناس، فنحن نسير على نهجه الجميل.' }
    ],
    'prophet-ibrahim': [
      { title: 'خليل الله', subtitle: 'تأمّل في سماء الليل' },
      { text: 'حين كان إبراهيم عليه السلام صغيرًا، كان قومه يعبدون الأصنام، وهي تماثيل لا تسمع ولا تنفع.' },
      { text: 'في ليلة صافية رأى نجمًا لامعًا، ثم غاب. فعلم أن ما يغيب لا يكون إلهًا.' },
      { text: 'ثم رأى القمر، وبعده الشمس، وكلها تغيب. ففهم إبراهيم عليه السلام الحقيقة.' },
      { text: 'كانت الشمس كبيرة جدًا، لكنها أيضًا تغرب عند الليل.' },
      { text: 'قال إبراهيم عليه السلام: إني وجهت وجهي لله الذي خلق السماوات والأرض. فجعله الله خليله.' },
      { question: 'لماذا لم يعبد إبراهيم عليه السلام الشمس أو القمر؟', options: ['لأنهما ساطعان جدًا', 'لأنهما يغيبان، والله وحده الباقي', 'لأنه كان يخاف الظلام'] },
      { title: 'ما تعلّمناه عن النبي إبراهيم عليه السلام', text: 'استخدم إبراهيم عليه السلام عقله وقلبه ليعرف الله، فصار خليل الله. ونقترب من الله بالثقة والعمل الصالح.' }
    ],
    'prophet-ismail': [
      { title: 'بئر زمزم', subtitle: 'الثقة بالله في الصحراء' },
      { text: 'ابتلى الله إبراهيم عليه السلام وزوجته هاجر برحلة صعبة إلى وادٍ حار خالٍ، وهو مكان مكة اليوم، ومعهما الرضيع إسماعيل عليه السلام.' },
      { text: 'نفد الماء والطعام، فركضت هاجر بين الصفا والمروة تبحث عن النجدة.' },
      { text: 'كانت تثق بالله تمامًا، وتدعو وتتحرك ولا تستسلم للخوف.' },
      { text: 'أرسل الله جبريل عليه السلام، فضرب الأرض ففاض ماء زمزم وأنقذ إسماعيل وأمه.' },
      { text: 'وماء زمزم ما زال موجودًا إلى اليوم، ويشرب منه الملايين في الحج!' },
      { question: 'ماذا رزق الله في الصحراء؟', options: ['قصرًا', 'بئر زمزم', 'شجرة من ذهب'] },
      { title: 'ما تعلّمناه عن النبي إسماعيل عليه السلام', text: 'كبر إسماعيل عليه السلام وصار نبيًا. وتعلّمنا من هاجر أن نكثر الدعاء ولا نيأس أبدًا.' }
    ],
    'prophet-musa': [
      { title: 'الطفل في السلة', subtitle: 'ثقة أم شجاعة' },
      { text: 'في مصر كان فرعون ظالمًا يؤذي المؤمنين. وعندما وُلد موسى عليه السلام خافت أمه عليه.' },
      { text: 'ألهم الله أمه أن تضعه في سلة وتلقيه في النيل، ووعدها بالحفظ.' },
      { text: 'كان الأمر صعبًا جدًا على قلب الأم، لكنها وثقت بالله أكثر.' },
      { text: 'سارت السلة في النهر حتى وصلت إلى القصر، فرباه الله في أمان حتى صار نبيًا عظيمًا.' },
      { text: 'كان الله يدبر الأمر كله، ثم صار موسى عليه السلام سببًا في نجاة قومه من فرعون.' },
      { question: 'كيف حفظ الله موسى عليه السلام وهو رضيع؟', options: ['بتعويذة سحرية', 'حمله النهر بأمر الله إلى الأمان', 'اختبأ في كهف للأبد'] },
      { title: 'ما تعلّمناه عن النبي موسى عليه السلام', text: 'صار موسى عليه السلام نبيًا قويًا واجه فرعون بالحق. وعند الخوف نتذكر أن الله يحفظ من يتوكل عليه.' }
    ],
    'prophet-yusuf': [
      { title: 'الرؤيا الجميلة', subtitle: 'أحد عشر كوكبًا' },
      { text: 'رأى يوسف عليه السلام في صغره رؤيا: أحد عشر كوكبًا والشمس والقمر يسجدون له، فقصها على أبيه يعقوب عليه السلام.' },
      { text: 'حسده إخوته فألقوه في البئر، ثم ابتعد عن أهله.' },
      { text: 'هذا ظلم كبير! هل استسلم يوسف عليه السلام؟' },
      { text: 'لم يستسلم، بل بقي صادقًا وصبورًا في كل اختبار حتى في السجن.' },
      { text: 'ثم رفعه الله مكانةً في مصر، وتحققت رؤياه، وعفا عن إخوته.' },
      { question: 'ما الذي ميّز يوسف عليه السلام في الشدائد؟', options: ['انتقم', 'صبر وعفا', 'هرب إلى الأبد'] },
      { title: 'ما تعلّمناه عن النبي يوسف عليه السلام', text: 'قصة يوسف عليه السلام من أجمل القصص في القرآن. الصبر والصدق والعفو يحوّلون الألم إلى خير.' }
    ],
    'prophet-yunus': [
      { title: 'في بطن الحوت', subtitle: 'لا تتوقف عن الدعاء' },
      { text: 'أُرسل يونس عليه السلام إلى قومه، فلما لم يستجيبوا خرج قبل أن يؤمر.' },
      { text: 'ابتلعه حوت عظيم في بحر عميق مظلم، ولم يكن معه إلا الله.' },
      { text: 'لا إله إلا أنت سبحانك إني كنت من الظالمين.' },
      { text: 'سمع الله دعاءه في بطن الحوت، فغفر له ونجّاه إلى الشاطئ.' },
      { text: 'ثم آمن قومه جميعًا، وتعلّم يونس عليه السلام سعة رحمة الله.' },
      { question: 'ماذا فعل يونس عليه السلام في بطن الحوت؟', options: ['نام', 'دعا الله', 'استسلم'] },
      { title: 'ما تعلّمناه عن النبي يونس عليه السلام', text: 'مهما اشتدّ الظلام، لا تترك الدعاء. رحمة الله تصلنا في أصعب الأماكن.' }
    ],
    'prophet-sulaiman': [
      { title: 'النمل المتكلم', subtitle: 'ملك عظيم برحمة' },
      { text: 'أعطى الله سليمان عليه السلام ملكًا عظيمًا، وعلّمه فهم كلام الطير والحيوان.' },
      { text: 'مرّ جيشه بوادٍ، فنادت نملة: ادخلوا مساكنكم حتى لا يحطمكم جيش سليمان.' },
      { text: 'سمع سليمان عليه السلام صوت النملة الصغيرة فتبسّم.' },
      { text: 'فأوقف الجيش حتى لا يؤذي النمل.' },
      { text: 'كان يشكر الله دائمًا على نعمه ويسأله الثبات على الشكر.' },
      { question: 'لماذا أوقف سليمان عليه السلام جيشه؟', options: ['لأنه تعب', 'ليحمي النمل الصغير', 'لأنه ضاع الطريق'] },
      { title: 'ما تعلّمناه عن النبي سليمان عليه السلام', text: 'القوة الحقيقية هي الرحمة بالضعيف. استخدم سليمان عليه السلام ملكه بلطف وشكر.' }
    ],
    'prophet-isa': [
      { title: 'المعجزة الرحيمة', subtitle: 'مولد مبارك وآيات' },
      { text: 'وُلد عيسى عليه السلام من مريم عليها السلام، وكان ميلاده آية عظيمة من آيات قدرة الله.' },
      { text: 'تكلم عيسى عليه السلام في المهد بإذن الله، دفاعًا عن أمه وبيانًا للحق.' },
      { text: 'كبر عيسى عليه السلام، وكان يشفي المرضى بإذن الله ويساعد المحتاجين.' },
      { text: 'إذًا المعجزة من الله، وليست من النبي نفسه؟' },
      { text: 'نعم، فجميع الأنبياء جاءوا برسالة واحدة: اعبدوا الله وحده وأحسنوا للناس.' },
      { question: 'من أين جاءت معجزات عيسى عليه السلام؟', options: ['من نفسه', 'بإذن الله', 'من السحر'] },
      { title: 'ما تعلّمناه عن النبي عيسى عليه السلام', text: 'عيسى عليه السلام نبي كريم نحبه ونحترمه. هو عبد الله ورسوله، وليس إلهًا.' }
    ],
    'prophet-dawud': [
      { title: 'الراعي الشجاع', subtitle: 'صغير الجسد قوي الإيمان' },
      { text: 'كان داود عليه السلام راعيًا صغيرًا يحمي غنمه ويتدرّب على المقلاع.' },
      { text: 'واجه الناس جالوت العملاق وخافوا منه، إلا داود عليه السلام.' },
      { text: 'قال داود: الله نصرني من قبل وسينصرني الآن. ثقته كانت بالله لا بالدرع.' },
      { text: 'وبعون الله هزم جالوت، ثم أصبح ملكًا ونبيًا يحكم بالعدل.' },
      { question: 'ما الذي جعل داود عليه السلام شجاعًا؟', options: ['درع ثقيل', 'التوكل على الله', 'جيش ضخم'] },
      { title: 'ما تعلّمناه عن النبي داود عليه السلام', text: 'الشجاعة هي الثقة بالله والوقوف مع الحق حتى لو كنت تبدو صغيرًا.' }
    ],
    'prophet-ayyub': [
      { title: 'قلب صبور', subtitle: 'الصبر في البلاء' },
      { text: 'كان أيوب عليه السلام في نعمة: أهل وصحة ومال، وكان شاكرًا لله دائمًا.' },
      { text: 'ثم جاءته ابتلاءات شديدة، ففقد الصحة والمال، وابتعد عنه بعض الناس.' },
      { text: 'ومع ذلك دعا: مسني الضر وأنت أرحم الراحمين، ولم ييأس من رحمة الله.' },
      { text: 'فاستجاب الله له، وردّ عليه العافية وزاده من فضله.' },
      { question: 'ماذا فعل أيوب عليه السلام وقت الشدة؟', options: ['ترك الإيمان', 'صبر وأكثر الدعاء', 'غضب على الجميع'] },
      { title: 'ما تعلّمناه عن النبي أيوب عليه السلام', text: 'الصبر الجميل هو الثبات مع الدعاء والثقة بالله. وبعد العسر يأتي اليسر.' }
    ],
    'prophet-salih': [
      { title: 'الناقة العجيبة', subtitle: 'آية من الله لقوم ثمود' },
      { text: 'عاش صالح عليه السلام بين قوم ثمود الذين نحتوا البيوت في الجبال وكانوا أقوياء لكنهم متكبرون.' },
      { text: 'طلبوا معجزة، فأخرج الله لهم ناقة عظيمة من الصخر، آية واضحة.' },
      { text: 'قال صالح عليه السلام: دعوا الناقة تشرب يومًا ولكم يوم. كونوا عادلين.' },
      { text: 'لكن بعضهم ظلم الناقة وآذى آية الله.' },
      { text: 'فخسروا بسبب كفرهم، ونجّى الله صالحًا والمؤمنين.' },
      { question: 'ماذا طلب صالح عليه السلام من قومه؟', options: ['عبادة الأصنام', 'العدل والإيمان بالله', 'ترك الجبال'] },
      { title: 'ما تعلّمناه عن النبي صالح عليه السلام', text: 'نتعلّم من صالح عليه السلام العدل والرفق بالحيوان وطاعة الحق عندما يظهر واضحًا.' }
    ],
    'prophet-muhammad': [
      { title: 'الصادق الأمين', subtitle: 'كانوا ينادونه الأمين' },
      { text: 'قبل النبوة، عُرف محمد ﷺ في مكة بالأمانة والصدق، وكان الناس يثقون به جدًا.' },
      { text: 'عمل في صغره راعيًا، فكان رحيمًا بالغنم كما كان رحيمًا بالناس لاحقًا.' },
      { text: 'كان الناس يضعون أماناتهم عنده لصدقِه، حتى أعداؤه شهدوا له بالأمانة.' },
      { text: 'إذًا كان صادقًا حتى عندما لا يراه أحد؟' },
      { text: 'نعم، فالله يرانا دائمًا. وفي سن الأربعين نزل عليه القرآن، فكان خاتم الأنبياء.' },
      { text: 'ونقول: صلى الله عليه وسلم كلما ذكرنا اسمه.' },
      { question: 'ما اللقب الذي عُرف به النبي محمد ﷺ؟', options: ['سريع الجري', 'الأمين', 'الهادئ'] },
      { title: 'ما تعلّمناه عن النبي محمد ﷺ', text: 'كان النبي ﷺ صادقًا رحيمًا شجاعًا. نتبع سنته في الكلام والعبادة وحسن المعاملة.' }
    ],
    'prophet-zakariyya': [
      { title: 'دعاء طلب الولد', subtitle: 'الأمل لا ينقطع' },
      { text: 'كان زكريا عليه السلام كبير السن ولم يكن له ولد، لكنه ظل يرجو فضل الله.' },
      { text: 'رأى كرامات مريم عليها السلام، فتذكّر أن يطلب من الله حتى ما يبدو صعبًا.' },
      { text: 'دعا ربّه دعاءً خفيًا صادقًا، فاستجاب الله له ووهبه يحيى عليه السلام.' },
      { text: 'إذًا نستمر في الدعاء حتى إذا بدا الأمر مستحيلًا؟' },
      { text: 'نعم، فالله يسمع كل همسة وتوقيته هو الأفضل.' },
      { question: 'ماذا فعل زكريا عليه السلام عندما أراد أمرًا؟', options: ['اشتكى للناس', 'دعا الله بإخلاص', 'يئس'] },
      { title: 'ما تعلّمناه عن النبي زكريا عليه السلام', text: 'دعاء زكريا عليه السلام يعلّمنا أن أبوابًا كثيرة تفتح بالدعاء الصادق.' }
    ],
    'prophet-ilyas': [
      { title: 'الناصح الصادق', subtitle: 'الثبات على الحق' },
      { text: 'عاش إلياس عليه السلام بين قوم عبدوا صنمًا اسمه بعل وتركوا طاعة الله.' },
      { text: 'دعاهم بحكمة ولطف: ارجعوا إلى الله الذي يرزقكم بالمطر والطعام والحياة.' },
      { text: 'استجاب بعضهم وأعرض آخرون، لكن إلياس عليه السلام واصل الدعوة.' },
      { question: 'إلى ماذا دعا إلياس عليه السلام قومه؟', options: ['عبادة الأصنام', 'الرجوع لعبادة الله وحده', 'الاختباء في الكهوف'] },
      { title: 'ما تعلّمناه عن النبي إلياس عليه السلام', text: 'يذكّرنا إلياس عليه السلام أن نقول الحق بلطف، وأن نعبد الله وحده.' }
    ]
  },

  ur: {
    'prophet-adam': [
      { title: 'پہلے نبی', subtitle: 'حضرت آدم علیہ السلام' },
      { text: 'بہت پہلے اللہ نے پہلے انسان حضرت آدم علیہ السلام کو پیدا فرمایا اور انہیں خوبصورت جنت میں رکھا۔' },
      { text: 'اللہ نے آدم علیہ السلام کو ہر چیز کے نام سکھائے۔ اس وقت ان سے زیادہ جاننے والا کوئی نہ تھا۔' },
      { text: 'اللہ نے آدم علیہ السلام کو پہلا نبی بنایا، اور نبی وہ ہوتا ہے جو لوگوں کو حق اور بھلائی سکھائے۔' },
      { text: 'تو وہ پہلے انسان بھی تھے اور پہلے نبی بھی؟ واہ!' },
      { text: 'آدم علیہ السلام نے اللہ کا شکر، نرمی اور صرف اللہ کی عبادت سیکھائی۔' },
      { question: 'پہلے نبی کون تھے؟', options: ['حضرت موسیٰ علیہ السلام', 'حضرت آدم علیہ السلام', 'حضرت عیسیٰ علیہ السلام'] },
      { title: 'ہم نے حضرت آدم علیہ السلام سے کیا سیکھا', text: 'آدم علیہ السلام پہلے انسان اور پہلے نبی تھے۔ ہم سب انبیاء سے سیکھتے ہیں کہ صرف اللہ کی عبادت کریں۔' }
    ],
    'prophet-nuh': [
      { title: 'عظیم کشتی', subtitle: 'صبر کی مثال' },
      { text: 'حضرت نوح علیہ السلام نے بہت لمبے عرصے تک اپنی قوم کو اللہ کی عبادت کی دعوت دی۔' },
      { text: 'لوگ ہنستے رہے، مگر نوح علیہ السلام صبر سے دعوت دیتے رہے۔' },
      { text: 'اللہ نے انہیں ایک بڑی مضبوط کشتی بنانے کا حکم دیا۔' },
      { text: 'لوگوں نے مذاق کیا، مگر نوح علیہ السلام نے اللہ پر بھروسا رکھا۔' },
      { text: 'جب سیلاب آیا تو اللہ نے مومنوں اور جانوروں کو کشتی میں بچا لیا۔' },
      { question: 'حضرت نوح علیہ السلام نے کیا بنایا؟', options: ['محل', 'بڑی کشتی', 'اسکول'] },
      { title: 'ہم نے حضرت نوح علیہ السلام سے کیا سیکھا', text: 'نیکی پر ثابت قدم رہنا اور صبر کرنا حضرت نوح علیہ السلام کی خوبصورت سنت ہے۔' }
    ],
    'prophet-ibrahim': [
      { title: 'اللہ کے دوست', subtitle: 'آسمان کی طرف غور' },
      { text: 'حضرت ابراہیم علیہ السلام کے زمانے میں لوگ بت پوجتے تھے۔' },
      { text: 'انہوں نے ستارہ، چاند اور سورج دیکھا، پھر سمجھا کہ جو ڈوب جائے وہ خدا نہیں ہو سکتا۔' },
      { text: 'انہوں نے سچ پہچانا اور صرف اللہ کی طرف رجوع کیا۔' },
      { text: 'سورج بھی غروب ہو جاتا ہے، اس لیے وہ معبود نہیں۔' },
      { text: 'اللہ نے حضرت ابراہیم علیہ السلام کو اپنا دوست، خلیل اللہ، بنایا۔' },
      { question: 'ابراہیم علیہ السلام نے سورج اور چاند کی عبادت کیوں نہ کی؟', options: ['وہ بہت روشن تھے', 'وہ غائب ہو جاتے ہیں، اللہ ہمیشہ ہے', 'انہیں اندھیرے سے ڈر لگتا تھا'] },
      { title: 'ہم نے حضرت ابراہیم علیہ السلام سے کیا سیکھا', text: 'سوچ کر اور سچ ڈھونڈ کر اللہ کو پہچانا جا سکتا ہے۔ اللہ پر بھروسا ہمیں اس کے قریب کرتا ہے۔' }
    ],
    'prophet-ismail': [
      { title: 'زمزم کا کنواں', subtitle: 'صحرا میں اللہ پر توکل' },
      { text: 'حضرت ہاجرہ اور ننھے اسماعیل علیہ السلام کو مکہ کی وادی میں چھوڑا گیا، جہاں پانی نہ تھا۔' },
      { text: 'حضرت ہاجرہ صفا اور مروہ کے درمیان دوڑتی رہیں اور مدد تلاش کرتی رہیں۔' },
      { text: 'انہوں نے گھبرانے کے بجائے اللہ پر مکمل بھروسا رکھا۔' },
      { text: 'اللہ نے حضرت جبرائیل علیہ السلام کے ذریعے زمزم کا پانی جاری کر دیا۔' },
      { text: 'آج بھی لاکھوں مسلمان زمزم پیتے ہیں۔' },
      { question: 'اللہ نے صحرا میں کیا عطا فرمایا؟', options: ['محل', 'زمزم کا کنواں', 'سونے کا درخت'] },
      { title: 'ہم نے حضرت اسماعیل علیہ السلام سے کیا سیکھا', text: 'مشکل وقت میں دعا اور امید نہ چھوڑنا ہی ہاجرہ اور اسماعیل علیہما السلام کا پیغام ہے۔' }
    ],
    'prophet-musa': [
      { title: 'ٹوکری میں بچہ', subtitle: 'ماں کا مضبوط یقین' },
      { text: 'فرعون کے ظلم کے دور میں حضرت موسیٰ علیہ السلام پیدا ہوئے اور ان کی والدہ بہت فکر مند تھیں۔' },
      { text: 'اللہ نے ان کے دل میں ڈالا کہ بچے کو ٹوکری میں رکھ کر دریا میں ڈال دیں۔' },
      { text: 'یہ بہت مشکل تھا، مگر انہوں نے اللہ پر بھروسا کیا۔' },
      { text: 'اللہ نے ٹوکری کو محفوظ طریقے سے محل تک پہنچا دیا۔' },
      { text: 'بعد میں موسیٰ علیہ السلام ایک عظیم نبی بنے۔' },
      { question: 'بچے موسیٰ علیہ السلام کو اللہ نے کیسے بچایا؟', options: ['جادو سے', 'اپنی حکمت سے دریا کے ذریعے', 'ہمیشہ کے لیے غار میں'] },
      { title: 'ہم نے حضرت موسیٰ علیہ السلام سے کیا سیکھا', text: 'خوف کے وقت بھی اللہ پر بھروسا کرنے والے کو اللہ راستہ دکھاتا ہے۔' }
    ],
    'prophet-yusuf': [
      { title: 'خوبصورت خواب', subtitle: 'صبر اور معافی' },
      { text: 'حضرت یوسف علیہ السلام نے خواب دیکھا جس میں ستارے، سورج اور چاند جھک رہے تھے۔' },
      { text: 'بھائیوں نے حسد میں انہیں کنویں میں ڈال دیا۔' },
      { text: 'یہ بہت ناانصافی تھی! کیا وہ ہمت ہار گئے؟' },
      { text: 'انہوں نے ہر مشکل میں صبر کیا اور اللہ پر بھروسا رکھا۔' },
      { text: 'بعد میں اللہ نے انہیں مصر میں عزت دی اور انہوں نے بھائیوں کو معاف کر دیا۔' },
      { question: 'مشکل وقت میں یوسف علیہ السلام کی خاص بات کیا تھی؟', options: ['بدلہ لیا', 'صبر کیا اور معاف کیا', 'ہمیشہ کے لیے بھاگ گئے'] },
      { title: 'ہم نے حضرت یوسف علیہ السلام سے کیا سیکھا', text: 'صبر، سچائی اور معافی دل کو خوبصورت بناتی ہے اور اللہ کی مدد لاتی ہے۔' }
    ],
    'prophet-yunus': [
      { title: 'وہیل کے اندر', subtitle: 'دعا کبھی نہ چھوڑو' },
      { text: 'حضرت یونس علیہ السلام اپنی قوم کو اللہ کی طرف بلانے آئے تھے۔' },
      { text: 'وہیل نے انہیں نگل لیا اور وہ گہرے اندھیرے میں تھے۔' },
      { text: 'لا إله إلا أنت سبحانك إني كنت من الظالمين۔' },
      { text: 'اللہ نے ان کی دعا سنی اور انہیں نجات دی۔' },
      { text: 'بعد میں ان کی قوم ایمان لے آئی۔' },
      { question: 'حضرت یونس علیہ السلام نے وہیل کے اندر کیا کیا؟', options: ['سو گئے', 'اللہ سے دعا کی', 'ہمت ہار دی'] },
      { title: 'ہم نے حضرت یونس علیہ السلام سے کیا سیکھا', text: 'اندھیرا کتنا بھی ہو، دعا کرتے رہیں۔ اللہ کی رحمت ہر جگہ پہنچتی ہے۔' }
    ],
    'prophet-sulaiman': [
      { title: 'بولتی چیونٹیاں', subtitle: 'رحمت والا بادشاہ' },
      { text: 'اللہ نے حضرت سلیمان علیہ السلام کو عظیم بادشاہت دی اور جانوروں کی زبان سمجھنے کی نعمت عطا کی۔' },
      { text: 'ایک چیونٹی نے اپنی قوم کو خبردار کیا کہ لشکر سے بچ جاؤ۔' },
      { text: 'سلیمان علیہ السلام نے چھوٹی چیونٹی کی بات سن لی۔' },
      { text: 'انہوں نے لشکر روک دیا تاکہ چیونٹیاں محفوظ رہیں۔' },
      { text: 'وہ ہر نعمت پر اللہ کا شکر ادا کرتے تھے۔' },
      { question: 'سلیمان علیہ السلام نے لشکر کیوں روکا؟', options: ['وہ تھک گئے تھے', 'چیونٹیوں کو بچانے کے لیے', 'وہ راستہ بھول گئے تھے'] },
      { title: 'ہم نے حضرت سلیمان علیہ السلام سے کیا سیکھا', text: 'اصل طاقت یہ ہے کہ کمزوروں پر رحم کیا جائے اور نعمتوں پر شکر کیا جائے۔' }
    ],
    'prophet-isa': [
      { title: 'رحمت والی معجزہ', subtitle: 'اللہ کی نشانی' },
      { text: 'حضرت عیسیٰ علیہ السلام حضرت مریم علیہا السلام کے ہاں پیدا ہوئے، اور ان کی پیدائش خود ایک معجزہ تھی۔' },
      { text: 'بچپن میں بھی انہوں نے اللہ کے حکم سے بات کی۔' },
      { text: 'بڑے ہو کر انہوں نے اللہ کے اذن سے مریضوں کی مدد کی۔' },
      { text: 'تو معجزہ اللہ کی طرف سے ہوتا ہے، نبی کی اپنی طاقت سے نہیں؟' },
      { text: 'جی ہاں، تمام انبیاء یہی پیغام دیتے ہیں: صرف اللہ کی عبادت کرو اور لوگوں سے بھلائی کرو۔' },
      { question: 'حضرت عیسیٰ علیہ السلام کے معجزات کہاں سے تھے؟', options: ['ان کی اپنی طاقت سے', 'اللہ کے حکم سے', 'جادو سے'] },
      { title: 'ہم نے حضرت عیسیٰ علیہ السلام سے کیا سیکھا', text: 'ہم حضرت عیسیٰ علیہ السلام سے محبت کرتے ہیں اور انہیں اللہ کا عظیم نبی مانتے ہیں۔' }
    ],
    'prophet-dawud': [
      { title: 'بہادر چرواہا', subtitle: 'چھوٹا قد، بڑا ایمان' },
      { text: 'حضرت داؤد علیہ السلام نوجوان چرواہے تھے اور اپنے ریوڑ کی حفاظت کرتے تھے۔' },
      { text: 'جالوت بہت بڑا جنگجو تھا، سب ڈرتے تھے مگر داؤد علیہ السلام نہیں۔' },
      { text: 'انہوں نے کہا: اللہ پہلے بھی میری مدد کرتا رہا، اب بھی کرے گا۔' },
      { text: 'اللہ کی مدد سے انہوں نے جالوت کو شکست دی۔' },
      { question: 'داؤد علیہ السلام کو بہادر کس چیز نے بنایا؟', options: ['بھاری زرہ', 'اللہ پر بھروسا', 'بڑی فوج'] },
      { title: 'ہم نے حضرت داؤد علیہ السلام سے کیا سیکھا', text: 'سچی بہادری حق پر کھڑے ہونے اور اللہ پر یقین رکھنے میں ہے۔' }
    ],
    'prophet-ayyub': [
      { title: 'صبر والا دل', subtitle: 'مشکل وقت میں بھروسا' },
      { text: 'حضرت ایوب علیہ السلام کے پاس صحت، گھر اور مال تھا اور وہ ہمیشہ شکر گزار تھے۔' },
      { text: 'پھر آزمائشیں آئیں اور انہوں نے بہت کچھ کھو دیا۔' },
      { text: 'مگر انہوں نے اللہ سے دعا کرنا نہیں چھوڑا۔' },
      { text: 'اللہ نے انہیں شفا دی اور نعمتیں واپس عطا کیں۔' },
      { question: 'حضرت ایوب علیہ السلام نے مشکل وقت میں کیا کیا؟', options: ['ایمان چھوڑ دیا', 'صبر کیا اور دعا جاری رکھی', 'سب سے ناراض ہوگئے'] },
      { title: 'ہم نے حضرت ایوب علیہ السلام سے کیا سیکھا', text: 'خوبصورت صبر یہی ہے کہ دل دکھے پھر بھی اللہ سے امید رکھی جائے۔' }
    ],
    'prophet-salih': [
      { title: 'خاص اونٹنی', subtitle: 'قوم ثمود کے لیے نشانی' },
      { text: 'حضرت صالح علیہ السلام قوم ثمود میں تھے، جو طاقتور مگر نافرمان تھے۔' },
      { text: 'انہوں نے معجزہ مانگا تو اللہ نے چٹان سے اونٹنی نکالی۔' },
      { text: 'صالح علیہ السلام نے فرمایا انصاف کرو اور اونٹنی کو نقصان نہ دو۔' },
      { text: 'لیکن کچھ لوگوں نے ظلم کیا۔' },
      { text: 'انکار کی وجہ سے وہ تباہ ہوئے اور مومن بچا لیے گئے۔' },
      { question: 'صالح علیہ السلام نے قوم سے کیا کہا؟', options: ['بت پوجو', 'انصاف کرو اور اللہ پر ایمان لاؤ', 'پہاڑ چھوڑ دو'] },
      { title: 'ہم نے حضرت صالح علیہ السلام سے کیا سیکھا', text: 'حق واضح ہو تو اسے قبول کریں، انصاف کریں اور جانوروں پر رحم کریں۔' }
    ],
    'prophet-muhammad': [
      { title: 'امین', subtitle: 'سب انہیں سچا کہتے تھے' },
      { text: 'نبوت سے پہلے ہی محمد ﷺ کو مکہ میں الامین کہا جاتا تھا۔' },
      { text: 'بچپن میں وہ چرواہے تھے اور نرمی سے جانوروں کی دیکھ بھال کرتے تھے۔' },
      { text: 'لوگ اپنی امانتیں ان کے پاس رکھتے تھے کیونکہ وہ بہت سچے تھے۔' },
      { text: 'تو وہ تنہائی میں بھی سچ بولتے تھے؟' },
      { text: 'جی ہاں، کیونکہ اللہ سب دیکھتا ہے۔ چالیس سال کی عمر میں ان پر قرآن نازل ہوا۔' },
      { text: 'جب بھی ہم ان کا نام لیتے ہیں تو صلی اللہ علیہ وسلم کہتے ہیں۔' },
      { question: 'لوگ نبی محمد ﷺ کو کس لقب سے پکارتے تھے؟', options: ['تیز دوڑنے والے', 'الامین', 'خاموش شخصیت'] },
      { title: 'ہم نے نبی محمد ﷺ سے کیا سیکھا', text: 'آپ ﷺ سچے، مہربان اور بہادر تھے۔ ہم ان کی سنت کے مطابق زندگی گزارنے کی کوشش کرتے ہیں۔' }
    ],
    'prophet-zakariyya': [
      { title: 'بیٹے کی دعا', subtitle: 'امید کبھی ختم نہیں ہوتی' },
      { text: 'حضرت زکریا علیہ السلام بوڑھے تھے اور اولاد نہ تھی، مگر انہوں نے امید نہ چھوڑی۔' },
      { text: 'حضرت مریم علیہا السلام کی کرامات دیکھ کر انہوں نے اللہ سے دعا کی۔' },
      { text: 'اللہ نے ان کی خاموش اور سچی دعا قبول کی اور یحییٰ علیہ السلام عطا فرمائے۔' },
      { text: 'یعنی ناممکن لگے تب بھی دعا کرتے رہنا چاہیے؟' },
      { text: 'جی ہاں، اللہ ہر سرگوشی سنتا ہے اور بہترین وقت پر عطا کرتا ہے۔' },
      { question: 'زکریا علیہ السلام نے خواہش کے وقت کیا کیا؟', options: ['لوگوں سے شکایت کی', 'اللہ سے سچی دعا کی', 'ہار مان لی'] },
      { title: 'ہم نے حضرت زکریا علیہ السلام سے کیا سیکھا', text: 'امید بھری دعا وہ دروازے کھول دیتی ہے جو ہمیں نظر بھی نہیں آتے۔' }
    ],
    'prophet-ilyas': [
      { title: 'سچا مددگار', subtitle: 'حق کی طرف بلانا' },
      { text: 'حضرت الیاس علیہ السلام کی قوم بعل نامی بت کی عبادت کرتی تھی۔' },
      { text: 'انہوں نے حکمت سے کہا: اللہ کی طرف واپس آؤ، وہی رزق اور زندگی دیتا ہے۔' },
      { text: 'کچھ لوگوں نے بات مانی، کچھ نے انکار کیا، مگر الیاس علیہ السلام نے دعوت جاری رکھی۔' },
      { question: 'الیاس علیہ السلام نے قوم کو کس بات کی دعوت دی؟', options: ['بت پرستی', 'صرف اللہ کی عبادت کی طرف واپسی', 'غاروں میں چھپنے کی'] },
      { title: 'ہم نے حضرت الیاس علیہ السلام سے کیا سیکھا', text: 'حق بات نرمی سے کہنا اور اللہ کی عبادت پر قائم رہنا بہت اہم ہے۔' }
    ]
  },

  tr: {
    'prophet-adam': [
      { title: 'İlk Peygamber', subtitle: 'Peygamber Adem aleyhisselam' },
      { text: 'Allah ilk insan olan Adem aleyhisselamı yarattı ve onu güzel bir bahçeye yerleştirdi.' },
      { text: 'Allah Adem aleyhisselama her şeyin adını öğretti; o zamanın en bilgili kişisiydi.' },
      { text: 'Adem aleyhisselam hem ilk insan hem de ilk peygamberdi.' },
      { text: 'Yani ilk insan ve ilk peygamber aynı kişi miydi? Vay!' },
      { text: 'O, Allaha şükretmeyi, iyi olmayı ve yalnız Allaha ibadet etmeyi öğretti.' },
      { question: 'İlk peygamber kimdi?', options: ['Musa aleyhisselam', 'Adem aleyhisselam', 'İsa aleyhisselam'] },
      { title: 'Adem aleyhisselamdan öğrendiklerimiz', text: 'Adem aleyhisselam ilk insan ve ilk peygamberdi. Bütün peygamberler bize yalnız Allaha kulluğu öğretir.' }
    ],
    'prophet-nuh': [
      { title: 'Büyük Gemi', subtitle: 'Uzun yıllar sabır' },
      { text: 'Nuh aleyhisselam kavmini çok uzun yıllar Allaha ibadete çağırdı.' },
      { text: 'İnsanlar alay etti ama o sabırla devam etti.' },
      { text: 'Allah ona büyük bir gemi yapmasını emretti.' },
      { text: 'Çölde gemiyle alay ettiler ama Nuh aleyhisselam Allaha güvendi.' },
      { text: 'Tufan geldiğinde Allah müminleri ve hayvanları gemide korudu.' },
      { question: 'Nuh aleyhisselam ne yaptı?', options: ['Saray', 'Büyük bir gemi', 'Okul'] },
      { title: 'Nuh aleyhisselamdan öğrendiklerimiz', text: 'İyilikte sabırla devam etmek Nuh aleyhisselamın güzel örneğidir.' }
    ],
    'prophet-ibrahim': [
      { title: 'Allahın Dostu', subtitle: 'Gece göğüne bakış' },
      { text: 'İbrahim aleyhisselamın halkı putlara tapıyordu.' },
      { text: 'Yıldızın, ayın ve güneşin battığını görünce bunların ilah olamayacağını anladı.' },
      { text: 'Gerçeği aradı ve yalnız Allaha yöneldi.' },
      { text: 'Güneş de batıyordu; demek ki ilah olamazdı.' },
      { text: 'Allah onu kendine yakın dost yaptı: Halilullah.' },
      { question: 'İbrahim aleyhisselam neden güneşe ve aya tapmadı?', options: ['Çok parlaktılar', 'Batıyorlardı; yalnız Allah kalıcıdır', 'Karanlıktan korkuyordu'] },
      { title: 'İbrahim aleyhisselamdan öğrendiklerimiz', text: 'Akıl ve kalple gerçeği aramak bizi Allaha yaklaştırır.' }
    ],
    'prophet-ismail': [
      { title: 'Zemzem Kuyusu', subtitle: 'Çölde tevekkül' },
      { text: 'Hacer validemiz bebek İsmail aleyhisselamla susuz vadide kaldı.' },
      { text: 'Safa ile Merve arasında koşup yardım aradı.' },
      { text: 'Korkuya teslim olmadı, Allaha güvendi ve dua etti.' },
      { text: 'Allah Cebrail aleyhisselamla Zemzem suyunu çıkardı.' },
      { text: 'Bugün de milyonlarca insan Zemzem içer.' },
      { question: 'Allah çölde ne verdi?', options: ['Saray', 'Zemzem kuyusu', 'Altın ağaç'] },
      { title: 'İsmail aleyhisselamdan öğrendiklerimiz', text: 'Zor zamanda dua etmeyi ve umudu bırakmamayı öğreniriz.' }
    ],
    'prophet-musa': [
      { title: 'Sepetteki Bebek', subtitle: 'Cesur bir annenin güveni' },
      { text: 'Firavunun zulmü zamanında Musa aleyhisselam doğdu.' },
      { text: 'Allah annesine onu sepete koyup Nil nehrine bırakmasını ilham etti.' },
      { text: 'Bu çok zordu ama annesi Allaha güvendi.' },
      { text: 'Allah sepeti güvenle saraya ulaştırdı.' },
      { text: 'Musa aleyhisselam büyüyünce büyük bir peygamber oldu.' },
      { question: 'Allah bebek Musayı nasıl korudu?', options: ['Sihirle', 'Allahın planıyla nehirde güvenle', 'Sonsuza kadar mağarada'] },
      { title: 'Musa aleyhisselamdan öğrendiklerimiz', text: 'Korktuğumuz anlarda Allaha güvenenleri Allah korur.' }
    ],
    'prophet-yusuf': [
      { title: 'Güzel Rüya', subtitle: 'Sabır ve bağışlama' },
      { text: 'Yusuf aleyhisselam çocukken güzel bir rüya gördü.' },
      { text: 'Kardeşleri kıskanıp onu kuyuya attı.' },
      { text: 'Bu çok haksızdı! Peki vaz mı geçti?' },
      { text: 'Hayır, her zorlukta sabırlı ve dürüst kaldı.' },
      { text: 'Allah onu Mısırda yüksek makama getirdi; kardeşlerini affetti.' },
      { question: 'Yusuf aleyhisselamı özel yapan neydi?', options: ['İntikam aldı', 'Sabırlı kaldı ve affetti', 'Sonsuza kadar kaçtı'] },
      { title: 'Yusuf aleyhisselamdan öğrendiklerimiz', text: 'Sabır, doğruluk ve affetmek kalpleri güzelleştirir.' }
    ],
    'prophet-yunus': [
      { title: 'Balığın İçinde', subtitle: 'Duayı bırakma' },
      { text: 'Yunus aleyhisselam kavmine tebliğ için gönderildi.' },
      { text: 'Büyük bir balık onu yuttu; karanlıkta yalnızca Allah vardı.' },
      { text: 'La ilaha illa Anta, Subhanaka, inni kuntu min adh-dhalimin.' },
      { text: 'Allah duasını kabul etti ve onu kıyıya çıkardı.' },
      { text: 'Sonra kavmi iman etti.' },
      { question: 'Yunus aleyhisselam balığın içinde ne yaptı?', options: ['Uyudu', 'Allaha dua etti', 'Pes etti'] },
      { title: 'Yunus aleyhisselamdan öğrendiklerimiz', text: 'Ne kadar karanlık olursa olsun dua etmeye devam et.' }
    ],
    'prophet-sulaiman': [
      { title: 'Konuşan Karıncalar', subtitle: 'Merhametli bir hükümdar' },
      { text: 'Allah Süleyman aleyhisselama büyük bir hükümranlık ve hayvanları anlama nimeti verdi.' },
      { text: 'Bir karınca, ordunun ezmemesi için diğerlerini uyardı.' },
      { text: 'Süleyman aleyhisselam minicik karıncanın sesini duydu.' },
      { text: 'Karıncaları korumak için ordusunu durdurdu.' },
      { text: 'Her nimette Allaha şükrediyordu.' },
      { question: 'Süleyman aleyhisselam neden ordusunu durdurdu?', options: ['Yorulduğu için', 'Karıncaları korumak için', 'Yolunu kaybettiği için'] },
      { title: 'Süleyman aleyhisselamdan öğrendiklerimiz', text: 'Gerçek güç, zayıflara merhametle davranmaktır.' }
    ],
    'prophet-isa': [
      { title: 'Şefkatli Mucize', subtitle: 'Allahın izniyle' },
      { text: 'İsa aleyhisselamın doğumu Allahın büyük bir mucizesiydi.' },
      { text: 'Bebekken bile Allahın izniyle konuştu.' },
      { text: 'Büyüyünce hastalara Allahın izniyle şifa verdi.' },
      { text: 'Yani mucize peygamberden değil, Allahtandır mı?' },
      { text: 'Evet. Bütün peygamberler aynı mesajı getirdi: yalnız Allaha kulluk.' },
      { question: 'İsa aleyhisselamın mucizeleri nereden geliyordu?', options: ['Kendisinden', 'Allahın izninden', 'Sihirden'] },
      { title: 'İsa aleyhisselamdan öğrendiklerimiz', text: 'İsa aleyhisselamı sever ve büyük bir peygamber olarak sayarız.' }
    ],
    'prophet-dawud': [
      { title: 'Cesur Çoban', subtitle: 'Küçük ama yürekli' },
      { text: 'Davud aleyhisselam genç bir çobandı ve sürüsünü korurdu.' },
      { text: 'Calut çok güçlüydü; herkes korktu ama Davud korkmadı.' },
      { text: 'Allah bana yardım eder, dedi ve Ona güvendi.' },
      { text: 'Allahın yardımıyla Calutu yendi.' },
      { question: 'Davudu cesur yapan neydi?', options: ['Ağır zırh', 'Allaha güven', 'Büyük ordu'] },
      { title: 'Davud aleyhisselamdan öğrendiklerimiz', text: 'Cesaret, Allaha güvenip doğruyu savunmaktır.' }
    ],
    'prophet-ayyub': [
      { title: 'Sabırlı Kalp', subtitle: 'Zorlukta güven' },
      { text: 'Eyyub aleyhisselamın sağlığı, ailesi ve malı vardı; hep şükrediyordu.' },
      { text: 'Sonra ardı ardına imtihanlar geldi.' },
      { text: 'Ama Eyyub aleyhisselam duayı bırakmadı.' },
      { text: 'Allah ona şifa verdi ve nimetlerini artırdı.' },
      { question: 'Eyyub aleyhisselam zor zamanda ne yaptı?', options: ['İnancı bıraktı', 'Sabretti ve dua etti', 'Herkese kızdı'] },
      { title: 'Eyyub aleyhisselamdan öğrendiklerimiz', text: 'Güzel sabır, acı içinde bile Allaha güvenmektir.' }
    ],
    'prophet-salih': [
      { title: 'Özel Deve', subtitle: 'Semud kavmine bir işaret' },
      { text: 'Salih aleyhisselam, güçlü ama kibirli Semud kavmine gönderildi.' },
      { text: 'Allah kayadan bir dişi deve çıkardı.' },
      { text: 'Salih aleyhisselam adil olun ve deveye zarar vermeyin dedi.' },
      { text: 'Ama bazıları zulmetti.' },
      { text: 'İnkâr edenler kaybetti, müminler kurtarıldı.' },
      { question: 'Salih aleyhisselam kavminden ne istedi?', options: ['Putlara tapınmayı', 'Adalet ve Allaha imanı', 'Dağları bırakmayı'] },
      { title: 'Salih aleyhisselamdan öğrendiklerimiz', text: 'Hak açık olduğunda kabul etmeli, adil ve merhametli olmalıyız.' }
    ],
    'prophet-muhammad': [
      { title: 'Güvenilir Olan', subtitle: 'El-Emin' },
      { text: 'Muhammed sallallahu aleyhi ve sellem peygamberlikten önce bile Mekke’de El-Emin diye biliniyordu.' },
      { text: 'Çocukken çobanlık yaptı ve hayvanlara şefkatle davrandı.' },
      { text: 'İnsanlar emanetlerini ona güvenle bırakırdı.' },
      { text: 'Yani kimse görmese de dürüst müydü?' },
      { text: 'Evet. Allah her şeyi görür. Kırk yaşında Kur’an vahyi geldi.' },
      { text: 'Adını anınca sallallahu aleyhi ve sellem deriz.' },
      { question: 'İnsanlar ona hangi lakabı verdi?', options: ['Hızlı koşan', 'El-Emin', 'Sessiz olan'] },
      { title: 'Peygamberimizden öğrendiklerimiz', text: 'O dürüst, merhametli ve cesurdu. Sünnetini hayatımıza taşırız.' }
    ],
    'prophet-zakariyya': [
      { title: 'Evlat Duası', subtitle: 'Ümit hep var' },
      { text: 'Zekeriya aleyhisselam çok yaşlıydı ama Allahtan ümidini kesmedi.' },
      { text: 'Meryem aleyhesselamın nimetlerini görünce Allaha içten dua etti.' },
      { text: 'Allah duasını kabul edip ona Yahya aleyhisselamı verdi.' },
      { text: 'Demek imkânsız gibi görünse de dua etmeli miyiz?' },
      { text: 'Evet. Allah her fısıltıyı duyar ve en güzel zamanda verir.' },
      { question: 'Zekeriya aleyhisselam isteği olduğunda ne yaptı?', options: ['İnsanlara şikâyet etti', 'Samimi dua etti', 'Vazgeçti'] },
      { title: 'Zekeriya aleyhisselamdan öğrendiklerimiz', text: 'Dua, göremediğimiz kapıları açar.' }
    ],
    'prophet-ilyas': [
      { title: 'Dürüst Davetçi', subtitle: 'Hakka çağrı' },
      { text: 'İlyas aleyhisselam, halkı Baal adlı sahte ilaha tapan bir topluma gönderildi.' },
      { text: 'Onları hikmetle Allaha dönmeye çağırdı.' },
      { text: 'Bazıları dinledi, bazıları dinlemedi; o yine de devam etti.' },
      { question: 'İlyas aleyhisselam insanları neye çağırdı?', options: ['Putlara tapmaya', 'Yalnız Allaha ibadete dönmeye', 'Mağaralara saklanmaya'] },
      { title: 'İlyas aleyhisselamdan öğrendiklerimiz', text: 'Hakkı nezaketle söylemeli ve yalnız Allaha kulluk etmeliyiz.' }
    ]
  },

  id: {
    'prophet-adam': [
      { title: 'Nabi Pertama', subtitle: 'Nabi Adam alaihissalam' },
      { text: 'Allah menciptakan manusia pertama, Nabi Adam alaihissalam, lalu menempatkannya di taman yang indah.' },
      { text: 'Allah mengajarkan Adam nama-nama segala sesuatu.' },
      { text: 'Adam alaihissalam adalah manusia pertama sekaligus nabi pertama.' },
      { text: 'Jadi beliau manusia pertama dan nabi pertama? Wah!' },
      { text: 'Beliau mengajarkan syukur, kebaikan, dan ibadah hanya kepada Allah.' },
      { question: 'Siapa nabi pertama?', options: ['Nabi Musa alaihissalam', 'Nabi Adam alaihissalam', 'Nabi Isa alaihissalam'] },
      { title: 'Pelajaran tentang Nabi Adam alaihissalam', text: 'Adam alaihissalam adalah manusia dan nabi pertama. Kita belajar untuk beribadah hanya kepada Allah.' }
    ],
    'prophet-nuh': [
      { title: 'Bahtera Besar', subtitle: 'Kesabaran yang panjang' },
      { text: 'Nabi Nuh alaihissalam mengajak kaumnya menyembah Allah selama bertahun-tahun.' },
      { text: 'Banyak orang menertawakan beliau, tapi beliau tetap sabar.' },
      { text: 'Allah memerintahkan beliau membuat bahtera besar.' },
      { text: 'Orang-orang mengejek, tapi Nuh tetap percaya kepada Allah.' },
      { text: 'Saat banjir datang, Allah menyelamatkan orang beriman dan hewan di bahtera.' },
      { question: 'Apa yang dibangun Nabi Nuh alaihissalam?', options: ['Istana', 'Bahtera besar', 'Sekolah'] },
      { title: 'Pelajaran tentang Nabi Nuh alaihissalam', text: 'Tetap berbuat baik walau diejek adalah teladan indah dari Nabi Nuh alaihissalam.' }
    ],
    'prophet-ibrahim': [
      { title: 'Kekasih Allah', subtitle: 'Memandang langit malam' },
      { text: 'Kaum Nabi Ibrahim alaihissalam menyembah berhala.' },
      { text: 'Beliau melihat bintang, bulan, dan matahari yang terbenam, lalu tahu itu bukan Tuhan.' },
      { text: 'Beliau memilih menyembah Allah Sang Pencipta.' },
      { text: 'Matahari juga terbenam, jadi bukan Tuhan.' },
      { text: 'Allah mencintai kejujuran pencarian Ibrahim dan menjadikannya kekasih-Nya.' },
      { question: 'Mengapa Ibrahim alaihissalam tidak menyembah matahari atau bulan?', options: ['Karena terlalu terang', 'Karena keduanya hilang; Allah selalu ada', 'Karena takut gelap'] },
      { title: 'Pelajaran tentang Nabi Ibrahim alaihissalam', text: 'Kita bisa dekat dengan Allah dengan berpikir, beriman, dan berbuat baik.' }
    ],
    'prophet-ismail': [
      { title: 'Sumur Zamzam', subtitle: 'Tawakal di gurun' },
      { text: 'Hajar dan bayi Ismail alaihissalam berada di lembah panas tanpa air.' },
      { text: 'Hajar berlari antara Safa dan Marwah mencari pertolongan.' },
      { text: 'Ia tidak putus asa; ia terus berdoa dan berusaha.' },
      { text: 'Allah mengirim Jibril alaihissalam dan muncullah air Zamzam.' },
      { text: 'Sampai sekarang jutaan orang minum Zamzam saat haji.' },
      { question: 'Apa yang Allah berikan di gurun?', options: ['Istana', 'Sumur Zamzam', 'Pohon emas'] },
      { title: 'Pelajaran tentang Nabi Ismail alaihissalam', text: 'Saat susah, tetaplah berdoa dan jangan hilang harapan kepada Allah.' }
    ],
    'prophet-musa': [
      { title: 'Bayi di Keranjang', subtitle: 'Kepercayaan ibu yang berani' },
      { text: 'Saat Fir’aun zalim, Nabi Musa alaihissalam lahir dan ibunya khawatir.' },
      { text: 'Allah mengilhamkan agar Musa kecil diletakkan di keranjang dan dihanyutkan di sungai.' },
      { text: 'Ini sangat berat, tetapi ibunya percaya kepada Allah.' },
      { text: 'Allah menuntun keranjang itu sampai ke istana dengan aman.' },
      { text: 'Kelak Musa alaihissalam menjadi nabi yang agung.' },
      { question: 'Bagaimana Allah melindungi Musa kecil?', options: ['Dengan mantra', 'Dengan rencana Allah melalui sungai', 'Bersembunyi selamanya'] },
      { title: 'Pelajaran tentang Nabi Musa alaihissalam', text: 'Saat takut, ingat bahwa Allah menjaga orang yang bertawakal.' }
    ],
    'prophet-yusuf': [
      { title: 'Mimpi Indah', subtitle: 'Sabar dan memaafkan' },
      { text: 'Yusuf alaihissalam bermimpi sebelas bintang, matahari, dan bulan bersujud kepadanya.' },
      { text: 'Saudara-saudaranya iri lalu melemparkannya ke sumur.' },
      { text: 'Itu tidak adil! Apakah Yusuf menyerah?' },
      { text: 'Tidak. Ia tetap jujur, sabar, dan percaya kepada Allah.' },
      { text: 'Akhirnya Allah mengangkat derajatnya dan ia memaafkan saudara-saudaranya.' },
      { question: 'Apa yang istimewa dari Yusuf alaihissalam saat sulit?', options: ['Balas dendam', 'Tetap sabar dan memaafkan', 'Lari selamanya'] },
      { title: 'Pelajaran tentang Nabi Yusuf alaihissalam', text: 'Sabar, jujur, dan memaafkan bisa mengubah luka menjadi kebaikan.' }
    ],
    'prophet-yunus': [
      { title: 'Di Dalam Paus', subtitle: 'Jangan berhenti berdoa' },
      { text: 'Nabi Yunus alaihissalam diutus mengajak kaumnya kepada Allah.' },
      { text: 'Seekor paus besar menelannya di lautan gelap.' },
      { text: 'La ilaha illa Anta, Subhanaka, inni kuntu min adh-dhalimin.' },
      { text: 'Allah mendengar doanya dan menyelamatkannya ke pantai.' },
      { text: 'Kemudian kaumnya beriman.' },
      { question: 'Apa yang Yunus alaihissalam lakukan di dalam paus?', options: ['Tidur', 'Berdoa kepada Allah', 'Menyerah'] },
      { title: 'Pelajaran tentang Nabi Yunus alaihissalam', text: 'Sesulit apa pun keadaan, teruslah berdoa. Rahmat Allah sangat luas.' }
    ],
    'prophet-sulaiman': [
      { title: 'Semut yang Berbicara', subtitle: 'Kerajaan penuh rahmat' },
      { text: 'Allah memberi Sulaiman alaihissalam kerajaan besar dan kemampuan memahami hewan.' },
      { text: 'Seekor semut memperingatkan kaumnya agar berlindung dari pasukan.' },
      { text: 'Sulaiman alaihissalam mendengar semut kecil itu.' },
      { text: 'Beliau menghentikan pasukannya agar semut selamat.' },
      { text: 'Beliau selalu bersyukur kepada Allah.' },
      { question: 'Mengapa Sulaiman alaihissalam menghentikan pasukannya?', options: ['Karena lelah', 'Untuk melindungi semut kecil', 'Karena tersesat'] },
      { title: 'Pelajaran tentang Nabi Sulaiman alaihissalam', text: 'Kekuatan sejati adalah lembut kepada yang lemah dan kecil.' }
    ],
    'prophet-isa': [
      { title: 'Mukjizat yang Lembut', subtitle: 'Dengan izin Allah' },
      { text: 'Nabi Isa alaihissalam lahir dari Maryam alaihassalam sebagai tanda kekuasaan Allah.' },
      { text: 'Saat bayi, beliau berbicara dengan izin Allah.' },
      { text: 'Saat dewasa, beliau menyembuhkan yang sakit dengan izin Allah.' },
      { text: 'Jadi mukjizat itu dari Allah, bukan dari nabi sendiri?' },
      { text: 'Betul, semua nabi mengajarkan ibadah hanya kepada Allah.' },
      { question: 'Dari mana mukjizat Nabi Isa alaihissalam?', options: ['Dari dirinya sendiri', 'Dari izin Allah', 'Dari sihir'] },
      { title: 'Pelajaran tentang Nabi Isa alaihissalam', text: 'Kita mencintai dan menghormati Nabi Isa alaihissalam sebagai nabi mulia Allah.' }
    ],
    'prophet-dawud': [
      { title: 'Penggembala Pemberani', subtitle: 'Kecil tapi berani' },
      { text: 'Dawud alaihissalam adalah pemuda penggembala yang melindungi ternaknya.' },
      { text: 'Semua orang takut pada Jalut, kecuali Dawud alaihissalam.' },
      { text: 'Beliau percaya Allah akan menolongnya.' },
      { text: 'Dengan pertolongan Allah, Dawud alaihissalam mengalahkan Jalut.' },
      { question: 'Apa yang membuat Dawud alaihissalam berani?', options: ['Baju zirah berat', 'Percaya kepada Allah', 'Pasukan besar'] },
      { title: 'Pelajaran tentang Nabi Dawud alaihissalam', text: 'Berani itu berarti percaya kepada Allah dan membela kebenaran.' }
    ],
    'prophet-ayyub': [
      { title: 'Hati yang Sabar', subtitle: 'Saat ujian berat' },
      { text: 'Ayyub alaihissalam dulunya sehat, kaya, dan bersyukur.' },
      { text: 'Lalu ujian datang bertubi-tubi.' },
      { text: 'Beliau tetap berdoa dan tidak menyalahkan Allah.' },
      { text: 'Allah mengembalikan kesehatan dan nikmatnya.' },
      { question: 'Apa yang dilakukan Ayyub alaihissalam saat sulit?', options: ['Berhenti beriman', 'Tetap sabar dan berdoa', 'Marah pada semua orang'] },
      { title: 'Pelajaran tentang Nabi Ayyub alaihissalam', text: 'Sabar yang indah adalah tetap berharap kepada Allah saat diuji.' }
    ],
    'prophet-salih': [
      { title: 'Unta Istimewa', subtitle: 'Tanda untuk kaum Tsamud' },
      { text: 'Nabi Salih alaihissalam diutus kepada kaum Tsamud yang kuat tetapi sombong.' },
      { text: 'Allah memberi tanda berupa unta betina besar dari batu.' },
      { text: 'Salih alaihissalam meminta mereka berlaku adil dan tidak menyakiti unta itu.' },
      { text: 'Namun sebagian orang berbuat zalim.' },
      { text: 'Akhirnya mereka rugi, sedangkan Salih dan orang beriman diselamatkan.' },
      { question: 'Apa yang diminta Salih alaihissalam dari kaumnya?', options: ['Menyembah berhala', 'Adil dan beriman kepada Allah', 'Meninggalkan gunung'] },
      { title: 'Pelajaran tentang Nabi Salih alaihissalam', text: 'Kita harus adil, sayang pada hewan, dan menerima kebenaran saat jelas.' }
    ],
    'prophet-muhammad': [
      { title: 'Yang Terpercaya', subtitle: 'Al-Amin' },
      { text: 'Sebelum jadi nabi, Muhammad ﷺ dikenal sebagai Al-Amin, orang yang sangat terpercaya.' },
      { text: 'Saat kecil beliau menggembala dengan lembut.' },
      { text: 'Orang-orang menitipkan barang berharga kepadanya karena kejujurannya.' },
      { text: 'Jadi beliau jujur bahkan saat tak ada yang melihat?' },
      { text: 'Ya, karena Allah selalu melihat. Pada usia 40 tahun beliau menerima Al-Quran.' },
      { text: 'Saat menyebut namanya, kita ucapkan shallallahu alaihi wa sallam.' },
      { question: 'Julukan apa yang diberikan kepada Muhammad ﷺ?', options: ['Pelari Cepat', 'Al-Amin', 'Yang Pendiam'] },
      { title: 'Pelajaran tentang Nabi Muhammad ﷺ', text: 'Beliau jujur, lembut, dan berani. Kita meneladani sunnah beliau setiap hari.' }
    ],
    'prophet-zakariyya': [
      { title: 'Doa Memohon Anak', subtitle: 'Harapan tak pernah tua' },
      { text: 'Zakariyya alaihissalam sudah tua, tetapi tetap berharap kepada Allah.' },
      { text: 'Beliau melihat karunia Allah pada Maryam alaihassalam lalu berdoa dengan tulus.' },
      { text: 'Allah mengabulkan doanya dan memberinya Yahya alaihissalam.' },
      { text: 'Jadi kita tetap berdoa meski terasa mustahil?' },
      { text: 'Benar, Allah mendengar setiap bisikan.' },
      { question: 'Apa yang Zakariyya alaihissalam lakukan saat menginginkan sesuatu?', options: ['Mengeluh kepada orang', 'Berdoa tulus kepada Allah', 'Menyerah'] },
      { title: 'Pelajaran tentang Nabi Zakariyya alaihissalam', text: 'Doa membuka pintu-pintu kebaikan yang belum kita lihat.' }
    ],
    'prophet-ilyas': [
      { title: 'Penolong yang Jujur', subtitle: 'Mengajak kembali ke kebenaran' },
      { text: 'Ilyas alaihissalam hidup di tengah kaum yang menyembah Baal.' },
      { text: 'Beliau mengajak mereka kembali kepada Allah dengan hikmah.' },
      { text: 'Sebagian mendengar, sebagian menolak, namun beliau terus peduli.' },
      { question: 'Ilyas alaihissalam mengajak kaumnya melakukan apa?', options: ['Menyembah berhala', 'Kembali menyembah Allah saja', 'Bersembunyi di gua'] },
      { title: 'Pelajaran tentang Nabi Ilyas alaihissalam', text: 'Kita belajar menyampaikan kebenaran dengan lembut dan tetap menyembah Allah semata.' }
    ]
  },

  fr: {
    'prophet-adam': [
      { title: 'Le Premier Prophète', subtitle: 'Le Prophète Adam, paix sur lui' },
      { text: 'Allah a créé le tout premier humain, Adam, et l’a placé dans un magnifique jardin.' },
      { text: 'Allah a enseigné à Adam les noms de toutes choses.' },
      { text: 'Adam était à la fois le premier humain et le premier prophète.' },
      { text: 'Alors il était les deux ? Incroyable !' },
      { text: 'Il a appris à remercier Allah, à être gentil et à adorer Allah seul.' },
      { question: 'Qui était le premier prophète ?', options: ['Le Prophète Moussa', 'Le Prophète Adam', 'Le Prophète Issa'] },
      { title: 'Ce que nous avons appris sur Adam', text: 'Adam était le premier humain et le premier prophète. Tous les prophètes nous apprennent l’adoration d’Allah seul.' }
    ],
    'prophet-nuh': [
      { title: 'La Grande Arche', subtitle: 'Une longue patience' },
      { text: 'Le Prophète Nuh a appelé son peuple vers Allah pendant de très longues années.' },
      { text: 'On se moquait de lui, mais il continuait avec patience.' },
      { text: 'Allah lui a ordonné de construire une grande arche.' },
      { text: 'Les gens riaient, mais Nuh faisait confiance à Allah.' },
      { text: 'Quand le déluge est arrivé, Allah a sauvé les croyants et les animaux dans l’arche.' },
      { question: 'Qu’a construit le Prophète Nuh ?', options: ['Un palais', 'Une grande arche', 'Une école'] },
      { title: 'Ce que nous avons appris sur Nuh', text: 'Faire le bien avec patience, même quand les autres se moquent, est un bel exemple de Nuh.' }
    ],
    'prophet-ibrahim': [
      { title: 'L’Ami d’Allah', subtitle: 'Regarder le ciel' },
      { text: 'Le peuple d’Ibrahim adorait des idoles.' },
      { text: 'Ibrahim a vu l’étoile, la lune et le soleil disparaître, et a compris qu’ils ne pouvaient pas être Dieu.' },
      { text: 'Il a choisi de se tourner vers Allah, Créateur des cieux et de la terre.' },
      { text: 'Même le soleil se couche, donc ce n’est pas un dieu.' },
      { text: 'Allah l’a honoré et l’a appelé Son ami proche.' },
      { question: 'Pourquoi Ibrahim n’adorait-il pas le soleil ni la lune ?', options: ['Ils étaient trop brillants', 'Ils disparaissent, Allah ne disparaît jamais', 'Il avait peur du noir'] },
      { title: 'Ce que nous avons appris sur Ibrahim', text: 'Chercher la vérité avec le cœur et l’esprit nous rapproche d’Allah.' }
    ],
    'prophet-ismail': [
      { title: 'Le Puits de Zamzam', subtitle: 'Confiance dans le désert' },
      { text: 'Hajar et le bébé Ismaïl se sont retrouvés dans une vallée chaude sans eau.' },
      { text: 'Hajar courait entre Safa et Marwa pour chercher de l’aide.' },
      { text: 'Elle n’a pas abandonné : elle faisait dua et gardait espoir en Allah.' },
      { text: 'Allah a envoyé Jibril, et l’eau de Zamzam a jailli.' },
      { text: 'Aujourd’hui encore, des millions de pèlerins boivent Zamzam.' },
      { question: 'Qu’Allah a-t-Il donné dans le désert ?', options: ['Un palais', 'Le puits de Zamzam', 'Un arbre en or'] },
      { title: 'Ce que nous avons appris sur Ismaïl', text: 'Dans les moments difficiles, on continue à faire dua et on garde espoir en Allah.' }
    ],
    'prophet-musa': [
      { title: 'Le Bébé dans le Panier', subtitle: 'La confiance d’une maman' },
      { text: 'Sous la tyrannie de Pharaon, la mère de Moussa avait peur pour son bébé.' },
      { text: 'Allah lui inspira de mettre Moussa dans un panier et de le confier au fleuve.' },
      { text: 'C’était très difficile, mais elle fit confiance à Allah.' },
      { text: 'Allah guida le panier jusqu’au palais en toute sécurité.' },
      { text: 'Plus tard, Moussa devint un grand prophète.' },
      { question: 'Comment Allah a-t-Il protégé le bébé Moussa ?', options: ['Avec de la magie', 'Par Son plan dans le fleuve', 'Dans une grotte pour toujours'] },
      { title: 'Ce que nous avons appris sur Moussa', text: 'Quand la vie fait peur, Allah protège ceux qui Lui font confiance.' }
    ],
    'prophet-yusuf': [
      { title: 'Le Beau Rêve', subtitle: 'Patience et pardon' },
      { text: 'Yusuf a vu en rêve des étoiles, le soleil et la lune se prosterner.' },
      { text: 'Ses frères jaloux l’ont jeté dans un puits.' },
      { text: 'C’était injuste ! A-t-il abandonné ?' },
      { text: 'Non, Yusuf est resté patient et honnête en toute épreuve.' },
      { text: 'Allah l’a élevé en Égypte, puis il a pardonné à ses frères.' },
      { question: 'Qu’est-ce qui rendait Yusuf spécial dans l’épreuve ?', options: ['La vengeance', 'La patience et le pardon', 'Fuir pour toujours'] },
      { title: 'Ce que nous avons appris sur Yusuf', text: 'La patience, l’honnêteté et le pardon peuvent transformer la douleur en beauté.' }
    ],
    'prophet-yunus': [
      { title: 'Dans la Baleine', subtitle: 'Ne cesse jamais d’invoquer Allah' },
      { text: 'Yunus fut envoyé à son peuple pour l’appeler vers Allah.' },
      { text: 'Une grande baleine l’avala dans l’océan profond et sombre.' },
      { text: 'La ilaha illa Anta, Subhanaka, inni kuntu min adh-dhalimin.' },
      { text: 'Allah a entendu sa dua et l’a sauvé.' },
      { text: 'Ensuite, son peuple a cru en Allah.' },
      { question: 'Que fit Yunus dans la baleine ?', options: ['Il dormit', 'Il fit dua à Allah', 'Il abandonna'] },
      { title: 'Ce que nous avons appris sur Yunus', text: 'Même dans l’obscurité, continue de faire dua : la miséricorde d’Allah est immense.' }
    ],
    'prophet-sulaiman': [
      { title: 'Les Fourmis Parlantes', subtitle: 'Un roi plein de miséricorde' },
      { text: 'Allah a donné à Soulayman un grand royaume et la compréhension des animaux.' },
      { text: 'Une fourmi avertit les autres de se mettre à l’abri.' },
      { text: 'Soulayman entendit la petite fourmi.' },
      { text: 'Il arrêta son armée pour protéger les fourmis.' },
      { text: 'Il remerciait toujours Allah pour Ses bienfaits.' },
      { question: 'Pourquoi Soulayman a-t-il arrêté son armée ?', options: ['Il était fatigué', 'Pour protéger les petites fourmis', 'Il était perdu'] },
      { title: 'Ce que nous avons appris sur Soulayman', text: 'La vraie force, c’est la douceur envers les plus petits.' }
    ],
    'prophet-isa': [
      { title: 'Le Miracle Bienveillant', subtitle: 'Par la permission d’Allah' },
      { text: 'La naissance de Issa, fils de Maryam, fut un grand signe d’Allah.' },
      { text: 'Bébé, il parla avec la permission d’Allah.' },
      { text: 'Adulte, il guérissait les malades par la permission d’Allah.' },
      { text: 'Donc le miracle vient d’Allah, pas du prophète lui-même ?' },
      { text: 'Oui. Tous les prophètes appellent à adorer Allah seul.' },
      { question: 'D’où venaient les miracles de Issa ?', options: ['De lui-même', 'De la permission d’Allah', 'De la magie'] },
      { title: 'Ce que nous avons appris sur Issa', text: 'Nous aimons et respectons Issa comme grand prophète et serviteur d’Allah.' }
    ],
    'prophet-dawud': [
      { title: 'Le Berger Courageux', subtitle: 'Petit mais courageux' },
      { text: 'Dawud était un jeune berger qui protégeait son troupeau.' },
      { text: 'Tout le monde craignait Jalut, sauf Dawud.' },
      { text: 'Dawud faisait confiance à Allah, pas à la taille ni à l’armure.' },
      { text: 'Avec l’aide d’Allah, il vainquit Jalut.' },
      { question: 'Qu’est-ce qui rendait Dawud courageux ?', options: ['Une armure lourde', 'La confiance en Allah', 'Une grande armée'] },
      { title: 'Ce que nous avons appris sur Dawud', text: 'Le courage, c’est faire confiance à Allah et défendre le bien.' }
    ],
    'prophet-ayyub': [
      { title: 'Le Cœur Patient', subtitle: 'Quand la vie est difficile' },
      { text: 'Ayyub avait santé, famille et richesse, et remerciait Allah.' },
      { text: 'Puis de grandes épreuves sont arrivées.' },
      { text: 'Il resta patient et continua à invoquer Allah.' },
      { text: 'Allah lui rendit la santé et multiplia ses bienfaits.' },
      { question: 'Que fit Ayyub pendant les épreuves ?', options: ['Il cessa de croire', 'Il resta patient et fit dua', 'Il se mit en colère contre tous'] },
      { title: 'Ce que nous avons appris sur Ayyub', text: 'La belle patience, c’est garder confiance en Allah même dans la douleur.' }
    ],
    'prophet-salih': [
      { title: 'La Chamelle Spéciale', subtitle: 'Un signe pour les Thamud' },
      { text: 'Salih fut envoyé au peuple de Thamud, puissant mais injuste.' },
      { text: 'Allah fit sortir une grande chamelle d’un rocher, comme signe clair.' },
      { text: 'Salih demanda d’être justes et de ne pas faire de mal à la chamelle.' },
      { text: 'Mais certains furent cruels.' },
      { text: 'Ils perdirent tout, et Allah sauva Salih et les croyants.' },
      { question: 'Que demandait Salih à son peuple ?', options: ['Adorer les idoles', 'Être justes et croire en Allah', 'Quitter les montagnes'] },
      { title: 'Ce que nous avons appris sur Salih', text: 'Nous devons être justes, doux envers les animaux, et écouter la vérité.' }
    ],
    'prophet-muhammad': [
      { title: 'Le Digne de Confiance', subtitle: 'On l’appelait Al-Amin' },
      { text: 'Avant la prophétie, Muhammad ﷺ était connu à La Mecque comme Al-Amin, le digne de confiance.' },
      { text: 'Enfant, il gardait les troupeaux avec douceur.' },
      { text: 'Même ses adversaires reconnaissaient son honnêteté.' },
      { text: 'Donc il était honnête même quand personne ne regardait ?' },
      { text: 'Oui, car Allah voit tout. À 40 ans, il reçut le Coran.' },
      { text: 'Quand on mentionne son nom, on dit ﷺ.' },
      { question: 'Quel surnom lui donnait-on ?', options: ['Le coureur rapide', 'Al-Amin', 'Le discret'] },
      { title: 'Ce que nous avons appris du Prophète Muhammad ﷺ', text: 'Le Prophète ﷺ était honnête, bienveillant et courageux. Nous suivons sa sunna.' }
    ],
    'prophet-zakariyya': [
      { title: 'La Dua pour un Fils', subtitle: 'L’espoir ne vieillit pas' },
      { text: 'Zakariyya était très âgé, mais il ne perdit jamais espoir en Allah.' },
      { text: 'En voyant les bienfaits accordés à Maryam, il fit une dua sincère.' },
      { text: 'Allah exauça sa dua et lui donna Yahya.' },
      { text: 'Donc on continue à demander à Allah même si cela semble impossible ?' },
      { text: 'Oui, Allah entend chaque murmure.' },
      { question: 'Que fit Zakariyya quand il voulait quelque chose ?', options: ['Se plaindre aux gens', 'Faire une dua sincère à Allah', 'Abandonner'] },
      { title: 'Ce que nous avons appris sur Zakariyya', text: 'La dua ouvre des portes que nous ne voyons pas encore.' }
    ],
    'prophet-ilyas': [
      { title: 'Le Conseiller Sincère', subtitle: 'Revenir à la vérité' },
      { text: 'Ilyas vivait parmi un peuple qui adorait Baal.' },
      { text: 'Il les invita avec sagesse à revenir vers Allah.' },
      { text: 'Certains écoutèrent, d’autres non, mais il continua avec bonté.' },
      { question: 'À quoi Ilyas appelait-il son peuple ?', options: ['Adorer les idoles', 'Revenir à l’adoration d’Allah seul', 'Se cacher dans des grottes'] },
      { title: 'Ce que nous avons appris sur Ilyas', text: 'Parler pour la vérité avec douceur est une belle voie des prophètes.' }
    ]
  },

  ms: {
    'prophet-adam': [
      { title: 'Nabi Pertama', subtitle: 'Nabi Adam alaihissalam' },
      { text: 'Allah mencipta manusia pertama, Nabi Adam alaihissalam, lalu menempatkannya di taman yang indah.' },
      { text: 'Allah mengajar Nabi Adam nama segala sesuatu.' },
      { text: 'Nabi Adam ialah manusia pertama dan juga nabi pertama.' },
      { text: 'Jadi baginda manusia pertama dan nabi pertama? Wah!' },
      { text: 'Baginda mengajar syukur, kebaikan, dan ibadah hanya kepada Allah.' },
      { question: 'Siapakah nabi pertama?', options: ['Nabi Musa alaihissalam', 'Nabi Adam alaihissalam', 'Nabi Isa alaihissalam'] },
      { title: 'Apa yang kita belajar tentang Nabi Adam', text: 'Nabi Adam ialah manusia pertama dan nabi pertama. Kita belajar menyembah Allah sahaja.' }
    ],
    'prophet-nuh': [
      { title: 'Bahtera Besar', subtitle: 'Sabar yang panjang' },
      { text: 'Nabi Nuh alaihissalam mengajak kaumnya menyembah Allah selama bertahun-tahun.' },
      { text: 'Ramai mengejek baginda, tetapi baginda tetap sabar.' },
      { text: 'Allah memerintah baginda membina bahtera yang besar.' },
      { text: 'Mereka ketawa, namun Nabi Nuh tetap bertawakal kepada Allah.' },
      { text: 'Apabila banjir besar datang, Allah selamatkan orang beriman dan haiwan dalam bahtera.' },
      { question: 'Apakah yang Nabi Nuh bina?', options: ['Istana', 'Bahtera besar', 'Sekolah'] },
      { title: 'Apa yang kita belajar tentang Nabi Nuh', text: 'Terus berbuat baik walau diejek adalah teladan indah Nabi Nuh.' }
    ],
    'prophet-ibrahim': [
      { title: 'Kekasih Allah', subtitle: 'Merenung langit malam' },
      { text: 'Kaum Nabi Ibrahim menyembah berhala.' },
      { text: 'Baginda melihat bintang, bulan, dan matahari yang terbenam lalu faham itu bukan Tuhan.' },
      { text: 'Baginda kembali kepada Allah, Pencipta langit dan bumi.' },
      { text: 'Matahari pun tenggelam, jadi bukan Tuhan.' },
      { text: 'Allah memuliakan Ibrahim sebagai kekasih-Nya.' },
      { question: 'Mengapa Ibrahim tidak menyembah matahari atau bulan?', options: ['Kerana terlalu terang', 'Kerana ia hilang; Allah sentiasa ada', 'Kerana takut gelap'] },
      { title: 'Apa yang kita belajar tentang Nabi Ibrahim', text: 'Mencari kebenaran dengan akal dan hati membawa kita dekat kepada Allah.' }
    ],
    'prophet-ismail': [
      { title: 'Telaga Zamzam', subtitle: 'Tawakal di padang pasir' },
      { text: 'Hajar dan bayi Ismail alaihissalam berada di lembah panas tanpa air.' },
      { text: 'Hajar berlari antara Safa dan Marwah mencari pertolongan.' },
      { text: 'Beliau tidak berputus asa, terus berdoa dan berusaha.' },
      { text: 'Allah menghantar Jibril, lalu keluar air Zamzam.' },
      { text: 'Hingga kini jutaan orang minum air Zamzam ketika haji.' },
      { question: 'Apakah yang Allah berikan di padang pasir?', options: ['Istana', 'Telaga Zamzam', 'Pokok emas'] },
      { title: 'Apa yang kita belajar tentang Nabi Ismail', text: 'Dalam susah, teruskan doa dan jangan putus harapan kepada Allah.' }
    ],
    'prophet-musa': [
      { title: 'Bayi Dalam Bakul', subtitle: 'Kepercayaan ibu yang berani' },
      { text: 'Ketika Firaun zalim, Nabi Musa alaihissalam lahir dan ibunya sangat bimbang.' },
      { text: 'Allah ilhamkan agar Musa kecil diletakkan dalam bakul dan dihanyutkan di sungai.' },
      { text: 'Ia sangat sukar, tetapi ibunya tetap percaya kepada Allah.' },
      { text: 'Allah pandu bakul itu ke istana dengan selamat.' },
      { text: 'Kemudian Musa alaihissalam menjadi nabi yang agung.' },
      { question: 'Bagaimana Allah melindungi bayi Musa?', options: ['Dengan sihir', 'Dengan rancangan Allah melalui sungai', 'Bersembunyi selamanya'] },
      { title: 'Apa yang kita belajar tentang Nabi Musa', text: 'Saat takut, ingat Allah menjaga hamba yang bertawakal.' }
    ],
    'prophet-yusuf': [
      { title: 'Mimpi Indah', subtitle: 'Sabar dan memaafkan' },
      { text: 'Nabi Yusuf alaihissalam bermimpi bintang-bintang, matahari dan bulan sujud kepadanya.' },
      { text: 'Saudara-saudaranya cemburu lalu membuangnya ke dalam perigi.' },
      { text: 'Itu tidak adil! Adakah Yusuf berputus asa?' },
      { text: 'Tidak. Baginda kekal jujur dan sabar dalam setiap ujian.' },
      { text: 'Akhirnya Allah mengangkat darjatnya dan baginda memaafkan saudara-saudaranya.' },
      { question: 'Apa yang istimewa tentang Yusuf ketika susah?', options: ['Membalas dendam', 'Sabar dan memaafkan', 'Lari selamanya'] },
      { title: 'Apa yang kita belajar tentang Nabi Yusuf', text: 'Sabar, jujur dan memaafkan boleh menukar duka menjadi indah.' }
    ],
    'prophet-yunus': [
      { title: 'Di Dalam Ikan Paus', subtitle: 'Jangan berhenti berdoa' },
      { text: 'Nabi Yunus alaihissalam diutus menyeru kaumnya kepada Allah.' },
      { text: 'Seekor paus besar menelan baginda di lautan yang gelap.' },
      { text: 'La ilaha illa Anta, Subhanaka, inni kuntu min adh-dhalimin.' },
      { text: 'Allah mendengar doanya dan menyelamatkannya ke pantai.' },
      { text: 'Kemudian kaumnya beriman.' },
      { question: 'Apa yang Yunus lakukan dalam perut paus?', options: ['Tidur', 'Berdoa kepada Allah', 'Mengalah'] },
      { title: 'Apa yang kita belajar tentang Nabi Yunus', text: 'Walau sesukar mana pun, teruskan berdoa. Rahmat Allah sangat luas.' }
    ],
    'prophet-sulaiman': [
      { title: 'Semut Yang Bercakap', subtitle: 'Kerajaan penuh rahmat' },
      { text: 'Allah beri Sulaiman alaihissalam kerajaan hebat dan kefahaman bahasa haiwan.' },
      { text: 'Seekor semut memberi amaran kepada kaumnya agar berlindung.' },
      { text: 'Sulaiman mendengar suara semut kecil itu.' },
      { text: 'Baginda menghentikan tenteranya demi melindungi semut.' },
      { text: 'Baginda sentiasa bersyukur kepada Allah.' },
      { question: 'Mengapa Sulaiman menghentikan tenteranya?', options: ['Kerana letih', 'Untuk melindungi semut kecil', 'Kerana sesat jalan'] },
      { title: 'Apa yang kita belajar tentang Nabi Sulaiman', text: 'Kekuatan sebenar ialah berlembut dengan yang kecil dan lemah.' }
    ],
    'prophet-isa': [
      { title: 'Mukjizat Penuh Kasih', subtitle: 'Dengan izin Allah' },
      { text: 'Nabi Isa alaihissalam lahir daripada Maryam alaihassalam sebagai tanda kebesaran Allah.' },
      { text: 'Sejak bayi, baginda bercakap dengan izin Allah.' },
      { text: 'Saat dewasa, baginda menyembuhkan orang sakit dengan izin Allah.' },
      { text: 'Jadi mukjizat datang daripada Allah, bukan kuasa nabi sendiri?' },
      { text: 'Ya, semua nabi membawa mesej yang sama: sembah Allah sahaja.' },
      { question: 'Dari mana datangnya mukjizat Nabi Isa?', options: ['Dari dirinya sendiri', 'Dengan izin Allah', 'Dari sihir'] },
      { title: 'Apa yang kita belajar tentang Nabi Isa', text: 'Kita mencintai dan menghormati Nabi Isa sebagai nabi mulia Allah.' }
    ],
    'prophet-dawud': [
      { title: 'Penggembala Berani', subtitle: 'Kecil tetapi berani' },
      { text: 'Nabi Dawud alaihissalam ialah pemuda penggembala yang menjaga ternakannya.' },
      { text: 'Semua orang takut kepada Jalut, kecuali Dawud.' },
      { text: 'Baginda percaya Allah akan menolongnya.' },
      { text: 'Dengan bantuan Allah, Dawud menewaskan Jalut.' },
      { question: 'Apa yang membuat Dawud berani?', options: ['Perisai berat', 'Percaya kepada Allah', 'Tentera besar'] },
      { title: 'Apa yang kita belajar tentang Nabi Dawud', text: 'Berani bermaksud percaya kepada Allah dan mempertahankan kebenaran.' }
    ],
    'prophet-ayyub': [
      { title: 'Hati Yang Sabar', subtitle: 'Saat ujian berat' },
      { text: 'Nabi Ayyub alaihissalam memiliki kesihatan dan harta lalu sentiasa bersyukur.' },
      { text: 'Kemudian datang pelbagai ujian.' },
      { text: 'Baginda tetap bersabar dan terus berdoa kepada Allah.' },
      { text: 'Allah mengembalikan kesihatan dan menambah nikmat baginda.' },
      { question: 'Apa yang Ayyub lakukan semasa susah?', options: ['Berhenti beriman', 'Sabar dan terus berdoa', 'Marah kepada semua'] },
      { title: 'Apa yang kita belajar tentang Nabi Ayyub', text: 'Sabar yang indah ialah terus berharap kepada Allah ketika diuji.' }
    ],
    'prophet-salih': [
      { title: 'Unta Istimewa', subtitle: 'Tanda untuk kaum Thamud' },
      { text: 'Nabi Salih diutus kepada kaum Thamud yang kuat tetapi sombong.' },
      { text: 'Allah keluarkan seekor unta betina besar dari batu sebagai tanda.' },
      { text: 'Salih meminta mereka berlaku adil dan tidak menyakiti unta itu.' },
      { text: 'Namun ada yang berlaku zalim.' },
      { text: 'Mereka rugi kerana menolak kebenaran, manakala orang beriman diselamatkan.' },
      { question: 'Apa yang Salih minta kaumnya lakukan?', options: ['Sembah berhala', 'Berlaku adil dan beriman kepada Allah', 'Tinggalkan gunung'] },
      { title: 'Apa yang kita belajar tentang Nabi Salih', text: 'Kita belajar berlaku adil, sayang haiwan, dan menerima kebenaran yang jelas.' }
    ],
    'prophet-muhammad': [
      { title: 'Yang Dipercayai', subtitle: 'Digelar Al-Amin' },
      { text: 'Sebelum menjadi nabi, Muhammad ﷺ dikenali sebagai Al-Amin di Makkah.' },
      { text: 'Semasa kecil, baginda menggembala dan melayan haiwan dengan lembut.' },
      { text: 'Orang ramai menyimpan amanah pada baginda kerana kejujurannya.' },
      { text: 'Jadi baginda jujur walaupun tiada siapa melihat?' },
      { text: 'Ya. Allah sentiasa melihat. Pada umur 40 tahun, baginda menerima Al-Quran.' },
      { text: 'Setiap kali menyebut nama baginda, kita ucapkan ﷺ.' },
      { question: 'Apakah gelaran Muhammad ﷺ?', options: ['Pelari Pantas', 'Al-Amin', 'Yang Pendiam'] },
      { title: 'Apa yang kita belajar tentang Nabi Muhammad ﷺ', text: 'Baginda jujur, penyayang dan berani. Kita ikut sunnah baginda dalam hidup seharian.' }
    ],
    'prophet-zakariyya': [
      { title: 'Doa Memohon Anak', subtitle: 'Harapan tidak pernah tua' },
      { text: 'Nabi Zakariyya alaihissalam sudah tua tetapi tidak putus harapan kepada Allah.' },
      { text: 'Melihat nikmat pada Maryam, baginda berdoa dengan ikhlas.' },
      { text: 'Allah mengabulkan doa baginda dan memberi Yahya alaihissalam.' },
      { text: 'Maksudnya kita terus berdoa walaupun nampak mustahil?' },
      { text: 'Ya, Allah mendengar setiap bisikan.' },
      { question: 'Apa yang Zakariyya lakukan saat menginginkan sesuatu?', options: ['Mengadu kepada orang', 'Berdoa ikhlas kepada Allah', 'Mengalah'] },
      { title: 'Apa yang kita belajar tentang Nabi Zakariyya', text: 'Doa membuka jalan-jalan kebaikan yang kita belum nampak.' }
    ],
    'prophet-ilyas': [
      { title: 'Penolong Yang Jujur', subtitle: 'Kembali kepada kebenaran' },
      { text: 'Nabi Ilyas hidup dalam kaum yang menyembah Baal.' },
      { text: 'Baginda menyeru mereka kembali kepada Allah dengan hikmah.' },
      { text: 'Sebahagian mendengar, sebahagian menolak, namun baginda terus berdakwah.' },
      { question: 'Ilyas mengajak kaumnya kepada apa?', options: ['Menyembah berhala', 'Kembali menyembah Allah sahaja', 'Bersembunyi dalam gua'] },
      { title: 'Apa yang kita belajar tentang Nabi Ilyas', text: 'Kita belajar berkata benar dengan lembut dan terus menyembah Allah sahaja.' }
    ]
  }
};

const PROPhet_STORY_PACKS = PROPHET_STORY_PACKS;

Object.keys(PROPhet_STORY_PACKS).forEach((lang) => {
  const existingStories = I18n.locales[lang]?.stories || {};
  I18n.register(lang, { stories: { ...existingStories, ...PROPHET_STORY_PACKS[lang] } });
});
