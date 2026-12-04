import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/cms/seo';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { getEntrepreneursPageContent } from '@/lib/cms/entrepreneurs-page';
import { REVALIDATE_HIGH } from '@/lib/cms/revalidate';
import { ClosingBand, NumberedRows, PageHeader, Section } from '@/components/ds';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'seoPages.entrepreneursWhy' });
  return buildMetadata({ title: t('title'), description: t('description') }, null, locale, {
    path: '/entrepreneurs/why',
  });
}

export default async function WhyAutoCapPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [cms, t, nav] = await Promise.all([
    getEntrepreneursPageContent(REVALIDATE_HIGH, locale),
    getTranslations('entrepreneurs'),
    getTranslations('nav'),
  ]);

  return (
    <>
      <PageHeader
        crumbs={[{ href: '/entrepreneurs', label: t('breadcrumb.entrepreneurs') }]}
        eyebrow={cms.whyPageBadge || nav('entrepreneurs.label')}
        title={cms.whyPageTitle}
        lead={
          <>
            {cms.whyPageIntro} <strong className="font-semibold text-ink">{cms.whyPageIntroBold}</strong>
          </>
        }
      />

      <Section>
        <NumberedRows rows={cms.benefits.map(benefit => ({ title: benefit.title, text: benefit.description }))} />
      </Section>

      <ClosingBand
        title={cms.closingBlockTitle}
        text={cms.closingBlockDescription}
        primary={{ href: '/entrepreneurs/contact', label: cms.whyPageClosingCta }}
        secondary={{ href: '/entrepreneurs/process', label: nav('entrepreneurs.howItWorks') }}
      />
    </>
  );
}
