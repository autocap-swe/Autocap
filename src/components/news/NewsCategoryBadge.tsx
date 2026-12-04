import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

type NewsCategory = 'Company News' | 'Press Release' | 'Industry Insights' | 'Media Coverage';

interface NewsCategoryBadgeProps {
  category: NewsCategory;
}

const categoryStyles: Record<NewsCategory, string> = {
  'Company News': 'text-red',
  'Press Release': 'text-red',
  'Industry Insights': 'text-red',
  'Media Coverage': 'text-red',
};

const categoryKeys: Record<NewsCategory, string> = {
  'Company News': 'companyNews',
  'Press Release': 'pressRelease',
  'Industry Insights': 'industryInsights',
  'Media Coverage': 'mediaCoverage',
};

export function NewsCategoryBadge({ category }: NewsCategoryBadgeProps) {
  const t = useTranslations('news.categories');
  return (
    <span className={cn('t-eyebrow', categoryStyles[category])}>
      {t(categoryKeys[category])}
    </span>
  );
}
