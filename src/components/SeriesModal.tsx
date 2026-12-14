import React, { useState, useEffect } from 'react';
import { AchievementSeries, Article } from '../data/constitutionData';
import { Language, UI_TRANSLATIONS } from '../data/translations';
import { PREAMBLE_TRANSLATIONS, SERIES_LOCALIZED } from '../data/localizedContent';
import { getLocalizedArticle } from '../data/articleTranslations';
import { SeriesIcon } from './SeriesIcon';
import { X, Bookmark, CheckCircle2, Copy, Check, Search } from 'lucide-react';

interface SeriesModalProps {
  series: AchievementSeries;
  articles: Article[];
  readArticleIds: number[];
  currentReadingArticleId: number | null;
  lang: Language;
  onSetCurrentReadingArticle: (articleNumber: number) => void;
  onToggleRead: (articleNumber: number) => void;
  onClose: () => void;
}

export const SeriesModal: React.FC<SeriesModalProps> = ({
  series,
  articles,
  readArticleIds,
  currentReadingArticleId,
  lang,
  onSetCurrentReadingArticle,
  onToggleRead,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'articles' | 'preamble'>(
    series.id === 's-muqaddima' ? 'preamble' : 'articles'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedNumber, setCopiedNumber] = useState<number | null>(null);

  const t = UI_TRANSLATIONS[lang];
  const localizedSeries = SERIES_LOCALIZED[series.id]?.[lang];
  const preambleData = PREAMBLE_TRANSLATIONS[lang];

  const seriesTitle = localizedSeries?.title || series.titleUz;
  const seriesSection = localizedSeries?.section || series.section;
  const seriesChapter = localizedSeries?.chapter || series.chapter;
  const seriesDescription = localizedSeries?.description || series.description;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const filteredArticles = articles.filter((art) => {
    if (!searchQuery.trim()) return true;
    const loc = getLocalizedArticle(art, lang);
    const q = searchQuery.toLowerCase();
    return (
      loc.title.toLowerCase().includes(q) ||
      loc.fullText.toLowerCase().includes(q) ||
      art.number.toString().includes(q)
    );
  });

  const handleCopy = (article: Article) => {
    const loc = getLocalizedArticle(article, lang);
    const text = `${t.articleWord} ${article.number}. ${loc.title}\n\n${loc.fullText}\n\n(${t.footerText.split('·')[0].trim()})`;
    navigator.clipboard.writeText(text).then(() => {
      setCopiedNumber(article.number);
      setTimeout(() => setCopiedNumber(null), 2000);
    });
  };

  const tabClass = (active: boolean) =>
    `relative -mb-px cursor-pointer border-b-2 px-1 pb-3 pt-1 text-sm font-medium transition-colors ${
      active
        ? 'border-state text-state'
        : 'border-transparent text-muted hover:text-ink'
    }`;

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#0f2338]/45 p-3 backdrop-blur-[3px] sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="series-modal-title"
        className="modal-panel flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_24px_60px_rgba(15,35,56,0.28)]"
      >
        <div className="flag-strip shrink-0" />

        {/* Sarlavha */}
        <div className="flex items-start justify-between gap-4 px-5 pt-5 sm:px-7">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-state-soft text-state">
              <SeriesIcon seriesId={series.id} iconType={series.iconType} className="h-6 w-6" />
            </span>
            <div>
              <p className="text-[13px] text-muted">{seriesSection}</p>
              <h2
                id="series-modal-title"
                className="font-serif text-xl font-semibold leading-tight text-ink sm:text-2xl"
              >
                {seriesTitle}
              </h2>
              <p className="mt-0.5 text-[13px] text-muted sm:hidden">{seriesChapter}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden text-right text-[13px] leading-snug text-muted sm:block">
              <p>{seriesChapter}</p>
              {series.id !== 's-muqaddima' && (
                <p className="tabular-nums">
                  {t.articleWord} {series.articleRange[0]}–{series.articleRange[1]}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              autoFocus
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-line text-muted transition-colors hover:border-state/40 hover:bg-state-soft hover:text-state"
              title={`${t.close} (Esc)`}
              aria-label={t.close}
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Tavsif va bo'limlar */}
        <div className="px-5 sm:px-7">
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{seriesDescription}</p>
          <div className="mt-4 flex items-center gap-6 border-b border-line">
            <button type="button" onClick={() => setActiveTab('articles')} className={tabClass(activeTab === 'articles')}>
              {t.articlesTab} ({articles.length})
            </button>
            <button type="button" onClick={() => setActiveTab('preamble')} className={tabClass(activeTab === 'preamble')}>
              {t.preambleTab}
            </button>
          </div>
        </div>

        {activeTab === 'preamble' ? (
          <div className="flex-1 overflow-y-auto bg-page px-5 py-6 sm:px-7 sm:py-8">
            <article className="mx-auto max-w-2xl rounded-xl border border-line bg-surface px-6 py-8 shadow-soft sm:px-10">
              <h3 className="text-center font-serif text-2xl font-semibold text-ink">{preambleData.title}</h3>
              <p className="mt-1 text-center text-[13px] text-muted">{preambleData.subtitle}</p>
              <p className="mt-6 whitespace-pre-line font-serif text-[1.0625rem] leading-[1.8] text-ink">
                {preambleData.text}
              </p>
            </article>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between gap-3 px-5 py-3 sm:px-7">
              <div className="relative w-full sm:w-80">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full rounded-lg border border-line bg-page py-2 pl-9 pr-3 text-sm text-ink placeholder:text-muted/80 outline-none transition-colors focus:border-state focus:bg-surface"
                />
              </div>
              <p className="hidden text-[13px] text-muted sm:block">
                {t.totalArticles}: <span className="font-semibold text-ink tabular-nums">{filteredArticles.length}</span>
              </p>
            </div>

            <div className="flex-1 overflow-y-auto bg-page px-3 py-4 sm:px-6">
              {filteredArticles.length === 0 ? (
                <div className="py-14 text-center text-muted">
                  <p className="font-serif text-lg text-ink">{t.noResultsTitle}</p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="mt-3 cursor-pointer text-sm font-medium text-state underline-offset-2 hover:underline"
                  >
                    {t.clearSearch}
                  </button>
                </div>
              ) : (
                <ul className="space-y-3">
                  {filteredArticles.map((article) => {
                    const loc = getLocalizedArticle(article, lang);
                    const isCurrent = currentReadingArticleId === article.number;
                    const isRead = readArticleIds.includes(article.number);

                    return (
                      <li
                        key={article.number}
                        className={`rounded-xl border bg-surface p-4 shadow-soft sm:p-5 ${
                          isCurrent ? 'border-state border-l-4' : 'border-line'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <span
                            className={`flex h-11 min-w-11 shrink-0 flex-col items-center justify-center rounded-lg px-1 leading-none ${
                              isRead ? 'bg-ok-soft text-ok' : 'bg-state-soft text-state'
                            }`}
                          >
                            <span className="text-[10px] font-medium">{t.articleWord}</span>
                            <span className="mt-0.5 font-serif text-base font-bold tabular-nums">{article.number}</span>
                          </span>

                          <div className="min-w-0 flex-1">
                            <h4 className="font-serif text-[1.1rem] font-semibold leading-snug text-ink">
                              {loc.title}
                            </h4>
                            {!loc.translated && (
                              <p className="mt-1.5 inline-block rounded-md bg-state-soft px-2.5 py-1 text-xs text-state-dark">
                                {t.untranslatedNote}
                              </p>
                            )}
                            <p className="mt-2 max-w-[68ch] whitespace-pre-line font-serif text-[1rem] leading-[1.75] text-ink/90">
                              {loc.fullText}
                            </p>

                            <div className="mt-4 flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={() => onSetCurrentReadingArticle(article.number)}
                                aria-pressed={isCurrent}
                                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[13px] font-medium transition-colors ${
                                  isCurrent
                                    ? 'border-state bg-state text-white hover:bg-state-dark'
                                    : 'border-line bg-surface text-ink hover:border-state/50 hover:bg-state-soft hover:text-state'
                                }`}
                              >
                                <Bookmark className={`h-3.5 w-3.5 ${isCurrent ? 'fill-white' : ''}`} aria-hidden="true" />
                                {isCurrent ? t.readingHere : t.setBookmark}
                              </button>

                              <button
                                type="button"
                                onClick={() => onToggleRead(article.number)}
                                aria-pressed={isRead}
                                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[13px] font-medium transition-colors ${
                                  isRead
                                    ? 'border-ok/30 bg-ok-soft text-ok hover:bg-[#d9eede]'
                                    : 'border-line bg-surface text-ink hover:border-ok/40 hover:bg-ok-soft hover:text-ok'
                                }`}
                              >
                                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                {isRead ? t.markedAsRead : t.markAsRead}
                              </button>

                              <button
                                type="button"
                                onClick={() => handleCopy(article)}
                                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-line bg-surface text-muted transition-colors hover:border-state/50 hover:text-state"
                                title={t.copyArticle}
                                aria-label={t.copyArticle}
                              >
                                {copiedNumber === article.number ? (
                                  <Check className="h-3.5 w-3.5 text-ok" />
                                ) : (
                                  <Copy className="h-3.5 w-3.5" />
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </>
        )}

        <div className="flex items-center justify-between gap-3 border-t border-line bg-surface px-5 py-3 text-[13px] text-muted sm:px-7">
          <span className="truncate">{seriesChapter}</span>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 cursor-pointer rounded-lg bg-state px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-state-dark"
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
};
