export type Language = 'uz' | 'kaa' | 'ru' | 'en';

export interface LanguageOption {
  code: Language;
  label: string;
  shortLabel: string;
  flag: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'uz', label: 'O‘zbekcha', shortLabel: 'O‘Z', flag: '🇺🇿' },
  { code: 'kaa', label: 'Qaraqalpaqsha', shortLabel: 'QAA', flag: '🇺🇿' },
  { code: 'ru', label: 'Русский', shortLabel: 'РУС', flag: '🇷🇺' },
  { code: 'en', label: 'English', shortLabel: 'ENG', flag: '🌐' },
];

export interface UiTranslations {
  achievementsTitle: string;
  achievementsCompleted: string;
  brandShort: string;
  heroText: string;
  untranslatedNote: string;
  searchPlaceholder: string;
  currentlyReading: string;
  readingMark: string;
  setBookmark: string;
  readingHere: string;
  markAsRead: string;
  markedAsRead: string;
  copyArticle: string;
  copied: string;
  close: string;
  preambleTab: string;
  articlesTab: string;
  totalArticles: string;
  articlesCount: string;
  readCount: string;
  articleWord: string;
  chapterWord: string;
  sectionWord: string;
  footerText: string;
  noResultsTitle: string;
  noResultsDesc: string;
  clearSearch: string;
  resumeReadingTooltip: string;
}

export const UI_TRANSLATIONS: Record<Language, UiTranslations> = {
  uz: {
    achievementsTitle: 'O‘zbekiston Respublikasi Konstitutsiyasi',
    achievementsCompleted: 'O‘qilgan moddalar',
    brandShort: 'Konstitutsiya',
    heroText: 'Asosiy qonunimizni bo‘limlar bo‘yicha o‘qing, kerakli moddani toping va o‘qish joyingizni saqlab boring.',
    untranslatedNote: '',
    searchPlaceholder: 'Moddalardan qidirish (1–155)...',
    currentlyReading: 'O‘qilmoqda',
    readingMark: 'Hozir o‘qilmoqda',
    setBookmark: 'O‘qilayotgan joy',
    readingHere: 'Shu yerda o‘qilmoqda',
    markAsRead: 'O‘qildi',
    markedAsRead: 'O‘qib bo‘lindi',
    copyArticle: 'Nusxa olish',
    copied: 'Nusxalandi!',
    close: 'Yopish',
    preambleTab: 'Muqaddima',
    articlesTab: 'Moddalar',
    totalArticles: 'Jami moddalar',
    articlesCount: 'ta modda',
    readCount: 'ta o‘qildi',
    articleWord: 'Modda',
    chapterWord: 'bob',
    sectionWord: 'bo‘lim',
    footerText: 'O‘zbekiston Respublikasi Konstitutsiyasi · Muqaddima · 6 ta bo‘lim · 27 ta bob · 155 ta modda',
    noResultsTitle: 'Bo‘lim topilmadi',
    noResultsDesc: 'so‘rovi bo‘yicha ma’lumot mavjud emas.',
    clearSearch: 'Qidiruvni tozalash',
    resumeReadingTooltip: 'Oxirgi o‘qilayotgan joyni ochish',
  },
  kaa: {
    achievementsTitle: 'Ózbekstan Respublikasınıń Konstituciyası',
    achievementsCompleted: 'Oqılǵan statyalar',
    brandShort: 'Konstituciya',
    heroText: 'Tiykarǵı nızamımızdı bólimler boyınsha oqıń, kerekli statyanı tabıń hám oqıw ornıńızdı saqlap barıń.',
    untranslatedNote: 'Bul statyanıń tárjimesi áyne tayarlanbaǵan, mátin ózbek tilinde kórsetilgen.',
    searchPlaceholder: 'Statyalardan izlew (1–155)...',
    currentlyReading: 'Oqılmaqta',
    readingMark: 'Házir oqılmaqta',
    setBookmark: 'Oqılıp atırǵan orın',
    readingHere: 'Usı jerde oqılmaqta',
    markAsRead: 'Oqıldı',
    markedAsRead: 'Oqıp bolındı',
    copyArticle: 'Nusqa alıw',
    copied: 'Nusqalandı!',
    close: 'Jabıw',
    preambleTab: 'Kirisiw',
    articlesTab: 'Statyalar',
    totalArticles: 'Jámi statyalar',
    articlesCount: 'statya',
    readCount: 'oqıldı',
    articleWord: 'Statya',
    chapterWord: 'bap',
    sectionWord: 'bólim',
    footerText: 'Ózbekstan Respublikasınıń Konstituciyası · Kirisiw · 6 bólim · 27 bap · 155 statya',
    noResultsTitle: 'Bólim tabılmadı',
    noResultsDesc: 'sorawı boyınsha maǵlıwmat tabılmadı.',
    clearSearch: 'Izlewdi tazalaw',
    resumeReadingTooltip: 'Aqırǵı oqılǵan orındı ashıw',
  },
  ru: {
    achievementsTitle: 'Конституция Республики Узбекистан',
    achievementsCompleted: 'Прочитано статей',
    brandShort: 'Конституция',
    heroText: 'Читайте основной закон по разделам, находите нужную статью и сохраняйте место, где остановились.',
    untranslatedNote: 'Перевод этой статьи пока не добавлен — текст показан на узбекском языке.',
    searchPlaceholder: 'Поиск статей (1–155)...',
    currentlyReading: 'Читается',
    readingMark: 'Текущее чтение',
    setBookmark: 'Отметить место',
    readingHere: 'Читается здесь',
    markAsRead: 'Прочитано',
    markedAsRead: 'Изучено',
    copyArticle: 'Копировать',
    copied: 'Скопировано!',
    close: 'Закрыть',
    preambleTab: 'Преамбула',
    articlesTab: 'Статьи',
    totalArticles: 'Всего статей',
    articlesCount: 'статей',
    readCount: 'изучено',
    articleWord: 'Статья',
    chapterWord: 'глава',
    sectionWord: 'раздел',
    footerText: 'Конституция Республики Узбекистан · Преамбула · 6 разделов · 27 глав · 155 статей',
    noResultsTitle: 'Раздел не найден',
    noResultsDesc: 'по вашему запросу ничего не найдено.',
    clearSearch: 'Сбросить поиск',
    resumeReadingTooltip: 'Перейти к текущему чтению',
  },
  en: {
    achievementsTitle: 'Constitution of the Republic of Uzbekistan',
    achievementsCompleted: 'Articles read',
    brandShort: 'Constitution',
    heroText: 'Read the fundamental law section by section, find the article you need and keep your place.',
    untranslatedNote: 'A translation of this article is not available yet — the text is shown in Uzbek.',
    searchPlaceholder: 'Search articles (1–155)...',
    currentlyReading: 'Reading',
    readingMark: 'Currently Reading',
    setBookmark: 'Bookmark Place',
    readingHere: 'Reading here',
    markAsRead: 'Mark as read',
    markedAsRead: 'Completed',
    copyArticle: 'Copy',
    copied: 'Copied!',
    close: 'Close',
    preambleTab: 'Preamble',
    articlesTab: 'Articles',
    totalArticles: 'Total articles',
    articlesCount: 'articles',
    readCount: 'completed',
    articleWord: 'Article',
    chapterWord: 'chapter',
    sectionWord: 'section',
    footerText: 'Constitution of the Republic of Uzbekistan · Preamble · 6 sections · 27 chapters · 155 articles',
    noResultsTitle: 'No Section Found',
    noResultsDesc: 'no matching records for your search query.',
    clearSearch: 'Clear search',
    resumeReadingTooltip: 'Resume reading position',
    foottext: 'no Section found '
  },
};
