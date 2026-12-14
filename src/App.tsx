import React, { useState, useEffect } from 'react';
import {
  ACHIEVEMENT_SERIES,
  CONSTITUTION_ARTICLES,
  AchievementSeries,
} from './data/constitutionData';
import { Language, LANGUAGES, UI_TRANSLATIONS } from './data/translations';
import { SERIES_LOCALIZED } from './data/localizedContent';
import { getLocalizedArticle } from './data/articleTranslations';
import { SeriesCard } from './components/SeriesCard';
import { SeriesModal } from './components/SeriesModal';
import { Search, Bookmark, ArrowRight, Globe, Landmark, X } from 'lucide-react';

const TOTAL_ARTICLES = 155;

export default function App() {
  // 4 til: 'uz' (O'zbek), 'kaa' (Qoraqalpoq), 'ru' (Ruscha), 'en' (English)
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('constitution_language');
      if (saved === 'uz' || saved === 'kaa' || saved === 'ru' || saved === 'en') {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'uz';
  });

  const [currentReadingArticleId, setCurrentReadingArticleId] = useState<number | null>(() => {
    try {
      const saved = localStorage.getItem('constitution_current_reading_article');
      if (saved) return Number(saved);
    } catch {
      // ignore
    }
    return 1;
  });

  const [readArticleIds, setReadArticleIds] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('constitution_read_articles');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [1, 2, 4, 7, 11, 15, 19, 25, 28, 41, 50, 76, 93, 105, 128, 155];
  });

  const [selectedSeries, setSelectedSeries] = useState<AchievementSeries | null>(null);
  const [searchFilter, setSearchFilter] = useState('');

  const t = UI_TRANSLATIONS[lang];

  useEffect(() => {
    try {
      localStorage.setItem('constitution_language', lang);
    } catch {
      // ignore
    }
    document.documentElement.lang = lang === 'kaa' ? 'kaa' : lang;
  }, [lang]);

  useEffect(() => {
    try {
      if (currentReadingArticleId !== null) {
        localStorage.setItem('constitution_current_reading_article', currentReadingArticleId.toString());
      }
    } catch {
      // ignore
    }
  }, [currentReadingArticleId]);

  useEffect(() => {
    try {
      localStorage.setItem('constitution_read_articles', JSON.stringify(readArticleIds));
    } catch {
      // ignore
    }
  }, [readArticleIds]);

  const handleToggleRead = (num: number) => {
    setReadArticleIds((prev) =>
      prev.includes(num) ? prev.filter((id) => id !== num) : [...prev, num]
    );
  };

  const handleResumeReading = () => {
    if (currentReadingArticleId === null) return;
    const parentSeries = ACHIEVEMENT_SERIES.find(
      (s) => currentReadingArticleId >= s.articleRange[0] && currentReadingArticleId <= s.articleRange[1]
    );
    if (parentSeries) setSelectedSeries(parentSeries);
  };

  const filteredSeries = ACHIEVEMENT_SERIES.filter((s) => {
    if (!searchFilter.trim()) return true;
    const q = searchFilter.toLowerCase();
    const locSeries = SERIES_LOCALIZED[s.id]?.[lang];
    const seriesTitle = (locSeries?.title || s.titleUz).toLowerCase();
    const seriesSection = (locSeries?.section || s.section).toLowerCase();
    const seriesChapter = (locSeries?.chapter || s.chapter).toLowerCase();

    const matchesTitle = seriesTitle.includes(q) || seriesSection.includes(q) || seriesChapter.includes(q);
    const matchingArticles = CONSTITUTION_ARTICLES.filter((art) => {
      if (art.number < s.articleRange[0] || art.number > s.articleRange[1]) return false;
      const locArt = getLocalizedArticle(art, lang);
      return (
        locArt.title.toLowerCase().includes(q) ||
        locArt.fullText.toLowerCase().includes(q) ||
        art.number.toString() === q
      );
    });

    return matchesTitle || matchingArticles.length > 0;
  });

  // Bo'limlar bo'yicha guruhlash (ketma-ket bir xil bo'lim nomi)
  const groups: { section: string; items: AchievementSeries[] }[] = [];
  filteredSeries.forEach((s) => {
    const section = SERIES_LOCALIZED[s.id]?.[lang]?.section || s.section;
    const last = groups[groups.length - 1];
    if (last && last.section === section) last.items.push(s);
    else groups.push({ section, items: [s] });
  });

  const currentReadingArticle = CONSTITUTION_ARTICLES.find((a) => a.number === currentReadingArticleId);
  const readCount = readArticleIds.length;
  const progressPercent = Math.min(100, Math.round((readCount / TOTAL_ARTICLES) * 100));

  return (
    <div className="flex min-h-screen w-full flex-col bg-page text-ink">
      <div className="flag-strip" />

      {/* Sarlavha paneli */}
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-state text-white">
              <Landmark className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <span className="font-serif text-lg font-semibold text-state-dark">{t.brandShort}</span>
          </div>

          <div
            className="flex items-center gap-1 rounded-lg border border-line bg-page p-1"
            role="group"
            aria-label="Language"
          >
            <Globe className="ml-1.5 mr-0.5 hidden h-4 w-4 text-muted sm:block" aria-hidden="true" />
            {LANGUAGES.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => setLang(item.code)}
                aria-pressed={lang === item.code}
                title={item.label}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-[13px] font-medium transition-colors ${
                  lang === item.code
                    ? 'bg-state text-white'
                    : 'text-muted hover:bg-surface hover:text-ink'
                }`}
              >
                {item.shortLabel}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Bosh qism */}
      <section className="border-b border-line bg-gradient-to-b from-state-soft/70 to-page">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-10 sm:px-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-end lg:py-14">
          <div>
            <h1 className="max-w-2xl font-serif text-[1.9rem] font-bold leading-[1.15] text-state-dark sm:text-4xl lg:text-[2.6rem]">
              {t.achievementsTitle}
            </h1>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">{t.heroText}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="relative w-full sm:w-96">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
                <input
                  type="text"
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  aria-label={t.searchPlaceholder}
                  className="w-full rounded-lg border border-line bg-surface py-2.5 pl-10 pr-9 text-sm text-ink shadow-soft outline-none transition-colors placeholder:text-muted/80 focus:border-state"
                />
                {searchFilter && (
                  <button
                    type="button"
                    onClick={() => setSearchFilter('')}
                    className="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-muted hover:bg-page hover:text-ink"
                    title={t.clearSearch}
                    aria-label={t.clearSearch}
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {currentReadingArticle && (
                <button
                  type="button"
                  onClick={handleResumeReading}
                  title={t.resumeReadingTooltip}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-state px-4 py-2.5 text-sm font-medium text-white shadow-soft transition-colors hover:bg-state-dark"
                >
                  <Bookmark className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {t.currentlyReading}: {currentReadingArticle.number}-{t.articleWord.toLowerCase()}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* O'qish jarayoni */}
          <div className="rounded-xl border border-line bg-surface p-5 shadow-soft">
            <p className="text-sm text-muted">{t.achievementsCompleted}</p>
            <p className="mt-1 font-serif text-3xl font-bold text-ink tabular-nums">
              {readCount}
              <span className="text-xl font-semibold text-muted"> / {TOTAL_ARTICLES}</span>
            </p>
            <div
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={TOTAL_ARTICLES}
              aria-valuenow={readCount}
              className="mt-3 h-2 w-full overflow-hidden rounded-full bg-line"
            >
              <div className="h-full rounded-full bg-ok transition-[width] duration-300" style={{ width: `${progressPercent}%` }} />
            </div>
          </div>
        </div>
      </section>

      {/* Bo'limlar */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-8">
        {filteredSeries.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-serif text-xl text-ink">{t.noResultsTitle}</p>
            <p className="mt-2 text-sm text-muted">
              “{searchFilter}” {t.noResultsDesc}
            </p>
            <button
              type="button"
              onClick={() => setSearchFilter('')}
              className="mt-5 cursor-pointer rounded-lg border border-line bg-surface px-4 py-2 text-sm font-medium text-state shadow-soft transition-colors hover:bg-state-soft"
            >
              {t.clearSearch}
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            {groups.map((group) => (
              <section key={group.section} aria-label={group.section}>
                <h2 className="mb-5 flex items-center gap-4 font-serif text-xl font-semibold text-state-dark sm:text-[1.4rem]">
                  <span>{group.section}</span>
                  <span className="h-px flex-1 bg-line" aria-hidden="true" />
                </h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {group.items.map((series) => {
                    const seriesArticles = CONSTITUTION_ARTICLES.filter(
                      (art) => art.number >= series.articleRange[0] && art.number <= series.articleRange[1]
                    );
                    const totalCount = seriesArticles.length || series.articleRange[1] - series.articleRange[0] + 1;
                    const seriesRead = seriesArticles.filter((art) => readArticleIds.includes(art.number)).length;
                    const hasActiveBookmark =
                      currentReadingArticleId !== null &&
                      currentReadingArticleId >= series.articleRange[0] &&
                      currentReadingArticleId <= series.articleRange[1];

                    return (
                      <SeriesCard
                        key={series.id}
                        series={series}
                        totalArticles={totalCount}
                        readCount={seriesRead}
                        hasActiveBookmark={hasActiveBookmark}
                        lang={lang}
                        onClick={() => setSelectedSeries(series)}
                      />
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </main>

      <footer className="border-t border-line bg-surface">
        <div className="mx-auto w-full max-w-7xl px-4 py-5 text-[13px] leading-relaxed text-muted sm:px-8">
          {t.footerText}
        </div>
      </footer>

      {selectedSeries && (
        <SeriesModal
          series={selectedSeries}
          articles={CONSTITUTION_ARTICLES.filter(
            (art) => art.number >= selectedSeries.articleRange[0] && art.number <= selectedSeries.articleRange[1]
          )}
          readArticleIds={readArticleIds}
          currentReadingArticleId={currentReadingArticleId}
          lang={lang}
          onSetCurrentReadingArticle={setCurrentReadingArticleId}
          onToggleRead={handleToggleRead}
          onClose={() => setSelectedSeries(null)}
        />
      )}
    </div>
  );
}
