'use client';

import { Link } from '@/i18n/navigation';
import { ArrowLeft, Printer } from 'lucide-react';
import { useTranslations } from 'next-intl';

export function ArticleActions() {
  const t = useTranslations('news');

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="my-6 flex gap-6 border-y border-rule py-3 text-sm">
      <Link
        href="/news"
        className="flex items-center gap-2 font-semibold text-ink no-underline transition-colors hover:text-red"
      >
        <ArrowLeft className="h-4 w-4 text-red" />
        <span>{t('backToNews')}</span>
      </Link>

      <button
        onClick={handlePrint}
        className="flex items-center gap-2 text-text-2 transition-colors hover:text-ink"
        aria-label="Print"
      >
        <Printer className="h-4 w-4" />
        <span>{t('print')}</span>
      </button>
    </div>
  );
}
