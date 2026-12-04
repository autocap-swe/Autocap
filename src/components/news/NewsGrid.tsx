'use client';

import { useTranslations } from 'next-intl';
import { NewsCard } from './NewsCard';
import type { NewsArticle } from '@/lib/cms/article/types';

interface NewsGridProps {
  articles: NewsArticle[];
}

export function NewsGrid({ articles }: NewsGridProps) {
  const t = useTranslations('news');

  const sortedArticles = [...articles].sort((a, b) => {
    return new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime();
  });

  if (sortedArticles.length === 0) {
    return (
      <div className="mx-auto max-w-[1440px] px-5 py-16 lg:px-16">
        <p className="m-0 text-xl text-text-2">{t('emptyState')}</p>
        <p className="m-0 mt-2 text-text-3">{t('emptyStateSubtext')}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-5 pb-16 pt-10 lg:px-16 lg:pb-[72px]">
      <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {sortedArticles.map(article => (
          <NewsCard key={article.id} article={article} />
        ))}
      </div>
    </div>
  );
}
