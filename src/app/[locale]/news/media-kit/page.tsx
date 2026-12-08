import type { Metadata } from 'next';
import { PageHeader, Section } from '@/components/ds';
import { buildMetadata } from '@/lib/cms/seo';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { getMediaKitCategories } from '@/lib/cms/media-kit-category';
import { AssetDownloadCard } from '@/components/news/AssetDownloadCard';
import { PressContact } from '@/components/news/PressContact';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'seoPages.mediaKit' });
  return buildMetadata({ title: t('title'), description: t('description') }, null, locale, {
    path: '/news/media-kit',
  });
}

export default async function MediaKitPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, nav] = await Promise.all([getTranslations('mediaKit'), getTranslations('nav')]);

  const categories = await getMediaKitCategories(locale).catch(() => []);

  return (
    <>
      <PageHeader crumbs={[{ href: '/news', label: nav('news.overview') }]} eyebrow={nav('newsShort')} title={t('hero.headline')} lead={t('hero.description')} />

      <Section>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {categories.map(category => (
            <AssetDownloadCard key={category.id} category={category} />
          ))}
        </div>
      </Section>

      <Section tone="birch">
        <PressContact title={t('pressContact.title')} description={t('pressContact.description')} email="kontakt@autocapgroup.se" />
      </Section>
    </>
  );
}
