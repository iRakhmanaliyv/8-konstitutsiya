import React from 'react';
import { Bookmark, Check } from 'lucide-react';
import { SeriesIcon } from './SeriesIcon';
import { AchievementSeries } from '../data/constitutionData';
import { Language, UI_TRANSLATIONS } from '../data/translations';
import { SERIES_LOCALIZED } from '../data/localizedContent';

interface SeriesCardProps {
  series: AchievementSeries;
  totalArticles: number;
  readCount: number;
  hasActiveBookmark: boolean;
  lang: Language;
  onClick: () => void;
}

export const SeriesCard: React.FC<SeriesCardProps> = ({
  series,
  totalArticles,
  readCount,
  hasActiveBookmark,
  lang,
  onClick,
}) => {
  const t = UI_TRANSLATIONS[lang];
  const localized = SERIES_LOCALIZED[series.id]?.[lang];
  const title = localized?.title || series.titleUz;
  const chapter = localized?.chapter || series.chapter;

  const isPreamble = series.id === 's-muqaddima';
  const done = !isPreamble && totalArticles > 0 && readCount >= totalArticles;
  const percent = totalArticles > 0 ? Math.round((readCount / totalArticles) * 100) : 0;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex h-full w-full cursor-pointer flex-col rounded-xl border bg-surface p-5 text-left shadow-soft transition duration-200 hover:-translate-y-px hover:shadow-lift ${
        hasActiveBookmark
          ? 'border-state ring-1 ring-state/25'
          : 'border-line hover:border-state/40'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] ${
            done ? 'bg-ok-soft text-ok' : 'bg-state-soft text-state'
          }`}
        >
          <SeriesIcon seriesId={series.id} iconType={series.iconType} className="h-6 w-6" />
        </span>

        {hasActiveBookmark ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-state-soft px-2.5 py-1 text-xs font-medium text-state">
            <Bookmark className="h-3.5 w-3.5 fill-state" aria-hidden="true" />
            {t.currentlyReading}
          </span>
        ) : done ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-ok-soft px-2.5 py-1 text-xs font-medium text-ok">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            {t.markedAsRead}
          </span>
        ) : null}
      </div>

      <h3 className="mt-4 font-serif text-[1.15rem] font-semibold leading-snug text-ink group-hover:text-state-dark">
        {title}
      </h3>
      <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-muted">{chapter}</p>

      <div className="mt-auto pt-5">
        {isPreamble ? (
          <p className="border-t border-line pt-3 text-xs text-muted">{t.preambleTab}</p>
        ) : (
          <>
            <div
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={totalArticles}
              aria-valuenow={readCount}
              className="h-1.5 w-full overflow-hidden rounded-full bg-line"
            >
              <div
                className="h-full rounded-full bg-ok transition-[width] duration-300"
                style={{ width: `${percent}%` }}
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between gap-2 text-xs text-muted">
              <span>
                {t.articleWord} {series.articleRange[0]}–{series.articleRange[1]}
              </span>
              <span className="tabular-nums">
                {readCount} / {totalArticles} {t.articlesCount}
              </span>
            </div>
          </>
        )}
      </div>
    </button>
  );
};
