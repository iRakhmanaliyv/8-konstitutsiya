import { Language } from './translations';

export interface PreambleData {
  title: string;
  subtitle: string;
  text: string;
}

export const PREAMBLE_TRANSLATIONS: Record<Language, PreambleData> = {
  uz: {
    title: "Muqaddima",
    subtitle: "2023-yil 30-apreldagi referendum asosidagi yangi tahrir",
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
  },
  kaa: {
    title: "Kirisiw",
    subtitle: "2023-jıl 30-apreldegi referendum tiykarındaǵı jańa redakciya",
    text: `Biz, Ózbekstannıń birden-bir xalqı:

insan huqıqları hám erkinliklerine, milliy hám ulıwmainsonlıq qádiriyatlarǵa, mámleketlik suverenitet principlerine sadıqlıǵımızdı saltanatlı túrde járiyalap,

demokratiya, erkinlik hám teńlik, sociallıq ádillik hám awızbirshilik ideyalarına sadıqlıǵımızdı kórsetip,

insan, onıń ómiri, erkinligi, ar-namısı hám qádir-qımbatı eń joqarı qádiriyat esaplanatuǵın insanpárwar demokratiyalıq mámleketti, ashıq hám ádil jámiyetti qurıw boyınsha házirgi hám keleshek áwladlar aldındaǵı joqarı juwapkershiligimizdi ańlaǵan halda,

mámleketshiligimiz rawajlanıwınıń úsh mıń jıldan artıq tariyxıy tájiriybesine, sonday-aq dúnya civilizaciyasına biybaha úles qosqan ullı babalarımızdıń ilimiy, mádeniy hám ruwxıy miyrasına súyenip,

mámleketimizdiń biybaha tábiyiy baylıqların kóbeytiwge hám keleshek áwladlar ushın asırap-abaylawǵa, átirap-ortalıqtıń tazalıǵın saqlawǵa shın júrekten bel baylap,

xalıqaralıq huqıqtıń ulıwma tán alınǵan princip hám normalarına tiykarlanǵan halda,

Ózbekstannıń dúnya jámiyetshiligi, eń aldı menen, qosnı mámleketler menen doslıq qatnasıqların birge islesiw, óz-ara qollap-quwatlaw tiykarında bekkemlewge umtılıp,

puqaralardıń múnásip turmıs keshiriwin, milletlerara hám konfessiyalarara tatıwlıqtı, kóp milletli janajan Ózbekstanımızdıń gúlleniwin támiyinlewdi maqset etip,

usı Konstituciyanı qabıl etemiz hám járiyalaymız.`
  },
  ru: {
    title: "Преамбула",
    subtitle: "Новая редакция на основе всенародного референдума от 30 апреля 2023 года",
    text: `Мы, единый народ Узбекистана:

торжественно провозглашая свою приверженность правам и свободам человека, национальным и общечеловеческим ценностям, принципам государственного суверенитета,

подтверждая верность идеалам демократии, свободы и равенства, социальной справедливости и солидарности,

осознавая высокую ответственность перед нынешним и будущими поколениями за построение гуманного демократического государства, открытого и справедливого общества, в котором человек, его жизнь, свобода, честь и достоинство являются высшей ценностью,

опираясь на более чем трехтысячелетний исторический опыт развития нашей государственности, а также научное, культурное и духовное наследие великих предков, внесших бесценный вклад в мировую цивилизацию,

будучи исполнены решимости приумножать и бережно сохранять для нынешнего и будущих поколений бесценные природные богатства страны и чистоту окружающей среды,

основываясь на общепризнанных принципах и нормах международного права,

стремясь к укреплению и развитию дружественных отношений Узбекистана с мировым сообществом, прежде всего с соседними государствами, на основе сотрудничества, взаимной поддержки, мира и согласия,

ставя целью обеспечение достойной жизни граждан, межнационального и межконфессионального согласия, благополучия и процветания многонационального родного Узбекистана,

принимаем и провозглашаем настоящую Конституцию.`
  },
  en: {
    title: "Preamble",
    subtitle: "New edition adopted by referendum on April 30, 2023",
    text: `We, the united people of Uzbekistan:

solemnly declaring our commitment to human rights and freedoms, national and universal values, the principles of state sovereignty,

confirming our dedication to the ideals of democracy, freedom and equality, social justice and solidarity,

realizing our high responsibility to the present and future generations for building a humane democratic state, an open and just society in which the person, their life, freedom, honor, and dignity are the highest value,

relying on the historical experience of statehood development of more than three thousand years, as well as the scientific, cultural, and spiritual heritage of our great ancestors who made an invaluable contribution to world civilization,

resolved to multiply and carefully preserve the invaluable natural wealth of the country and environmental purity for present and future generations,

based on generally recognized principles and norms of international law,

aspiring to strengthen and develop friendly relations of Uzbekistan with the world community, primarily with neighboring states, on the basis of cooperation, mutual support, peace, and harmony,

aiming to ensure a decent life for citizens, interethnic and interfaith harmony, well-being and prosperity of our multinational beloved Uzbekistan,

hereby adopt and proclaim this Constitution.`
  }
};

export interface SeriesTranslation {
  title: string;
  section: string;
  chapter: string;
  description: string;
}

export const SERIES_LOCALIZED: Record<string, Record<Language, SeriesTranslation>> = {
  's-muqaddima': {
    uz: {
      title: 'Muqaddima',
      section: 'Kirish qismi',
      chapter: 'Muqaddima',
      description: 'Inson huquq va erkinliklariga, milliy va umuminsoniy qadriyatlarga, davlat suvereniteti prinsiplariga sodiqlik e’loni.',
    },
    kaa: {
      title: 'Kirisiw Bólimi',
      section: 'Kirisiw bólimi',
      chapter: 'Kirisiw',
      description: 'Insan huqıqları hám erkinliklerine, mámleketlik suverenitet principlerine sadıqlıq járiyalanıwı.',
    },
    ru: {
      title: 'Преамбула',
      section: 'Вводная часть',
      chapter: 'Преамбула',
      description: 'Торжественное провозглашение приверженности правам человека, суверенитету и историческому наследию.',
    },
    en: {
      title: 'Preamble',
      section: 'Introductory part',
      chapter: 'Preamble',
      description: 'Solemn declaration of commitment to human rights, sovereignty, and democratic statehood.',
    },
  },
  's-suverenitet': {
    uz: {
      title: 'Davlat Suvereniteti',
      section: '1-bo‘lim. Asosiy prinsiplar',
      chapter: 'I bob. Davlat suvereniteti',
      description: 'O‘zbekiston — suveren, demokratik, huquqiy, ijtimoiy va dunyoviy davlat. Davlat tili, ramzlari va mustaqilligi.',
    },
    kaa: {
      title: 'Mámleketlik Suverenitet',
      section: '1-bólim. Tiykarǵı principler',
      chapter: 'I bap. Mámleketlik suverenitet',
      description: 'Ózbekstan — suverenli, demokratiyalıq, huqıqıy, sociallıq hám dúnyalıq mámleket. Tili, belgileri hám ǵárezsizligi.',
    },
    ru: {
      title: 'Государственный Суверенитет',
      section: 'Раздел 1. Основные принципы',
      chapter: 'Глава I. Государственный суверенитет',
      description: 'Узбекистан — суверенное, демократическое, правовое, социальное и светское государство с республиканской формой правления.',
    },
    en: {
      title: 'State Sovereignty',
      section: 'Section 1. Fundamental Principles',
      chapter: 'Chapter I. State sovereignty',
      description: 'Uzbekistan is a sovereign, democratic, legal, social, and secular state with a republican form of government.',
    },
  },
  's-xalq-hokimiyati': {
    uz: {
      title: 'Xalq Hokimiyatchiligi',
      section: '1-bo‘lim. Asosiy prinsiplar',
      chapter: 'II bob. Xalq hokimiyatchiligi',
      description: 'Xalq — davlat hokimiyatining birdan-bir manbaidir. Hokimiyatlar bo‘linishi, plyuralizm va referendum.',
    },
    kaa: {
      title: 'Xalıq Hákimiyatlılıǵı',
      section: '1-bólim. Tiykarǵı principler',
      chapter: 'II bap. Xalıq hákimiyatlılıǵı',
      description: 'Xalıq — mámleketlik hákimiyattıń birden-bir dáregi. Hákimiyatlar bóliniwi hám referendum.',
    },
    ru: {
      title: 'Народовластие',
      section: 'Раздел 1. Основные принципы',
      chapter: 'Глава II. Народовластие',
      description: 'Народ является единственным источником государственной власти. Разделение властей и референдум.',
    },
    en: {
      title: 'Democracy & Power of the People',
      section: 'Section 1. Fundamental Principles',
      chapter: 'Chapter II. Power of the people',
      description: 'The people are the sole source of state power. Separation of powers, pluralism, and nationwide referendums.',
    },
  },
  's-qonun-ustunligi': {
    uz: {
      title: 'Qonun Ustunligi',
      section: '1-bo‘lim. Asosiy prinsiplar',
      chapter: 'III bob. Konstitutsiya va qonunning ustunligi',
      description: 'Konstitutsiyaning oliy yuridik kuchi va to‘g‘ridan-to‘g‘ri amal qilishi. Qonunga zid hujjatlar qabul qilinmasligi.',
    },
    kaa: {
      title: 'Nızam Ústinligi',
      section: '1-bólim. Tiykarǵı principler',
      chapter: 'III bap. Konstituciya hám nızamnıń ústinligi',
      description: 'Konstituciyanıń eń joqarı yuridikalıq kúshi hám tuwrıdan-tuwrı ámel etiwi.',
    },
    ru: {
      title: 'Верховенство Конституции и Закона',
      section: 'Раздел 1. Основные принципы',
      chapter: 'Глава III. Верховенство Конституции и закона',
      description: 'Высшая юридическая сила и прямое действие Конституции на всей территории Узбекистана.',
    },
    en: {
      title: 'Supremacy of the Constitution & Law',
      section: 'Section 1. Fundamental Principles',
      chapter: 'Chapter III. Supremacy of Constitution & law',
      description: 'The supreme legal force and direct applicability of the Constitution across the entire nation.',
    },
  },
  's-tashqi-siyosat': {
    uz: {
      title: 'Tashqi Siyosat',
      section: '1-bo‘lim. Asosiy prinsiplar',
      chapter: 'IV bob. Tashqi siyosat',
      description: 'Suveren tenglik, kuch ishlatmaslik, chegaralar daxlsizligi va tinchliksevar tashqi siyosat tamoyillari.',
    },
    kaa: {
      title: 'Sırtqı Siyasat',
      section: '1-bólim. Tiykarǵı principler',
      chapter: 'IV bap. Sırtqı siyasat',
      description: 'Suveren teńlik, kúsh qollanbaw, shegaralar daxlsizligi hám tınıshlıq súygish sırtqı siyasat.',
    },
    ru: {
      title: 'Внешняя Политика',
      section: 'Раздел 1. Основные принципы',
      chapter: 'Глава IV. Внешняя политика',
      description: 'Суверенное равенство, неприменение силы, нерушимость границ и мирное урегулирование споров.',
    },
    en: {
      title: 'Foreign Policy',
      section: 'Section 1. Fundamental Principles',
      chapter: 'Chapter IV. Foreign policy',
      description: 'Sovereign equality, non-use of force, inviolability of borders, and peaceful resolution of international disputes.',
    },
  },
  's-fuqarolik': {
    uz: {
      title: 'Umumiy Qoidalar & Fuqarolik',
      section: '2-bo‘lim. Inson va fuqaroning asosiy huquqlari',
      chapter: 'V-VI boblar. Umumiy qoidalar va fuqarolik',
      description: 'Barcha fuqarolar tengligi, yagona fuqarolik, fuqarolikdan mahrum etishning taqiqlanishi va chet eldagi vatandoshlar.',
    },
    kaa: {
      title: 'Ulıwma Qádeler & Puqaralıq',
      section: '2-bólim. Insan hám puqaranıń tiykarǵı huqıqları',
      chapter: 'V-VI baplar. Ulıwma qádeler hám puqaralıq',
      description: 'Barlıq puqaralardıń teńligi, bir qıylı puqaralıq hám puqaralıqtan ayırıwdıń qadaǵan etiliwi.',
    },
    ru: {
      title: 'Общие Положения и Гражданство',
      section: 'Раздел 2. Основные права человека и гражданина',
      chapter: 'Главы V-VI. Общие положения и гражданство',
      description: 'Равенство всех граждан, единое гражданство, запрет лишения гражданства и защита соотечественников за рубежом.',
    },
    en: {
      title: 'General Provisions & Citizenship',
      section: 'Section 2. Basic Rights & Freedoms',
      chapter: 'Chapters V-VI. General provisions & citizenship',
      description: 'Equality of all citizens, single citizenship, prohibition of revocation of citizenship, and support for compatriots abroad.',
    },
  },
  's-shaxsiy-huquqlar': {
    uz: {
      title: 'Yashash Huquqi & Qadr-qimmat',
      section: '2-bo‘lim. Inson va fuqaroning asosiy huquqlari',
      chapter: 'VII bob. Shaxsiy huquq va erkinliklar (1-qism)',
      description: 'Yashash huquqi, o‘lim jazosining taqiqlanishi, inson qadr-qimmati daxlsizligi va 48 soatlik sud kafolati.',
    },
    kaa: {
      title: 'Jasaw Huqıqı & Qádir-qımbat',
      section: '2-bólim. Insan hám puqaranıń tiykarǵı huqıqları',
      chapter: 'VII bap. Jeke huqıqlar hám erkinlikler',
      description: 'Jasaw huqıqı, ólim jazasınıń qadaǵan etiliwi hám insan qádir-qımbatınıń qol qatılmaslıǵı.',
    },
    ru: {
      title: 'Право на Жизнь и Достоинство',
      section: 'Раздел 2. Основные права человека и гражданина',
      chapter: 'Глава VII. Личные права и свободы (Часть 1)',
      description: 'Неотъемлемое право на жизнь, запрет смертной казни, защита чести и достоинства, судебный арест.',
    },
    en: {
      title: 'Right to Life & Human Dignity',
      section: 'Section 2. Basic Rights & Freedoms',
      chapter: 'Chapter VII. Personal rights and freedoms (Part 1)',
      description: 'Inherent right to life, prohibition of capital punishment, inviolability of dignity, and 48-hour judicial arrest warrant.',
    },
  },
  's-daxlsizlik': {
    uz: {
      title: 'Shaxsiy Daxlsizlik & Sud Kafolati',
      section: '2-bo‘lim. Inson va fuqaroning asosiy huquqlari',
      chapter: 'VII bob. Shaxsiy huquq va erkinliklar (2-qism)',
      description: 'Miranda qoidasi, aybsizlik prezumpsiyasi, yozishmalar siri, uy-joy daxlsizligi, erkin harakatlanish va so‘z erkinligi.',
    },
    kaa: {
      title: 'Jeke Daxlsizlik & Sud Kepilligi',
      section: '2-bólim. Insan hám puqaranıń tiykarǵı huqıqları',
      chapter: 'VII bap. Jeke huqıqlar hám erkinlikler (2-bólim)',
      description: 'Aypsizlik prezumpciyası, xat-xabarlardıń sır saqlanıwı, úy-jay daxlsizligi hám sóz erkinligi.',
    },
    ru: {
      title: 'Личная Неприкосновенность и Гарантии',
      section: 'Раздел 2. Основные права человека и гражданина',
      chapter: 'Глава VII. Личные права и свободы (Часть 2)',
      description: 'Правило Миранды, презумпция невиновности, тайна переписки, неприкосновенность жилища и свобода слова.',
    },
    en: {
      title: 'Personal Inviolability & Fair Trial',
      section: 'Section 2. Basic Rights & Freedoms',
      chapter: 'Chapter VII. Personal rights and freedoms (Part 2)',
      description: 'Miranda rights, presumption of innocence, privacy of communications, inviolability of home, and freedom of speech.',
    },
  },
  's-siyosiy': {
    uz: {
      title: 'Siyosiy Huquqlar',
      section: '2-bo‘lim. Inson va fuqaroning asosiy huquqlari',
      chapter: 'VIII bob. Siyosiy huquqlar',
      description: 'Davlat ishlarini boshqarishda ishtirok etish, davlat xizmatiga kirish, tinch mitinglar va murojaat qilish huquqi.',
    },
    kaa: {
      title: 'Siyasiy Huqıqlar',
      section: '2-bólim. Insan hám puqaranıń tiykarǵı huqıqları',
      chapter: 'VIII bap. Siyasiy huqıqlar',
      description: 'Mámleket islerin basqarıwda qatnasıw, mámleketlik xızmetke kiriw hám tınısh mitinkler ótkeriw huqıqı.',
    },
    ru: {
      title: 'Политические Права',
      section: 'Раздел 2. Основные права человека и гражданина',
      chapter: 'Глава VIII. Политические права',
      description: 'Участие в управлении делами государства, равный доступ к госслужбе, мирные собрания и право петиций.',
    },
    en: {
      title: 'Political Rights',
      section: 'Section 2. Basic Rights & Freedoms',
      chapter: 'Chapter VIII. Political rights',
      description: 'Right to participate in state affairs, equal access to civil service, peaceful assemblies, and petitioning.',
    },
  },
  's-iqtisodiy': {
    uz: {
      title: 'Iqtisodiy, Mehnat & Mulk',
      section: '2-bo‘lim. Inson va fuqaroning asosiy huquqlari',
      chapter: 'IX bob. Iqtisodiy, ijtimoiy huquqlar (1-qism)',
      description: 'Xususiy mulk huquqi, munosib mehnat sharoitlari, majburiy mehnat taqiqlari, dam olish va ijtimoiy ta’minot.',
    },
    kaa: {
      title: 'Ekonomikalıq Huqıqlar & Miynet',
      section: '2-bólim. Insan hám puqaranıń tiykarǵı huqıqları',
      chapter: 'IX bap. Ekonomikalıq hám sociallıq huqıqlar',
      description: 'Jeke menshik huqıqı, qolaylı miynet shárayatları, májbúriy miynettiń qadaǵan etiliwi hám dem alıw.',
    },
    ru: {
      title: 'Экономические Права и Труд',
      section: 'Раздел 2. Основные права человека и гражданина',
      chapter: 'Глава IX. Экономические, социальные права (Часть 1)',
      description: 'Право частной собственности, достойные условия труда, запрет принудительного труда и соцобеспечение.',
    },
    en: {
      title: 'Economic, Labor & Property Rights',
      section: 'Section 2. Basic Rights & Freedoms',
      chapter: 'Chapter IX. Economic & social rights (Part 1)',
      description: 'Private property rights, fair working conditions, absolute ban on forced labor, rest, and social security.',
    },
  },
  's-ijtimoiy': {
    uz: {
      title: 'Uy-joy, Salomatlik & Ekologiya',
      section: '2-bo‘lim. Inson va fuqaroning asosiy huquqlari',
      chapter: 'IX bob. Ijtimoiy huquqlar (2-qism)',
      description: 'Uy-joyga bo‘lgan huquq, kafolatlangan bepul tibbiy yordam, toza atrof-muhit va Orolbo‘yi ekotizimini tiklash.',
    },
    kaa: {
      title: 'Úy-jay, Densawlıq & Ekologiya',
      section: '2-bólim. Insan hám puqaranıń tiykarǵı huqıqları',
      chapter: 'IX bap. Sociallıq huqıqlar (2-bólim)',
      description: 'Úy-jay huqıqı, biypul medicinalıq járdem, taza átirap-ortalıq hám Aralboyı ekologiyasın qorǵaw.',
    },
    ru: {
      title: 'Жилье, Здоровье и Экология',
      section: 'Раздел 2. Основные права человека и гражданина',
      chapter: 'Глава IX. Социальные права (Часть 2)',
      description: 'Право на жилье, бесплатная медпомощь, благоприятная окружающая среда и защита Приаралья.',
    },
    en: {
      title: 'Housing, Health & Ecology',
      section: 'Section 2. Basic Rights & Freedoms',
      chapter: 'Chapter IX. Social rights (Part 2)',
      description: 'Right to housing, state-guaranteed free healthcare, clean environment, and sustainable restoration of the Aral Sea region.',
    },
  },
  's-talim': {
    uz: {
      title: 'Ta’lim, Fan & Madaniyat',
      section: '2-bo‘lim. Inson va fuqaroning asosiy huquqlari',
      chapter: 'IX bob. Ijtimoiy huquqlar (3-qism)',
      description: 'Bepul umumiy o‘rta ta’lim, universitetlar akademik erkinligi, o‘qituvchi sha\'nining himoyasi va intellektual ijod.',
    },
    kaa: {
      title: 'Bilim Beriw, Ilim & Mádeniyat',
      section: '2-bólim. Insan hám puqaranıń tiykarǵı huqıqları',
      chapter: 'IX bap. Sociallıq huqıqlar (3-bólim)',
      description: 'Biypul ulıwma orta bilim, joqarı oqıw orınlarınıń akademiyalıq erkinligi hám muǵallim qádir-qımbatı.',
    },
    ru: {
      title: 'Образование, Наука и Культура',
      section: 'Раздел 2. Основные права человека и гражданина',
      chapter: 'Глава IX. Социальные права (Часть 3)',
      description: 'Бесплатное общее среднее образование, академическая свобода вузов, высокий статус учителя и свобода творчества.',
    },
    en: {
      title: 'Education, Science & Culture',
      section: 'Section 2. Basic Rights & Freedoms',
      chapter: 'Chapter IX. Social rights (Part 3)',
      description: 'Free general secondary education, university academic freedom, legal protection of teacher dignity, and creative liberty.',
    },
  },
  's-kafolatlar': {
    uz: {
      title: 'Huquq va Erkinliklar Kafolatlari',
      section: '2-bo‘lim. Inson va fuqaroning asosiy huquqlari',
      chapter: 'X bob. Inson huquqlari kafolatlari',
      description: 'Sud orqali himoya, xalqaro organlarga murojaat, Ombudsman, davlat zararini qoplash va bepul advokat.',
    },
    kaa: {
      title: 'Huqıqlar hám Erkinlikler Kepillikleri',
      section: '2-bólim. Insan hám puqaranıń tiykarǵı huqıqları',
      chapter: 'X bap. Insan huqıqları kepillikleri',
      description: 'Sud arqalı qorǵanıw, xalıqaralıq shólkemlerge múrájat etiw, Ombudsman hám biypul advokat járdemi.',
    },
    ru: {
      title: 'Гарантии Прав и Свобод',
      section: 'Раздел 2. Основные права человека и гражданина',
      chapter: 'Глава X. Гарантии прав и свобод',
      description: 'Судебная защита, обращение в международные органы, институт Омбудсмана и право на квалифицированную юрпомощь.',
    },
    en: {
      title: 'Guarantees of Rights & Freedoms',
      section: 'Section 2. Basic Rights & Freedoms',
      chapter: 'Chapter X. Guarantees of human rights',
      description: 'Judicial protection, direct appeal to international human rights bodies, Ombudsman, state compensation, and legal counsel.',
    },
  },
  's-burchlar': {
    uz: {
      title: 'Fuqarolarning Burchlari',
      section: '2-bo‘lim. Inson va fuqaroning asosiy huquqlari',
      chapter: 'XI bob. Fuqarolarning burchlari',
      description: 'Konstitutsiya va qonunlarga rioya etish, merosni asrash, tabiatni muhofaza qilish, soliqlar va Vatan himoyasi.',
    },
    kaa: {
      title: 'Puqaralardıń Minnetleri',
      section: '2-bólim. Insan hám puqaranıń tiykarǵı huqıqları',
      chapter: 'XI bap. Puqaralardıń minnetleri',
      description: 'Konstituciya hám nızamlarǵa boysınıw, tábiyattı qorǵaw, salıqlardı tólew hám Watandı qorǵaw.',
    },
    ru: {
      title: 'Обязанности Граждан',
      section: 'Раздел 2. Основные права человека и гражданина',
      chapter: 'Глава XI. Обязанности граждан',
      description: 'Соблюдение Конституции и законов, сохранение исторического наследия, охрана природы, уплата налогов и защита Родины.',
    },
    en: {
      title: 'Duties of Citizens',
      section: 'Section 2. Basic Rights & Freedoms',
      chapter: 'Chapter XI. Duties of citizens',
      description: 'Upholding the Constitution and laws, preservation of historical heritage, environmental protection, taxes, and defense of the Fatherland.',
    },
  },
  's-jamiyat': {
    uz: {
      title: 'Jamiyat Iqtisodiyoti & OAV',
      section: '3-bo‘lim. Jamiyat va shaxs',
      chapter: 'XII-XIII boblar. Jamiyat iqtisodiyoti va institutlar',
      description: 'Mulk shakllari tengligi, halol raqobat, yer xususiy mulk bo‘lishi, jamoat birlashmalari va senzuraning taqiqlanishi.',
    },
    kaa: {
      title: 'Jámiyet Ekonomikası & Shólkemler',
      section: '3-bólim. Jámiyet hám shaxs',
      chapter: 'XII-XIII baplar. Jámiyet ekonomikası',
      description: 'Menshik formalarınıń teńligi, halal báseki, jámáátlik birlespeler hám cenzuranıń qadaǵan etiliwi.',
    },
    ru: {
      title: 'Экономика Общества и Институты',
      section: 'Раздел 3. Общество и личность',
      chapter: 'Главы XII-XIII. Экономика общества и общественные институты',
      description: 'Равноправие всех форм собственности, добросовестная конкуренция, частная собственность на землю и запрет цензуры.',
    },
    en: {
      title: 'Economy of Society & Institutions',
      section: 'Section 3. Society & Individual',
      chapter: 'Chapters XII-XIII. Economy of society & institutions',
      description: 'Equality of all property forms, fair competition, private ownership of land, civil society, and prohibition of censorship.',
    },
  },
  's-oila': {
    uz: {
      title: 'Oila, Bolalar, Yoshlar & OAV',
      section: '3-bo‘lim. Jamiyat va shaxs',
      chapter: 'XIV-XV boblar. Oila, yoshlar va OAV',
      description: 'Oila jamiyat asosiy bo‘g‘ini, ota-onalar mas’uliyati, yoshlar huquqlari va ommaviy axborot vositalari erkinligi.',
    },
    kaa: {
      title: 'Shańaraq, Balalar & Jaslar',
      section: '3-bólim. Jámiyet hám shaxs',
      chapter: 'XIV-XV baplar. Shańaraq, jaslar hám ǴXQ',
      description: 'Shańaraq jámiyettiń tiykarǵı buwını, ata-analardıń juwapkershiligi hám ǵalaba xabar qurallarınıń erkinligi.',
    },
    ru: {
      title: 'Семья, Дети, Молодежь и СМИ',
      section: 'Раздел 3. Общество и личность',
      chapter: 'Главы XIV-XV. Семья, молодежь и СМИ',
      description: 'Семья как основа общества, забота о детях и родителях, всесторонняя поддержка молодежи и свобода медиа.',
    },
    en: {
      title: 'Family, Youth & Mass Media',
      section: 'Section 3. Society & Individual',
      chapter: 'Chapters XIV-XV. Family, children, youth & media',
      description: 'Family as the fundamental unit of society, parental responsibility, state youth support, and freedom of mass media.',
    },
  },
  's-hududiy': {
    uz: {
      title: 'Hududiy Tuzilish: Qoraqalpog‘iston',
      section: '4-bo‘lim. Ma’muriy-hududiy va davlat tuzilishi',
      chapter: 'XVI-XVII boblar. Hududiy tuzilish va Qoraqalpog‘iston',
      description: 'O‘zbekistonning bo‘linmas hududiy tuzilishi, Qoraqalpog‘iston Respublikasining suveren maqomi va Konstitutsiyasi.',
    },
    kaa: {
      title: 'Aymaqlıq Dúzilis: Qaraqalpaqstan',
      section: '4-bólim. Hákimshilik-aymaqlıq dúzilis',
      chapter: 'XVI-XVII baplar. Qaraqalpaqstan Respublikası',
      description: 'Ózbekstannıń pútin aymaqlıq dúzilisi, Qaraqalpaqstan Respublikasınıń suveren statusı hám Konstituciyası.',
    },
    ru: {
      title: 'Территориальное Устройство: Каракалпакстан',
      section: 'Раздел 4. Административно-территориальное устройство',
      chapter: 'Главы XVI-XVII. Территория и Каракалпакстан',
      description: 'Неделимость территории Узбекистана, суверенный статус Республики Каракалпакстан и ее собственная Конституция.',
    },
    en: {
      title: 'Territorial Structure: Karakalpakstan',
      section: 'Section 4. Administrative-Territorial Structure',
      chapter: 'Chapters XVI-XVII. Territorial structure & Karakalpakstan',
      description: 'Indivisibility of state territory, sovereign status of the Republic of Karakalpakstan, and its own Constitution.',
    },
  },
  's-oliy-majlis': {
    uz: {
      title: 'Oliy Majlis & Qonunchilik',
      section: '5-bo‘lim. Davlat hokimiyatining tashkil etilishi',
      chapter: 'XVIII bob. Oliy Majlis',
      description: 'Qonunchilik palatasi (150 deputat) va Senat vakolatlari, Davlat byudjeti nazorati va qonun loyihalari qabul qilish.',
    },
    kaa: {
      title: 'Oliy Majlis & Nızam Shıǵarıw',
      section: '5-bólim. Mámleketlik hákimiyattıń shólkemlestiriliwi',
      chapter: 'XVIII bap. Oliy Majlis',
      description: 'Nızamshılıq palatası (150 deputat) hám Senat wákillikleri, Mámleketlik byudjetti qadaǵalaw.',
    },
    ru: {
      title: 'Олий Мажлис и Законодательство',
      section: 'Раздел 5. Организация государственной власти',
      chapter: 'Глава XVIII. Олий Мажлис',
      description: 'Полномочия Законодательной палаты (150 депутатов) и Сената, парламентский контроль и утверждение бюджета.',
    },
    en: {
      title: 'Oliy Majlis & Parliament',
      section: 'Section 5. Organization of State Power',
      chapter: 'Chapter XVIII. The Oliy Majlis',
      description: 'Legislative Chamber (150 deputies) and Senate powers, state budget oversight, and legislative enactment.',
    },
  },
  's-prezident': {
    uz: {
      title: 'O‘zbekiston Respublikasi Prezidenti',
      section: '5-bo‘lim. Davlat hokimiyatining tashkil etilishi',
      chapter: 'XIX bob. O‘zbekiston Respublikasi Prezidenti',
      description: 'Prezident — davlat boshlig‘i va Konstitutsiya kafili, 7 yillik vakolat, Qurolli Kuchlar Oliy Bosh Qo‘mondoni.',
    },
    kaa: {
      title: 'Ózbekstan Respublikası Prezidenti',
      section: '5-bólim. Mámleketlik hákimiyattıń shólkemlestiriliwi',
      chapter: 'XIX bap. Ózbekstan Respublikası Prezidenti',
      description: 'Prezident — mámleket basshısı hám Konstituciya kepili, 7 jıllıq múddet, Qurallı Kúshler Joqarı Bas Qomandanı.',
    },
    ru: {
      title: 'Президент Республики Узбекистан',
      section: 'Раздел 5. Организация государственной власти',
      chapter: 'Глава XIX. Президент Республики Узбекистан',
      description: 'Президент — глава государства и гарант Конституции, семилетний срок полномочий, Верховный Главнокомандующий.',
    },
    en: {
      title: 'President of the Republic of Uzbekistan',
      section: 'Section 5. Organization of State Power',
      chapter: 'Chapter XIX. President of the Republic',
      description: 'President is Head of State and guarantor of the Constitution, seven-year tenure, Supreme Commander-in-Chief of Armed Forces.',
    },
  },
  's-hukumat': {
    uz: {
      title: 'Vazirlar Mahkamasi & Mahalliy Hokimiyat',
      section: '5-bo‘lim. Davlat hokimiyatining tashkil etilishi',
      chapter: 'XX-XXII boblar. Hukumat, hokimliklar va saylovlar',
      description: 'Vazirlar Mahkamasi va Bosh vazir hisobdorligi, hokimlar va kengashlar ajratilishi, mahalla va saylov tizimi.',
    },
    kaa: {
      title: 'Ministrler Kabineti & Jergilikli Hákimiyat',
      section: '5-bólim. Mámleketlik hákimiyattıń shólkemlestiriliwi',
      chapter: 'XX-XXII baplar. Húkimet hám saylawlar',
      description: 'Ministrler Kabineti esabatlılıǵı, hákimler hám keńesler ajıratılıwı, máhálle instituti hám saylawlar.',
    },
    ru: {
      title: 'Кабинет Министров и Местная Власть',
      section: 'Раздел 5. Организация государственной власти',
      chapter: 'Главы XX-XXII. Правительство, хокимияты и выборы',
      description: 'Подотчетность Кабинета Министров парламенту, разделение хокимов и кенгашей, институт махалли и выборы.',
    },
    en: {
      title: 'Cabinet of Ministers & Local Government',
      section: 'Section 5. Organization of State Power',
      chapter: 'Chapters XX-XXII. Government, governors & elections',
      description: 'Accountability of Cabinet of Ministers to Parliament, separation of governors and councils, Mahalla, and elections.',
    },
  },
  's-sud-ozgartirish': {
    uz: {
      title: 'Sud, Prokuratura & O‘zgartirish Tartibi',
      section: '5-6-bo‘limlar. Sud va o‘zgartirish tartibi',
      chapter: 'XXIII-XXVII boblar & 6-bo‘lim',
      description: 'Sudlar mustaqilligi, Konstitutsiyaviy sud, Advokatura, Prokuratura, moliya, xavfsizlik va 1-moddaning o‘zgarmasligi.',
    },
    kaa: {
      title: 'Sud, Prokuratura & Ózgertiw Tártibi',
      section: '5-6-bólimler. Sud hám ózgertiw tártibi',
      chapter: 'XXIII-XXVII baplar & 6-bólim',
      description: 'Sudlardıń ǵárezsizligi, Konstituciyalıq sud, Advokatura, Prokuratura hám 1-statyanıń ózgermewi.',
    },
    ru: {
      title: 'Суд, Прокуратура и Порядок Изменений',
      section: 'Разделы 5-6. Суд и порядок изменения Конституции',
      chapter: 'Главы XXIII-XXVII и Раздел 6',
      description: 'Независимость судей, Конституционный суд, Адвокатура, Прокуратура, финансы, безопасность и неизменность статьи 1.',
    },
    en: {
      title: 'Judiciary, Prosecution & Amendments',
      section: 'Sections 5-6. Judiciary & Constitutional Amendments',
      chapter: 'Chapters XXIII-XXVII & Section 6',
      description: 'Judicial independence, Constitutional Court, Bar, Prosecutor’s Office, security, and unalterable nature of Article 1.',
    },
  },
};
