import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/cms/seo';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { getKpiTickerContent } from '@/lib/cms/kpi-ticker';
import { getGrowthMilestonesContent } from '@/lib/cms/growth-milestones';
import { ClosingBand, Eyebrow, FactBand, PageHeader, Section, Timeline } from '@/components/ds';
import { kpiFacts } from '@/lib/v2/facts';


export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'seoPages.investorsMetrics' });
  return buildMetadata({ title: t('title'), description: t('description') }, null, locale, {
    path: '/investors/metrics',
  });
}

export default async function InvestorsMetricsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, m, cmsKpis, milestonesContent] = await Promise.all([
    getTranslations('investors'),
    getTranslations('nav.mega'),
    getKpiTickerContent(undefined, locale).catch(() => null),
    getGrowthMilestonesContent(undefined, locale).catch(() => ({
      milestonesTitle: '',
      intro: '',
      roadmap: '',
      milestones: [],
    })),
  ]);
  const facts = kpiFacts(cmsKpis);
  const currentYear = new Date().getFullYear();

  return (
    <>
      <PageHeader
        tone="ink"
        crumbs={[{ href: '/investors', label: t('breadcrumb.investmentCase') }]}
        eyebrow={t('metricsPage.badge')}
        title={t('metricsPage.title')}
        lead={milestonesContent.intro}
      />

      {facts.length > 0 && <FactBand facts={facts} size="lg" />}

      {milestonesContent.milestones.length > 0 && (
        <Section>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <div className="flex flex-col gap-3">
              <Eyebrow>{t('metricsPage.badge')}</Eyebrow>
              <h2 className="t-h2 m-0">{milestonesContent.milestonesTitle || t('metricsPage.milestonesTitle')}</h2>
            </div>
            <Timeline
              items={milestonesContent.milestones.map(milestone => ({
                year: milestone.year ? String(milestone.year) : '',
                title: milestone.period,
                description: milestone.description,
                status: milestone.status === 'completed' ? 'completed' : (milestone.year ?? 0) <= currentYear ? 'current' : 'future',
              }))}
            />
          </div>
        </Section>
      )}

      <ClosingBand
        title={t('metricsPage.roadAhead')}
        text={milestonesContent.roadmap}
        primary={{ href: '/investors/contact', label: t('metricsPage.closingCta') }}
        secondary={{ href: '/investors/why', label: m('investors.whyLabel') }}
      />
    </>
  );
}
