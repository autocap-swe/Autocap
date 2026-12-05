import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { formatLongDate } from '@/lib/format-date';
import type { NewsArticle } from '@/lib/cms/article/types';
import { imageFocusClass } from './image-focus';
import { NewsCategoryBadge } from './NewsCategoryBadge';

interface ArticleHeaderProps {
  article: NewsArticle;
}

/** Article title block in v2: white header, reading-width column, photo under the title. */
export function ArticleHeader({ article }: ArticleHeaderProps) {
  const t = useTranslations('news');
  const locale = useLocale();
  const focusClass = imageFocusClass(article.heroImageFocus);

  return (
    <header className="bg-white text-ink">
      <div className="mx-auto flex max-w-[920px] flex-col gap-5 px-5 pb-10 pt-10 lg:pt-14">
        <div className="flex flex-wrap items-center gap-3 text-[13px] text-text-3">
          <NewsCategoryBadge category={article.category} />
          <span aria-hidden="true">·</span>
          <span>{formatLongDate(article.publishDate, locale)}</span>
        </div>
        <h1 className="t-h1 m-0 hyphens-manual break-words">{article.title}</h1>
        <div aria-hidden="true" className="h-[3px] w-16 bg-red" />
        <div className="flex flex-wrap items-center gap-2 text-sm text-text-2">
          <span className="font-semibold text-ink">{article.author}</span>
          <span aria-hidden="true">·</span>
          <span>{t('minRead', { minutes: article.readTimeMinutes })}</span>
        </div>
      </div>
      {article.imageUrl && (
        <div className="mx-auto max-w-[1200px] px-5 lg:px-10">
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-ink">
            <Image src={article.imageUrl} alt={article.title} fill priority sizes="(min-width: 1200px) 1200px, 100vw" className={`object-cover ${focusClass}`} />
          </div>
        </div>
      )}
    </header>
  );
}
