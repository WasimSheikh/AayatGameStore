/* ===== Arabic Alphabet — 28 letters for kids ===== */

var ARABIC_LETTERS = [
  { id: 1, letter: 'ا', name: 'Alif', transliteration: 'Alif', sound: 'a', exampleWord: 'Asad (lion)', exampleArabic: 'أسَد', icon: 'ا' },
  { id: 2, letter: 'ب', name: 'Ba', transliteration: 'Ba', sound: 'b', exampleWord: 'Baba (dad)', exampleArabic: 'بابا', icon: 'ب' },
  { id: 3, letter: 'ت', name: 'Ta', transliteration: 'Ta', sound: 't', exampleWord: 'Tuffah (apple)', exampleArabic: 'تُفّاح', icon: 'ت' },
  { id: 4, letter: 'ث', name: 'Tha', transliteration: 'Tha', sound: 'th', exampleWord: 'Tha\'lab (fox)', exampleArabic: 'ثَعلَب', icon: 'ث' },
  { id: 5, letter: 'ج', name: 'Jim', transliteration: 'Jim', sound: 'j', exampleWord: 'Jamal (camel)', exampleArabic: 'جَمَل', icon: 'ج' },
  { id: 6, letter: 'ح', name: 'Ha', transliteration: 'Ha', sound: 'h', exampleWord: 'Hadiyah (gift)', exampleArabic: 'هَدِيّة', icon: 'ح' },
  { id: 7, letter: 'خ', name: 'Kha', transliteration: 'Kha', sound: 'kh', exampleWord: 'Khubz (bread)', exampleArabic: 'خُبز', icon: 'خ' },
  { id: 8, letter: 'د', name: 'Dal', transliteration: 'Dal', sound: 'd', exampleWord: 'Dajaj (chicken)', exampleArabic: 'دَجاج', icon: 'د' },
  { id: 9, letter: 'ذ', name: 'Dhal', transliteration: 'Dhal', sound: 'dh', exampleWord: 'Dhab (bear)', exampleArabic: 'دُبّ', icon: 'ذ' },
  { id: 10, letter: 'ر', name: 'Ra', transliteration: 'Ra', sound: 'r', exampleWord: 'Rumman (pomegranate)', exampleArabic: 'رُمّان', icon: 'ر' },
  { id: 11, letter: 'ز', name: 'Zay', transliteration: 'Zay', sound: 'z', exampleWord: 'Zahrah (flower)', exampleArabic: 'زَهرَة', icon: 'ز' },
  { id: 12, letter: 'س', name: 'Sin', transliteration: 'Sin', sound: 's', exampleWord: 'Samak (fish)', exampleArabic: 'سَمَك', icon: 'س' },
  { id: 13, letter: 'ش', name: 'Shin', transliteration: 'Shin', sound: 'sh', exampleWord: 'Shams (sun)', exampleArabic: 'شَمس', icon: 'ش' },
  { id: 14, letter: 'ص', name: 'Sad', transliteration: 'Sad', sound: 's', exampleWord: 'Sadiq (friend)', exampleArabic: 'صَديق', icon: 'ص' },
  { id: 15, letter: 'ض', name: 'Dad', transliteration: 'Dad', sound: 'd', exampleWord: 'Difda (frog)', exampleArabic: 'ضِفدَع', icon: 'ض' },
  { id: 16, letter: 'ط', name: 'Ta', transliteration: 'Ta (heavy)', sound: 't', exampleWord: 'Tair (bird)', exampleArabic: 'طَير', icon: 'ط' },
  { id: 17, letter: 'ظ', name: 'Za', transliteration: 'Za', sound: 'z', exampleWord: 'Zahr (back)', exampleArabic: 'ظَهر', icon: 'ظ' },
  { id: 18, letter: 'ع', name: 'Ayn', transliteration: 'Ayn', sound: 'a', exampleWord: 'Ayn (eye)', exampleArabic: 'عَين', icon: 'ع' },
  { id: 19, letter: 'غ', name: 'Ghayn', transliteration: 'Ghayn', sound: 'gh', exampleWord: 'Ghorab (crow)', exampleArabic: 'غُراب', icon: 'غ' },
  { id: 20, letter: 'ف', name: 'Fa', transliteration: 'Fa', sound: 'f', exampleWord: 'Farashah (butterfly)', exampleArabic: 'فَراشَة', icon: 'ف' },
  { id: 21, letter: 'ق', name: 'Qaf', transliteration: 'Qaf', sound: 'q', exampleWord: 'Qamar (moon)', exampleArabic: 'قَمَر', icon: 'ق' },
  { id: 22, letter: 'ك', name: 'Kaf', transliteration: 'Kaf', sound: 'k', exampleWord: 'Kalb (dog)', exampleArabic: 'كَلْب', icon: 'ك' },
  { id: 23, letter: 'ل', name: 'Lam', transliteration: 'Lam', sound: 'l', exampleWord: 'Laymoon (lemon)', exampleArabic: 'لَيمون', icon: 'ل' },
  { id: 24, letter: 'م', name: 'Mim', transliteration: 'Mim', sound: 'm', exampleWord: 'Madrasah (school)', exampleArabic: 'مَدرَسَة', icon: 'م' },
  { id: 25, letter: 'ن', name: 'Nun', transliteration: 'Nun', sound: 'n', exampleWord: 'Nahr (river)', exampleArabic: 'نَهر', icon: 'ن' },
  { id: 26, letter: 'ه', name: 'Ha', transliteration: 'Ha (soft)', sound: 'h', exampleWord: 'Huda (guidance)', exampleArabic: 'هُدى', icon: 'ه' },
  { id: 27, letter: 'و', name: 'Waw', transliteration: 'Waw', sound: 'w/u', exampleWord: 'Warda (rose)', exampleArabic: 'وَردَة', icon: 'و' },
  { id: 28, letter: 'ي', name: 'Ya', transliteration: 'Ya', sound: 'y', exampleWord: 'Yad (hand)', exampleArabic: 'يَد', icon: 'ي' }
];

ARABIC_LETTERS.forEach((l) => {
  l.story = `${l.name} (${l.letter}) makes a "${l.sound}" sound — like in ${l.exampleWord}!`;
  l.memoryHint = `Say "${l.sound}" and think of ${l.exampleWord}.`;
  l.association = l.exampleArabic;
});

function getLetterById(id) {
  return ARABIC_LETTERS.find(l => l.id === id);
}

function getLetterDistractors(letter, count = 2) {
  const pool = ARABIC_LETTERS.filter(l => l.id !== letter.id);
  const sameUnit = pool.filter(l => Math.floor((l.id - 1) / 7) === Math.floor((letter.id - 1) / 7));
  const source = sameUnit.length >= count ? sameUnit : pool;
  if (typeof shuffle === 'function') return shuffle(source).slice(0, count);
  return source.slice(0, count);
}

if (typeof window !== 'undefined') {
  window.ARABIC_LETTERS = ARABIC_LETTERS;
  window.getLetterById = getLetterById;
  window.getLetterDistractors = getLetterDistractors;
}
