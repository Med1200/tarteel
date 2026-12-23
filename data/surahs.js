// بيانات فهرس سور القرآن الكريم الكاملة (114 سورة - 6236 آية)
// مع القراء المعتمدين وبيانات احتياطية للسور القصيرة لضمان العرض الفوري

window.TARTEEL_DATA = (() => {
  // [number, arabicName, englishName, ayahsCount, type ('meccan'|'medinan'), juz]
  const RAW_SURAHS = [
    [1, "الفاتحة", "Al-Fatihah", 7, "meccan", 1],
    [2, "البقرة", "Al-Baqarah", 286, "medinan", 1],
    [3, "آل عمران", "Aal-E-Imran", 200, "medinan", 3],
    [4, "النساء", "An-Nisa", 176, "medinan", 4],
    [5, "المائدة", "Al-Ma'idah", 120, "medinan", 6],
    [6, "الأنعام", "Al-An'am", 165, "meccan", 7],
    [7, "الأعراف", "Al-A'raf", 206, "meccan", 8],
    [8, "الأنفال", "Al-Anfal", 75, "medinan", 9],
    [9, "التوبة", "At-Tawbah", 129, "medinan", 10],
    [10, "يونس", "Yunus", 109, "meccan", 11],
    [11, "هود", "Hud", 123, "meccan", 11],
    [12, "يوسف", "Yusuf", 111, "meccan", 12],
    [13, "الرعد", "Ar-Ra'd", 43, "medinan", 13],
    [14, "إبراهيم", "Ibrahim", 52, "meccan", 13],
    [15, "الحجر", "Al-Hijr", 99, "meccan", 14],
    [16, "النحل", "An-Nahl", 128, "meccan", 14],
    [17, "الإسراء", "Al-Isra", 111, "meccan", 15],
    [18, "الكهف", "Al-Kahf", 110, "meccan", 15],
    [19, "مريم", "Maryam", 98, "meccan", 16],
    [20, "طه", "Taha", 135, "meccan", 16],
    [21, "الأنبياء", "Al-Anbiya", 112, "meccan", 17],
    [22, "الحج", "Al-Hajj", 78, "medinan", 17],
    [23, "المؤمنون", "Al-Mu'minun", 118, "meccan", 18],
    [24, "النور", "An-Nur", 64, "medinan", 18],
    [25, "الفرقان", "Al-Furqan", 77, "meccan", 18],
    [26, "الشعراء", "Ash-Shu'ara", 227, "meccan", 19],
    [27, "النمل", "An-Naml", 93, "meccan", 19],
    [28, "القصص", "Al-Qasas", 88, "meccan", 20],
    [29, "العنكبوت", "Al-Ankabut", 69, "meccan", 20],
    [30, "الروم", "Ar-Rum", 60, "meccan", 21],
    [31, "لقمان", "Luqman", 34, "meccan", 21],
    [32, "السجدة", "As-Sajdah", 30, "meccan", 21],
    [33, "الأحزاب", "Al-Ahzab", 73, "medinan", 21],
    [34, "سبأ", "Saba", 54, "meccan", 22],
    [35, "فاطر", "Fatir", 45, "meccan", 22],
    [36, "يس", "Ya-Sin", 83, "meccan", 22],
    [37, "الصافات", "As-Saffat", 182, "meccan", 23],
    [38, "ص", "Sad", 88, "meccan", 23],
    [39, "الزمر", "Az-Zumar", 75, "meccan", 23],
    [40, "غافر", "Ghafir", 85, "meccan", 24],
    [41, "فصلت", "Fussilat", 54, "meccan", 24],
    [42, "الشورى", "Ash-Shura", 53, "meccan", 25],
    [43, "الزخرف", "Az-Zukhruf", 89, "meccan", 25],
    [44, "الدخان", "Ad-Dukhan", 59, "meccan", 25],
    [45, "الجاثية", "Al-Jathiyah", 37, "meccan", 25],
    [46, "الأحقاف", "Al-Ahqaf", 35, "meccan", 26],
    [47, "محمد", "Muhammad", 38, "medinan", 26],
    [48, "الفتح", "Al-Fath", 29, "medinan", 26],
    [49, "الحجرات", "Al-Hujurat", 18, "medinan", 26],
    [50, "ق", "Qaf", 45, "meccan", 26],
    [51, "الذاريات", "Adh-Dhariyat", 60, "meccan", 26],
    [52, "الطور", "At-Tur", 49, "meccan", 27],
    [53, "النجم", "An-Najm", 62, "meccan", 27],
    [54, "القمر", "Al-Qamar", 55, "meccan", 27],
    [55, "الرحمن", "Ar-Rahman", 78, "medinan", 27],
    [56, "الواقعة", "Al-Waqi'ah", 96, "meccan", 27],
    [57, "الحديد", "Al-Hadid", 29, "medinan", 27],
    [58, "المجادلة", "Al-Mujadilah", 22, "medinan", 28],
    [59, "الحشر", "Al-Hashr", 24, "medinan", 28],
    [60, "الممتحنة", "Al-Mumtahanah", 13, "medinan", 28],
    [61, "الصف", "As-Saff", 14, "medinan", 28],
    [62, "الجمعة", "Al-Jumu'ah", 11, "medinan", 28],
    [63, "المنافقون", "Al-Munafiqun", 11, "medinan", 28],
    [64, "التغابن", "At-Taghabun", 18, "medinan", 28],
    [65, "الطلاق", "At-Talaq", 12, "medinan", 28],
    [66, "التحريم", "At-Tahrim", 12, "medinan", 28],
    [67, "الملك", "Al-Mulk", 30, "meccan", 29],
    [68, "القلم", "Al-Qalam", 52, "meccan", 29],
    [69, "الحاقة", "Al-Haqqah", 52, "meccan", 29],
    [70, "المعارج", "Al-Ma'arij", 44, "meccan", 29],
    [71, "نوح", "Nuh", 28, "meccan", 29],
    [72, "الجن", "Al-Jinn", 28, "meccan", 29],
    [73, "المزمل", "Al-Muzzammil", 20, "meccan", 29],
    [74, "المدثر", "Al-Muddaththir", 56, "meccan", 29],
    [75, "القيامة", "Al-Qiyamah", 40, "meccan", 29],
    [76, "الإنسان", "Al-Insan", 31, "medinan", 29],
    [77, "المرسلات", "Al-Mursalat", 50, "meccan", 29],
    [78, "النبأ", "An-Naba", 40, "meccan", 30],
    [79, "النازعات", "An-Nazi'at", 46, "meccan", 30],
    [80, "عبس", "Abasa", 42, "meccan", 30],
    [81, "التكوير", "At-Takwir", 29, "meccan", 30],
    [82, "الانفطار", "Al-Infitar", 19, "meccan", 30],
    [83, "المطففين", "Al-Mutaffifin", 36, "meccan", 30],
    [84, "الانشقاق", "Al-Inshiqaq", 25, "meccan", 30],
    [85, "البروج", "Al-Buruj", 22, "meccan", 30],
    [86, "الطارق", "At-Tariq", 17, "meccan", 30],
    [87, "الأعلى", "Al-A'la", 19, "meccan", 30],
    [88, "الغاشية", "Al-Ghashiyah", 26, "meccan", 30],
    [89, "الفجر", "Al-Fajr", 30, "meccan", 30],
    [90, "البلد", "Al-Balad", 20, "meccan", 30],
    [91, "الشمس", "Ash-Shams", 15, "meccan", 30],
    [92, "الليل", "Al-Layl", 21, "meccan", 30],
    [93, "الضحى", "Ad-Duha", 11, "meccan", 30],
    [94, "الشرح", "Ash-Sharh", 8, "meccan", 30],
    [95, "التين", "At-Tin", 8, "meccan", 30],
    [96, "العلق", "Al-Alaq", 19, "meccan", 30],
    [97, "القدر", "Al-Qadr", 5, "meccan", 30],
    [98, "البينة", "Al-Bayyinah", 8, "medinan", 30],
    [99, "الزلزلة", "Az-Zalzalah", 8, "medinan", 30],
    [100, "العاديات", "Al-Adiyat", 11, "meccan", 30],
    [101, "القارعة", "Al-Qari'ah", 11, "meccan", 30],
    [102, "التكاثر", "At-Takathur", 8, "meccan", 30],
    [103, "العصر", "Al-Asr", 3, "meccan", 30],
    [104, "الهمزة", "Al-Humazah", 9, "meccan", 30],
    [105, "الفيل", "Al-Fil", 5, "meccan", 30],
    [106, "قريش", "Quraysh", 4, "meccan", 30],
    [107, "الماعون", "Al-Ma'un", 7, "meccan", 30],
    [108, "الكوثر", "Al-Kawthar", 3, "meccan", 30],
    [109, "الكافرون", "Al-Kafirun", 6, "meccan", 30],
    [110, "النصر", "An-Nasr", 3, "medinan", 30],
    [111, "المسد", "Al-Masad", 5, "meccan", 30],
    [112, "الإخلاص", "Al-Ikhlas", 4, "meccan", 30],
    [113, "الفلق", "Al-Falaq", 5, "meccan", 30],
    [114, "الناس", "An-Nas", 6, "meccan", 30]
  ];

  // حساب رقم الآية العالمي لبداية كل سورة لبناء روابط الصوت بدقة
  let globalOffset = 0;
  const SURAHS = RAW_SURAHS.map(([number, name, englishName, ayahsCount, type, juz]) => {
    const startGlobalAyah = globalOffset + 1;
    globalOffset += ayahsCount;
    return {
      number,
      name,
      englishName,
      ayahsCount,
      type,
      typeAr: type === "meccan" ? "مكية" : "مدنية",
      juz,
      startGlobalAyah
    };
  });

  // قائمة القراء المعتمدين عبر شبكة Islamic Network CDN
  const RECITERS = [
    { id: "ar.alafasy", name: "مشاري راشد العفاسي", style: "مرتل", bitrate: 128 },
    { id: "ar.husary", name: "محمود خليل الحصري", style: "مرتل", bitrate: 128 },
    { id: "ar.abdulbasitmurattal", name: "عبد الباسط عبد الصمد", style: "مرتل", bitrate: 192 },
    { id: "ar.minshawi", name: "محمد صديق المنشاوي", style: "مرتل", bitrate: 128 },
    { id: "ar.mahermuaiqly", name: "ماهر المعيقلي", style: "مرتل", bitrate: 128 },
    { id: "ar.shaatree", name: "أبو بكر الشاطري", style: "مرتل", bitrate: 128 },
    { id: "ar.hudhaify", name: "علي بن عبد الرحمن الحذيفي", style: "مرتل", bitrate: 128 },
    { id: "ar.ahmedajamy", name: "أحمد بن علي العجمي", style: "مرتل", bitrate: 128 }
  ];

  // اختصارات سور مقترحة للقراءة السريعة
  const QUICK_SURAHS = [1, 18, 36, 55, 67, 112];

  // أجزاء القرآن الكريم (30 جزءاً مع السورة البادئة لكل جزء)
  const JUZ_START = [
    { juz: 1, surah: 1, label: "الجزء ١ — الفاتحة" },
    { juz: 2, surah: 2, label: "الجزء ٢ — البقرة" },
    { juz: 3, surah: 2, label: "الجزء ٣ — البقرة" },
    { juz: 4, surah: 3, label: "الجزء ٤ — آل عمران" },
    { juz: 5, surah: 4, label: "الجزء ٥ — النساء" },
    { juz: 6, surah: 4, label: "الجزء ٦ — النساء" },
    { juz: 7, surah: 5, label: "الجزء ٧ — المائدة" },
    { juz: 8, surah: 6, label: "الجزء ٨ — الأنعام" },
    { juz: 9, surah: 7, label: "الجزء ٩ — الأعراف" },
    { juz: 10, surah: 8, label: "الجزء ١٠ — الأنفال" },
    { juz: 11, surah: 9, label: "الجزء ١١ — التوبة" },
    { juz: 12, surah: 11, label: "الجزء ١٢ — هود" },
    { juz: 13, surah: 12, label: "الجزء ١٣ — يوسف" },
    { juz: 14, surah: 15, label: "الجزء ١٤ — الحجر" },
    { juz: 15, surah: 17, label: "الجزء ١٥ — الإسراء" },
    { juz: 16, surah: 18, label: "الجزء ١٦ — الكهف" },
    { juz: 17, surah: 21, label: "الجزء ١٧ — الأنبياء" },
    { juz: 18, surah: 23, label: "الجزء ١٨ — المؤمنون" },
    { juz: 19, surah: 25, label: "الجزء ١٩ — الفرقان" },
    { juz: 20, surah: 27, label: "الجزء ٢٠ — النمل" },
    { juz: 21, surah: 29, label: "الجزء ٢١ — العنكبوت" },
    { juz: 22, surah: 33, label: "الجزء ٢٢ — الأحزاب" },
    { juz: 23, surah: 36, label: "الجزء ٢٣ — يس" },
    { juz: 24, surah: 39, label: "الجزء ٢٤ — الزمر" },
    { juz: 25, surah: 41, label: "الجزء ٢٥ — فصلت" },
    { juz: 26, surah: 46, label: "الجزء ٢٦ — الأحقاف" },
    { juz: 27, surah: 51, label: "الجزء ٢٧ — الذاريات" },
    { juz: 28, surah: 58, label: "الجزء ٢٨ — المجادلة" },
    { juz: 29, surah: 67, label: "الجزء ٢٩ — الملك" },
    { juz: 30, surah: 78, label: "الجزء ٣٠ — عمّ (النبأ)" }
  ];

  // نصوص احتياطية مدمجة لضمان عمل الواجهة فوراً حتى قبل استجابة الشبكة
  const FALLBACK_SURAHS = {
    1: [
      {
        numberInSurah: 1,
        number: 1,
        text: "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
        tafsir: "أبتدئ قراءة القرآن باسم الله مستعيناً به، والرحمن ذو الرحمة العامة التي وسعت جميع الخلائق، والرحيم بالمؤمنين.",
        translation: "In the name of Allah, the Entirely Merciful, the Especially Merciful."
      },
      {
        numberInSurah: 2,
        number: 2,
        text: "ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ",
        tafsir: "الثناء على الله بصفاته التي كلّها أوصاف كمال، وبنعمه الظاهرة والباطنة، وهو المربي لجميع العالمين بنعمه.",
        translation: "[All] praise is [due] to Allah, Lord of the worlds -"
      },
      {
        numberInSurah: 3,
        number: 3,
        text: "ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
        tafsir: "الرحمن الذي وسعت رحمته جميع الخلق، والرحيم بالمؤمنين، وهما اسمان من أسماء الله تعالى.",
        translation: "The Entirely Merciful, the Especially Merciful,"
      },
      {
        numberInSurah: 4,
        number: 4,
        text: "مَٰلِكِ يَوْمِ ٱلدِّينِ",
        tafsir: "وهو سبحانه وحده مالك يوم القيامة، وهو يوم الجزاء على الأعمال.",
        translation: "Sovereign of the Day of Recompense."
      },
      {
        numberInSurah: 5,
        number: 5,
        text: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
        tafsir: "إنا نخصك وحدك بالعبادة، ونستعين بك وحدك في جميع أمورنا، فالأمر كله بيدك.",
        translation: "It is You we worship and You we ask for help."
      },
      {
        numberInSurah: 6,
        number: 6,
        text: "ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ",
        tafsir: "دُلَّنا وأرشدنا ووفقنا إلى الطريق المستقيم، وثبتنا عليه حتى نلقاك، وهو الإسلام.",
        translation: "Guide us to the straight path -"
      },
      {
        numberInSurah: 7,
        number: 7,
        text: "صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّالِّينَ",
        tafsir: "طريق الذين أنعمت عليهم من النبيين والصديقين والشهداء والصالحين، غير طريق المغضوب عليهم الذين عرفوا الحق ولم يعملوا به، ولا طريق الضالين الذين لم يهتدوا إلى الحق.",
        translation: "The path of those upon whom You have bestowed favor, not of those who have evoked [Your] anger or of those who are astray."
      }
    ],
    112: [
      {
        numberInSurah: 1,
        number: 6222,
        text: "قُلْ هُوَ ٱللَّهُ أَحَدٌ",
        tafsir: "قل أيها الرسول: هو الله المتفرد بالألوهية والربوبية والأسماء والصفات، لا يشاركه أحد فيها.",
        translation: "Say, \"He is Allah, [who is] One,"
      },
      {
        numberInSurah: 2,
        number: 6223,
        text: "ٱللَّهُ ٱلصَّمَدُ",
        tafsir: "الله وحده المقصود في قضاء الحوائج والرغائب.",
        translation: "Allah, the Eternal Refuge."
      },
      {
        numberInSurah: 3,
        number: 6224,
        text: "لَمْ يَلِدْ وَلَمْ يُولَدْ",
        tafsir: "ليس له ولد، ولا والد، ولا صاحبة.",
        translation: "He neither begets nor is born,"
      },
      {
        numberInSurah: 4,
        number: 6225,
        text: "وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ",
        tafsir: "ولم يكن له مماثلاً ولا مشابهاً أحد من خلقه لا في أسمائه ولا في صفاته ولا في أفعاله.",
        translation: "Nor is there to Him any equivalent.\""
      }
    ],
    113: [
      {
        numberInSurah: 1,
        number: 6226,
        text: "قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ",
        tafsir: "قل أيها الرسول: أعوذ وأعتصم برب الفلق وهو الصبح.",
        translation: "Say, \"I seek refuge in the Lord of daybreak"
      },
      {
        numberInSurah: 2,
        number: 6227,
        text: "مِن شَرِّ مَا خَلَقَ",
        tafsir: "من شر جميع المخلوقات وأذاها.",
        translation: "From the evil of that which He created"
      },
      {
        numberInSurah: 3,
        number: 6228,
        text: "وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ",
        tafsir: "ومن شر ليل شديد الظلمة إذا دخل وتغلغل وما فيه من الشرور.",
        translation: "And from the evil of darkness when it settles"
      },
      {
        numberInSurah: 4,
        number: 6229,
        text: "وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِى ٱلْعُقَدِ",
        tafsir: "ومن شر الساحرات اللاتي ينفخن فيما يعقدن من عقد بقصد السحر.",
        translation: "And from the evil of the blowers in knots"
      },
      {
        numberInSurah: 5,
        number: 6230,
        text: "وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ",
        tafsir: "ومن شر حاسد مبغض للناس على ما وهبهم الله من نعم إذا أظهر حسده.",
        translation: "And from the evil of an envier when he envies.\""
      }
    ],
    114: [
      {
        numberInSurah: 1,
        number: 6231,
        text: "قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ",
        tafsir: "قل أيها الرسول: أعوذ وأعتصم برب الناس القادر وحده على رد شر الوسواس.",
        translation: "Say, \"I seek refuge in the Lord of mankind,"
      },
      {
        numberInSurah: 2,
        number: 6232,
        text: "مَلِكِ ٱلنَّاسِ",
        tafsir: "ملك الناس المتصرف في كل شؤونهم، الغني عنهم.",
        translation: "The Sovereign of mankind."
      },
      {
        numberInSurah: 3,
        number: 6233,
        text: "إِلَٰهِ ٱلنَّاسِ",
        tafsir: "معبود الناس بحق لا معبود بحق سواه.",
        translation: "The God of mankind,"
      },
      {
        numberInSurah: 4,
        number: 6234,
        text: "مِن شَرِّ ٱلْوَسْوَاسِ ٱلْخَنَّاسِ",
        tafsir: "من أذى الشيطان الذي يوسوس عند الغفلة ويختفي عند ذكر الله.",
        translation: "From the evil of the retreating whisperer -"
      },
      {
        numberInSurah: 5,
        number: 6235,
        text: "ٱلَّذِى يُوَسْوِسُ فِى صُدُورِ ٱلنَّاسِ",
        tafsir: "الذي يبث الشر والشكوك في صدور الناس.",
        translation: "Who whispers [evil] into the breasts of mankind -"
      },
      {
        numberInSurah: 6,
        number: 6236,
        text: "مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ",
        tafsir: "من شياطين الجن والإنس.",
        translation: "From among the jinn and mankind.\""
      }
    ]
  };

  return {
    SURAHS,
    RECITERS,
    QUICK_SURAHS,
    JUZ_START,
    FALLBACK_SURAHS,
    TOTAL_AYAHS: globalOffset
  };
})();
