'use client';

import { Link } from '@/i18n/navigation';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { formatLongDate } from '@/lib/format-date';
import { NewsCategoryBadge } from './NewsCategoryBadge';
import { NewsImagePlaceholder } from './NewsImagePlaceholder';
import { imageFocusClass } from './image-focus';
import type { NewsArticle } from '@/lib/cms/article/types';
import { cn } from '@/lib/utils';

interface NewsCardProps {
  article: NewsArticle;
}

export function NewsCard({ article }: NewsCardProps) {
  const t = useTranslations('news');

  const locale = useLocale();
  const formatDate = (dateString: string): string => formatLongDate(dateString, locale);

  return (
    <Link href={`/news/${article.slug}`} className="block w-full cursor-pointer no-underline">
      <article
        className={cn(
          'group flex h-full flex-col overflow-hidden bg-white text-ink'
        )}
        style={{
          transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
        }}
      >
        {/* Image Section */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink">
          {article.imageUrl ? (
            <Image
              src={article.imageUrl}
              alt={article.title}
              fill
              className={`object-cover ${imageFocusClass(article.heroImageFocus)} saturate-[0.8] transition-transform duration-500 group-hover:scale-[1.03]`}
            />
          ) : (
            <NewsImagePlaceholder />
          )}
        </div>

        {/* Content Section */}
        <div className="flex flex-1 flex-col border-b border-rule pb-6 pt-5">
          {/* Category Badge */}
          <div className="mb-2">
            <NewsCategoryBadge category={article.category} />
          </div>

          {/* Title */}
          <h2 className="mb-3 text-[22px] font-medium leading-[1.2] tracking-[-0.02em] line-clamp-3 group-hover:text-red">
            {article.title}
          </h2>

          {/* Excerpt */}
          <p className="mb-4 text-[15px] leading-[1.55] text-text-2 line-clamp-3">{article.excerpt}</p>

          {/* Footer */}
          <div className="mt-auto flex flex-col gap-0.5 text-[13px] text-text-3">
            <span className="truncate font-medium">{article.author}</span>
            <div className="flex items-center">
              <span>{formatDate(article.publishDate)}</span>
              <span className="mx-2">•</span>
              <span>{t('minRead', { minutes: article.readTimeMinutes })}</span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
