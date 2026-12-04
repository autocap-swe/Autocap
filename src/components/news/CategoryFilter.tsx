'use client';

import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

type Category = 'All' | 'Company News' | 'Press Release' | 'Industry Insights' | 'Media Coverage';

interface CategoryFilterProps {
  selectedCategory: Category;
  onFilterChange: (category: Category) => void;
}

const CATEGORIES: { value: Category; key: string }[] = [
  { value: 'All', key: 'all' },
  { value: 'Company News', key: 'companyNews' },
  { value: 'Press Release', key: 'pressRelease' },
  { value: 'Industry Insights', key: 'industryInsights' },
  { value: 'Media Coverage', key: 'mediaCoverage' },
];

export function CategoryFilter({ selectedCategory, onFilterChange }: CategoryFilterProps) {
  const t = useTranslations('news.categories');

  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORIES.map(({ value, key }) => {
        const isSelected = selectedCategory === value;

        return (
          <button
            key={value}
            onClick={() => onFilterChange(value)}
            className={cn(
              'min-h-11 rounded-full border px-4 text-[13px] font-medium transition-colors',
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-red focus-visible:ring-offset-2',
              isSelected ? 'border-ink bg-ink text-white' : 'border-rule bg-white text-ink hover:border-ink'
            )}
          >
            {t(key)}
          </button>
        );
      })}
    </div>
  );
}
