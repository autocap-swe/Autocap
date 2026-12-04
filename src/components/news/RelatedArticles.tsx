'use client';

import { useTranslations } from 'next-intl';
import { NewsCard } from './NewsCard';
import type { NewsArticle } from '@/lib/cms/article/types';

interface RelatedArticlesProps {
  articles: NewsArticle[];
}

export function RelatedArticles({ articles }: RelatedArticlesProps) {
  const t = useTranslations('news');

  if (articles.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-rule bg-birch py-12 lg:py-[72px]">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-16">
        <h2 className="t-h2 m-0 mb-8">{t('relatedReading')}</h2>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {articles.map(article => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}
