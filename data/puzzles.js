// مكتبة الألغاز — Puzzle library
// Each puzzle:
//   id     : unique, short, English letters / numbers / dashes (used to remember which puzzles were played)
//   answer : the answer shown on screen
//   cat    : category key (see CATEGORIES)
//   level  : 1 = سهل, 2 = متوسط, 3 = صعب
//   parts  : picture keys from data/bank.js, in reading order (right to left on screen)
//   note   : optional explanation shown with the answer
// To add a puzzle: copy a line, change it, keep the comma at the end. See HOW-TO-ADD-PUZZLES.md.

window.CATEGORIES = {
  cities:   "مدن ومحافظات",
  history:  "تاريخ ومعالم",
  food:     "أكلات وتمور",
  brands:   "ماركات وشركات",
  heritage: "تراث وأزياء",
  sayings:  "أمثال وأقوال",
  sports:   "رياضة وأندية",
  words:    "كلمات منوعة"
};

window.PUZZLES = [
  // ===== مدن ومحافظات =====
  { id: "c-rastanura",  answer: "رأس تنورة",  cat: "cities", level: 1, parts: ["head", "skirt"] },
  { id: "c-khamis",     answer: "خميس مشيط",  cat: "cities", level: 1, parts: ["thursday", "comb"], note: "خميس + مشط" },
  { id: "c-jeddah",     answer: "جدة",        cat: "cities", level: 1, parts: ["grandma"] },
  { id: "c-tabuk",      answer: "تبوك",       cat: "cities", level: 2, parts: ["l-ta", "wallet"], note: "ت + بوك (البوك = المحفظة)" },
  { id: "c-dammam",     answer: "الدمام",     cat: "cities", level: 2, parts: ["blood", "mother"], note: "دم + أم" },
  { id: "c-khobar",     answer: "الخبر",      cat: "cities", level: 2, parts: ["news"], note: "خبر عاجل" },
  { id: "c-yanbu",      answer: "ينبع",       cat: "cities", level: 2, parts: ["spring"], note: "الماء ينبع من الأرض" },
  { id: "c-jubail",     answer: "الجبيل",     cat: "cities", level: 2, parts: ["mountain", "small"], note: "جبل صغير = جبيل" },
  { id: "c-qassim",     answer: "القصيم",     cat: "cities", level: 3, parts: ["scissors", "sea"], note: "قص + يمّ (اليمّ = البحر)" },
  { id: "c-arar",       answer: "عرعر",       cat: "cities", level: 3, parts: ["juniper"], note: "شجرة العرعر" },
  { id: "c-buraidah",   answer: "بريدة",      cat: "cities", level: 2, parts: ["mail", "l-taa"], note: "بريد + ة" },
  { id: "c-unaizah",    answer: "عنيزة",      cat: "cities", level: 2, parts: ["goat", "small"], note: "عنز صغيرة = عنيزة" },
  { id: "c-kharj",      answer: "الخرج",      cat: "cities", level: 3, parts: ["saddlebag"], note: "الخُرج: شنطة توضع على ظهر الذلول" },
  { id: "c-ahsa",       answer: "الأحساء",    cat: "cities", level: 2, parts: ["soup"], note: "الحسا = الحساء (الشوربة)" },
  { id: "c-shaqra",     answer: "شقراء",      cat: "cities", level: 2, parts: ["blonde"] },
  { id: "c-neom",       answer: "نيوم",       cat: "cities", level: 3, parts: ["raw", "day"], note: "ني (لحم ني) + يوم" },
  { id: "c-lith",       answer: "الليث",      cat: "cities", level: 3, parts: ["lion"], note: "الليث من أسماء الأسد" },
  { id: "c-qunfudhah",  answer: "القنفذة",    cat: "cities", level: 2, parts: ["hedgehog", "l-taa"], note: "قنفذ + ة" },
  { id: "c-mithnab",    answer: "المذنب",     cat: "cities", level: 3, parts: ["comet"], note: "المذنّب: جرم في السماء له ذيل" },
  { id: "c-turabah",    answer: "تربة",       cat: "cities", level: 3, parts: ["soil"] },
  { id: "c-hariq",      answer: "الحريق",     cat: "cities", level: 3, parts: ["fire"], note: "محافظة الحريق جنوب الرياض" },
  { id: "c-haql",       answer: "حقل",        cat: "cities", level: 2, parts: ["field"] },
  { id: "c-farasan",    answer: "فرسان",      cat: "cities", level: 2, parts: ["horsemen"], note: "جزر فرسان" },
  { id: "c-tayma",      answer: "تيماء",      cat: "cities", level: 2, parts: ["l-T", "water"], note: "تي (حرف T) + ماء" },
  { id: "c-majmaah",    answer: "المجمعة",    cat: "cities", level: 2, parts: ["mall", "l-taa"], note: "مجمع + ة" },
  { id: "c-sabya",      answer: "صبيا",       cat: "cities", level: 3, parts: ["boy", "l-alif"], note: "صبي + ا" },

  // ===== تاريخ ومعالم =====
  { id: "h-diriyah",    answer: "الدرعية",    cat: "history", level: 2, parts: ["shield", "l-yataa"], note: "درع + ية" },
  { id: "h-masmak",     answer: "المصمك",     cat: "history", level: 3, parts: ["suck", "fish"], note: "مص + سمك" },
  { id: "h-yamamah",    answer: "اليمامة",    cat: "history", level: 2, parts: ["dove"] },
  { id: "h-rubalkhali", answer: "الربع الخالي", cat: "history", level: 2, parts: ["quarter", "empty"], note: "ربع + خالي" },
  { id: "h-murabba",    answer: "قصر المربع", cat: "history", level: 2, parts: ["palace", "square"] },

  // ===== أكلات وتمور =====
  { id: "f-mutabbaq",   answer: "مطبق",       cat: "food", level: 2, parts: ["bump", "l-qaf"], note: "مطب + ق" },
  { id: "f-jareesh",    answer: "جريش",       cat: "food", level: 2, parts: ["pull", "feather"], note: "جر + ريش" },
  { id: "f-qursan",     answer: "قرصان",      cat: "food", level: 3, parts: ["pirate"], note: "القرصان: أكلة نجدية" },
  { id: "f-masoob",     answer: "معصوب",      cat: "food", level: 2, parts: ["blindfold"], note: "المعصوب: أكلة حجازية وجنوبية" },
  { id: "f-harees",     answer: "هريس",       cat: "food", level: 3, parts: ["cat", "yes"], note: "هر + يس" },
  { id: "f-madghoot",   answer: "مضغوط",      cat: "food", level: 2, parts: ["clamp"] },
  { id: "f-sukkari",    answer: "سكري",       cat: "food", level: 2, parts: ["sugar", "l-ya"], note: "سكر + ي (نوع تمر)" },
  { id: "f-barhi",      answer: "برحي",       cat: "food", level: 3, parts: ["desert", "hood"], note: "بر + حي (نوع تمر)" },
  { id: "f-balila",     answer: "بليلة",      cat: "food", level: 2, parts: ["wet", "night"], note: "بل + ليلة" },
  { id: "f-maqluba",    answer: "مقلوبة",     cat: "food", level: 2, parts: ["upside"], note: "الصورة مقلوبة" },
  { id: "f-shawarma",   answer: "شاورما",     cat: "food", level: 2, parts: ["shower", "water"], note: "شاور + ماء" },
  { id: "f-bunduq",     answer: "بندق",       cat: "food", level: 2, parts: ["coffeebeans", "knock"], note: "بن + دق" },
  { id: "f-kabsa",      answer: "كبسة",       cat: "food", level: 2, parts: ["press", "l-taa"], note: "كبس (اكبس الزر) + ة" },

  // ===== ماركات وشركات =====
  { id: "b-almarai",    answer: "المراعي",    cat: "brands", level: 2, parts: ["pasture"] },
  { id: "b-panda",      answer: "بنده",       cat: "brands", level: 1, parts: ["panda"] },
  { id: "b-lulu",       answer: "لولو",       cat: "brands", level: 2, parts: ["pearl"], note: "لولو = لؤلؤ" },
  { id: "b-mobily",     answer: "موبايلي",    cat: "brands", level: 1, parts: ["mobile", "l-ya"] },
  { id: "b-zain",       answer: "زين",        cat: "brands", level: 1, parts: ["thumbsup"] },
  { id: "b-flynas",     answer: "فلاي ناس",   cat: "brands", level: 3, parts: ["fly", "people"], note: "Fly (ذبابة بالإنجليزي) + ناس" },
  { id: "b-abukass",    answer: "أبو كاس",    cat: "brands", level: 2, parts: ["father", "trophy"], note: "أبو + كاس (رز)" },
  { id: "b-careem",     answer: "كريم",       cat: "brands", level: 2, parts: ["cream"] },
  { id: "b-tamara",     answer: "تمارا",      cat: "brands", level: 2, parts: ["dates", "l-alif"], note: "تمر + ا" },
  { id: "b-hunger",     answer: "هنقرستيشن",  cat: "brands", level: 3, parts: ["hanger", "station"], note: "هنقر + ستيشن" },
  { id: "b-jazira",     answer: "بنك الجزيرة", cat: "brands", level: 2, parts: ["bank", "island"], note: "بنك + جزيرة" },

  // ===== تراث وأزياء =====
  { id: "t-ardah",      answer: "العرضة",     cat: "heritage", level: 2, parts: ["sale", "l-taa"], note: "عرض + ة" },
  { id: "t-bukhoor",    answer: "بخور",       cat: "heritage", level: 3, parts: ["spray", "bay"], note: "بخ + خور" },
  { id: "t-baitshaar",  answer: "بيت الشعر",  cat: "heritage", level: 2, parts: ["house", "hair"] },

  // ===== أمثال وأقوال =====
  { id: "s-saqr",       answer: "اللي ما يعرف الصقر يشويه", cat: "sayings", level: 3, parts: ["falcon", "grill"] },
  { id: "s-sword",      answer: "الوقت كالسيف", cat: "sayings", level: 2, parts: ["clock", "sword"] },
  { id: "s-bird",       answer: "عصفور في اليد ولا عشرة على الشجرة", cat: "sayings", level: 2, parts: ["sparrow", "hand", "ten", "tree"] },
  { id: "s-shahma",     answer: "ما كل بيضاء شحمة ولا كل سوداء تمرة", cat: "sayings", level: 3, parts: ["white", "fat", "black", "dates"] },
  { id: "s-birds",      answer: "الطيور على أشكالها تقع", cat: "sayings", level: 2, parts: ["birds", "shapes"] },
  { id: "s-lihaf",      answer: "مد رجولك على قد لحافك", cat: "sayings", level: 2, parts: ["legs", "blanket"] },
  { id: "s-qidr",       answer: "اللي في القدر يطلعه الملاس", cat: "sayings", level: 3, parts: ["pot", "ladle"] },
  { id: "s-shaq",       answer: "الشق أكبر من الرقعة", cat: "sayings", level: 3, parts: ["crack", "patch"] },
  { id: "s-door",       answer: "الباب اللي يجيك منه الريح سده واستريح", cat: "sayings", level: 2, parts: ["door", "wind", "dam"] },
  { id: "s-qirsh",      answer: "القرش الأبيض ينفع في اليوم الأسود", cat: "sayings", level: 3, parts: ["shark", "white", "day", "black"] },
  { id: "s-hufra",      answer: "من حفر حفرة لأخيه وقع فيها", cat: "sayings", level: 2, parts: ["dig", "hole"] },
  { id: "s-grapes",     answer: "اللي ما يطول العنب يقول عنه حامض", cat: "sayings", level: 2, parts: ["grapes", "lemon"] },
  { id: "s-egg",        answer: "بيضة اليوم ولا دجاجة بكرة", cat: "sayings", level: 2, parts: ["egg", "chicken", "tomorrow"] },
  { id: "s-ships",      answer: "تجري الرياح بما لا تشتهي السفن", cat: "sayings", level: 2, parts: ["wind", "ship"] },
  { id: "s-silence",    answer: "إذا كان الكلام من فضة فالسكوت من ذهب", cat: "sayings", level: 2, parts: ["speak", "silver", "mute", "gold"] },
  { id: "s-atrash",     answer: "مثل الأطرش في الزفة", cat: "sayings", level: 3, parts: ["hearing", "wedding"] },
  { id: "s-jabal",      answer: "يا جبل ما يهزك ريح", cat: "sayings", level: 1, parts: ["mountain", "wind"] },

  // ===== رياضة وأندية =====
  { id: "p-ahli",       answer: "الأهلي",     cat: "sports", level: 2, parts: ["family", "l-ya"], note: "أهل + ي" },
  { id: "p-ettifaq",    answer: "الاتفاق",    cat: "sports", level: 2, parts: ["handshake"] },
  { id: "p-raed",       answer: "الرائد",     cat: "sports", level: 2, parts: ["astronaut"], note: "رائد فضاء" },
  { id: "p-khaleej",    answer: "الخليج",     cat: "sports", level: 2, parts: ["gulf"] },
  { id: "p-var",        answer: "الفار",      cat: "sports", level: 2, parts: ["mouse"], note: "تقنية الفيديو VAR" },
  { id: "p-corner",     answer: "ركنية",      cat: "sports", level: 2, parts: ["corner", "l-yataa"], note: "ركن + ية" },
  { id: "p-roshn",      answer: "دوري روشن",  cat: "sports", level: 3, parts: ["turn", "roshan"], note: "دوري (رقم الدور) + روشن (شباك حجازي)" },

  // ===== كلمات منوعة =====
  { id: "w-rasmaliya",  answer: "رأسمالية",   cat: "words", level: 2, parts: ["head", "money", "l-yataa"], note: "راس + مال + ية" },
  { id: "w-shamsiya",   answer: "شمسية",      cat: "words", level: 1, parts: ["sun", "l-yataa"] },
  { id: "w-bantaloon",  answer: "بنطلون",     cat: "words", level: 2, parts: ["girl", "color"], note: "بنت + لون" },
  { id: "w-matbakh",    answer: "مطبخ",       cat: "words", level: 3, parts: ["bump", "spray"], note: "مطب + بخ" },
  { id: "w-maktaba",    answer: "مكتبة",      cat: "words", level: 1, parts: ["desk", "l-taa"] },
  { id: "w-sahaba",     answer: "سحابة",      cat: "words", level: 2, parts: ["zipper", "l-taa"], note: "سحاب + ة" },
  { id: "w-banzeen",    answer: "بنزين",      cat: "words", level: 2, parts: ["coffeebeans", "thumbsup"], note: "بن + زين" },
  { id: "w-kartoon",    answer: "كرتون",      cat: "words", level: 2, parts: ["card", "one"], note: "كرت + ون (One)" }
];
