import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/cms/seo';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { getInvestmentPillarsContent } from '@/lib/cms/investment-pillars';
import { getInvestorsPageContent } from '@/lib/cms/investors-page';
import { ClosingBand, NumberedRows, PageHeader, Section } from '@/components/ds';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'seoPages.investorsWhy' });
  return buildMetadata({ title: t('title'), description: t('description') }, null, locale, {
    path: '/investors/why',
  });
}

export default async function InvestorsWhyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, m, pillars, investorsPage] = await Promise.all([
    getTranslations('investors'),
    getTranslations('nav.mega'),
    getInvestmentPillarsContent(undefined, locale).catch(() => []),
    getInvestorsPageContent(undefined, locale).catch(() => null),
  ]);

  return (
    <>
      <PageHeader
        crumbs={[{ href: '/investors', label: t('breadcrumb.investmentCase') }]}
        eyebrow={t('whyPage.badge')}
        title={t('whyPage.title')}
        lead={
          <>
            {t('whyPage.intro')} <strong className="font-semibold text-ink">{t('whyPage.introBold')}</strong>
          </>
        }
      />

      <Section>
        <NumberedRows rows={pillars.map(pillar => ({ title: pillar.title, text: pillar.description }))} />
      </Section>

      <ClosingBand
        title={investorsPage?.closingBlockTitle || t('whyPage.closingCta')}
        text={investorsPage?.closingBlockDescription}
        primary={{ href: '/investors/contact', label: t('whyPage.closingCta') }}
        secondary={{ href: '/investors/metrics', label: m('investors.metricsLabel') }}
      />
    </>
  );
}
