'use client';

import { useState, useMemo } from 'react';
import { ArrowLink, PageHeader } from '@/components/ds';
import { useTranslations } from 'next-intl';
import { NewsGrid } from '@/components/news/NewsGrid';
import { CategoryFilter } from '@/components/news/CategoryFilter';
import type { NewsArticle } from '@/lib/cms/article/types';

type Category = 'All' | 'Company News' | 'Press Release' | 'Industry Insights' | 'Media Coverage';

interface NewsPageContentProps {
  articles: NewsArticle[];
}

export function NewsPageContent({ articles }: NewsPageContentProps) {
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const t = useTranslations('news');

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'All') return articles;
    return articles.filter(article => article.category === selectedCategory);
  }, [selectedCategory, articles]);

  return (
    <>
      <PageHeader eyebrow={t('title')} title={t('description')}>
        <ArrowLink href="/news/media-kit" className="mt-2 w-fit">
          {t('mediaKitLink')}
        </ArrowLink>
      </PageHeader>
      <div className="mx-auto max-w-[1440px] px-5 pt-10 lg:px-16">
        <CategoryFilter selectedCategory={selectedCategory} onFilterChange={setSelectedCategory} />
      </div>
      <NewsGrid articles={filteredArticles} />
    </>
  );
}
