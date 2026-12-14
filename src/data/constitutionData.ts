export interface Article {
  number: number;
  title: string;
  section: string;
  chapter: string;
  seriesId: string;
  fullText: string;
}

export interface AchievementSeries {
  id: string;
  titleUz: string;
  romanNumeral?: string;
  iconType: 
    | 'trophy' 
    | 'rings' 
    | 'castle' 
    | 'alchemy' 
    | 'wings' 
    | 'windmill' 
    | 'scales' 
    | 'elemental' 
    | 'swords' 
    | 'bow';
  section: string;
  chapter: string;
  articleRange: [number, number];
  description: string;
}

export const CONSTITUTION_PREAMBLE = {
  title: "Muqaddima",
  subtitle: "2023-yil 30-aprel referendumi asosidagi yangi tahrir",
  text: `Biz, O‘zbekistonning yagona xalqi:

inson huquq va erkinliklariga, milliy va umuminsoniy qadriyatlarga, davlat suvereniteti prinsiplariga sodiqligimizni tantanali ravishda e’lon qilib,

demokratiya, erkinlik va tenglik, ijtimoiy adolat va birdamlik g‘oyalariga sadoqatimizni namoyon qilib,

inson, uning hayoti, erkinligi, sha’ni va qadr-qimmati oliy qadriyat hisoblanadigan insonparvar demokratik davlatni, ochiq va adolatli jamiyatni barpo etish borasida hozirgi va kelajak avlodlar oldidagi yuksak mas’uliyatimizni anglagan holda,

davlatchiligimiz rivojining uch ming yildan ziyod tarixiy tajribasiga, shuningdek jahon sivilizatsiyasiga beqiyos hissa qo‘shgan buyuk ajdodlarimizning ilmiy, madaniy va ma’naviy merosiga tayanib,

mamlakatimizning bebaho tabiiy boyliklarini ko‘paytirishga hamda hozirgi va kelajak avlodlar uchun asrab-avaylashga hamda atrof-muhit musaffoligini saqlashga astoydil ahd qilib,

xalqaro huquqning umum e’tirof etilgan prinsip va normalariga asoslangan holda,

O‘zbekistonning jahon hamjamiyati, eng avvalo, qo‘shni davlatlar bilan do‘stona munosabatlarini hamkorlik, o‘zaro qo‘llab-quvvatlash, tinchlik va totuvlik asosida mustahkamlash hamda rivojlantirishga intilib,

fuqarolarning munosib hayot kechirishini, millatlararo va konfessiyalararo totuvlikni, ko‘p millatli jonajon O‘zbekistonimizning farovonligini va gullab-yashnashini ta’minlashni maqsad qilgan holda,

ushbu Konstitutsiyani qabul qilamiz va e’lon qilamiz.`
};

export const ACHIEVEMENT_SERIES: AchievementSeries[] = [
  // 1-QATOR (7 ta karta)
  {
    id: 's-muqaddima',
    titleUz: 'Muqaddima',
    iconType: 'trophy',
    section: "Kirish qismi",
    chapter: "Muqaddima",
    articleRange: [1, 6],
    description: "Inson huquq va erkinliklariga, milliy va umuminsoniy qadriyatlarga, davlat suvereniteti prinsiplariga sodiqlik e’loni.",
  },
  {
    id: 's-suverenitet',
    titleUz: 'Davlat Suvereniteti',
    iconType: 'rings',
    section: "1-bo‘lim. Asosiy prinsiplar",
    chapter: "I bob. Davlat suvereniteti",
    articleRange: [1, 6],
    description: "O‘zbekiston — suveren, demokratik, huquqiy, ijtimoiy va dunyoviy davlat. Davlat tili, ramzlari va mustaqilligi.",
  },
  {
    id: 's-xalq-hokimiyati',
    titleUz: 'Xalq Hokimiyatchiligi',
    romanNumeral: 'I',
    iconType: 'castle',
    section: "1-bo‘lim. Asosiy prinsiplar",
    chapter: "II bob. Xalq hokimiyatchiligi",
    articleRange: [7, 14],
    description: "Xalq — davlat hokimiyatining birdan-bir manbaidir. Hokimiyatlar bo‘linishi, plyuralizm va referendum.",
  },
  {
    id: 's-qonun-ustunligi',
    titleUz: 'Qonun Ustunligi',
    romanNumeral: 'II',
    iconType: 'castle',
    section: "1-bo‘lim. Asosiy prinsiplar",
    chapter: "III bob. Konstitutsiya va qonunning ustunligi",
    articleRange: [15, 16],
    description: "Konstitutsiyaning oliy yuridik kuchi va to‘g‘ridan-to‘g‘ri amal qilishi. Qonunga zid hujjatlar qabul qilinmasligi.",
  },
  {
    id: 's-tashqi-siyosat',
    titleUz: 'Tashqi Siyosat',
    romanNumeral: 'III',
    iconType: 'castle',
    section: "1-bo‘lim. Asosiy prinsiplar",
    chapter: "IV bob. Tashqi siyosat",
    articleRange: [17, 18],
    description: "Suveren tenglik, kuch ishlatmaslik, chegaralar daxlsizligi va tinchliksevar tashqi siyosat tamoyillari.",
  },
  {
    id: 's-fuqarolik',
    titleUz: 'Umumiy Qoidalar & Fuqarolik',
    romanNumeral: 'IV',
    iconType: 'castle',
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari",
    chapter: "V-VI boblar. Umumiy qoidalar va fuqarolik",
    articleRange: [19, 24],
    description: "Barcha fuqarolar tengligi, yagona fuqarolik, fuqarolikdan mahrum etishning taqiqlanishi va chet eldagi vatandoshlar.",
  },
  {
    id: 's-shaxsiy-huquqlar',
    titleUz: 'Yashash Huquqi & Qadr-qimmat',
    romanNumeral: 'V',
    iconType: 'castle',
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari",
    chapter: "VII bob. Shaxsiy huquq va erkinliklar (1-qism)",
    articleRange: [25, 27],
    description: "Yashash huquqi, o‘lim jazosining taqiqlanishi, inson qadr-qimmati daxlsizligi va 48 soatlik sud kafolati.",
  },

  // 2-QATOR (7 ta karta)
  {
    id: 's-daxlsizlik',
    titleUz: 'Shaxsiy Daxlsizlik & Sud Kafolati',
    romanNumeral: 'VI',
    iconType: 'castle',
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari",
    chapter: "VII bob. Shaxsiy huquq va erkinliklar (2-qism)",
    articleRange: [28, 35],
    description: "Miranda qoidasi, aybsizlik prezumpsiyasi, yozishmalar siri, uy-joy daxlsizligi, erkin harakatlanish va so‘z erkinligi.",
  },
  {
    id: 's-siyosiy',
    titleUz: 'Siyosiy Huquqlar',
    romanNumeral: 'VII',
    iconType: 'castle',
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari",
    chapter: "VIII bob. Siyosiy huquqlar",
    articleRange: [36, 40],
    description: "Davlat ishlarini boshqarishda ishtirok etish, davlat xizmatiga kirish, tinch mitinglar va murojaat qilish huquqi.",
  },
  {
    id: 's-iqtisodiy',
    titleUz: 'Iqtisodiy, Mehnat & Mulk',
    iconType: 'alchemy',
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari",
    chapter: "IX bob. Iqtisodiy, ijtimoiy, madaniy huquqlar (1-qism)",
    articleRange: [41, 46],
    description: "Xususiy mulk huquqi, munosib mehnat sharoitlari, majburiy mehnat taqiqlari, dam olish va ijtimoiy ta’minot.",
  },
  {
    id: 's-ijtimoiy',
    titleUz: 'Uy-joy, Salomatlik & Ekologiya',
    iconType: 'wings',
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari",
    chapter: "IX bob. Iqtisodiy, ijtimoiy, madaniy huquqlar (2-qism)",
    articleRange: [47, 49],
    description: "Uy-joyga bo‘lgan huquq, kafolatlangan bepul tibbiy yordam, toza atrof-muhit va Orolbo‘yi ekotizimini tiklash.",
  },
  {
    id: 's-talim',
    titleUz: 'Ta’lim, Fan & Madaniyat',
    iconType: 'windmill',
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari",
    chapter: "IX bob. Iqtisodiy, ijtimoiy, madaniy huquqlar (3-qism)",
    articleRange: [50, 53],
    description: "Bepul umumiy o‘rta ta’lim, universitetlar akademik erkinligi, o‘qituvchi sha'nining himoyasi va intellektual ijod.",
  },
  {
    id: 's-kafolatlar',
    titleUz: 'Huquq va Erkinliklar Kafolatlari',
    iconType: 'scales',
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari",
    chapter: "X bob. Inson huquqlari kafolatlari",
    articleRange: [54, 58],
    description: "Sud orqali himoya, xalqaro organlarga murojaat, Ombudsman, davlat zararini qoplash va bepul advokat.",
  },
  {
    id: 's-burchlar',
    titleUz: 'Fuqarolarning Burchlari',
    romanNumeral: 'I',
    iconType: 'elemental',
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari",
    chapter: "XI bob. Fuqarolarning burchlari",
    articleRange: [59, 64],
    description: "Konstitutsiya va qonunlarga rioya etish, merosni asrash, tabiatni muhofaza qilish, soliqlar va Vatan himoyasi.",
  },

  // 3-QATOR (7 ta karta)
  {
    id: 's-jamiyat',
    titleUz: 'Jamiyat Iqtisodiyoti & OAV',
    romanNumeral: 'II',
    iconType: 'elemental',
    section: "3-bo‘lim. Jamiyat va shaxs",
    chapter: "XII-XIII boblar. Jamiyat iqtisodiyoti va institutlar",
    articleRange: [65, 75],
    description: "Mulk shakllari tengligi, halol raqobat, yer xususiy mulk bo‘lishi, jamoat birlashmalari va senzuraning taqiqlanishi.",
  },
  {
    id: 's-oila',
    titleUz: 'Oila, Bolalar, Yoshlar & OAV',
    iconType: 'bow',
    section: "3-bo‘lim. Jamiyat va shaxs",
    chapter: "XIV-XV boblar. Oila, yoshlar va OAV",
    articleRange: [76, 82],
    description: "Oila jamiyat asosiy bo‘g‘ini, ota-onalar mas’uliyati, yoshlar huquqlari va ommaviy axborot vositalari erkinligi.",
  },
  {
    id: 's-hududiy',
    titleUz: 'Hududiy Tuzilish: Qoraqalpog‘iston',
    romanNumeral: 'I',
    iconType: 'swords',
    section: "4-bo‘lim. Ma’muriy-hududiy va davlat tuzilishi",
    chapter: "XVI-XVII boblar. Hududiy tuzilish va Qoraqalpog‘iston",
    articleRange: [83, 90],
    description: "O‘zbekistonning bo‘linmas hududiy tuzilishi, Qoraqalpog‘iston Respublikasining suveren maqomi va Konstitutsiyasi.",
  },
  {
    id: 's-oliy-majlis',
    titleUz: 'Oliy Majlis & Qonunchilik',
    romanNumeral: 'II',
    iconType: 'swords',
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XVIII bob. Oliy Majlis",
    articleRange: [91, 104],
    description: "Qonunchilik palatasi (150 deputat) va Senat vakolatlari, Davlat byudjeti nazorati va qonun loyihalari qabul qilish.",
  },
  {
    id: 's-prezident',
    titleUz: 'O‘zbekiston Respublikasi Prezidenti',
    romanNumeral: 'III',
    iconType: 'swords',
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XIX bob. O‘zbekiston Respublikasi Prezidenti",
    articleRange: [105, 113],
    description: "Prezident — davlat boshlig‘i va Konstitutsiya kafili, 7 yillik vakolat, Qurolli Kuchlar Oliy Bosh Qo‘mondoni.",
  },
  {
    id: 's-hukumat',
    titleUz: 'Vazirlar Mahkamasi & Mahalliy Hokimiyat',
    romanNumeral: 'IV',
    iconType: 'swords',
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XX-XXII boblar. Hukumat, hokimliklar va saylovlar",
    articleRange: [114, 129],
    description: "Vazirlar Mahkamasi va Bosh vazir hisobdorligi, hokimlar va kengashlar ajratilishi, mahalla va saylov tizimi.",
  },
  {
    id: 's-sud-ozgartirish',
    titleUz: 'Sud, Prokuratura & O‘zgartirish Tartibi',
    romanNumeral: 'V',
    iconType: 'swords',
    section: "5-6-bo‘limlar. Sud va o‘zgartirish tartibi",
    chapter: "XXIII-XXVII boblar & 6-bo‘lim",
    articleRange: [130, 155],
    description: "Sudlar mustaqilligi, Konstitutsiyaviy sud, Advokatura, Prokuratura, moliya, xavfsizlik va 1-moddaning o‘zgarmasligi.",
  },
];

// Matnlar O‘zbekiston Respublikasi Konstitutsiyasining rasmiy matnidan (2023-yil 30-aprel referendumi tahriri) olingan.
export const CONSTITUTION_ARTICLES: Article[] = [
  {
    number: 1,
    title: "Davlat tuzilishi va nomi",
    section: "1-bo‘lim. Asosiy prinsiplar",
    chapter: "I bob. Davlat suvereniteti",
    seriesId: "s-suverenitet",
    fullText: "O‘zbekiston — boshqaruvning respublika shakliga ega bo‘lgan suveren, demokratik, huquqiy, ijtimoiy va dunyoviy davlat.\nDavlatning «O‘zbekiston Respublikasi» va «O‘zbekiston» degan nomlari bir ma’noni anglatadi."
  },
  {
    number: 2,
    title: "Davlatning xalq oldidagi mas’uliyati",
    section: "1-bo‘lim. Asosiy prinsiplar",
    chapter: "I bob. Davlat suvereniteti",
    seriesId: "s-suverenitet",
    fullText: "Davlat xalq irodasini ifoda etib, uning manfaatlariga xizmat qiladi. Davlat organlari va mansabdor shaxslar jamiyat va fuqarolar oldida mas’uldirlar."
  },
  {
    number: 3,
    title: "Davlat chegarasi va hududiy yaxlitlik",
    section: "1-bo‘lim. Asosiy prinsiplar",
    chapter: "I bob. Davlat suvereniteti",
    seriesId: "s-suverenitet",
    fullText: "O‘zbekiston Respublikasi o‘zining milliy-davlat va ma’muriy-hududiy tuzilishini, davlat hokimiyati organlarining tizimini belgilaydi, ichki va tashqi siyosatini amalga oshiradi.\nO‘zbekistonning davlat chegarasi va hududi daxlsiz va bo‘linmasdir."
  },
  {
    number: 4,
    title: "Davlat tili",
    section: "1-bo‘lim. Asosiy prinsiplar",
    chapter: "I bob. Davlat suvereniteti",
    seriesId: "s-suverenitet",
    fullText: "O‘zbekiston Respublikasining davlat tili o‘zbek tilidir.\nO‘zbekiston Respublikasi o‘z hududida istiqomat qiluvchi millat va elatlarning tillari, urf-odatlari va an’analari hurmat qilinishini ta’minlaydi, ularning rivojlanishi uchun sharoit yaratadi."
  },
  {
    number: 5,
    title: "Davlat ramzlari",
    section: "1-bo‘lim. Asosiy prinsiplar",
    chapter: "I bob. Davlat suvereniteti",
    seriesId: "s-suverenitet",
    fullText: "O‘zbekiston Respublikasi qonun bilan tasdiqlanadigan o‘z davlat ramzlari — bayrog‘i, gerbi va madhiyasiga ega.\nDavlat ramzlari davlat himoyasidadir."
  },
  {
    number: 6,
    title: "Poytaxt",
    section: "1-bo‘lim. Asosiy prinsiplar",
    chapter: "I bob. Davlat suvereniteti",
    seriesId: "s-suverenitet",
    fullText: "O‘zbekiston Respublikasining poytaxti — Toshkent shahri."
  },
  {
    number: 7,
    title: "Xalq — davlat hokimiyatining manbai",
    section: "1-bo‘lim. Asosiy prinsiplar",
    chapter: "II bob. Xalq hokimiyatchiligi",
    seriesId: "s-xalq-hokimiyati",
    fullText: "Xalq davlat hokimiyatining birdan-bir manbaidir.\nO‘zbekiston Respublikasida davlat hokimiyati xalq manfaatlarini ko‘zlab va O‘zbekiston Respublikasi Konstitutsiyasi hamda uning asosida qabul qilingan qonunlar vakolat bergan organlar tomonidangina amalga oshiriladi.\nKonstitutsiyada nazarda tutilmagan tartibda davlat hokimiyati vakolatlarini o‘zlashtirish, hokimiyat organlari faoliyatini to‘xtatib qo‘yish yoki tugatish, hokimiyatning yangi va muvoziy tarkiblarini tuzish Konstitutsiyaga xilof hisoblanadi va qonunga binoan javobgarlikka tortishga asos bo‘ladi."
  },
  {
    number: 8,
    title: "O‘zbekiston xalqi",
    section: "1-bo‘lim. Asosiy prinsiplar",
    chapter: "II bob. Xalq hokimiyatchiligi",
    seriesId: "s-xalq-hokimiyati",
    fullText: "O‘zbekiston xalqini millatidan qat’i nazar, O‘zbekiston Respublikasining fuqarolari tashkil etadi."
  },
  {
    number: 9,
    title: "Referendum",
    section: "1-bo‘lim. Asosiy prinsiplar",
    chapter: "II bob. Xalq hokimiyatchiligi",
    seriesId: "s-xalq-hokimiyati",
    fullText: "Jamiyat va davlat hayotining eng muhim masalalari xalq muhokamasiga taqdim etiladi, umumxalq ovoziga — referendumga qo‘yiladi.\nO‘zbekiston Respublikasida referendum o‘tkazish tartibi qonun bilan belgilanadi."
  },
  {
    number: 10,
    title: "Xalq nomidan ish yuritish",
    section: "1-bo‘lim. Asosiy prinsiplar",
    chapter: "II bob. Xalq hokimiyatchiligi",
    seriesId: "s-xalq-hokimiyati",
    fullText: "O‘zbekiston xalqi nomidan faqat u saylagan O‘zbekiston Respublikasi Oliy Majlisi va Prezidenti ish olib borishi mumkin.\nJamiyatning biron-bir qismi, siyosiy partiya, jamoat birlashmasi, ijtimoiy harakat yoki alohida shaxs O‘zbekiston xalqi nomidan ish olib borishga haqli emas."
  },
  {
    number: 11,
    title: "Hokimiyatlarning bo‘linishi",
    section: "1-bo‘lim. Asosiy prinsiplar",
    chapter: "II bob. Xalq hokimiyatchiligi",
    seriesId: "s-xalq-hokimiyati",
    fullText: "O‘zbekiston Respublikasi davlat hokimiyatining tizimi — hokimiyatning qonun chiqaruvchi, ijro etuvchi va sud hokimiyatiga bo‘linishi prinsipiga asoslanadi."
  },
  {
    number: 12,
    title: "Ijtimoiy hayotning xilma-xilligi",
    section: "1-bo‘lim. Asosiy prinsiplar",
    chapter: "II bob. Xalq hokimiyatchiligi",
    seriesId: "s-xalq-hokimiyati",
    fullText: "O‘zbekiston Respublikasida ijtimoiy hayot siyosiy institutlar, mafkuralar va fikrlarning xilma-xilligi asosida rivojlanadi.\nHech qaysi mafkura davlat mafkurasi sifatida o‘rnatilishi mumkin emas."
  },
  {
    number: 13,
    title: "Demokratiya prinsiplari",
    section: "1-bo‘lim. Asosiy prinsiplar",
    chapter: "II bob. Xalq hokimiyatchiligi",
    seriesId: "s-xalq-hokimiyati",
    fullText: "O‘zbekiston Respublikasida demokratiya umuminsoniy prinsiplarga asoslanadi, ularga ko‘ra inson, uning hayoti, erkinligi, sha’ni, qadr-qimmati va boshqa ajralmas huquqlari oliy qadriyat hisoblanadi.\nDemokratik huquq va erkinliklar Konstitutsiya va qonunlar bilan himoya qilinadi."
  },
  {
    number: 14,
    title: "Davlat faoliyatining prinsiplari",
    section: "1-bo‘lim. Asosiy prinsiplar",
    chapter: "II bob. Xalq hokimiyatchiligi",
    seriesId: "s-xalq-hokimiyati",
    fullText: "Davlat o‘z faoliyatini inson farovonligini va jamiyatning barqaror rivojlanishini ta’minlash maqsadida qonuniylik, ijtimoiy adolat va birdamlik prinsiplari asosida amalga oshiradi."
  },
  {
    number: 15,
    title: "Konstitutsiya va qonunlarning ustunligi",
    section: "1-bo‘lim. Asosiy prinsiplar",
    chapter: "III bob. Konstitutsiya va qonunning ustunligi",
    seriesId: "s-qonun-ustunligi",
    fullText: "O‘zbekiston Respublikasida O‘zbekiston Respublikasi Konstitutsiyasi va qonunlarining ustunligi so‘zsiz tan olinadi.\nO‘zbekiston Respublikasi Konstitutsiyasi mamlakatning butun hududida oliy yuridik kuchga ega, to‘g‘ridan-to‘g‘ri amal qiladi va yagona huquqiy makonning asosini tashkil etadi.\nO‘zbekiston Respublikasining xalqaro shartnomalari xalqaro huquqning umume’tirof etilgan prinsip va normalari bilan bir qatorda O‘zbekiston Respublikasi huquqiy tizimining tarkibiy qismidir.\nAgar O‘zbekiston Respublikasining xalqaro shartnomasida O‘zbekiston Respublikasining qonunida nazarda tutilganidan boshqacha qoidalar belgilangan bo‘lsa, O‘zbekiston Respublikasining xalqaro shartnomasi qoidalari qo‘llaniladi.\nDavlat va uning organlari, boshqa tashkilotlar, mansabdor shaxslar, fuqarolik jamiyati institutlari hamda fuqarolar Konstitutsiya va qonunlarga muvofiq ish yuritadilar."
  },
  {
    number: 16,
    title: "Konstitutsiya qoidalarini talqin etish",
    section: "1-bo‘lim. Asosiy prinsiplar",
    chapter: "III bob. Konstitutsiya va qonunning ustunligi",
    seriesId: "s-qonun-ustunligi",
    fullText: "Ushbu Konstitutsiyaning birorta qoidasi O‘zbekiston Respublikasining huquq va manfaatlariga, ushbu Konstitutsiyaning birinchi bo‘limida nazarda tutilgan asosiy prinsip va normalarga zarar yetkazadigan tarzda talqin etilishi mumkin emas.\nO‘zbekiston Respublikasining qonunlari va boshqa normativ-huquqiy hujjatlari O‘zbekiston Respublikasining Konstitutsiyasi asosida va uni ijro etish yuzasidan qabul qilinadi. Birorta qonun yoki boshqa normativ-huquqiy hujjat Konstitutsiyaning prinsip va normalariga zid bo‘lishi mumkin emas."
  },
  {
    number: 17,
    title: "Xalqaro munosabatlarning sub’ekti",
    section: "1-bo‘lim. Asosiy prinsiplar",
    chapter: "IV bob. Tashqi siyosat",
    seriesId: "s-tashqi-siyosat",
    fullText: "O‘zbekiston Respublikasi xalqaro munosabatlarning to‘la huquqli sub’ektidir.\nO‘zbekistonning tashqi siyosati davlatlarning suveren tengligi, kuch ishlatmaslik yoki kuch bilan tahdid qilmaslik, chegaralarning buzilmasligi, davlatlarning hududiy yaxlitligi, nizolarni tinch yo‘l bilan hal etish, boshqa davlatlarning ichki ishlariga aralashmaslik prinsiplariga hamda xalqaro huquqning umume’tirof etilgan boshqa prinsip va normalariga asoslanadi."
  },
  {
    number: 18,
    title: "Xalqaro hamkorlik",
    section: "1-bo‘lim. Asosiy prinsiplar",
    chapter: "IV bob. Tashqi siyosat",
    seriesId: "s-tashqi-siyosat",
    fullText: "O‘zbekiston Respublikasi davlatlar va xalqaro tashkilotlar bilan ikki va ko‘p tomonlama munosabatlarni har taraflama rivojlantirishga qaratilgan tinchliksevar tashqi siyosatni amalga oshiradi.\nO‘zbekiston Respublikasi davlatning, xalqning oliy manfaatlaridan, uning farovonligi va xavfsizligidan kelib chiqqan holda ittifoqlar tuzishi, hamdo‘stliklarga va boshqa davlatlararo tuzilmalarga kirishi hamda ulardan chiqishi mumkin."
  },
  {
    number: 19,
    title: "Inson huquqlari va xalqaro huquq",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "V bob. Umumiy qoidalar",
    seriesId: "s-fuqarolik",
    fullText: "O‘zbekiston Respublikasida insonning huquq va erkinliklari xalqaro huquqning umume’tirof etilgan normalariga binoan hamda ushbu Konstitutsiyaga muvofiq e’tirof etiladi va kafolatlanadi. Inson huquq va erkinliklari har kimga tug‘ilganidan boshlab tegishli bo‘ladi.\nO‘zbekiston Respublikasida barcha fuqarolar bir xil huquq va erkinliklarga ega bo‘lib, jinsi, irqi, millati, tili, dini, e’tiqodi, ijtimoiy kelib chiqishi, ijtimoiy mavqeidan qat’i nazar, qonun oldida tengdirlar.\nImtiyozlar faqat qonunga muvofiq belgilanadi va ijtimoiy adolat prinsiplariga mos bo‘lishi shart."
  },
  {
    number: 20,
    title: "Davlat va fuqaroning o‘zaro huquq va majburiyatlari",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "V bob. Umumiy qoidalar",
    seriesId: "s-fuqarolik",
    fullText: "O‘zbekiston Respublikasi fuqarosi va davlat bir-biriga nisbatan o‘zaro huquq va majburiyatlar bilan bog‘liqdir.\nInsonning Konstitutsiya va qonunlarda mustahkamlab qo‘yilgan huquq va erkinliklari daxlsizdir hamda ulardan sud qarorisiz mahrum etishga yoki ularni cheklab qo‘yishga hech kim haqli emas.\nInsonning huquq va erkinliklari bevosita amal qiladi. Insonning huquq va erkinliklari qonunlarning, davlat organlari, fuqarolarning o‘zini o‘zi boshqarish organlari, ularning mansabdor shaxslari faoliyatining mohiyati va mazmunini belgilaydi.\nDavlat organlari tomonidan insonga nisbatan qo‘llaniladigan huquqiy ta’sir choralari mutanosiblik prinsipiga asoslanishi va qonunlarda nazarda tutilgan maqsadlarga erishish uchun yetarli bo‘lishi kerak.\nInson bilan davlat organlarining o‘zaro munosabatlarida yuzaga keladigan qonunchilikdagi barcha ziddiyatlar va noaniqliklar inson foydasiga talqin etiladi."
  },
  {
    number: 21,
    title: "Shaxsni erkin kamol toptirish va huquqlarni cheklash",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "V bob. Umumiy qoidalar",
    seriesId: "s-fuqarolik",
    fullText: "Har bir inson o‘z shaxsini erkin kamol toptirish huquqiga ega. Hech kimga uning roziligisiz qonunchilikda belgilanmagan majburiyat yuklatilishi mumkin emas.\nInson o‘z huquq va erkinliklarini amalga oshirishda boshqa shaxslarning, jamiyat hamda davlatning huquqlari, erkinliklari va qonuniy manfaatlariga putur yetkazmasligi shart.\nInsonning huquq va erkinliklari faqat qonunga muvofiq va faqat konstitutsiyaviy tuzumni, aholining sog‘lig‘ini, ijtimoiy axloqni, boshqa shaxslarning huquq va erkinliklarini himoya qilish, jamoat xavfsizligini hamda jamoat tartibini ta’minlash maqsadida zarur bo‘lgan doirada cheklanishi mumkin."
  },
  {
    number: 22,
    title: "Yagona fuqarolik",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "VI bob. Fuqarolik",
    seriesId: "s-fuqarolik",
    fullText: "O‘zbekiston Respublikasining butun hududida yagona fuqarolik o‘rnatiladi.\nO‘zbekiston Respublikasining fuqaroligi, unga qanday asoslarda ega bo‘lganlikdan qat’i nazar, hamma uchun tengdir.\nQoraqalpog‘iston Respublikasining fuqarosi ayni vaqtda O‘zbekiston Respublikasining fuqarosi hisoblanadi.\nFuqarolikka ega bo‘lish va uni yo‘qotish asoslari hamda tartibi qonun bilan belgilanadi."
  },
  {
    number: 23,
    title: "Fuqarolarni himoya qilish va ularga homiylik",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "VI bob. Fuqarolik",
    seriesId: "s-fuqarolik",
    fullText: "O‘zbekiston Respublikasi o‘z hududida ham, uning tashqarisida ham o‘z fuqarolarini himoya qilish va ularga homiylik ko‘rsatishni kafolatlaydi.\nO‘zbekiston Respublikasi fuqarosi O‘zbekistondan tashqariga majburiy chiqarib yuborilishi yoki boshqa davlatga berib yuborilishi mumkin emas.\nDavlat xorijda yashayotgan vatandoshlar bilan aloqalarni saqlab qolish hamda rivojlantirish to‘g‘risida xalqaro huquq normalariga muvofiq g‘amxo‘rlik qiladi."
  },
  {
    number: 24,
    title: "Chet el fuqarolari va fuqaroligi bo‘lmagan shaxslar",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "VI bob. Fuqarolik",
    seriesId: "s-fuqarolik",
    fullText: "O‘zbekiston Respublikasi hududidagi chet el fuqarolarining va fuqaroligi bo‘lmagan shaxslarning huquq va erkinliklari xalqaro huquq normalariga muvofiq ta’minlanadi. Ular O‘zbekiston Respublikasining Konstitutsiyasi, qonunlari va xalqaro shartnomalari bilan belgilangan burchlarni ado etadilar."
  },
  {
    number: 25,
    title: "Yashash huquqi",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "VII bob. Shaxsiy huquq va erkinliklar",
    seriesId: "s-shaxsiy-huquqlar",
    fullText: "Yashash huquqi har bir insonning ajralmas huquqidir va u qonun bilan muhofaza qilinadi. Inson hayotiga suiqasd qilish eng og‘ir jinoyatdir.\nO‘zbekiston Respublikasida o‘lim jazosi taqiqlanadi."
  },
  {
    number: 26,
    title: "Inson sha’ni va qadr-qimmati",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "VII bob. Shaxsiy huquq va erkinliklar",
    seriesId: "s-shaxsiy-huquqlar",
    fullText: "Insonning sha’ni va qadr-qimmati daxlsizdir. Hech narsa ularni kamsitish uchun asos bo‘lishi mumkin emas.\nHech kim qiynoqqa solinishi, zo‘ravonlikka, boshqa shafqatsiz, g‘ayriinsoniy yoki inson qadr-qimmatini kamsituvchi muomalaga yoxud jazoga duchor etilishi mumkin emas.\nHech kimda uning roziligisiz tibbiy va ilmiy tajribalar o‘tkazilishi mumkin emas."
  },
  {
    number: 27,
    title: "Erkinlik va shaxsiy daxlsizlik",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "VII bob. Shaxsiy huquq va erkinliklar",
    seriesId: "s-shaxsiy-huquqlar",
    fullText: "Har kim erkinlik va shaxsiy daxlsizlik huquqiga ega.\nHech kim qonunga asoslanmagan holda hibsga olinishi, ushlab turilishi, qamoqqa olinishi, qamoqda saqlanishi yoki uning ozodligi boshqacha tarzda cheklanishi mumkin emas.\nHibsga olishga, qamoqqa olishga va qamoqda saqlashga faqat sudning qaroriga ko‘ra yo‘l qo‘yiladi. Shaxs sudning qarorisiz qirq sakkiz soatdan ortiq muddat ushlab turilishi mumkin emas.\nShaxsni ushlash chog‘ida unga tushunarli tilda uning huquqlari va ushlab turilishi asoslari tushuntirilishi shart."
  },
  {
    number: 28,
    title: "Aybsizlik prezumpsiyasi",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "VII bob. Shaxsiy huquq va erkinliklar",
    seriesId: "s-daxlsizlik",
    fullText: "Jinoyat sodir etganlikda ayblanayotgan shaxs uning aybi qonunda nazarda tutilgan tartibda oshkora sud muhokamasi yo‘li bilan isbotlanmaguncha va sudning qonuniy kuchga kirgan hukmi bilan aniqlanmaguncha aybsiz deb hisoblanadi. Ayblanuvchiga o‘zini himoya qilish uchun barcha imkoniyatlar ta’minlanadi.\nAybdorlikka oid barcha shubhalar, agar ularni bartaraf etish imkoniyatlari tugagan bo‘lsa, gumon qilinuvchining, ayblanuvchining, sudlanuvchining yoki mahkumning foydasiga hal qilinishi kerak.\nGumon qilinuvchi, ayblanuvchi yoki sudlanuvchi o‘zining aybsizligini isbotlashi shart emas va istalgan vaqtda sukut saqlash huquqidan foydalanishi mumkin.\nHech kim o‘ziga va yaqin qarindoshlariga qarshi guvohlik berishga majbur emas.\nAgar shaxsning o‘z aybini tan olganligi unga qarshi yagona dalil bo‘lsa, u aybdor deb topilishi yoki jazoga tortilishi mumkin emas.\nOzodlikdan mahrum etilgan shaxslar o‘ziga nisbatan insoniy muomalada bo‘linishi hamda inson shaxsiga xos bo‘lgan sha’ni va qadr-qimmati hurmat qilinishi huquqiga ega.\nShaxsning sudlanganligi va bundan kelib chiqadigan huquqiy oqibatlar uning qarindoshlari huquqlarini cheklash uchun asos bo‘lishi mumkin emas."
  },
  {
    number: 29,
    title: "Yuridik yordam olish huquqi",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "VII bob. Shaxsiy huquq va erkinliklar",
    seriesId: "s-daxlsizlik",
    fullText: "Har kimga malakali yuridik yordam olish huquqi kafolatlanadi. Qonunda nazarda tutilgan hollarda yuridik yordam davlat hisobidan ko‘rsatiladi.\nHar bir shaxs jinoyat protsessining har qanday bosqichida, shaxs ushlanganida esa uning harakatlanish erkinligi huquqi amalda cheklangan paytdan e’tiboran o‘z tanloviga ko‘ra advokat yordamidan foydalanish huquqiga ega.\nGumon qilinuvchi, ayblanuvchi yoki sudlanuvchi ayblovning mohiyati va asoslari to‘g‘risida xabardor qilinish, unga qarshi yoki uning foydasiga guvohlik berayotgan shaxslarning so‘roq qilinishini talab etish, tarjimon yordamidan foydalanish huquqiga ega.\nQonunni buzgan holda olingan dalillardan odil sudlovni amalga oshirish chog‘ida foydalanishga yo‘l qo‘yilmaydi.\nJinoyat uchun hukm qilingan har kim qonunda belgilangan tartibda hukmning yuqori turuvchi sud tomonidan qayta ko‘rib chiqilishi huquqiga, shuningdek afv etish yoki jazoni yengillashtirish to‘g‘risida iltimos qilish huquqiga ega.\nHuquqbuzarliklardan jabrlanganlarning huquqlari qonun bilan muhofaza qilinadi. Davlat jabrlanganlarga himoyalanishni va odil sudlovdan foydalanishni ta’minlaydi, ularga yetkazilgan zararning o‘rni qoplanishi uchun shart-sharoitlar yaratadi."
  },
  {
    number: 30,
    title: "Qonun asosida jazolash va takroran hukm qilish taqiqi",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "VII bob. Shaxsiy huquq va erkinliklar",
    seriesId: "s-daxlsizlik",
    fullText: "Hech kim rasmiy e’lon qilinmagan qonun asosida hukm qilinishi, jazoga tortilishi, mol-mulkidan yoki biron-bir huquqidan mahrum etilishi mumkin emas.\nHech kim ayni bir jinoyat uchun takroran hukm qilinishi mumkin emas."
  },
  {
    number: 31,
    title: "Shaxsiy hayot va uy-joyning daxlsizligi",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "VII bob. Shaxsiy huquq va erkinliklar",
    seriesId: "s-daxlsizlik",
    fullText: "Har bir inson shaxsiy hayotining daxlsizligi, shaxsiy va oilaviy sirga ega bo‘lish, o‘z sha’ni va qadr-qimmatini himoya qilish huquqiga ega.\nHar kim yozishmalari, telefon orqali so‘zlashuvlari, pochta, elektron va boshqa xabarlari sir saqlanishi huquqiga ega. Ushbu huquqning cheklanishiga faqat qonunga muvofiq va sudning qaroriga asosan yo‘l qo‘yiladi.\nHar kim o‘z shaxsiga doir ma’lumotlarning himoya qilinishi huquqiga, shuningdek noto‘g‘ri ma’lumotlarning tuzatilishini, o‘zi to‘g‘risida qonunga xilof yo‘l bilan to‘plangan yoki huquqiy asoslarga ega bo‘lmay qolgan ma’lumotlarning yo‘q qilinishini talab qilish huquqiga ega.\nHar kim uy-joy daxlsizligi huquqiga ega.\nHech kim uy-joyga unda yashovchi shaxslarning xohishiga qarshi kirishi mumkin emas. Uy-joyga kirishga, shuningdek unda olib qo‘yishni va ko‘zdan kechirishni o‘tkazishga faqat qonunda nazarda tutilgan hollarda va tartibda yo‘l qo‘yiladi. Uy-joyda tintuv o‘tkazishga faqat qonunga muvofiq va sudning qaroriga asosan yo‘l qo‘yiladi."
  },
  {
    number: 32,
    title: "Erkin harakatlanish huquqi",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "VII bob. Shaxsiy huquq va erkinliklar",
    seriesId: "s-daxlsizlik",
    fullText: "Qonuniy asoslarda O‘zbekiston Respublikasi hududida bo‘lib turgan har kim mamlakat bo‘ylab erkin harakatlanish, turar va yashash joyini tanlash huquqiga ega, bundan qonunda belgilangan cheklovlar mustasno.\nHar kim O‘zbekistondan tashqariga erkin chiqish huquqiga ega, bundan qonunda belgilangan cheklovlar mustasno. O‘zbekiston Respublikasi fuqarosi O‘zbekistonga to‘sqinliksiz qaytish huquqiga ega."
  },
  {
    number: 33,
    title: "Fikrlash, so‘z va e’tiqod erkinligi",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "VII bob. Shaxsiy huquq va erkinliklar",
    seriesId: "s-daxlsizlik",
    fullText: "Har kim fikrlash, so‘z va e’tiqod erkinligi huquqiga ega.\nHar kim istalgan axborotni izlash, olish va tarqatish huquqiga ega.\nDavlat Internet jahon axborot tarmog‘idan foydalanishni ta’minlash uchun shart-sharoitlar yaratadi.\nAxborotni izlash, olish va tarqatishga bo‘lgan huquqni cheklashga faqat qonunga muvofiq hamda faqat konstitutsiyaviy tuzumni, aholining sog‘lig‘ini, ijtimoiy axloqni, boshqa shaxslarning huquq va erkinliklarini himoya qilish, jamoat xavfsizligini hamda jamoat tartibini ta’minlash, shuningdek davlat sirlari yoki qonun bilan qo‘riqlanadigan boshqa sir oshkor etilishining oldini olish maqsadida zarur bo‘lgan doirada yo‘l qo‘yiladi."
  },
  {
    number: 34,
    title: "Axborot olish huquqi",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "VII bob. Shaxsiy huquq va erkinliklar",
    seriesId: "s-daxlsizlik",
    fullText: "Davlat organlari va tashkilotlari, fuqarolarning o‘zini o‘zi boshqarish organlari, ularning mansabdor shaxslari har kimga o‘z huquqlari hamda qonuniy manfaatlariga daxldor bo‘lgan hujjatlar, qarorlar va boshqa materiallar bilan tanishish imkoniyatini ta’minlashi shart."
  },
  {
    number: 35,
    title: "Vijdon erkinligi",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "VII bob. Shaxsiy huquq va erkinliklar",
    seriesId: "s-daxlsizlik",
    fullText: "Hamma uchun vijdon erkinligi kafolatlanadi. Har kim xohlagan dinga e’tiqod qilish yoki hech qaysi dinga e’tiqod qilmaslik huquqiga ega. Diniy qarashlarni majburan singdirishga yo‘l qo‘yilmaydi."
  },
  {
    number: 36,
    title: "Davlat ishlarini boshqarishda ishtirok etish",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "VIII bob. Siyosiy huquqlar",
    seriesId: "s-siyosiy",
    fullText: "O‘zbekiston Respublikasining fuqarolari jamiyat va davlat ishlarini boshqarishda bevosita hamda o‘z vakillari orqali ishtirok etish huquqiga ega. Bunday ishtirok etish o‘zini o‘zi boshqarish, referendumlar o‘tkazish va davlat organlarini demokratik tarzda shakllantirish, shuningdek davlat organlarining faoliyati ustidan jamoatchilik nazorati vositasida amalga oshiriladi.\nDavlat organlarining faoliyati ustidan jamoatchilik nazoratini amalga oshirish tartibi qonun bilan belgilanadi."
  },
  {
    number: 37,
    title: "Davlat xizmatiga kirish huquqi",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "VIII bob. Siyosiy huquqlar",
    seriesId: "s-siyosiy",
    fullText: "O‘zbekiston Respublikasining fuqarolari davlat xizmatiga kirishda teng huquqqa egadirlar.\nDavlat xizmatini o‘tash bilan bog‘liq cheklovlar qonun bilan belgilanadi."
  },
  {
    number: 38,
    title: "Mitinglar, yig‘ilishlar va namoyishlar",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "VIII bob. Siyosiy huquqlar",
    seriesId: "s-siyosiy",
    fullText: "Fuqarolar o‘z ijtimoiy faolliklarini O‘zbekiston Respublikasi qonunlariga muvofiq mitinglar, yig‘ilishlar va namoyishlar shaklida amalga oshirish huquqiga ega. Hokimiyat organlari faqat xavfsizlik nuqtai nazaridangina bunday tadbirlar o‘tkazilishini to‘xtatish yoki taqiqlash huquqiga ega."
  },
  {
    number: 39,
    title: "Jamoat birlashmalariga uyushish huquqi",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "VIII bob. Siyosiy huquqlar",
    seriesId: "s-siyosiy",
    fullText: "O‘zbekiston Respublikasi fuqarolari kasaba uyushmalariga, siyosiy partiyalarga va boshqa jamoat birlashmalariga uyushish, ommaviy harakatlarda ishtirok etish huquqiga egadirlar.\nSiyosiy partiyalarda, jamoat birlashmalarida, ommaviy harakatlarda, shuningdek davlat hokimiyati vakillik organlarida ozchilikni tashkil etuvchi muxolifatchi shaxslarning huquqlari, erkinliklari va qadr-qimmatini hech kim kamsitishi mumkin emas."
  },
  {
    number: 40,
    title: "Murojaat qilish huquqi",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "VIII bob. Siyosiy huquqlar",
    seriesId: "s-siyosiy",
    fullText: "Har kim bevosita o‘zi va boshqalar bilan birgalikda davlat organlariga hamda tashkilotlariga, fuqarolarning o‘zini o‘zi boshqarish organlariga, mansabdor shaxslarga yoki xalq vakillariga arizalar, takliflar va shikoyatlar bilan murojaat qilish huquqiga ega.\nArizalar, takliflar va shikoyatlar qonunda belgilangan tartibda va muddatlarda ko‘rib chiqilishi shart."
  },
  {
    number: 41,
    title: "Mulkdor bo‘lish huquqi",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "IX bob. Iqtisodiy, ijtimoiy, madaniy va ekologik huquqlar",
    seriesId: "s-iqtisodiy",
    fullText: "Har bir shaxs mulkdor bo‘lishga haqli.\nBank operatsiyalarining, omonatlarning va hisobvaraqlarning sir tutilishi, shuningdek meros huquqi qonun bilan kafolatlanadi."
  },
  {
    number: 42,
    title: "Mehnat qilish huquqi",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "IX bob. Iqtisodiy, ijtimoiy, madaniy va ekologik huquqlar",
    seriesId: "s-iqtisodiy",
    fullText: "Har kim munosib mehnat qilish, kasb va faoliyat turini erkin tanlash, xavfsizlik va gigiyena talablariga javob beradigan qulay mehnat sharoitlarida ishlash, mehnati uchun hech qanday kamsitishlarsiz hamda mehnatga haq to‘lashning belgilangan eng kam miqdoridan kam bo‘lmagan tarzda adolatli haq olish, shuningdek ishsizlikdan qonunda belgilangan tartibda himoyalanish huquqiga ega.\nMehnatga haq to‘lashning eng kam miqdori insonning munosib turmush darajasini ta’minlash zarurati hisobga olingan holda belgilanadi.\nHomiladorligi yoki bolasi borligi sababli ayollarni ishga qabul qilishni rad etish, ishdan bo‘shatish va ularning ish haqini kamaytirish taqiqlanadi."
  },
  {
    number: 43,
    title: "Bandlik va kambag‘allikni qisqartirish",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "IX bob. Iqtisodiy, ijtimoiy, madaniy va ekologik huquqlar",
    seriesId: "s-iqtisodiy",
    fullText: "Davlat fuqarolarning bandligini ta’minlash, ularni ishsizlikdan himoya qilish, shuningdek kambag‘allikni qisqartirish choralarini ko‘radi.\nDavlat fuqarolarning kasbiy tayyorgarligini va qayta tayyorlanishini tashkil etadi hamda rag‘batlantiradi."
  },
  {
    number: 44,
    title: "Majburiy mehnatning taqiqlanishi",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "IX bob. Iqtisodiy, ijtimoiy, madaniy va ekologik huquqlar",
    seriesId: "s-iqtisodiy",
    fullText: "Sud qarori bilan tayinlangan jazoni ijro etish tartibidan yoxud qonunda nazarda tutilgan boshqa hollardan tashqari majburiy mehnat taqiqlanadi.\nBolalar mehnatining bolaning sog‘lig‘iga, xavfsizligiga, axloqiga, aqliy va jismoniy rivojlanishiga xavf soluvchi, shu jumladan uning ta’lim olishiga to‘sqinlik qiluvchi har qanday shakllari taqiqlanadi."
  },
  {
    number: 45,
    title: "Dam olish huquqi",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "IX bob. Iqtisodiy, ijtimoiy, madaniy va ekologik huquqlar",
    seriesId: "s-iqtisodiy",
    fullText: "Har kim dam olish huquqiga ega.\nYollanib ishlovchilarga dam olish huquqi ish vaqtining davomiyligini, dam olish va ishlanmaydigan bayram kunlarini, haq to‘lanadigan har yilgi mehnat ta’tilini belgilash orqali ta’minlanadi."
  },
  {
    number: 46,
    title: "Ijtimoiy ta’minot huquqi",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "IX bob. Iqtisodiy, ijtimoiy, madaniy va ekologik huquqlar",
    seriesId: "s-iqtisodiy",
    fullText: "Har kim qariganda, mehnat qobiliyatini yo‘qotganda, ishsizlikda, shuningdek boquvchisini yo‘qotganda va qonunda nazarda tutilgan boshqa hollarda ijtimoiy ta’minot huquqiga ega.\nQonunda belgilangan pensiyalar, nafaqalar va boshqa turdagi ijtimoiy yordamning miqdorlari rasman belgilangan eng kam iste’mol xarajatlaridan oz bo‘lishi mumkin emas."
  },
  {
    number: 47,
    title: "Uy-joy huquqi",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "IX bob. Iqtisodiy, ijtimoiy, madaniy va ekologik huquqlar",
    seriesId: "s-ijtimoiy",
    fullText: "Har kim uy-joyli bo‘lish huquqiga ega.\nHech kim sudning qarorisiz va qonunga zid tarzda uy-joyidan mahrum etilishi mumkin emas. Uy-joyidan mahrum etilgan mulkdorga uy-joyning qiymati hamda u ko‘rgan zararlarning o‘rni qonunda nazarda tutilgan hollarda va tartibda oldindan hamda teng qiymatda qoplanishi ta’minlanadi.\nDavlat uy-joy qurilishini rag‘batlantiradi va uy-joyga bo‘lgan huquqning amalga oshirilishi uchun shart-sharoitlar yaratadi.\nAholining ijtimoiy jihatdan ehtiyojmand toifalarini uy-joy bilan ta’minlash tartibi qonun bilan belgilanadi."
  },
  {
    number: 48,
    title: "Sog‘liqni saqlash huquqi",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "IX bob. Iqtisodiy, ijtimoiy, madaniy va ekologik huquqlar",
    seriesId: "s-ijtimoiy",
    fullText: "Har kim sog‘lig‘ini saqlash va malakali tibbiy xizmatdan foydalanish huquqiga ega.\nO‘zbekiston Respublikasi fuqarolari tibbiy yordamning kafolatlangan hajmini qonunda belgilangan tartibda davlat hisobidan olishga haqli.\nDavlat sog‘liqni saqlash tizimini, uning davlat va nodavlat shakllarini, tibbiy sug‘urtaning har xil turlarini rivojlantirish, aholining sanitariya-epidemiologik osoyishtaligini ta’minlash choralarini ko‘radi.\nDavlat jismoniy tarbiya va sportni rivojlantirish, aholi o‘rtasida sog‘lom turmush tarzini shakllantirish uchun shart-sharoitlar yaratadi."
  },
  {
    number: 49,
    title: "Qulay atrof-muhit huquqi",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "IX bob. Iqtisodiy, ijtimoiy, madaniy va ekologik huquqlar",
    seriesId: "s-ijtimoiy",
    fullText: "Har kim qulay atrof-muhitga, uning holati to‘g‘risidagi ishonchli axborotga ega bo‘lish huquqiga ega.\nDavlat fuqarolarning ekologik huquqlarini ta’minlash va atrof-muhitga zararli ta’sir ko‘rsatilishiga yo‘l qo‘ymaslik maqsadida shaharsozlik faoliyati sohasida jamoatchilik nazoratini amalga oshirish uchun shart-sharoitlar yaratadi.\nShaharsozlik hujjatlarining loyihalari qonunda belgilangan tartibda jamoatchilik muhokamasidan o‘tkaziladi.\nDavlat barqaror rivojlanish prinsipiga muvofiq, atrof-muhitni yaxshilash, tiklash va muhofaza qilish, ekologik muvozanatni saqlash bo‘yicha chora-tadbirlarni amalga oshiradi.\nDavlat Orolbo‘yi mintaqasining ekologik tizimini muhofaza qilish hamda tiklash, mintaqani ijtimoiy va iqtisodiy jihatdan rivojlantirish yuzasidan choralar ko‘radi."
  },
  {
    number: 50,
    title: "Ta’lim olish huquqi",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "IX bob. Iqtisodiy, ijtimoiy, madaniy va ekologik huquqlar",
    seriesId: "s-talim",
    fullText: "Har kim ta’lim olish huquqiga ega.\nDavlat uzluksiz ta’lim tizimi, uning har xil turlari va shakllari, davlat va nodavlat ta’lim tashkilotlari rivojlanishini ta’minlaydi.\nDavlat maktabgacha ta’lim va tarbiyani rivojlantirish uchun shart-sharoitlar yaratadi.\nDavlat bepul umumiy o‘rta ta’lim va boshlang‘ich professional ta’lim olishni kafolatlaydi. Umumiy o‘rta ta’lim majburiydir.\nMaktabgacha ta’lim va tarbiya, umumiy o‘rta ta’lim davlat nazoratidadir.\nTa’lim tashkilotlarida alohida ta’lim ehtiyojlariga ega bo‘lgan bolalar uchun inklyuziv ta’lim va tarbiya ta’minlanadi."
  },
  {
    number: 51,
    title: "Oliy ma’lumot olish huquqi",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "IX bob. Iqtisodiy, ijtimoiy, madaniy va ekologik huquqlar",
    seriesId: "s-talim",
    fullText: "Fuqarolar davlat ta’lim tashkilotlarida tanlov asosida davlat hisobidan oliy ma’lumot olishga haqli.\nOliy ta’lim tashkilotlari qonunga muvofiq akademik erkinlik, o‘zini o‘zi boshqarish, tadqiqotlar o‘tkazish va o‘qitish erkinligi huquqiga ega."
  },
  {
    number: 52,
    title: "O‘qituvchi mehnatining qadri",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "IX bob. Iqtisodiy, ijtimoiy, madaniy va ekologik huquqlar",
    seriesId: "s-talim",
    fullText: "O‘zbekiston Respublikasida o‘qituvchining mehnati jamiyat va davlatni rivojlantirish, sog‘lom, barkamol avlodni shakllantirish hamda tarbiyalash, xalqning ma’naviy va madaniy salohiyatini saqlash hamda boyitishning asosi sifatida e’tirof etiladi.\nDavlat o‘qituvchilarning sha’ni va qadr-qimmatini himoya qilish, ularning ijtimoiy va moddiy farovonligi, kasbiy jihatdan o‘sishi to‘g‘risida g‘amxo‘rlik qiladi."
  },
  {
    number: 53,
    title: "Ijod erkinligi va madaniyatdan foydalanish",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "IX bob. Iqtisodiy, ijtimoiy, madaniy va ekologik huquqlar",
    seriesId: "s-talim",
    fullText: "Har kimga ilmiy, texnikaviy va badiiy ijod erkinligi, madaniyat yutuqlaridan foydalanish huquqi kafolatlanadi. Intellektual mulk qonun bilan muhofaza qilinadi.\nDavlat jamiyatning madaniy, ilmiy va texnikaviy rivojlanishi haqida g‘amxo‘rlik qiladi."
  },
  {
    number: 54,
    title: "Inson huquqlarini ta’minlash — davlatning oliy maqsadi",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "X bob. Inson hamda fuqaroning huquq va erkinliklari kafolatlari",
    seriesId: "s-kafolatlar",
    fullText: "Insonning huquq va erkinliklarini ta’minlash davlatning oliy maqsadidir.\nDavlat inson hamda fuqaroning Konstitutsiya va qonunlarda mustahkamlangan huquqlari va erkinliklarini ta’minlaydi."
  },
  {
    number: 55,
    title: "Huquq va erkinliklarni himoya qilish usullari",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "X bob. Inson hamda fuqaroning huquq va erkinliklari kafolatlari",
    seriesId: "s-kafolatlar",
    fullText: "Har kim o‘z huquq va erkinliklarini qonunda taqiqlanmagan barcha usullar bilan himoya qilishga haqli.\nHar kimga o‘z huquq va erkinliklarini sud orqali himoya qilish, davlat organlarining hamda boshqa tashkilotlarning, ular mansabdor shaxslarining qonunga xilof qarorlari, harakatlari va harakatsizligi ustidan sudga shikoyat qilish huquqi kafolatlanadi.\nHar kimga buzilgan huquq va erkinliklarini tiklash uchun uning ishi qonunda belgilangan muddatlarda vakolatli, mustaqil hamda xolis sud tomonidan ko‘rib chiqilishi huquqi kafolatlanadi.\nHar kim O‘zbekiston Respublikasining qonunchiligiga va xalqaro shartnomalariga muvofiq, agar davlatning huquqiy himoyaga doir barcha ichki vositalaridan foydalanib bo‘lingan bo‘lsa, insonning huquq va erkinliklarini himoya qiluvchi xalqaro organlarga murojaat etishga haqli.\nHar kim davlat organlarining yoxud ular mansabdor shaxslarining qonunga xilof qarorlari, harakatlari yoki harakatsizligi tufayli yetkazilgan zararning o‘rni davlat tomonidan qoplanishi huquqiga ega."
  },
  {
    number: 56,
    title: "Inson huquqlari bo‘yicha milliy institutlar",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "X bob. Inson hamda fuqaroning huquq va erkinliklari kafolatlari",
    seriesId: "s-kafolatlar",
    fullText: "Inson huquqlari bo‘yicha milliy institutlar inson huquqlari va erkinliklarini himoya qilishning mavjud shakllari hamda vositalarini to‘ldiradi, fuqarolik jamiyatini rivojlantirishga va inson huquqlari madaniyatini yuksaltirishga ko‘maklashadi.\nDavlat inson huquqlari bo‘yicha milliy institutlar faoliyatini tashkil etish uchun shart-sharoitlar yaratadi."
  },
  {
    number: 57,
    title: "Ijtimoiy himoyaga muhtoj shaxslarga g‘amxo‘rlik",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "X bob. Inson hamda fuqaroning huquq va erkinliklari kafolatlari",
    seriesId: "s-kafolatlar",
    fullText: "Mehnatga layoqatsiz va yolg‘iz keksalar, nogironligi bo‘lgan shaxslar hamda aholining ijtimoiy jihatdan ehtiyojmand boshqa toifalarining huquqlari davlat himoyasidadir.\nDavlat aholining ijtimoiy jihatdan ehtiyojmand toifalarining turmush sifatini oshirishga, jamiyat va davlat hayotida to‘laqonli ishtirok etishi uchun ularga shart-sharoitlar yaratishga hamda ularning asosiy hayotiy ehtiyojlarini mustaqil ravishda ta’minlash imkoniyatlarini kengaytirishga qaratilgan choralarni ko‘radi.\nDavlat nogironligi bo‘lgan shaxslarning ijtimoiy, iqtisodiy va madaniy sohalar ob’ektlari va xizmatlaridan to‘laqonli foydalanishi uchun shart-sharoitlar yaratadi, ularning ishga joylashishiga, ta’lim olishiga ko‘maklashadi, ularga zarur bo‘lgan axborotni to‘sqinliksiz olish imkoniyatini ta’minlaydi."
  },
  {
    number: 58,
    title: "Xotin-qizlar va erkaklarning tengligi",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "X bob. Inson hamda fuqaroning huquq va erkinliklari kafolatlari",
    seriesId: "s-kafolatlar",
    fullText: "Xotin-qizlar va erkaklar teng huquqlidirlar.\nDavlat xotin-qizlar va erkaklarga jamiyat hamda davlat ishlarini boshqarishda, shuningdek jamiyat va davlat hayotining boshqa sohalarida teng huquq va imkoniyatlarni ta’minlaydi."
  },
  {
    number: 59,
    title: "Fuqarolarning burchlari",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "XI bob. Fuqarolarning burchlari",
    seriesId: "s-burchlar",
    fullText: "Barcha fuqarolar Konstitutsiyada belgilab qo‘yilgan burchlarini bajaradilar."
  },
  {
    number: 60,
    title: "Qonunga rioya etish va boshqalarning huquqlarini hurmat qilish",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "XI bob. Fuqarolarning burchlari",
    seriesId: "s-burchlar",
    fullText: "Fuqarolar Konstitutsiya va qonunlarga rioya etishga, boshqa insonlarning huquqlari, erkinliklari, sha’ni va qadr-qimmatini hurmat qilishga majburdirlar."
  },
  {
    number: 61,
    title: "Tarixiy va madaniy merosni asrash",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "XI bob. Fuqarolarning burchlari",
    seriesId: "s-burchlar",
    fullText: "Fuqarolar O‘zbekiston xalqining tarixiy, ma’naviy, madaniy, ilmiy va tabiiy merosini asrab-avaylashi shart.\nTarixiy, ma’naviy, madaniy, ilmiy va tabiiy meros davlat tomonidan muhofaza qilinadi."
  },
  {
    number: 62,
    title: "Atrof tabiiy muhitni asrash",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "XI bob. Fuqarolarning burchlari",
    seriesId: "s-burchlar",
    fullText: "Fuqarolar atrof tabiiy muhitga ehtiyotkorona munosabatda bo‘lishga majburdirlar."
  },
  {
    number: 63,
    title: "Soliq va yig‘imlarni to‘lash",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "XI bob. Fuqarolarning burchlari",
    seriesId: "s-burchlar",
    fullText: "Fuqarolar qonun bilan belgilangan soliqlar va yig‘imlarni to‘lashi shart.\nSoliq va yig‘imlar adolatli bo‘lishi hamda fuqarolarning konstitutsiyaviy huquqlarini amalga oshirishiga to‘sqinlik qilmasligi kerak."
  },
  {
    number: 64,
    title: "Vatanni himoya qilish burchi",
    section: "2-bo‘lim. Inson va fuqaroning asosiy huquqlari, erkinliklari va burchlari",
    chapter: "XI bob. Fuqarolarning burchlari",
    seriesId: "s-burchlar",
    fullText: "O‘zbekiston Respublikasini himoya qilish O‘zbekiston Respublikasi har bir fuqarosining burchidir. Fuqarolar qonunda belgilangan tartibda harbiy yoki muqobil xizmatni o‘tashga majburdirlar."
  },
  {
    number: 65,
    title: "Iqtisodiyotning negizi",
    section: "3-bo‘lim. Jamiyat va shaxs",
    chapter: "XII bob. Jamiyatning iqtisodiy negizlari",
    seriesId: "s-jamiyat",
    fullText: "Fuqarolar farovonligini oshirishga qaratilgan O‘zbekiston iqtisodiyotining negizini xilma-xil shakllardagi mulk tashkil etadi. Davlat bozor munosabatlarini rivojlantirish va halol raqobat uchun shart-sharoitlar yaratadi, iste’molchilarning huquqlari ustuvorligini hisobga olgan holda iqtisodiy faoliyat, tadbirkorlik va mehnat qilish erkinligini kafolatlaydi.\nO‘zbekiston Respublikasida barcha mulk shakllarining teng huquqliligi va huquqiy jihatdan himoya qilinishi ta’minlanadi.\nXususiy mulk daxlsizdir. Mulkdor o‘z mol-mulkidan qonunda nazarda tutilgan hollardan va tartibdan tashqari hamda sudning qaroriga asoslanmagan holda mahrum etilishi mumkin emas."
  },
  {
    number: 66,
    title: "Mulkdorning huquqlari",
    section: "3-bo‘lim. Jamiyat va shaxs",
    chapter: "XII bob. Jamiyatning iqtisodiy negizlari",
    seriesId: "s-jamiyat",
    fullText: "Mulkdor o‘ziga tegishli bo‘lgan mol-mulkka o‘z xohishicha egalik qiladi, undan foydalanadi va uni tasarruf etadi. Mol-mulkdan foydalanish atrof-muhitga zarar yetkazmasligi, boshqa shaxslarning, jamiyat va davlatning huquqlarini hamda qonuniy manfaatlarini buzmasligi kerak."
  },
  {
    number: 67,
    title: "Investitsiya va ishbilarmonlik muhiti",
    section: "3-bo‘lim. Jamiyat va shaxs",
    chapter: "XII bob. Jamiyatning iqtisodiy negizlari",
    seriesId: "s-jamiyat",
    fullText: "Davlat qulay investitsiyaviy va ishbilarmonlik muhitini ta’minlaydi.\nTadbirkorlar qonunchilikka muvofiq har qanday faoliyatni amalga oshirishga va o‘z faoliyati yo‘nalishlarini mustaqil ravishda tanlashga haqli.\nO‘zbekiston Respublikasi hududida iqtisodiy makon birligi, tovarlar, xizmatlar, mehnat resurslari va moliyaviy mablag‘larning erkin harakatlanishi kafolatlanadi.\nMonopol faoliyat qonun bilan tartibga solinadi va cheklanadi."
  },
  {
    number: 68,
    title: "Tabiiy resurslar — umummilliy boylik",
    section: "3-bo‘lim. Jamiyat va shaxs",
    chapter: "XII bob. Jamiyatning iqtisodiy negizlari",
    seriesId: "s-jamiyat",
    fullText: "Yer, yer osti boyliklari, suv, o‘simlik va hayvonot dunyosi hamda boshqa tabiiy resurslar umummilliy boylikdir, ulardan oqilona foydalanish zarur va ular davlat muhofazasidadir.\nYer qonunda nazarda tutilgan hamda undan oqilona foydalanishni va uni umummilliy boylik sifatida muhofaza qilishni ta’minlovchi shartlar asosida va tartibda xususiy mulk bo‘lishi mumkin."
  },
  {
    number: 69,
    title: "Fuqarolik jamiyati institutlari",
    section: "3-bo‘lim. Jamiyat va shaxs",
    chapter: "XIII bob. Fuqarolik jamiyati institutlari",
    seriesId: "s-jamiyat",
    fullText: "Fuqarolik jamiyati institutlari, shu jumladan jamoat birlashmalari va boshqa nodavlat notijorat tashkilotlari, fuqarolarning o‘zini o‘zi boshqarish organlari, ommaviy axborot vositalari fuqarolik jamiyatining asosini tashkil etadi.\nFuqarolik jamiyati institutlarining faoliyati qonunga muvofiq amalga oshiriladi."
  },
  {
    number: 70,
    title: "Jamoat birlashmalari",
    section: "3-bo‘lim. Jamiyat va shaxs",
    chapter: "XIII bob. Fuqarolik jamiyati institutlari",
    seriesId: "s-jamiyat",
    fullText: "O‘zbekiston Respublikasida kasaba uyushmalari, siyosiy partiyalar, olimlarning jamiyatlari, xotin-qizlar tashkilotlari, faxriylar, yoshlar va nogironligi bo‘lgan shaxslar tashkilotlari, ijodiy uyushmalar, ommaviy harakatlar hamda fuqarolarning boshqa birlashmalari jamoat birlashmalari sifatida e’tirof etiladi.\nJamoat birlashmalarini tarqatib yuborish, ularning faoliyatini taqiqlab yoki cheklab qo‘yish faqat sud qarori asosidagina amalga oshiriladi."
  },
  {
    number: 71,
    title: "Faoliyati taqiqlanadigan jamoat birlashmalari",
    section: "3-bo‘lim. Jamiyat va shaxs",
    chapter: "XIII bob. Fuqarolik jamiyati institutlari",
    seriesId: "s-jamiyat",
    fullText: "Konstitutsiyaviy tuzumni zo‘rlik bilan o‘zgartirishni maqsad qilib qo‘yuvchi, O‘zbekistonning davlat suverenitetiga, hududiy yaxlitligiga va xavfsizligiga qarshi chiquvchi, urushni, ijtimoiy, milliy, irqiy hamda diniy adovatni targ‘ib qiluvchi, fuqarolarning konstitutsiyaviy huquqlari va erkinliklariga, aholining sog‘lig‘iga, ijtimoiy axloqqa tajovuz qiluvchi siyosiy partiyalarning, boshqa nodavlat notijorat tashkilotlarining, shuningdek milliy va diniy belgilariga ko‘ra siyosiy partiyalarning, harbiylashtirilgan birlashmalarning tashkil etilishi va faoliyati taqiqlanadi.\nMaxfiy jamiyatlar va birlashmalar tashkil etish taqiqlanadi."
  },
  {
    number: 72,
    title: "Nodavlat notijorat tashkilotlariga davlat kafolati",
    section: "3-bo‘lim. Jamiyat va shaxs",
    chapter: "XIII bob. Fuqarolik jamiyati institutlari",
    seriesId: "s-jamiyat",
    fullText: "Davlat nodavlat notijorat tashkilotlarining huquqlari va qonuniy manfaatlariga rioya etilishini ta’minlaydi, ularga jamiyat hayotida ishtirok etish uchun teng huquqiy imkoniyatlar yaratadi.\nDavlat organlari va mansabdor shaxslarning nodavlat notijorat tashkilotlari faoliyatiga aralashishiga, shuningdek nodavlat notijorat tashkilotlarining davlat organlari va mansabdor shaxslar faoliyatiga aralashishiga yo‘l qo‘yilmaydi."
  },
  {
    number: 73,
    title: "Kasaba uyushmalari",
    section: "3-bo‘lim. Jamiyat va shaxs",
    chapter: "XIII bob. Fuqarolik jamiyati institutlari",
    seriesId: "s-jamiyat",
    fullText: "Kasaba uyushmalari xodimlarning ijtimoiy-iqtisodiy huquqlarini va manfaatlarini ifoda etadilar va himoya qiladilar. Kasaba uyushmalariga a’zo bo‘lish ixtiyoriydir."
  },
  {
    number: 74,
    title: "Siyosiy partiyalar",
    section: "3-bo‘lim. Jamiyat va shaxs",
    chapter: "XIII bob. Fuqarolik jamiyati institutlari",
    seriesId: "s-jamiyat",
    fullText: "Siyosiy partiyalar turli ijtimoiy tabaqa va guruhlarning siyosiy irodasini ifodalaydilar va o‘zlarining demokratik yo‘l bilan saylab qo‘yilgan vakillari orqali davlat hokimiyatini tuzishda ishtirok etadilar. Siyosiy partiyalar o‘z faoliyatining moliyalashtirilishi manbalari haqida O‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasiga yoki u vakolat bergan organga belgilangan tartibda oshkora hisobotlar taqdim etadilar."
  },
  {
    number: 75,
    title: "Diniy tashkilotlar",
    section: "3-bo‘lim. Jamiyat va shaxs",
    chapter: "XIII bob. Fuqarolik jamiyati institutlari",
    seriesId: "s-jamiyat",
    fullText: "Diniy tashkilotlar davlatdan ajratilgan hamda qonun oldida tengdirlar. Davlat diniy tashkilotlarning faoliyatiga aralashmaydi.\nDavlat qonunda belgilangan tartibda faoliyat ko‘rsatayotgan diniy tashkilotlar faoliyatining erkinligini kafolatlaydi."
  },
  {
    number: 76,
    title: "Oila",
    section: "3-bo‘lim. Jamiyat va shaxs",
    chapter: "XIV bob. Oila, bolalar va yoshlar",
    seriesId: "s-oila",
    fullText: "Oila jamiyatning asosiy bo‘g‘inidir hamda u jamiyat va davlat muhofazasidadir.\nNikoh O‘zbekiston xalqining an’anaviy oilaviy qadriyatlariga, nikohlanuvchilarning ixtiyoriy roziligiga va teng huquqliligiga asoslanadi.\nDavlat oilaning to‘laqonli rivojlanishi uchun ijtimoiy, iqtisodiy, huquqiy va boshqa shart-sharoitlar yaratadi."
  },
  {
    number: 77,
    title: "Ota-onalarning burchlari",
    section: "3-bo‘lim. Jamiyat va shaxs",
    chapter: "XIV bob. Oila, bolalar va yoshlar",
    seriesId: "s-oila",
    fullText: "Ota-onalar va ularning o‘rnini bosuvchi shaxslar o‘z farzandlarini voyaga yetguniga qadar boqishi, ularning tarbiyasi, ta’lim olishi, sog‘lom, to‘laqonli va har tomonlama kamol topishi xususida g‘amxo‘rlik qilishga majburdirlar.\nDavlat va jamiyat yetim bolalarni hamda ota-onasining vasiyligidan mahrum bo‘lgan bolalarni boqishni, tarbiyalashni, ularning ta’lim olishini, sog‘lom, to‘laqonli va har tomonlama kamol topishini ta’minlaydi, shu maqsadda xayriya faoliyatini rag‘batlantiradi."
  },
  {
    number: 78,
    title: "Farzandlarning qonun oldida tengligi",
    section: "3-bo‘lim. Jamiyat va shaxs",
    chapter: "XIV bob. Oila, bolalar va yoshlar",
    seriesId: "s-oila",
    fullText: "Farzandlar ota-onasining nasl-nasabi va fuqarolik holatidan qat’i nazar, qonun oldida tengdirlar.\nBolaning huquqlari, erkinliklari va qonuniy manfaatlarini ta’minlash hamda himoya qilish, uning jismoniy, aqliy va madaniy jihatdan to‘laqonli rivojlanishi uchun eng yaxshi shart-sharoitlarni yaratish davlatning majburiyatidir.\nOnalik, otalik va bolalik davlat tomonidan muhofaza qilinadi.\nDavlat va jamiyat bolalarda hamda yoshlarda milliy va umuminsoniy qadriyatlarga sodiqlikni, mamlakatidan hamda xalqning boy madaniy merosidan faxrlanishni, vatanparvarlik va Vatanga bo‘lgan mehr-muhabbat tuyg‘ularini shakllantirish to‘g‘risida g‘amxo‘rlik qiladi."
  },
  {
    number: 79,
    title: "Yoshlarni qo‘llab-quvvatlash",
    section: "3-bo‘lim. Jamiyat va shaxs",
    chapter: "XIV bob. Oila, bolalar va yoshlar",
    seriesId: "s-oila",
    fullText: "Davlat yoshlarning shaxsiy, siyosiy, iqtisodiy, ijtimoiy, madaniy, ekologik huquqlari himoya qilinishini ta’minlaydi, ularning jamiyat va davlat hayotida faol ishtirok etishini rag‘batlantiradi.\nDavlat yoshlarning intellektual, ijodiy, jismoniy va axloqiy jihatdan shakllanishi hamda rivojlanishi uchun, ularning ta’lim olishga, sog‘lig‘ini saqlashga, uy-joyga, ishga joylashishga, bandlik va dam olishga bo‘lgan huquqlarini amalga oshirish uchun shart-sharoitlar yaratadi."
  },
  {
    number: 80,
    title: "Farzandlarning ota-onaga g‘amxo‘rligi",
    section: "3-bo‘lim. Jamiyat va shaxs",
    chapter: "XIV bob. Oila, bolalar va yoshlar",
    seriesId: "s-oila",
    fullText: "Voyaga yetgan mehnatga layoqatli farzandlar o‘z ota-onalari haqida g‘amxo‘rlik qilishga majburdirlar."
  },
  {
    number: 81,
    title: "Ommaviy axborot vositalarining erkinligi",
    section: "3-bo‘lim. Jamiyat va shaxs",
    chapter: "XV bob. Ommaviy axborot vositalari",
    seriesId: "s-oila",
    fullText: "Ommaviy axborot vositalari erkindir va qonunga muvofiq ish olib boradilar.\nDavlat ommaviy axborot vositalari faoliyatining erkinligini, ularning axborotni izlash, olish, undan foydalanish va uni tarqatishga bo‘lgan huquqlari amalga oshirilishini kafolatlaydi.\nOmmaviy axborot vositalari o‘zi taqdim etadigan axborotning ishonchliligi uchun javobgardir."
  },
  {
    number: 82,
    title: "Senzuraning taqiqlanishi",
    section: "3-bo‘lim. Jamiyat va shaxs",
    chapter: "XV bob. Ommaviy axborot vositalari",
    seriesId: "s-oila",
    fullText: "Senzuraga yo‘l qo‘yilmaydi.\nOmmaviy axborot vositalarining faoliyatiga to‘sqinlik qilish yoki aralashish qonunga muvofiq javobgarlikka sabab bo‘ladi."
  },
  {
    number: 83,
    title: "Ma’muriy-hududiy tuzilish",
    section: "4-bo‘lim. Ma’muriy-hududiy va davlat tuzilishi",
    chapter: "XVI bob. O‘zbekiston Respublikasining ma’muriy-hududiy tuzilishi",
    seriesId: "s-hududiy",
    fullText: "O‘zbekiston Respublikasi viloyatlar, tumanlar, shaharlar, shaharchalar, qishloqlar, ovullar, shuningdek Qoraqalpog‘iston Respublikasidan iborat."
  },
  {
    number: 84,
    title: "Ma’muriy-hududiy chegaralarni o‘zgartirish",
    section: "4-bo‘lim. Ma’muriy-hududiy va davlat tuzilishi",
    chapter: "XVI bob. O‘zbekiston Respublikasining ma’muriy-hududiy tuzilishi",
    seriesId: "s-hududiy",
    fullText: "Qoraqalpog‘iston Respublikasi, viloyatlar, Toshkent shahrining chegaralarini o‘zgartirish, shuningdek viloyatlar, shaharlar, tumanlar tashkil qilish va ularni tugatish O‘zbekiston Respublikasi Oliy Majlisining roziligi bilan amalga oshiriladi."
  },
  {
    number: 85,
    title: "Qoraqalpog‘iston Respublikasining maqomi",
    section: "4-bo‘lim. Ma’muriy-hududiy va davlat tuzilishi",
    chapter: "XVII bob. Qoraqalpog‘iston Respublikasi",
    seriesId: "s-hududiy",
    fullText: "Suveren Qoraqalpog‘iston Respublikasi O‘zbekiston Respublikasi tarkibiga kiradi.\nQoraqalpog‘iston Respublikasining suvereniteti O‘zbekiston Respublikasi tomonidan muhofaza etiladi."
  },
  {
    number: 86,
    title: "Qoraqalpog‘iston Respublikasining Konstitutsiyasi",
    section: "4-bo‘lim. Ma’muriy-hududiy va davlat tuzilishi",
    chapter: "XVII bob. Qoraqalpog‘iston Respublikasi",
    seriesId: "s-hududiy",
    fullText: "Qoraqalpog‘iston Respublikasi o‘z Konstitutsiyasiga ega.\nQoraqalpog‘iston Respublikasining Konstitutsiyasi O‘zbekiston Respublikasining Konstitutsiyasiga zid bo‘lishi mumkin emas."
  },
  {
    number: 87,
    title: "Qonunlarning Qoraqalpog‘istonda majburiyligi",
    section: "4-bo‘lim. Ma’muriy-hududiy va davlat tuzilishi",
    chapter: "XVII bob. Qoraqalpog‘iston Respublikasi",
    seriesId: "s-hududiy",
    fullText: "O‘zbekiston Respublikasi qonunlari Qoraqalpog‘iston Respublikasi hududida ham majburiydir."
  },
  {
    number: 88,
    title: "Qoraqalpog‘iston hududi va chegaralari",
    section: "4-bo‘lim. Ma’muriy-hududiy va davlat tuzilishi",
    chapter: "XVII bob. Qoraqalpog‘iston Respublikasi",
    seriesId: "s-hududiy",
    fullText: "Qoraqalpog‘iston Respublikasining hududi va chegaralari uning roziligisiz o‘zgartirilishi mumkin emas. Qoraqalpog‘iston Respublikasi o‘z ma’muriy-hududiy tuzilishi masalalarini mustaqil hal qiladi."
  },
  {
    number: 89,
    title: "Qoraqalpog‘istonning chiqish huquqi",
    section: "4-bo‘lim. Ma’muriy-hududiy va davlat tuzilishi",
    chapter: "XVII bob. Qoraqalpog‘iston Respublikasi",
    seriesId: "s-hududiy",
    fullText: "Qoraqalpog‘iston Respublikasi O‘zbekiston Respublikasi tarkibidan Qoraqalpog‘iston Respublikasi xalqining umumiy referendumi asosida ajralib chiqish huquqiga ega."
  },
  {
    number: 90,
    title: "O‘zbekiston va Qoraqalpog‘iston munosabatlari",
    section: "4-bo‘lim. Ma’muriy-hududiy va davlat tuzilishi",
    chapter: "XVII bob. Qoraqalpog‘iston Respublikasi",
    seriesId: "s-hududiy",
    fullText: "O‘zbekiston Respublikasi bilan Qoraqalpog‘iston Respublikasining o‘zaro munosabatlari O‘zbekiston Respublikasi va Qoraqalpog‘iston Respublikasi o‘rtasida O‘zbekiston Respublikasi Konstitutsiyasi doirasida tuzilgan shartnomalar hamda bitimlar bilan tartibga solinadi.\nO‘zbekiston Respublikasi va Qoraqalpog‘iston Respublikasi o‘rtasidagi nizolar murosaga keltiruvchi vositalar yordamida hal etiladi."
  },
  {
    number: 91,
    title: "Oliy Majlis",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XVIII bob. O‘zbekiston Respublikasi Oliy Majlisi",
    seriesId: "s-oliy-majlis",
    fullText: "O‘zbekiston Respublikasining Oliy Majlisi oliy davlat vakillik organi bo‘lib, qonun chiqaruvchi hokimiyatni amalga oshiradi.\nO‘zbekiston Respublikasi Oliy Majlisi ikki palatadan — Qonunchilik palatasi (quyi palata) va Senatdan (yuqori palata) iborat.\nO‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi va Senati vakolat muddati — besh yil."
  },
  {
    number: 92,
    title: "Qonunchilik palatasi va Senat tarkibi",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XVIII bob. O‘zbekiston Respublikasi Oliy Majlisi",
    seriesId: "s-oliy-majlis",
    fullText: "O‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi qonunga muvofiq saylanadigan bir yuz ellik deputatdan iborat.\nO‘zbekiston Respublikasi Oliy Majlisining Senati hududiy vakillik palatasi bo‘lib, Senat a’zolaridan (senatorlardan) iborat.\nO‘zbekiston Respublikasi Oliy Majlisining Senati a’zolari Qoraqalpog‘iston Respublikasi Jo‘qorg‘i Kengesi, viloyatlar, tumanlar va shaharlar davlat hokimiyati vakillik organlari deputatlarining tegishli qo‘shma majlislarida mazkur deputatlar orasidan yashirin ovoz berish yo‘li bilan Qoraqalpog‘iston Respublikasi, viloyatlar va Toshkent shahridan teng miqdorda — to‘rt kishidan saylanadi. O‘zbekiston Respublikasi Oliy Majlisi Senatining to‘qqiz nafar a’zosi fan, san’at, adabiyot, ishlab chiqarish sohasida hamda davlat va jamiyat faoliyatining boshqa tarmoqlarida katta amaliy tajribaga ega bo‘lgan hamda alohida xizmat ko‘rsatgan eng obro‘li fuqarolar orasidan O‘zbekiston Respublikasi Prezidenti tomonidan tayinlanadi.\nSaylov kuni yigirma besh yoshga to‘lgan hamda kamida besh yil O‘zbekiston Respublikasi hududida muqim yashayotgan O‘zbekiston Respublikasi fuqarosi O‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi deputati, shuningdek O‘zbekiston Respublikasi Oliy Majlisining Senati a’zosi bo‘lishi mumkin. Deputatlikka nomzodlarga qo‘yiladigan talablar qonun bilan belgilanadi.\nAyni bir shaxs bir paytning o‘zida O‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi deputati va Senati a’zosi bo‘lishi mumkin emas.\nO‘zbekiston Respublikasi Oliy Majlisi Qonunchilik palatasining deputati bir vaqtning o‘zida Qoraqalpog‘iston Respublikasi Jo‘qorg‘i Kengesining, viloyatlar, tumanlar, shaharlar davlat hokimiyati vakillik organlarining deputati bo‘lishi mumkin emas."
  },
  {
    number: 93,
    title: "Palatalarning birgalikdagi vakolatlari",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XVIII bob. O‘zbekiston Respublikasi Oliy Majlisi",
    seriesId: "s-oliy-majlis",
    fullText: "O‘zbekiston Respublikasi Oliy Majlisi Qonunchilik palatasi va Senatining birgalikdagi vakolatlari quyidagilardan iborat:\n1) O‘zbekiston Respublikasining Konstitutsiyasini qabul qilish, unga o‘zgartirish va qo‘shimchalar kiritish;\n2) O‘zbekiston Respublikasining konstitutsiyaviy qonunlarini, qonunlarini qabul qilish, ularga o‘zgartirish va qo‘shimchalar kiritish;\n3) xalqaro shartnomalarni ratifikatsiya va denonsatsiya qilish;\n4) O‘zbekiston Respublikasining referendumini o‘tkazish to‘g‘risida va uni o‘tkazish sanasini tayinlash haqida qaror qabul qilish;\n5) O‘zbekiston Respublikasi ichki va tashqi siyosatining asosiy yo‘nalishlarini belgilash hamda davlat strategik dasturlarini qabul qilish;\n6) O‘zbekiston Respublikasi qonun chiqaruvchi, ijro etuvchi hamda sud hokimiyati organlarining tizimini va vakolatlarini belgilash;\n7) O‘zbekiston Respublikasi tarkibiga yangi davlat tuzilmalarini qabul qilish va ularning O‘zbekiston Respublikasi tarkibidan chiqishi haqidagi qarorlarni tasdiqlash;\n8) bojxona, valyuta va kredit ishlarini qonun yo‘li bilan tartibga solish;\n9) O‘zbekiston Respublikasi Vazirlar Mahkamasining taqdimiga binoan O‘zbekiston Respublikasining Davlat byudjetini qabul qilish, unga o‘zgartirish va qo‘shimchalar kiritish;\n10) O‘zbekiston Respublikasi davlat qarzining eng yuqori miqdorini belgilash;\n11) soliqlar va boshqa majburiy to‘lovlarni joriy qilish;\n12) O‘zbekiston Respublikasining ma’muriy-hududiy tuzilishi masalalarini qonun yo‘li bilan tartibga solish, chegaralarini o‘zgartirish;\n13) tumanlar, shaharlar, viloyatlarni tashkil etish, tugatish, ularning nomini hamda chegaralarini o‘zgartirish;\n14) davlat mukofotlari va unvonlarini ta’sis etish;\n15) O‘zbekiston Respublikasi Markaziy saylov komissiyasini tuzish;\n16) O‘zbekiston Respublikasi Oliy Majlisining Inson huquqlari bo‘yicha vakilini va uning o‘rinbosarini saylash;\n17) O‘zbekiston Respublikasi Prezidentining O‘zbekiston Respublikasiga hujum qilinganda yoki tajovuzdan bir-birini mudofaa qilish yuzasidan tuzilgan shartnoma majburiyatlarini bajarish zaruriyati tug‘ilganda urush holati e’lon qilish to‘g‘risidagi farmonini tasdiqlash;\n18) O‘zbekiston Respublikasi Prezidentining umumiy yoki qisman safarbarlik e’lon qilish, favqulodda holat joriy etish, uning amal qilishini uzaytirish yoki tugatish to‘g‘risidagi farmonlarini tasdiqlash;\n19) O‘zbekiston Respublikasida korrupsiyaga qarshi kurashish to‘g‘risidagi har yilgi milliy ma’ruzani eshitish;\n20) parlament tekshiruvini o‘tkazish;\n21) ushbu Konstitutsiya va qonunlarda nazarda tutilgan boshqa vakolatlarni amalga oshirish.\nPalatalarning birgalikdagi vakolatlariga kiradigan masalalar, qoida tariqasida, avval O‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasida, so‘ngra Senatida ko‘rib chiqiladi."
  },
  {
    number: 94,
    title: "Qonunchilik palatasining vakolatlari",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XVIII bob. O‘zbekiston Respublikasi Oliy Majlisi",
    seriesId: "s-oliy-majlis",
    fullText: "O‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi mutlaq vakolatlari quyidagilardan iborat:\n1) O‘zbekiston Respublikasi Davlat byudjetining ijro etilishi ustidan nazoratni amalga oshirish;\n2) O‘zbekiston Respublikasi Hisob palatasining hisobotini ko‘rib chiqish;\n3) O‘zbekiston Respublikasi Prezidentining taqdimiga binoan O‘zbekiston Respublikasi Bosh vaziri nomzodini ko‘rib chiqish va ma’qullash;\n4) O‘zbekiston Respublikasi Bosh vazirining mamlakatni ijtimoiy-iqtisodiy jihatdan rivojlantirishning dolzarb masalalari yuzasidan, shuningdek Vazirlar Mahkamasi a’zolarining o‘z faoliyati masalalari yuzasidan hisobotlarini eshitish;\n5) O‘zbekiston Respublikasi Prezidentining taqdimiga binoan O‘zbekiston Respublikasi Vazirlar Mahkamasi a’zoligiga nomzodlarni ko‘rib chiqish va ma’qullash;\n6) O‘zbekiston Respublikasi Vazirlar Mahkamasining mamlakat ijtimoiy-iqtisodiy hayotining eng muhim masalalari bo‘yicha har yilgi ma’ruzasini eshitish;\n7) davlat organlarining mansabdor shaxslariga parlament so‘rovini yuborish va parlament nazoratining boshqa shakllarini amalga oshirish;\n8) O‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi Spikeri va uning o‘rinbosarlarini, qo‘mitalarning raislari va ularning o‘rinbosarlarini saylash;\n9) O‘zbekiston Respublikasi Bosh prokurorining taqdimiga binoan O‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi deputatini daxlsizlik huquqidan mahrum etish to‘g‘risidagi masalalarni hal etish;\n10) o‘z faoliyatini tashkil etish va palataning ichki tartib-qoidalari bilan bog‘liq masalalar yuzasidan qarorlar qabul qilish;\n11) siyosiy, ijtimoiy-iqtisodiy hayot sohasidagi u yoki bu masalalar yuzasidan, shuningdek davlatning ichki va tashqi siyosati masalalari yuzasidan qarorlar qabul qilish;\n12) ushbu Konstitutsiya va qonunlarda nazarda tutilgan boshqa vakolatlarni amalga oshirish.\nO‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi o‘zini o‘zi tarqatib yuborish to‘g‘risida deputatlar umumiy sonining kamida uchdan ikki qismidan iborat ko‘pchilik ovozi bilan qaror qabul qilishi mumkin."
  },
  {
    number: 95,
    title: "Senatning vakolatlari",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XVIII bob. O‘zbekiston Respublikasi Oliy Majlisi",
    seriesId: "s-oliy-majlis",
    fullText: "O‘zbekiston Respublikasi Oliy Majlisining Senati mutlaq vakolatlari quyidagilardan iborat:\n1) O‘zbekiston Respublikasi Prezidentining taqdimiga binoan O‘zbekiston Respublikasi Konstitutsiyaviy sudini, Oliy sudini, Sudyalar oliy kengashini, respublika korrupsiyaga qarshi kurashish organining rahbarini va respublika monopoliyaga qarshi organining rahbarini saylash;\n2) O‘zbekiston Respublikasi Prezidentining taqdimiga binoan O‘zbekiston Respublikasi Bosh prokurori va O‘zbekiston Respublikasi Hisob palatasi raisi lavozimlariga nomzodlarni ko‘rib chiqish hamda ma’qullash;\n3) O‘zbekiston Respublikasi Prezidenti tomonidan taklif etilgan O‘zbekiston Respublikasi Davlat xavfsizlik xizmati raisi lavozimiga nomzod yuzasidan maslahatlashuvlar o‘tkazish;\n4) O‘zbekiston Respublikasi Prezidentining taqdimiga binoan O‘zbekiston Respublikasining chet davlatlardagi va xalqaro tashkilotlar huzuridagi diplomatik hamda boshqa vakolatxonalari rahbarlarini tayinlash va ularni lavozimidan ozod etish;\n5) O‘zbekiston Respublikasi Prezidentining taqdimiga binoan O‘zbekiston Respublikasi Markaziy banki boshqaruvining raisini tayinlash va uni lavozimidan ozod etish;\n6) O‘zbekiston Respublikasi Prezidentining vazirliklarni va boshqa respublika ijro etuvchi hokimiyat organlarini tuzish hamda tugatish to‘g‘risidagi farmonlarini tasdiqlash;\n7) O‘zbekiston Respublikasi Prezidentining taqdimiga binoan amnistiya to‘g‘risidagi hujjatlarni qabul qilish;\n8) O‘zbekiston Respublikasi Bosh prokurorining, O‘zbekiston Respublikasi Markaziy banki boshqaruvi raisining hisobotlarini eshitish;\n9) O‘zbekiston Respublikasining chet davlatlardagi va xalqaro tashkilotlar huzuridagi diplomatik hamda boshqa vakolatxonalari rahbarlarining o‘z faoliyati masalalari bo‘yicha hisobotlarini eshitish;\n10) davlat organlarining mansabdor shaxslariga parlament so‘rovini yuborish va parlament nazoratining boshqa shakllarini amalga oshirish;\n11) mahalliy davlat hokimiyati vakillik organlariga o‘z faoliyatini amalga oshirishda ko‘maklashish;\n12) mahalliy davlat hokimiyati vakillik organlarining qarorlarini, ular qonunchilik normalariga muvofiq bo‘lmagan taqdirda, bekor qilish;\n13) O‘zbekiston Respublikasi Oliy Majlisining Senati Raisini va uning o‘rinbosarlarini, qo‘mitalarning raislari va ularning o‘rinbosarlarini saylash;\n14) O‘zbekiston Respublikasi Bosh prokurorining taqdimiga binoan O‘zbekiston Respublikasi Oliy Majlisining Senati a’zosini daxlsizlik huquqidan mahrum etish to‘g‘risidagi masalalarni hal etish;\n15) o‘z faoliyatini tashkil etish va palataning ichki tartib-qoidalari bilan bog‘liq masalalar yuzasidan qarorlar qabul qilish;\n16) siyosiy, ijtimoiy-iqtisodiy hayot sohasidagi u yoki bu masalalar yuzasidan, shuningdek davlat ichki va tashqi siyosati masalalari yuzasidan qarorlar qabul qilish;\n17) Qonunchilik palatasi tarqatib yuborilgan davrda O‘zbekiston Respublikasi Oliy Majlisining qonunlarni qabul qilishga doir vakolatlarini bajarish, bundan Konstitutsiya va konstitutsiyaviy qonunlar mustasno;\n18) ushbu Konstitutsiya va qonunlarda nazarda tutilgan boshqa vakolatlarni amalga oshirish.\nO‘zbekiston Respublikasi Oliy Majlisining Senati o‘zini o‘zi tarqatib yuborish to‘g‘risida senatorlar umumiy sonining kamida uchdan ikki qismidan iborat ko‘pchilik ovozi bilan qaror qabul qilishi mumkin."
  },
  {
    number: 96,
    title: "Palatalarning vakolat muddati",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XVIII bob. O‘zbekiston Respublikasi Oliy Majlisi",
    seriesId: "s-oliy-majlis",
    fullText: "Vakolat muddati tugagach, O‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi va Senati tegishincha yangi chaqiriq Qonunchilik palatasi va Senati ish boshlaguniga qadar o‘z faoliyatini davom ettirib turadi.\nO‘zbekiston Respublikasi Oliy Majlisi Qonunchilik palatasi va Senatining birinchi majlislari tegishincha Qonunchilik palatasiga saylovdan keyin ikki oydan kechiktirmay va Senat tarkib topganidan keyin bir oydan kechiktirmay Markaziy saylov komissiyasi tomonidan chaqiriladi.\nO‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi majlislari sessiyalar davrida o‘tkaziladi. Sessiyalar, qoida tariqasida, sentyabrning birinchi ish kunidan boshlab kelgusi yilning iyun oyi oxirgi ish kuniga qadar o‘tkaziladi.\nO‘zbekiston Respublikasi Oliy Majlisining Senati majlislari zaruratga qarab, lekin yiliga kamida uch marta o‘tkaziladi.\nO‘zbekiston Respublikasi Oliy Majlisi palatalarining majlislari, agar ular ishida barcha deputatlar, senatorlar umumiy sonining yarmidan ko‘pi ishtirok etayotgan bo‘lsa, vakolatli hisoblanadi.\nKonstitutsiyaviy qonunlarni qabul qilishda barcha deputatlar, senatorlar umumiy sonining kamida uchdan ikki qismi ishtirok etishi shart.\nO‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi va Senati majlislarida, shuningdek ularning organlari majlislarida O‘zbekiston Respublikasi Prezidenti, Bosh vazir, Vazirlar Mahkamasining a’zolari, Konstitutsiyaviy sud, Oliy sud, Sudyalar oliy kengashi raislari, Bosh prokuror, Markaziy bank boshqaruvining raisi ishtirok etishlari mumkin. O‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi va uning organlari majlislarida Senat Raisi, O‘zbekiston Respublikasi Oliy Majlisining Senati va uning organlari majlislarida Qonunchilik palatasi Spikeri ishtirok etishi mumkin.\nO‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi va Senati alohida-alohida majlis o‘tkazadilar.\nO‘zbekiston Respublikasi Oliy Majlisi Qonunchilik palatasi va Senatining qo‘shma majlislari O‘zbekiston Respublikasi Prezidenti qasamyod qilganda, O‘zbekiston Respublikasi Prezidenti mamlakat ijtimoiy-iqtisodiy hayotining, ichki va tashqi siyosatining eng muhim masalalari yuzasidan nutq so‘zlaganda, chet davlatlarning rahbarlari nutq so‘zlaganda o‘tkaziladi. Palatalarning kelishuviga binoan qo‘shma majlislar boshqa masalalar yuzasidan ham o‘tkazilishi mumkin."
  },
  {
    number: 97,
    title: "Palatalar qarorlarini qabul qilish",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XVIII bob. O‘zbekiston Respublikasi Oliy Majlisi",
    seriesId: "s-oliy-majlis",
    fullText: "O‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi va Senati o‘z vakolatlariga kiritilgan masalalar yuzasidan qarorlar qabul qiladi.\nO‘zbekiston Respublikasi Oliy Majlisi Qonunchilik palatasi va Senatining qarorlari Qonunchilik palatasi deputatlari yoki Senat a’zolari umumiy sonining ko‘pchilik ovozi bilan qabul qilinadi, ushbu Konstitutsiyada nazarda tutilgan hollar bundan mustasno."
  },
  {
    number: 98,
    title: "Qonunchilik tashabbusi huquqi",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XVIII bob. O‘zbekiston Respublikasi Oliy Majlisi",
    seriesId: "s-oliy-majlis",
    fullText: "Qonunchilik tashabbusi huquqiga O‘zbekiston Respublikasi Prezidenti, davlat hokimiyatining oliy vakillik organi orqali Qoraqalpog‘iston Respublikasi, O‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi deputatlari, O‘zbekiston Respublikasi Vazirlar Mahkamasi ega. O‘zbekiston Respublikasining Konstitutsiyaviy sudi, Oliy sudi va Bosh prokurori ham o‘z vakolatlari jumlasiga kiritilgan masalalar bo‘yicha qonunchilik tashabbusi huquqiga egadir.\nQonunchilik tashabbusi huquqi qonun loyihasini qonunchilik tashabbusi huquqi sub’ektlari tomonidan O‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasiga kiritish orqali amalga oshiriladi.\nO‘zbekiston Respublikasining saylov huquqiga ega bo‘lgan, yuz ming nafardan kam bo‘lmagan fuqarolari, O‘zbekiston Respublikasi Oliy Majlisining Senati, O‘zbekiston Respublikasi Oliy Majlisining Inson huquqlari bo‘yicha vakili (ombudsman), O‘zbekiston Respublikasi Markaziy saylov komissiyasi qonunchilik takliflarini qonunchilik tashabbusi tartibida O‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasiga kiritishga haqli.\nQonun loyihalarini, qonunchilik takliflarini kiritish va ko‘rib chiqish tartibi qonun bilan belgilanadi."
  },
  {
    number: 99,
    title: "Qonunning qabul qilinishi",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XVIII bob. O‘zbekiston Respublikasi Oliy Majlisi",
    seriesId: "s-oliy-majlis",
    fullText: "Qonun Qonunchilik palatasi tomonidan qabul qilinib, Senat tomonidan ma’qullanib, O‘zbekiston Respublikasi Prezidenti tomonidan imzolangach va qonunda belgilangan tartibda rasmiy manbalarda e’lon qilingach, yuridik kuchga ega bo‘ladi.\nO‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi tomonidan qabul qilingan qonun qabul qilingan kundan e’tiboran o‘n kundan kechiktirmay O‘zbekiston Respublikasi Oliy Majlisining Senatiga yuboriladi.\nQonun O‘zbekiston Respublikasi Oliy Majlisining Senati tomonidan oltmish kun ichida ko‘rib chiqiladi va ma’qullangan taqdirda, imzolanishi va e’lon qilinishi uchun O‘zbekiston Respublikasi Prezidentiga o‘n kundan kechiktirmay yuboriladi.\nAgar O‘zbekiston Respublikasi Oliy Majlisining Senati qonunni ma’qullash yoki rad etish to‘g‘risida oltmish kun ichida qaror qabul qilmasa, Qonunchilik palatasi tomonidan qonun imzolanishi va e’lon qilinishi uchun O‘zbekiston Respublikasi Prezidentiga yuboriladi.\nO‘zbekiston Respublikasi Prezidenti qonunni oltmish kun ichida imzolaydi va e’lon qiladi.\nO‘zbekiston Respublikasi Oliy Majlisining Senati tomonidan rad etilgan qonun O‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasiga qaytariladi.\nAgar O‘zbekiston Respublikasi Oliy Majlisining Senati tomonidan rad etilgan qonunni qayta ko‘rib chiqishda Qonunchilik palatasi deputatlar umumiy sonining uchdan ikki qismidan iborat ko‘pchilik ovozi bilan qonunni yana ma’qullasa, qonun O‘zbekiston Respublikasi Oliy Majlisi tomonidan qabul qilingan hisoblanadi hamda imzolanishi va e’lon qilinishi uchun O‘zbekiston Respublikasi Prezidentiga Qonunchilik palatasi tomonidan yuboriladi.\nO‘zbekiston Respublikasi Oliy Majlisining Senati tomonidan rad etilgan qonun yuzasidan Qonunchilik palatasi va Senat yuzaga kelgan kelishmovchiliklarni bartaraf etish uchun Qonunchilik palatasi deputatlari va Senat a’zolari orasidan tenglik asosida kelishuv komissiyasini tuzishi mumkin. Palatalar kelishuv komissiyasi takliflarini qabul qilganda qonun odatdagi tartibda ko‘rib chiqilishi kerak.\nO‘zbekiston Respublikasi Prezidenti qonunni o‘z e’tirozlari bilan O‘zbekiston Respublikasi Oliy Majlisiga qaytarishga haqli.\nAgar qonun avvalgi qabul qilingan tahririda tegishincha O‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi deputatlari va Senati a’zolari umumiy sonining kamida uchdan ikki qismidan iborat ko‘pchilik ovozi bilan ma’qullansa, qonun O‘zbekiston Respublikasi Prezidenti tomonidan o‘n to‘rt kun ichida imzolanishi va e’lon qilinishi kerak.\nQonunlarning va boshqa normativ-huquqiy hujjatlarning e’lon qilinishi ular qo‘llanilishining majburiy shartidir."
  },
  {
    number: 100,
    title: "Qonunchilik palatasi Spikeri",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XVIII bob. O‘zbekiston Respublikasi Oliy Majlisi",
    seriesId: "s-oliy-majlis",
    fullText: "O‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi o‘z tarkibidan Qonunchilik palatasining Spikeri va uning o‘rinbosarlarini saylaydi.\nO‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi Spikeri va uning o‘rinbosarlari yashirin ovoz berish orqali deputatlar umumiy sonining ko‘pchilik ovozi bilan Qonunchilik palatasining vakolati muddatiga saylanadi.\nAyni bir shaxs surunkasiga ikki muddatdan ortiq O‘zbekiston Respublikasi Oliy Majlisi Qonunchilik palatasining Spikeri bo‘lishi mumkin emas.\nO‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi Spikeri va uning o‘rinbosarlari yashirin ovoz berish orqali Qonunchilik palatasi deputatlari umumiy sonining uchdan ikki qismidan ko‘prog‘ining ovozi bilan qabul qilingan Qonunchilik palatasi qaroriga binoan muddatidan ilgari chaqirib olinishi mumkin.\nO‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi Spikeri:\n1) Qonunchilik palatasining majlislarini chaqiradi, ularda raislik qiladi;\n2) Qonunchilik palatasi muhokamasiga kiritiladigan masalalarni tayyorlashga umumiy rahbarlik qiladi;\n3) Qonunchilik palatasi qo‘mitalari va komissiyalarining faoliyatini muvofiqlashtirib boradi;\n4) O‘zbekiston Respublikasi qonunlarining va Qonunchilik palatasi qarorlarining ijrosi ustidan nazoratni tashkil etadi;\n5) parlamentlararo aloqalarni amalga oshirish ishlariga hamda xalqaro parlament tashkilotlari ishi bilan bog‘liq Qonunchilik palatasi guruhlarining faoliyatiga rahbarlik qiladi;\n6) O‘zbekiston Respublikasi Oliy Majlisining Senati, boshqa davlat organlari, chet davlatlar, xalqaro va boshqa tashkilotlar bilan o‘zaro munosabatlarda Qonunchilik palatasi nomidan ish ko‘radi;\n7) Qonunchilik palatasi qarorlarini imzolaydi;\n8) ushbu Konstitutsiya va qonun hujjatlarida nazarda tutilgan boshqa vakolatlarni amalga oshiradi.\nO‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi Spikeri farmoyishlar chiqaradi."
  },
  {
    number: 101,
    title: "Senat Raisi",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XVIII bob. O‘zbekiston Respublikasi Oliy Majlisi",
    seriesId: "s-oliy-majlis",
    fullText: "O‘zbekiston Respublikasi Oliy Majlisining Senati o‘z tarkibidan Senat Raisi va uning o‘rinbosarlarini saylaydi. Senat Raisi O‘zbekiston Respublikasi Prezidentining taqdimiga binoan saylanadi.\nO‘zbekiston Respublikasi Oliy Majlisining Senati Raisi o‘rinbosarlaridan biri Qoraqalpog‘iston Respublikasining vakili bo‘ladi.\nO‘zbekiston Respublikasi Oliy Majlisining Senati Raisi va uning o‘rinbosarlari yashirin ovoz berish orqali senatorlar umumiy sonining ko‘pchilik ovozi bilan Senat vakolati muddatiga saylanadi.\nAyni bir shaxs surunkasiga ikki muddatdan ortiq O‘zbekiston Respublikasi Oliy Majlisi Senatining Raisi bo‘lishi mumkin emas.\nO‘zbekiston Respublikasi Oliy Majlisining Senati Raisi va uning o‘rinbosarlari yashirin ovoz berish orqali senatorlar umumiy sonining uchdan ikki qismidan ko‘prog‘ining ovozi bilan qabul qilingan Senat qaroriga binoan muddatidan ilgari chaqirib olinishi mumkin.\nO‘zbekiston Respublikasi Oliy Majlisining Senati Raisi:\n1) Senat majlislarini chaqiradi, ularda raislik qiladi;\n2) Senat muhokamasiga kiritiladigan masalalarni tayyorlashga umumiy rahbarlik qiladi;\n3) Senat qo‘mitalari va komissiyalarining faoliyatini muvofiqlashtirib boradi;\n4) O‘zbekiston Respublikasi qonunlarining va Senat qarorlarining ijrosi ustidan nazoratni tashkil etadi;\n5) parlamentlararo aloqalarni amalga oshirish ishlariga hamda xalqaro parlament tashkilotlari ishi bilan bog‘liq Senat guruhlarining faoliyatiga rahbarlik qiladi;\n6) O‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi, boshqa davlat organlari, chet davlatlar, xalqaro va boshqa tashkilotlar bilan o‘zaro munosabatlarda Senat nomidan ish ko‘radi;\n7) Senat qarorlarini imzolaydi;\n8) ushbu Konstitutsiya va qonun hujjatlarida nazarda tutilgan boshqa vakolatlarni amalga oshiradi.\nO‘zbekiston Respublikasi Oliy Majlisining Senati Raisi farmoyishlar chiqaradi."
  },
  {
    number: 102,
    title: "Palatalarning qo‘mitalari va komissiyalari",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XVIII bob. O‘zbekiston Respublikasi Oliy Majlisi",
    seriesId: "s-oliy-majlis",
    fullText: "O‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi qonun loyihalarini tayyorlash ishini olib borish, Qonunchilik palatasi muhokamasiga kiritiladigan masalalarni dastlabki tarzda ko‘rib chiqish va tayyorlash, O‘zbekiston Respublikasi qonunlari hamda Qonunchilik palatasi tomonidan qabul qilinadigan qarorlarning ijrosini nazorat qilish uchun o‘z vakolatlari muddatiga Qonunchilik palatasi deputatlari orasidan qo‘mitalarni saylaydi.\nO‘zbekiston Respublikasi Oliy Majlisining Senati Senat muhokamasiga kiritiladigan masalalarni dastlabki tarzda ko‘rib chiqish va tayyorlash, O‘zbekiston Respublikasi qonunlari hamda Senat tomonidan qabul qilinadigan qarorlarning ijrosini nazorat qilish uchun o‘z vakolatlari muddatiga senatorlar orasidan qo‘mitalarni saylaydi.\nO‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi va Senati, zarurat bo‘lgan taqdirda, muayyan vazifalarni bajarish uchun deputatlar, senatorlar orasidan komissiyalar tuzadi."
  },
  {
    number: 103,
    title: "Faktlarni o‘rganish bo‘yicha komissiyalar",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XVIII bob. O‘zbekiston Respublikasi Oliy Majlisi",
    seriesId: "s-oliy-majlis",
    fullText: "Mamlakatning xavfsizligi, barqaror rivojlanishi asoslariga salbiy ta’sir ko‘rsatishi mumkin bo‘lgan, inson huquqlari va erkinliklariga, jamiyat va davlat manfaatlariga tahdid soladigan faktlar va voqealarni o‘rganish maqsadida O‘zbekiston Respublikasi Oliy Majlisi Qonunchilik palatasi va Senatining qo‘shma qarori bilan parlament tekshiruvi o‘tkazilishi mumkin.\nParlament tekshiruvini o‘tkazish uchun O‘zbekiston Respublikasi Oliy Majlisi Qonunchilik palatasi deputatlari va Senati a’zolari orasidan tenglik asosida maxsus komissiya tuzilib, u o‘z faoliyatini qonunga muvofiq amalga oshiradi."
  },
  {
    number: 104,
    title: "Deputat va senatorlarning maqomi",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XVIII bob. O‘zbekiston Respublikasi Oliy Majlisi",
    seriesId: "s-oliy-majlis",
    fullText: "O‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi deputatlariga va Senati a’zolariga ularning deputatlik yoki senatorlik faoliyati bilan bog‘liq xarajatlar belgilangan tartibda qoplanadi.\nQonunchilik palatasi deputatlari hamda Senatda doimiy asosda ishlovchi Senat a’zolari o‘z vakolatlari davrida ilmiy, ijodiy va pedagogik faoliyatdan tashqari haq to‘lanadigan boshqa turdagi faoliyat bilan shug‘ullanishlari mumkin emas.\nO‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi deputati va Senati a’zosi daxlsizlik huquqidan foydalanadilar. Ular tegishincha Qonunchilik palatasi yoki Senatning roziligisiz jinoiy javobgarlikka tortilishi, ushlab turilishi, qamoqqa olinishi yoki sud tartibida beriladigan ma’muriy jazo choralariga tortilishi mumkin emas."
  },
  {
    number: 105,
    title: "Prezident — davlat boshlig‘i",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XIX bob. O‘zbekiston Respublikasining Prezidenti",
    seriesId: "s-prezident",
    fullText: "O‘zbekiston Respublikasining Prezidenti davlat boshlig‘idir va davlat hokimiyati organlarining kelishilgan holda faoliyat yuritishini hamda hamkorligini ta’minlaydi."
  },
  {
    number: 106,
    title: "Prezidentlikka nomzodga qo‘yiladigan talablar",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XIX bob. O‘zbekiston Respublikasining Prezidenti",
    seriesId: "s-prezident",
    fullText: "O‘zbekiston Respublikasi Prezidenti lavozimiga o‘ttiz besh yoshdan kichik bo‘lmagan, davlat tilini yaxshi biladigan, bevosita saylovgacha kamida 10 yil O‘zbekiston hududida muqim yashayotgan O‘zbekiston Respublikasi fuqarosi saylanishi mumkin. Ayni bir shaxs surunkasiga ikki muddatdan ortiq O‘zbekiston Respublikasining Prezidenti bo‘lishi mumkin emas.\nO‘zbekiston Respublikasining Prezidenti O‘zbekiston Respublikasining fuqarolari tomonidan umumiy, teng va to‘g‘ridan-to‘g‘ri saylov huquqi asosida yashirin ovoz berish yo‘li bilan yetti yil muddatga saylanadi. O‘zbekiston Respublikasining Prezidentini saylash tartibi qonun bilan belgilanadi."
  },
  {
    number: 107,
    title: "Prezident faoliyatiga oid cheklovlar",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XIX bob. O‘zbekiston Respublikasining Prezidenti",
    seriesId: "s-prezident",
    fullText: "O‘zbekiston Respublikasi Prezidenti o‘z vazifasini bajarib turgan davrda boshqa haq to‘lanadigan lavozimni egallashi, vakillik organining deputati bo‘lishi, tadbirkorlik faoliyati bilan shug‘ullanishi mumkin emas.\nO‘zbekiston Respublikasi Prezidentining shaxsi daxlsizdir va qonun bilan muhofaza etiladi."
  },
  {
    number: 108,
    title: "Prezidentning qasamyodi",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XIX bob. O‘zbekiston Respublikasining Prezidenti",
    seriesId: "s-prezident",
    fullText: "O‘zbekiston Respublikasi Prezidenti O‘zbekiston Respublikasi Oliy Majlisi yig‘ilishida quyidagi qasamyodni qabul qilgan paytdan boshlab o‘z lavozimiga kirishgan hisoblanadi:\n«O‘zbekiston xalqiga sadoqat bilan xizmat qilishga, respublikaning Konstitutsiyasi va qonunlariga qat’iy rioya etishga, fuqarolarning huquqlari va erkinliklariga kafolat berishga, O‘zbekiston Respublikasi Prezidenti zimmasiga yuklatilgan vazifalarni vijdonan bajarishga tantanali qasamyod qilaman»."
  },
  {
    number: 109,
    title: "Prezidentning vakolatlari",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XIX bob. O‘zbekiston Respublikasining Prezidenti",
    seriesId: "s-prezident",
    fullText: "O‘zbekiston Respublikasining Prezidenti:\n1) fuqarolarning huquqlari va erkinliklariga, O‘zbekiston Respublikasining Konstitutsiyasi va qonunlariga rioya etilishining, O‘zbekiston Respublikasi suvereniteti, xavfsizligi va hududiy yaxlitligining kafilidir, milliy-davlat tuzilishi masalalariga doir qarorlarni amalga oshirish yuzasidan zarur chora-tadbirlar ko‘radi;\n2) mamlakat ichkarisida va xalqaro munosabatlarda O‘zbekiston Respublikasi nomidan ish ko‘radi;\n3) muzokaralar olib boradi hamda O‘zbekiston Respublikasining shartnoma va bitimlarini imzolaydi, respublika tomonidan tuzilgan shartnomalarga, bitimlarga va uning qabul qilingan majburiyatlariga rioya etilishini ta’minlaydi;\n4) o‘z huzurida akkreditatsiyadan o‘tgan diplomatik hamda boshqa vakillarning ishonch va chaqiruv yorliqlarini qabul qiladi;\n5) O‘zbekiston Respublikasining chet davlatlardagi va xalqaro tashkilotlar huzuridagi diplomatik hamda boshqa vakolatxonalarining rahbarlarini tayinlash uchun nomzodlarni O‘zbekiston Respublikasi Oliy Majlisining Senatiga taqdim etadi;\n6) O‘zbekiston Respublikasi xalqiga hamda Oliy Majlisiga mamlakat ichki va tashqi siyosatini amalga oshirishning eng muhim masalalari yuzasidan murojaat qilish huquqiga ega;\n7) vazirliklarni va boshqa respublika ijro etuvchi hokimiyat organlarini tuzadi hamda tugatadi, shu masalalarga doir farmonlarni keyinchalik O‘zbekiston Respublikasi Oliy Majlisining Senati tasdig‘iga kiritadi;\n8) Senat Raisi lavozimiga saylash uchun nomzodni O‘zbekiston Respublikasi Oliy Majlisining Senatiga taqdim etadi;\n9) O‘zbekiston Respublikasi Bosh vazirini, O‘zbekiston Respublikasi Vazirlar Mahkamasi a’zolarini O‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi ma’qullaganidan keyin lavozimga tayinlaydi va ularni lavozimidan ozod etadi;\n10) qo‘mitalar, agentliklar va boshqa respublika davlat organlari rahbarlarini qonunchilikka muvofiq lavozimga tayinlaydi va lavozimidan ozod etadi;\n11) O‘zbekiston Respublikasi Bosh prokurorini, O‘zbekiston Respublikasi Hisob palatasi raisini O‘zbekiston Respublikasi Oliy Majlisining Senati ma’qullaganidan keyin lavozimga tayinlaydi va ularni lavozimidan ozod etadi;\n12) O‘zbekiston Respublikasi Oliy Majlisining Senati bilan maslahatlashuvlardan keyin O‘zbekiston Respublikasi Davlat xavfsizlik xizmati raisini lavozimga tayinlaydi va uni lavozimidan ozod etadi;\n13) O‘zbekiston Respublikasi Oliy Majlisining Senatiga O‘zbekiston Respublikasi Konstitutsiyaviy sudi, O‘zbekiston Respublikasi Oliy sudi, O‘zbekiston Respublikasi Sudyalar oliy kengashi tarkiblariga nomzodlarni, shuningdek O‘zbekiston Respublikasi Markaziy banki boshqaruvining raisi, respublika korrupsiyaga qarshi kurashish organining rahbari va respublika monopoliyaga qarshi organining rahbari lavozimlariga nomzodlarni taqdim etadi;\n14) O‘zbekiston Respublikasi Sudyalar oliy kengashining taqdimiga binoan viloyatlar va Toshkent shahar sudlari raislarini va rais o‘rinbosarlarini, O‘zbekiston Respublikasi Harbiy sudi raisini tayinlaydi va lavozimidan ozod etadi;\n15) viloyatlar hokimlarini va Toshkent shahar hokimini tayinlaydi hamda lavozimidan ozod etadi. Konstitutsiyani, qonunlarni buzgan yoki hokim sha’ni va qadr-qimmatiga dog‘ tushiradigan xatti-harakat sodir etgan tuman va shahar hokimlarini O‘zbekiston Respublikasi Prezidenti o‘z qarori bilan lavozimidan ozod etishga haqli;\n16) respublika ijro etuvchi hokimiyat organlarining va hokimlarning hujjatlarini to‘xtatadi, bekor qiladi; O‘zbekiston Respublikasi Vazirlar Mahkamasi majlislarida raislik qilishga haqli;\n17) O‘zbekiston Respublikasining qonunlarini imzolaydi va e’lon qiladi; qonunni o‘z e’tirozlari bilan takroran muhokama qilish va ovozga qo‘yish uchun O‘zbekiston Respublikasi Oliy Majlisiga qaytarishga haqli;\n18) O‘zbekiston Respublikasiga hujum qilinganda yoki tajovuzdan bir-birini mudofaa qilish yuzasidan tuzilgan shartnoma majburiyatlarini bajarish zaruriyati tug‘ilganda urush holati, umumiy yoki qisman safarbarlik e’lon qiladi va qabul qilgan qarorini uch kun ichida O‘zbekiston Respublikasi Oliy Majlisi palatalarining tasdig‘iga kiritadi;\n19) alohida hollarda (real tashqi xavf, ommaviy tartibsizliklar, yirik halokat, tabiiy ofat, epidemiyalar) fuqarolarning xavfsizligini ta’minlashni ko‘zlab, O‘zbekiston Respublikasining butun hududida yoki uning ayrim joylarida favqulodda holat joriy etadi va qabul qilgan qarorini uch kun ichida O‘zbekiston Respublikasi Oliy Majlisining palatalari tasdig‘iga kiritadi. Favqulodda holat joriy etish shartlari va tartibi qonun bilan belgilanadi;\n20) O‘zbekiston Respublikasi Qurolli Kuchlarining Oliy Bosh qo‘mondoni hisoblanadi, Qurolli Kuchlarning oliy qo‘mondonlarini tayinlaydi va lavozimidan ozod etadi, oliy harbiy unvonlar beradi;\n21) O‘zbekiston Respublikasining ordenlari, medallari va yorlig‘i bilan mukofotlaydi, O‘zbekiston Respublikasining malakaviy va faxriy unvonlarini beradi;\n22) O‘zbekiston Respublikasining fuqaroligiga va siyosiy boshpana berishga oid masalalarni hal etadi;\n23) amnistiya to‘g‘risidagi hujjatlarni qabul qilish haqida O‘zbekiston Respublikasi Oliy Majlisining Senatiga taqdimnomalar kiritadi va O‘zbekiston Respublikasining sudlari tomonidan hukm qilingan shaxslarni afv etadi;\n24) O‘zbekiston Respublikasi Prezidenti huzuridagi Xavfsizlik kengashini tuzadi va unga boshchilik qiladi, o‘z vakolatlari amalga oshirilishini ta’minlash maqsadida O‘zbekiston Respublikasi Prezidenti Administratsiyasini, shuningdek O‘zbekiston Respublikasi Prezidenti huzuridagi maslahat-kengash organlarini va boshqa organlarni shakllantiradi;\n25) ushbu Konstitutsiya va qonunlarda nazarda tutilgan boshqa vakolatlarni amalga oshiradi.\nO‘zbekiston Respublikasi Prezidenti o‘z vakolatlarini bajarishni davlat organlariga yoki mansabdor shaxslarga topshirishga haqli emas."
  },
  {
    number: 110,
    title: "Prezident hujjatlari",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XIX bob. O‘zbekiston Respublikasining Prezidenti",
    seriesId: "s-prezident",
    fullText: "O‘zbekiston Respublikasining Prezidenti Konstitutsiyaga va qonunlarga asoslanib hamda ularni ijro etish yuzasidan respublikaning butun hududida majburiy kuchga ega bo‘lgan farmonlar, qarorlar va farmoyishlar chiqaradi."
  },
  {
    number: 111,
    title: "Palatalar vakolatini muddatidan oldin tugatish",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XIX bob. O‘zbekiston Respublikasining Prezidenti",
    seriesId: "s-prezident",
    fullText: "Qonunchilik palatasi yoki Senat tarkibida ularning normal faoliyatiga tahdid soluvchi hal qilib bo‘lmaydigan ixtiloflar yuz berganda yoxud ular bir necha marta O‘zbekiston Respublikasining Konstitutsiyasiga zid qarorlar qabul qilgan taqdirda, shuningdek Qonunchilik palatasi bilan Senat o‘rtasida O‘zbekiston Respublikasi Oliy Majlisining normal faoliyatiga tahdid soluvchi hal qilib bo‘lmaydigan ixtiloflar yuz berganda O‘zbekiston Respublikasi Prezidentining O‘zbekiston Respublikasi Konstitutsiyaviy sudi bilan bamaslahat qabul qilgan qarori asosida O‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi, Senati tarqatib yuborilishi mumkin.\nO‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi, Senati tarqatib yuborilgan taqdirda yangi saylov uch oy mobaynida o‘tkaziladi.\nO‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi va Senati favqulodda holat amal qilishi davrida tarqatib yuborilishi mumkin emas."
  },
  {
    number: 112,
    title: "Prezident vazifalarini bajara olmaganda",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XIX bob. O‘zbekiston Respublikasining Prezidenti",
    seriesId: "s-prezident",
    fullText: "O‘zbekiston Respublikasining amaldagi Prezidenti o‘z vazifalarini bajara olmaydigan holatlarda uning vazifa va vakolatlari vaqtincha O‘zbekiston Respublikasi Oliy Majlisi Senati Raisining zimmasiga yuklatiladi, bunda uch oy muddat ichida qonunga to‘liq muvofiq holda O‘zbekiston Respublikasi Prezidenti saylovi o‘tkaziladi."
  },
  {
    number: 113,
    title: "Sobiq Prezidentning maqomi",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XIX bob. O‘zbekiston Respublikasining Prezidenti",
    seriesId: "s-prezident",
    fullText: "Vakolati tugashi munosabati bilan iste’foga chiqqan O‘zbekiston Respublikasi Prezidenti umrbod O‘zbekiston Respublikasi Oliy Majlisi Senati a’zosi lavozimini egallaydi."
  },
  {
    number: 114,
    title: "Vazirlar Mahkamasi",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XX bob. O‘zbekiston Respublikasi Vazirlar Mahkamasi",
    seriesId: "s-hukumat",
    fullText: "O‘zbekiston Respublikasi Vazirlar Mahkamasi ijro etuvchi hokimiyatni amalga oshiradi. O‘zbekiston Respublikasi Vazirlar Mahkamasi O‘zbekiston Respublikasi Bosh vaziri, uning o‘rinbosarlari va vazirlardan iborat. Qoraqalpog‘iston Respublikasi hukumatining boshlig‘i Vazirlar Mahkamasi tarkibiga o‘z lavozimi bo‘yicha kiradi.\nVazirlar Mahkamasi o‘z faoliyatini ijro etuvchi hokimiyat faoliyatining O‘zbekiston Respublikasi Prezidenti tomonidan belgilanadigan asosiy yo‘nalishlari doirasida amalga oshiradi."
  },
  {
    number: 115,
    title: "Vazirlar Mahkamasining vakolatlari",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XX bob. O‘zbekiston Respublikasi Vazirlar Mahkamasi",
    seriesId: "s-hukumat",
    fullText: "O‘zbekiston Respublikasi Vazirlar Mahkamasi:\n1) samarali iqtisodiy, ijtimoiy, soliq va byudjet siyosati amalga oshirilishi, ilm-fan, madaniyat, ta’lim, sog‘liqni saqlashni hamda iqtisodiyotning va ijtimoiy sohaning boshqa tarmoqlarini rivojlantirishga doir dasturlarning ishlab chiqilishi hamda bajarilishi uchun javobgar bo‘ladi;\n2) barqaror iqtisodiy o‘sishni, makroiqtisodiy barqarorlikni ta’minlash, kambag‘allikni qisqartirish, aholi uchun munosib turmush sharoitlarini yaratish, oziq-ovqat xavfsizligini ta’minlash, qulay investitsiyaviy muhitni yaratish, hududlarni kompleks va barqaror rivojlantirish bo‘yicha choralar ko‘radi;\n3) aholini, shu jumladan nogironligi bo‘lgan shaxslarni ijtimoiy himoya qilish tizimining samarali faoliyat ko‘rsatishini ta’minlaydi;\n4) atrof-muhitni muhofaza qilish, tabiiy boyliklarni va biologik xilma-xillikni saqlash, iqlim o‘zgarishiga, epidemiyalarga, pandemiyalarga qarshi kurashish hamda ularning oqibatlarini yumshatish sohalarida yagona davlat siyosati amalga oshirilishini ta’minlaydi;\n5) yoshlarga oid davlat siyosatining amalga oshirilishini ta’minlaydi, oilani qo‘llab-quvvatlash, mustahkamlash va himoya qilish, an’anaviy oilaviy qadriyatlarni saqlash bo‘yicha choralar ko‘radi;\n6) fuqarolik jamiyati institutlarini qo‘llab-quvvatlash chora-tadbirlarini amalga oshiradi, ijtimoiy-iqtisodiy rivojlantirish hamda ijtimoiy sheriklik dasturlarini ishlab chiqish va amalga oshirishda ularning ishtirok etishini ta’minlaydi;\n7) fuqarolarning iqtisodiy, ijtimoiy hamda boshqa huquqlari va qonuniy manfaatlarini himoya qilish bo‘yicha chora-tadbirlarni amalga oshiradi;\n8) O‘zbekiston Respublikasi Konstitutsiyasi va qonunlari, Oliy Majlis palatalari qarorlari, O‘zbekiston Respublikasi Prezidenti farmonlari, qarorlari va farmoyishlari ijrosini ta’minlaydi;\n9) ijro etuvchi hokimiyat organlari ishini muvofiqlashtiradi va yo‘naltiradi, ularning faoliyati ustidan qonunda belgilangan tartibda nazoratni amalga oshiradi;\n10) ijro etuvchi hokimiyat organlarining ishida ochiqlik va shaffoflikni, qonuniylik va samaradorlikni ta’minlash, ularning faoliyatida korrupsiya holatlariga qarshi kurashish, davlat xizmatlarining sifatini oshirish va ulardan foydalanish imkoniyatini kengaytirish bo‘yicha choralar ko‘radi;\n11) O‘zbekiston Respublikasi Oliy Majlisi Qonunchilik palatasiga mamlakat ijtimoiy-iqtisodiy hayotining eng muhim masalalari yuzasidan har yilgi ma’ruzalarni taqdim etadi;\n12) ushbu Konstitutsiya va qonunlarda nazarda tutilgan boshqa vakolatlarni amalga oshiradi."
  },
  {
    number: 116,
    title: "Vazirlar Mahkamasi qarorlarining majburiyligi",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XX bob. O‘zbekiston Respublikasi Vazirlar Mahkamasi",
    seriesId: "s-hukumat",
    fullText: "Vazirlar Mahkamasi konstitutsiyaviy normalar doirasida va qonunchilikka muvofiq O‘zbekiston Respublikasining butun hududidagi barcha organlar, korxonalar, muassasalar, tashkilotlar, mansabdor shaxslar va fuqarolar tomonidan bajarilishi majburiy bo‘lgan qarorlar va farmoyishlar chiqaradi.\nVazirlar Mahkamasi o‘z faoliyatida O‘zbekiston Respublikasi Oliy Majlisi va O‘zbekiston Respublikasi Prezidenti oldida javobgardir.\nAmaldagi Vazirlar Mahkamasi yangi saylangan O‘zbekiston Respublikasi Oliy Majlisi oldida o‘z vakolatlarini zimmasidan soqit qiladi, biroq Vazirlar Mahkamasining yangi tarkibi shakllantirilguniga qadar O‘zbekiston Respublikasi Prezidentining qaroriga muvofiq o‘z faoliyatini davom ettirib turadi."
  },
  {
    number: 117,
    title: "Bosh vazirning vakolatlari",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XX bob. O‘zbekiston Respublikasi Vazirlar Mahkamasi",
    seriesId: "s-hukumat",
    fullText: "O‘zbekiston Respublikasi Bosh vaziri:\n1) Vazirlar Mahkamasi faoliyatini tashkil etadi va unga rahbarlik qiladi, uning samarali ishlashi uchun shaxsan javobgar bo‘ladi;\n2) Vazirlar Mahkamasining majlislarida raislik qiladi, uning qarorlarini imzolaydi;\n3) xalqaro munosabatlarda O‘zbekiston Respublikasi Vazirlar Mahkamasi nomidan ish ko‘radi;\n4) O‘zbekiston Respublikasi qonunlarida nazarda tutilgan boshqa vazifalarni bajaradi."
  },
  {
    number: 118,
    title: "Bosh vazirni tayinlash tartibi",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XX bob. O‘zbekiston Respublikasi Vazirlar Mahkamasi",
    seriesId: "s-hukumat",
    fullText: "O‘zbekiston Respublikasi Bosh vaziri nomzodi O‘zbekiston Respublikasi Oliy Majlisi palatalarining mansabdor shaxslari saylangandan va organlari shakllangandan so‘ng bir oy ichida yoki Bosh vazir lavozimidan ozod etilganidan keyin yoxud Bosh vazir, Vazirlar Mahkamasining amaldagi tarkibi iste’foga chiqqanidan keyin bir oy ichida Qonunchilik palatasi ko‘rib chiqishi va ma’qullashi uchun O‘zbekiston Respublikasi Prezidenti tomonidan barcha siyosiy partiyalar fraksiyalari bilan maslahatlashuvlar o‘tkazilganidan so‘ng taqdim etiladi.\nO‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi O‘zbekiston Respublikasi Prezidenti tomonidan taqdim etilgan O‘zbekiston Respublikasi Bosh vaziri nomzodini taqdimnoma kiritilgan kundan e’tiboran o‘n kun ichida ko‘rib chiqadi.\nBosh vazir lavozimiga nomzod O‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasida uning nomzodi ko‘rib chiqilayotganda Vazirlar Mahkamasining yaqin muddatga va uzoq istiqbolga mo‘ljallangan harakat dasturini taqdim etadi.\nBosh vazir nomzodi uning uchun O‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi deputatlari umumiy sonining yarmidan ko‘pi tomonidan ovoz berilgan taqdirda ma’qullangan hisoblanadi.\nBosh vazir lavozimiga taqdim etilgan nomzod uch marta rad etilgan taqdirda, O‘zbekiston Respublikasi Prezidenti Bosh vazirni tayinlaydi va O‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasini tarqatib yuborishga haqli.\nO‘zbekiston Respublikasi Vazirlar Mahkamasining a’zolari ularning nomzodlari O‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi tomonidan ma’qullanganidan keyin O‘zbekiston Respublikasi Prezidenti tomonidan lavozimga tayinlanadi.\nO‘zbekiston Respublikasi Prezidenti Bosh vazirni, O‘zbekiston Respublikasi Vazirlar Mahkamasining amaldagi tarkibini yoki a’zosini iste’foga chiqarishga haqli.\nO‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi O‘zbekiston Respublikasi Vazirlar Mahkamasi a’zosining o‘z faoliyatiga oid masalalar yuzasidan hisobotini eshitishga haqli. Vazirlar Mahkamasi a’zosining hisobotini eshitish yakunlariga ko‘ra Qonunchilik palatasi uni iste’foga chiqarish to‘g‘risidagi taklifni O‘zbekiston Respublikasi Prezidentiga ko‘rib chiqish uchun kiritishga haqli.\nO‘zbekiston Respublikasi Vazirlar Mahkamasi a’zolari parlament so‘rovlariga va Qonunchilik palatasi deputatining, Senat a’zosining so‘rovlariga qonunda belgilangan tartibda javob berishi shart.\nVazirlar Mahkamasining faoliyatini tashkil etish tartibi va vakolat doirasi qonun bilan belgilanadi."
  },
  {
    number: 119,
    title: "Bosh vazir va Qonunchilik palatasi o‘rtasidagi ziddiyatlar",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XX bob. O‘zbekiston Respublikasi Vazirlar Mahkamasi",
    seriesId: "s-hukumat",
    fullText: "O‘zbekiston Respublikasi Bosh vaziri va O‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi o‘rtasida ziddiyatlar doimiy tus olgan holda Qonunchilik palatasi deputatlari umumiy sonining kamida uchdan bir qismi tomonidan O‘zbekiston Respublikasi Prezidenti nomiga rasman kiritilgan taklif bo‘yicha O‘zbekiston Respublikasi Oliy Majlisi Qonunchilik palatasining muhokamasiga Bosh vazirga nisbatan ishonchsizlik votumi bildirish haqidagi masala kiritiladi.\nBosh vazirga nisbatan ishonchsizlik votumi, agar O‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi deputatlari umumiy sonining kamida uchdan ikki qismi ovoz bersa, qabul qilingan hisoblanadi. Bunday holatda O‘zbekiston Respublikasi Prezidenti Bosh vazirni lavozimidan ozod etish to‘g‘risida qaror qabul qiladi. Bunda O‘zbekiston Respublikasi Vazirlar Mahkamasining butun tarkibi Bosh vazir bilan birga iste’foga chiqadi."
  },
  {
    number: 120,
    title: "Xalq deputatlari Kengashlari",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXI bob. Mahalliy davlat hokimiyati asoslari. Fuqarolarning o‘zini o‘zi boshqarish organlari",
    seriesId: "s-hukumat",
    fullText: "Viloyatlar, tumanlar va shaharlarda (tumanga bo‘ysunadigan shaharlardan tashqari) xalq deputatlari Kengashlari davlat hokimiyati vakillik organlaridir.\nXalq deputatlari Kengashiga uning deputatlari orasidan qonunga muvofiq saylanadigan rais boshchilik qiladi.\nViloyat, tuman, shahar hokimi lavozimini egallab turgan shaxs bir vaqtning o‘zida xalq deputatlari Kengashining raisi lavozimini egallashi mumkin emas.\nXalq deputatlari Kengashlarining vakolatlari muddati — besh yil. Ayni bir shaxs surunkasiga ikki muddatdan ortiq ayni bir viloyat, tuman, shahar xalq deputatlari Kengashining raisi etib saylanishi mumkin emas.\nXalq deputatlari Kengashlari deputatlari saylovi va xalq deputatlari Kengashlarining faoliyatini tashkil etish tartibi qonun bilan belgilanadi.\nYangidan tashkil etilgan ma’muriy-hududiy birliklarda xalq deputatlari Kengashlariga saylov xalq deputatlari Kengashlariga navbatdagi umumiy saylovlarga qadar qolgan davrdan oshmaydigan muddatga o‘tkaziladi."
  },
  {
    number: 121,
    title: "Hokim",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXI bob. Mahalliy davlat hokimiyati asoslari. Fuqarolarning o‘zini o‘zi boshqarish organlari",
    seriesId: "s-hukumat",
    fullText: "Tegishli hududdagi ijro etuvchi hokimiyatga viloyat, tuman va shahar hokimi boshchilik qiladi.\nHokimlarning vakolatlari muddati — besh yil. Ayni bir shaxs surunkasiga ikki muddatdan ortiq ayni bir viloyat, tuman, shaharning hokimi etib tayinlanishi mumkin emas.\nHokimlarning faoliyatini tashkil etish tartibi qonun bilan belgilanadi."
  },
  {
    number: 122,
    title: "Xalq deputatlari Kengashlarining vakolatlari",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXI bob. Mahalliy davlat hokimiyati asoslari. Fuqarolarning o‘zini o‘zi boshqarish organlari",
    seriesId: "s-hukumat",
    fullText: "Xalq deputatlari Kengashlarining vakolatlari quyidagilardan iborat:\n1) tegishli mahalliy byudjetlarni ko‘rib chiqish va qabul qilish, ularning ijro etilishi ustidan nazoratni amalga oshirish;\n2) hududlarni ijtimoiy-iqtisodiy rivojlantirish va aholini ijtimoiy himoya qilish dasturlarini tasdiqlash;\n3) hokimni lavozimga tasdiqlash, uning faoliyati to‘g‘risidagi hisobotlarni eshitish;\n4) ushbu Konstitutsiya va qonunlarda nazarda tutilgan boshqa vakolatlarni amalga oshirish."
  },
  {
    number: 123,
    title: "Hokimlarning vakolatlari",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXI bob. Mahalliy davlat hokimiyati asoslari. Fuqarolarning o‘zini o‘zi boshqarish organlari",
    seriesId: "s-hukumat",
    fullText: "Viloyatlar, tumanlar, shaharlar hokimlarining vakolatlari quyidagilardan iborat:\n1) O‘zbekiston Respublikasining Konstitutsiyasi va qonunlarini, Oliy Majlis palatalarining qarorlarini, O‘zbekiston Respublikasi Prezidentining farmonlari, qarorlari hamda farmoyishlarini, Vazirlar Mahkamasining, yuqori turuvchi hokimlarning va tegishli xalq deputatlari Kengashlarining qarorlarini bajarish;\n2) hududlarni iqtisodiy, ijtimoiy, madaniy va ekologik jihatdan rivojlantirishni ta’minlashga qaratilgan chora-tadbirlarni amalga oshirish;\n3) mahalliy byudjetni shakllantirish va ijro etish;\n4) ushbu Konstitutsiya va qonunlarda nazarda tutilgan boshqa vakolatlarni amalga oshirish."
  },
  {
    number: 124,
    title: "Hokimlarni tayinlash tartibi",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXI bob. Mahalliy davlat hokimiyati asoslari. Fuqarolarning o‘zini o‘zi boshqarish organlari",
    seriesId: "s-hukumat",
    fullText: "Viloyat va Toshkent shahar hokimi O‘zbekiston Respublikasi Prezidenti tomonidan qonunga muvofiq tayinlanadi va lavozimidan ozod etiladi.\nTuman va shaharlarning hokimlari viloyat, Toshkent shahar hokimi tomonidan tayinlanadi va lavozimidan ozod etiladi hamda tegishli xalq deputatlari Kengashi tomonidan tasdiqlanadi.\nTumanga bo‘ysunadigan shaharlarning hokimlari tuman hokimi tomonidan tayinlanadi va lavozimidan ozod etiladi hamda xalq deputatlari tuman Kengashi tomonidan tasdiqlanadi."
  },
  {
    number: 125,
    title: "Hokimning javobgarligi",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXI bob. Mahalliy davlat hokimiyati asoslari. Fuqarolarning o‘zini o‘zi boshqarish organlari",
    seriesId: "s-hukumat",
    fullText: "Viloyat, tuman va shahar hokimi o‘z vakolatlarini yakkaboshchilik asosida amalga oshiradi hamda o‘zi rahbarlik qilayotgan organlarning qarorlari va harakatlari uchun shaxsan javobgar bo‘ladi.\nViloyat, tuman va shahar hokimi tegishli xalq deputatlari Kengashiga viloyatni, tumanni, shaharni ijtimoiy-iqtisodiy rivojlantirishning eng muhim va dolzarb masalalari yuzasidan hisobotlar taqdim etadi, ushbu hisobotlar bo‘yicha xalq deputatlari Kengashi tomonidan tegishli qarorlar qabul qilinadi."
  },
  {
    number: 126,
    title: "Mahalliy qarorlarning majburiyligi",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXI bob. Mahalliy davlat hokimiyati asoslari. Fuqarolarning o‘zini o‘zi boshqarish organlari",
    seriesId: "s-hukumat",
    fullText: "Xalq deputatlari Kengashi va hokim o‘z vakolatlari doirasida tegishli hududdagi barcha tashkilotlar, shuningdek mansabdor shaxslar va fuqarolar tomonidan bajarilishi majburiy bo‘lgan qarorlar qabul qiladi."
  },
  {
    number: 127,
    title: "Fuqarolarning o‘zini o‘zi boshqarish organlari",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXI bob. Mahalliy davlat hokimiyati asoslari. Fuqarolarning o‘zini o‘zi boshqarish organlari",
    seriesId: "s-hukumat",
    fullText: "Shaharchalar, qishloqlar va ovullarda, shuningdek shaharlar, shaharchalar, qishloqlar va ovullardagi mahallalarda fuqarolarning yig‘inlari o‘zini o‘zi boshqarish organlari bo‘lib, ular raisni saylaydi.\nFuqarolarning o‘zini o‘zi boshqarish organlari davlat hokimiyati organlari tizimiga kirmaydi hamda mahalliy ahamiyatga molik masalalarni fuqarolarning manfaatlaridan, rivojlanishning tarixiy o‘ziga xos xususiyatlaridan, shuningdek milliy qadriyatlardan, mahalliy urf-odatlar va an’analardan kelib chiqqan holda, qonunga muvofiq mustaqil ravishda hal etishga haqli.\nDavlat fuqarolarning o‘zini o‘zi boshqarish organlari faoliyatini amalga oshirishi uchun zarur shart-sharoitlar yaratadi, ularga qonunda belgilangan vakolatlarini amalga oshirishida ko‘maklashadi.\nFuqarolarning o‘zini o‘zi boshqarish organlari saylovi tartibi, ularning faoliyatini tashkil etish va vakolatlari qonun bilan belgilanadi."
  },
  {
    number: 128,
    title: "Saylov huquqi",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXII bob. Saylov tizimi",
    seriesId: "s-hukumat",
    fullText: "O‘zbekiston Respublikasining fuqarolari davlat hokimiyati vakillik organlariga saylash va saylanish huquqiga egadirlar. Har bir saylovchi bir ovozga ega. Ovoz berish huquqi, o‘z xohish-irodasini bildirish tengligi va erkinligi qonun bilan kafolatlanadi.\nO‘zbekiston Respublikasi Prezidenti saylovi, O‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasiga hamda Qoraqalpog‘iston Respublikasi Jo‘qorg‘i Kengesiga, viloyatlar, tumanlar, shaharlar davlat hokimiyati vakillik organlariga saylov tegishincha ularning konstitutsiyaviy vakolat muddati tugaydigan yilda — oktyabr oyi uchinchi o‘n kunligining birinchi yakshanbasida o‘tkaziladi, bundan ushbu Konstitutsiyada nazarda tutilgan muddatidan ilgari saylov o‘tkazish hollari mustasno. Saylovlar umumiy, teng va to‘g‘ridan-to‘g‘ri saylov huquqi asosida yashirin ovoz berish yo‘li bilan o‘tkaziladi. O‘zbekiston Respublikasining o‘n sakkiz yoshga to‘lgan fuqarolari saylash huquqiga ega.\nO‘zbekiston Respublikasi Prezidenti muddatidan ilgari O‘zbekiston Respublikasi Prezidenti saylovini tayinlashga haqli.\nO‘zbekiston Respublikasi Oliy Majlisining Senati a’zolari Qoraqalpog‘iston Respublikasi Jo‘qorg‘i Kengesi, viloyatlar, tumanlar va shaharlar davlat hokimiyati vakillik organlari deputatlarining tegishli qo‘shma majlislarida mazkur deputatlar saylanganidan so‘ng bir oy ichida ular orasidan yashirin ovoz berish yo‘li bilan saylanadilar.\nSud tomonidan muomalaga layoqatsiz deb topilgan fuqarolar, shuningdek sud hukmi bilan ozodlikdan mahrum etish joylarida saqlanayotgan shaxslar saylanishi mumkin emas.\nSud tomonidan muomalaga layoqatsiz deb topilgan fuqarolar, shuningdek og‘ir va o‘ta og‘ir jinoyatlar sodir etganlik uchun sudning hukmiga ko‘ra ozodlikdan mahrum etish joylarida saqlanayotgan shaxslar saylovda ishtirok etish huquqidan faqat qonunga muvofiq hamda sudning qarori asosida mahrum etilishi mumkin. Boshqa har qanday hollarda fuqarolarning saylov huquqlarini to‘g‘ridan-to‘g‘ri yoki bilvosita cheklashga yo‘l qo‘yilmaydi.\nO‘zbekiston Respublikasi fuqarosi bir vaqtning o‘zida ikkidan ortiq davlat hokimiyati vakillik organining deputati bo‘lishi mumkin emas.\nSaylov o‘tkazish tartibi qonun bilan belgilanadi."
  },
  {
    number: 129,
    title: "Saylovlarni tashkil etish va o‘tkazish",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXII bob. Saylov tizimi",
    seriesId: "s-hukumat",
    fullText: "O‘zbekiston Respublikasi Prezidenti saylovini, O‘zbekiston Respublikasi Oliy Majlisiga, viloyatlar, tumanlar, shaharlar davlat hokimiyati vakillik organlariga saylovlarni, shuningdek O‘zbekiston Respublikasining referendumini tashkil etish va o‘tkazish uchun O‘zbekiston Respublikasi Oliy Majlisi tomonidan faoliyatining asosiy prinsiplari mustaqillik, qonuniylik, kollegiallik, oshkoralik va adolatlilikdan iborat bo‘lgan O‘zbekiston Respublikasi Markaziy saylov komissiyasi tuziladi.\nO‘zbekiston Respublikasi Markaziy saylov komissiyasi saylov komissiyalari tizimiga boshchilik qiladi, o‘z faoliyatini doimiy asosda amalga oshiradi hamda o‘z faoliyatida O‘zbekiston Respublikasining Konstitutsiyasiga va qonunlariga amal qiladi.\nO‘zbekiston Respublikasi Markaziy saylov komissiyasining a’zolari Qoraqalpog‘iston Respublikasi Jo‘qorg‘i Kengesining, xalq deputatlari viloyatlar va Toshkent shahar Kengashlarining tavsiyasi bo‘yicha O‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi va Senati tomonidan saylanadi.\nO‘zbekiston Respublikasi Markaziy saylov komissiyasining raisi O‘zbekiston Respublikasi Prezidentining taqdimiga binoan komissiya a’zolari orasidan besh yillik muddatga komissiya majlisida saylanadi. Ayni bir shaxs surunkasiga ikki muddatdan ortiq O‘zbekiston Respublikasi Markaziy saylov komissiyasining raisi etib saylanishi mumkin emas."
  },
  {
    number: 130,
    title: "Odil sudlov",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXIII bob. Sud hokimiyati",
    seriesId: "s-sud-ozgartirish",
    fullText: "O‘zbekiston Respublikasida odil sudlov faqat sud tomonidan amalga oshiriladi.\nO‘zbekiston Respublikasida sud hokimiyati qonun chiqaruvchi va ijro etuvchi hokimiyatdan, siyosiy partiyalardan, fuqarolik jamiyatining boshqa institutlaridan mustaqil holda ish yuritadi."
  },
  {
    number: 131,
    title: "Sud tizimi",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXIII bob. Sud hokimiyati",
    seriesId: "s-sud-ozgartirish",
    fullText: "O‘zbekiston Respublikasida sud tizimi va sudlar faoliyatining tartibi qonun bilan belgilanadi.\nFavqulodda sudlar tuzishga yo‘l qo‘yilmaydi."
  },
  {
    number: 132,
    title: "Konstitutsiyaviy sud",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXIII bob. Sud hokimiyati",
    seriesId: "s-sud-ozgartirish",
    fullText: "O‘zbekiston Respublikasi Konstitutsiyaviy sudi qonun chiqaruvchi va ijro etuvchi hokimiyat hujjatlarining Konstitutsiyaga muvofiqligi to‘g‘risidagi ishlarni ko‘radi.\nKonstitutsiyaviy sud O‘zbekiston Respublikasi Prezidentining taqdimiga binoan O‘zbekiston Respublikasi Oliy Majlisining Senati tomonidan O‘zbekiston Respublikasi Sudyalar oliy kengashi tavsiya etgan siyosat va huquq sohasidagi mutaxassislar orasidan, Qoraqalpog‘iston Respublikasi vakilini qo‘shgan holda saylanadi.\nKonstitutsiyaviy sudning sudyalari qayta saylanish huquqisiz o‘n yillik muddatga saylanadi.\nO‘zbekiston Respublikasi Konstitutsiyaviy sudi o‘z tarkibidan O‘zbekiston Respublikasi Konstitutsiyaviy sudining raisini va uning o‘rinbosarini besh yillik muddatga saylaydi."
  },
  {
    number: 133,
    title: "Konstitutsiyaviy sudning vakolatlari",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXIII bob. Sud hokimiyati",
    seriesId: "s-sud-ozgartirish",
    fullText: "O‘zbekiston Respublikasi Konstitutsiyaviy sudi:\n1) O‘zbekiston Respublikasi qonunlarining va O‘zbekiston Respublikasi Oliy Majlisi palatalari qarorlarining, O‘zbekiston Respublikasi Prezidenti farmonlari, qarorlari va farmoyishlarining, hukumat, mahalliy davlat hokimiyati organlari qarorlarining, O‘zbekiston Respublikasi davlatlararo shartnomaviy va boshqa majburiyatlarining O‘zbekiston Respublikasining Konstitutsiyasiga muvofiqligini aniqlaydi;\n2) O‘zbekiston Respublikasining Prezidenti tomonidan imzolanguniga qadar — O‘zbekiston Respublikasi konstitutsiyaviy qonunlarining, ratifikatsiya qilish to‘g‘risidagi O‘zbekiston Respublikasi qonunlari O‘zbekiston Respublikasining Prezidenti tomonidan imzolanguniga qadar — O‘zbekiston Respublikasi xalqaro shartnomalarining O‘zbekiston Respublikasi Konstitutsiyasiga muvofiqligini aniqlaydi;\n3) referendumga chiqarilayotgan masalalarning O‘zbekiston Respublikasi Konstitutsiyasiga muvofiqligi to‘g‘risida xulosa beradi;\n4) Qoraqalpog‘iston Respublikasi Konstitutsiyasining O‘zbekiston Respublikasining Konstitutsiyasiga, Qoraqalpog‘iston Respublikasi qonunlarining O‘zbekiston Respublikasining qonunlariga muvofiqligi to‘g‘risida xulosa beradi;\n5) O‘zbekiston Respublikasining Konstitutsiyasi va qonunlari normalariga sharh beradi;\n6) O‘zbekiston Respublikasi Oliy sudining muayyan ishda qo‘llanilishi lozim bo‘lgan normativ-huquqiy hujjatlarning O‘zbekiston Respublikasining Konstitutsiyasiga muvofiqligi to‘g‘risida sudlar tashabbusi bilan kiritilgan murojaatini ko‘rib chiqadi;\n7) konstitutsiyaviy sudlov ishlarini yuritish amaliyotini umumlashtirish natijalari yuzasidan har yili O‘zbekiston Respublikasi Oliy Majlisi palatalariga va O‘zbekiston Respublikasi Prezidentiga mamlakatdagi konstitutsiyaviy qonuniylikning holati to‘g‘risida axborot taqdim etadi;\n8) O‘zbekiston Respublikasining Konstitutsiyasi va qonunlari bilan berilgan vakolati doirasida boshqa ishlarni ko‘rib chiqadi.\nFuqarolar va yuridik shaxslar, agar sud orqali himoya qilishning boshqa barcha vositalaridan foydalanib bo‘lingan bo‘lsa, sudda ko‘rib chiqilishi tugallangan muayyan ishda sud tomonidan o‘ziga nisbatan qo‘llanilgan qonunning Konstitutsiyaga muvofiqligi to‘g‘risidagi shikoyat bilan O‘zbekiston Respublikasi Konstitutsiyaviy sudiga murojaat qilishga haqli.\nKonstitutsiyaviy sudning qarori rasmiy e’lon qilingan kundan e’tiboran kuchga kiradi.\nKonstitutsiyaviy sudning qarori qat’iy va uning ustidan shikoyat qilinishi mumkin emas.\nKonstitutsiyaviy sudni tashkil etish va uning faoliyati tartibi qonun bilan belgilanadi."
  },
  {
    number: 134,
    title: "Oliy sud",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXIII bob. Sud hokimiyati",
    seriesId: "s-sud-ozgartirish",
    fullText: "O‘zbekiston Respublikasi Oliy sudi fuqarolik, jinoiy, iqtisodiy va ma’muriy sud ishlarini yuritish sohasida sud hokimiyatining oliy organi hisoblanadi.\nO‘zbekiston Respublikasi Oliy sudi tomonidan qabul qilingan hujjatlar qat’iy hisoblanadi va O‘zbekiston Respublikasining butun hududida bajarilishi majburiydir.\nO‘zbekiston Respublikasi Oliy sudi quyi sudlarning sudlov faoliyati ustidan nazorat olib borish huquqiga ega.\nO‘zbekiston Respublikasi Oliy sudining raisi va uning o‘rinbosarlari O‘zbekiston Respublikasi Prezidentining taqdimiga binoan O‘zbekiston Respublikasi Oliy Majlisining Senati tomonidan besh yillik muddatga saylanadi. Ayni bir shaxs surunkasiga ikki muddatdan ortiq O‘zbekiston Respublikasi Oliy sudining raisi, rais o‘rinbosari etib saylanishi mumkin emas."
  },
  {
    number: 135,
    title: "Sudyalar oliy kengashi",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXIII bob. Sud hokimiyati",
    seriesId: "s-sud-ozgartirish",
    fullText: "O‘zbekiston Respublikasi Sudyalar oliy kengashi sudyalar hamjamiyatining mustaqil organi bo‘lib, u sudyalar korpusining shakllantirilishini, sud hokimiyati mustaqilligining konstitutsiyaviy prinsipiga rioya etilishini ta’minlaydi.\nO‘zbekiston Respublikasi Sudyalar oliy kengashi raisi va uning o‘rinbosari O‘zbekiston Respublikasi Prezidentining taqdimiga binoan O‘zbekiston Respublikasi Oliy Majlisining Senati tomonidan besh yillik muddatga saylanadi. Ayni bir shaxs surunkasiga ikki muddatdan ortiq O‘zbekiston Respublikasi Sudyalar oliy kengashining raisi, rais o‘rinbosari etib saylanishi mumkin emas.\nO‘zbekiston Respublikasi Sudyalar oliy kengashini tashkil etish va uning faoliyati tartibi qonun bilan belgilanadi."
  },
  {
    number: 136,
    title: "Sudyalarning mustaqilligi",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXIII bob. Sud hokimiyati",
    seriesId: "s-sud-ozgartirish",
    fullText: "Sudyalar mustaqildirlar, faqat Konstitutsiya va qonunga bo‘ysunadilar. Sudyalarning odil sudlovni amalga oshirishga doir faoliyatiga har qanday tarzda aralashishga yo‘l qo‘yilmaydi va bunday aralashish qonunga muvofiq javobgarlikka sabab bo‘ladi. Sudyalar muayyan ishlar bo‘yicha hisobdor bo‘lmaydi.\nSudyalar daxlsizdir.\nDavlat sudyaning va uning oila a’zolarining xavfsizligini ta’minlaydi.\nSudyani muayyan ishning muhokamasidan chetlashtirishga, uning vakolatlarini bekor qilishga yoki to‘xtatib turishga, boshqa lavozimga o‘tkazishga faqat qonunda belgilangan tartibda va asoslarga ko‘ra yo‘l qo‘yiladi. Sudning qayta tashkil etilishi yoki tugatilishi sudyani lavozimidan ozod etish uchun asos bo‘lib xizmat qilishi mumkin emas.\nSudyalar senator, davlat hokimiyati vakillik organlarining deputati bo‘lishi mumkin emas.\nSudyalar siyosiy partiyalarning a’zosi bo‘lishi, siyosiy harakatlarda ishtirok etishi, shuningdek ilmiy, ijodiy va pedagogik faoliyatdan tashqari haq to‘lanadigan boshqa faoliyat turlari bilan shug‘ullanishi mumkin emas."
  },
  {
    number: 137,
    title: "Sud ishlarining ochiqligi",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXIII bob. Sud hokimiyati",
    seriesId: "s-sud-ozgartirish",
    fullText: "Hamma sudlarda ishlar ochiq ko‘riladi. Ishlarni yopiq majlisda tinglashga qonunda belgilangan hollardagina yo‘l qo‘yiladi."
  },
  {
    number: 138,
    title: "Sud hujjatlarining majburiyligi",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXIII bob. Sud hokimiyati",
    seriesId: "s-sud-ozgartirish",
    fullText: "Sud hokimiyatining hujjatlari barcha davlat organlari va boshqa tashkilotlar, mansabdor shaxslar hamda fuqarolar uchun majburiydir."
  },
  {
    number: 139,
    title: "Sud ishlarini yuritish tili",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXIII bob. Sud hokimiyati",
    seriesId: "s-sud-ozgartirish",
    fullText: "O‘zbekiston Respublikasida sud ishlarini yuritish o‘zbek tilida, qoraqalpoq tilida yoki muayyan joydagi ko‘pchilik aholi so‘zlashadigan tilda yoxud qonunga muvofiq boshqa tilda olib boriladi. Sud ishlari olib borilayotgan tilni bilmaydigan sudda qatnashuvchi shaxslarning tarjimon orqali ish materiallari bilan to‘la tanishish va sud ishlarida ishtirok etish huquqi hamda sudda ona tilida so‘zlash huquqi ta’minlanadi."
  },
  {
    number: 140,
    title: "Sudlarni moliyalashtirish",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXIII bob. Sud hokimiyati",
    seriesId: "s-sud-ozgartirish",
    fullText: "Sudlarning faoliyatini moliyalashtirish faqat O‘zbekiston Respublikasining Davlat byudjetidan amalga oshiriladi hamda u odil sudlovni to‘liq va mustaqil amalga oshirish imkoniyatini ta’minlashi kerak."
  },
  {
    number: 141,
    title: "Advokatura",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXIV bob. Advokatura",
    seriesId: "s-sud-ozgartirish",
    fullText: "Jismoniy va yuridik shaxslarga malakali yuridik yordam ko‘rsatish uchun advokatura faoliyat ko‘rsatadi.\nAdvokatura faoliyati qonuniylik, mustaqillik va o‘zini o‘zi boshqarish prinsiplariga asoslanadi.\nAdvokaturani tashkil etish va uning faoliyati tartibi qonun bilan belgilanadi."
  },
  {
    number: 142,
    title: "Advokat faoliyatining kafolatlari",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXIV bob. Advokatura",
    seriesId: "s-sud-ozgartirish",
    fullText: "Advokat o‘z kasbiy vazifalarini amalga oshirayotganda uning faoliyatiga aralashishga yo‘l qo‘yilmaydi.\nAdvokatga o‘z himoyasidagi shaxs bilan moneliksiz va xoli uchrashish, maslahatlar berish uchun shart-sharoitlar ta’minlanadi.\nAdvokat, uning sha’ni, qadr-qimmati va kasbiy faoliyati davlat himoyasida bo‘ladi va qonun bilan muhofaza qilinadi."
  },
  {
    number: 143,
    title: "Prokuratura",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXV bob. Prokuratura",
    seriesId: "s-sud-ozgartirish",
    fullText: "O‘zbekiston Respublikasi hududida qonunlarning aniq va bir xilda bajarilishi ustidan nazoratni O‘zbekiston Respublikasining Bosh prokurori va unga bo‘ysunuvchi prokurorlar amalga oshiradi."
  },
  {
    number: 144,
    title: "Prokuratura organlarining tizimi",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXV bob. Prokuratura",
    seriesId: "s-sud-ozgartirish",
    fullText: "Prokuratura organlarining yagona markazlashtirilgan tizimiga O‘zbekiston Respublikasining Bosh prokurori boshchilik qiladi.\nQoraqalpog‘iston Respublikasining prokurori O‘zbekiston Respublikasining Bosh prokurori bilan kelishilgan holda Qoraqalpog‘iston Respublikasining oliy vakillik organi tomonidan tayinlanadi.\nViloyatlarning prokurorlari, tuman va shahar prokurorlari O‘zbekiston Respublikasining Bosh prokurori tomonidan tayinlanadi.\nO‘zbekiston Respublikasi Bosh prokurorining, Qoraqalpog‘iston Respublikasi prokurorining, viloyat, tuman va shahar prokurorlarining vakolat muddati — besh yil.\nAyni bir shaxs surunkasiga ikki muddatdan ortiq O‘zbekiston Respublikasining Bosh prokurori lavozimini egallashi mumkin emas."
  },
  {
    number: 145,
    title: "Prokuraturaning mustaqilligi",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXV bob. Prokuratura",
    seriesId: "s-sud-ozgartirish",
    fullText: "O‘zbekiston Respublikasining prokuratura organlari o‘z vakolatlarini boshqa davlat organlaridan, o‘zga tashkilotlardan, mansabdor shaxslardan mustaqil ravishda, faqat O‘zbekiston Respublikasining Konstitutsiyasiga va qonunlariga bo‘ysungan holda amalga oshiradi.\nProkurorlar o‘z vakolatlari davrida siyosiy partiyalarga va siyosiy maqsadlarni ko‘zlovchi boshqa jamoat birlashmalariga a’zolikni to‘xtatib turadilar.\nProkuratura organlarini tashkil etish, ularning vakolatlari va faoliyat ko‘rsatish tartibi qonun bilan belgilanadi."
  },
  {
    number: 146,
    title: "Xususiy tezkor-qidiruv tashkilotlarining taqiqlanishi",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXV bob. Prokuratura",
    seriesId: "s-sud-ozgartirish",
    fullText: "O‘zbekiston Respublikasi hududida jinoyatchilikka qarshi kurash bo‘yicha tezkor-qidiruv, tergov va boshqa maxsus vazifalarni mustaqil ravishda bajaruvchi xususiy tashkilotlar, jamoat birlashmalari va ularning bo‘linmalarini tuzish hamda ularning faoliyat ko‘rsatishi taqiqlanadi.\nQonuniylik va huquqiy tartibotni, fuqarolarning huquqlari va erkinliklarini himoya qilishda huquqni muhofaza qiluvchi organlarga jamoat tashkilotlari va fuqarolar yordam ko‘rsatishlari mumkin."
  },
  {
    number: 147,
    title: "Moliya, pul va bank tizimi",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXVI bob. Moliya, pul va bank tizimi",
    seriesId: "s-sud-ozgartirish",
    fullText: "O‘zbekiston Respublikasi o‘zining yagona moliya, pul va bank tizimiga ega."
  },
  {
    number: 148,
    title: "Davlat byudjeti",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXVI bob. Moliya, pul va bank tizimi",
    seriesId: "s-sud-ozgartirish",
    fullText: "O‘zbekiston Respublikasining Davlat byudjeti respublika byudjetidan, Qoraqalpog‘iston Respublikasi byudjetidan va mahalliy byudjetlardan iboratdir.\nO‘zbekiston Respublikasining Davlat byudjetini shakllantirish hamda ijro etish tartib-taomillari ochiqlik va shaffoflik prinsiplari asosida amalga oshiriladi.\nFuqarolar va fuqarolik jamiyati institutlari O‘zbekiston Respublikasi Davlat byudjetining shakllantirilishi hamda ijro etilishi ustidan jamoatchilik nazoratini amalga oshiradi.\nFuqarolarning hamda fuqarolik jamiyati institutlarining byudjet jarayonida ishtirok etishi tartibi va shakllari qonun bilan belgilanadi."
  },
  {
    number: 149,
    title: "Yagona soliq tizimi",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXVI bob. Moliya, pul va bank tizimi",
    seriesId: "s-sud-ozgartirish",
    fullText: "O‘zbekiston Respublikasi hududida yagona soliq tizimi amal qiladi. Soliqlarni joriy qilish huquqi O‘zbekiston Respublikasining Oliy Majlisiga tegishlidir."
  },
  {
    number: 150,
    title: "Pul birligi",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXVI bob. Moliya, pul va bank tizimi",
    seriesId: "s-sud-ozgartirish",
    fullText: "O‘zbekiston Respublikasining pul birligi so‘mdir.\nSo‘m O‘zbekiston Respublikasining butun hududida yagona cheklanmagan qonuniy to‘lov vositasidir.\nO‘zbekiston Respublikasi Markaziy banki O‘zbekiston Respublikasining hududida qonuniy to‘lov vositalari sifatida pul belgilarini muomalaga kiritishda va ularni muomaladan chiqarishda mutlaq huquqqa egadir."
  },
  {
    number: 151,
    title: "Bank tizimi",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXVI bob. Moliya, pul va bank tizimi",
    seriesId: "s-sud-ozgartirish",
    fullText: "O‘zbekiston Respublikasining bank tizimi O‘zbekiston Respublikasi Markaziy bankidan va banklardan iboratdir.\nO‘zbekiston Respublikasi Markaziy banki pul-kredit va valyuta siyosatini ishlab chiqadi hamda amalga oshiradi.\nO‘zbekiston Respublikasi Markaziy banki mamlakatda banklar faoliyatini tartibga solishni amalga oshiradi, bank va to‘lov tizimlarining barqaror faoliyat ko‘rsatishini ta’minlaydi.\nO‘zbekiston Respublikasi Markaziy banki o‘z vazifalarini bajarishda mustaqildir.\nO‘zbekiston Respublikasi Markaziy bankining faoliyatini tashkil etish tartibi qonun bilan belgilanadi."
  },
  {
    number: 152,
    title: "Qurolli Kuchlar",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXVII bob. Mudofaa va xavfsizlik",
    seriesId: "s-sud-ozgartirish",
    fullText: "O‘zbekiston Respublikasi Qurolli Kuchlari O‘zbekiston Respublikasining davlat suverenitetini va hududiy yaxlitligini, aholining tinch hayoti va xavfsizligini himoya qilish uchun tuziladi.\nQurolli Kuchlarning tuzilishi va ularni tashkil etish qonun bilan belgilanadi."
  },
  {
    number: 153,
    title: "Davlat xavfsizligini ta’minlash",
    section: "5-bo‘lim. Davlat hokimiyatining tashkil etilishi",
    chapter: "XXVII bob. Mudofaa va xavfsizlik",
    seriesId: "s-sud-ozgartirish",
    fullText: "O‘zbekiston Respublikasi o‘z xavfsizligini ta’minlash uchun yetarli darajada Qurolli Kuchlariga ega."
  },
  {
    number: 154,
    title: "Konstitutsiyaga o‘zgartirish kiritish",
    section: "6-bo‘lim. Konstitutsiyani o‘zgartirish tartibi",
    chapter: "Konstitutsiyani o‘zgartirish tartibi",
    seriesId: "s-sud-ozgartirish",
    fullText: "O‘zbekiston Respublikasining Konstitutsiyasiga o‘zgartirish va qo‘shimchalar tegishincha O‘zbekiston Respublikasi Oliy Majlisining Qonunchilik palatasi deputatlari va Senati a’zolari umumiy sonining kamida uchdan ikki qismidan iborat ko‘pchiligi tomonidan qabul qilingan konstitutsiyaviy qonun yoki O‘zbekiston Respublikasining referendumi bilan kiritiladi.\nUshbu Konstitutsiya 1-moddasining va ushbu modda ikkinchi qismining qoidalari qayta ko‘rib chiqilishi mumkin emas.\nO‘zbekiston Respublikasining Konstitutsiyasiga o‘zgartirish va qo‘shimchalar kiritish to‘g‘risidagi konstitutsiyaviy qonunda uning normalarini, shuningdek Konstitutsiyaning normalarini qo‘llashning o‘ziga xos xususiyatlari nazarda tutilishi mumkin."
  },
  {
    number: 155,
    title: "Konstitutsiyaviy o‘zgartirishlarni qabul qilish tartibi",
    section: "6-bo‘lim. Konstitutsiyani o‘zgartirish tartibi",
    chapter: "Konstitutsiyani o‘zgartirish tartibi",
    seriesId: "s-sud-ozgartirish",
    fullText: "O‘zbekiston Respublikasi Oliy Majlisi tegishli taklif kiritilgandan keyin olti oy mobaynida Konstitutsiyaga o‘zgartirish va qo‘shimchalar kiritish to‘g‘risida keng va har taraflama muhokamani hisobga olgan holda konstitutsiyaviy qonun qabul qilishi mumkin. Agar O‘zbekiston Respublikasi Oliy Majlisi Konstitutsiyani o‘zgartirish to‘g‘risidagi taklifni rad etsa, taklif bir yil o‘tgandan keyingina qayta kiritilishi mumkin."
  },
];
