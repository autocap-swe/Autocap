import type { Metadata } from 'next';
import Image from 'next/image';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { getAboutPageContent } from '@/lib/cms/about-page';
import { getKpiTickerContent } from '@/lib/cms/kpi-ticker';
import { getWorkshopsContent } from '@/lib/cms/workshop';
import { WorkshopMapWrapper } from '@/components/portfolio/WorkshopMapWrapper';
import { CmsRichText } from '@/components/ui/CmsRichText';
import { ArrowLink, ClosingBand, Eyebrow, FactBand, PageHeader, Prose, Section } from '@/components/ds';
import { REVALIDATE_HIGH } from '@/lib/cms/revalidate';
import { cmsMediaUrl } from '@/lib/cms/media';
import { buildMetadata } from '@/lib/cms/seo';
import { kpiFacts } from '@/lib/v2/facts';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const cms = await getAboutPageContent(REVALIDATE_HIGH, locale);
  return buildMetadata(
    {
      title: 'About AutoCap Group · Built by entrepreneurs, run with discipline',
      description:
        'Nordic consolidation platform for tire service centres — founder-led, privately held, and built to grow.',
    },
    cms.seo,
    locale,
    { path: '/about', fallbackOgImage: cms.heroImage }
  );
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [cms, kpis, workshops, tPortfolio, t] = await Promise.all([
    getAboutPageContent(REVALIDATE_HIGH, locale),
    getKpiTickerContent(REVALIDATE_HIGH, locale).catch(() => null),
    getWorkshopsContent(REVALIDATE_HIGH, locale).catch(() => []),
    getTranslations('portfolio'),
    getTranslations('v2.pages'),
  ]);
  const heroImage = cmsMediaUrl(cms.heroImage);

  return (
    <>
      <PageHeader eyebrow={t('about.eyebrow')} title={cms.heroHeadline} lead={cms.heroSubheadline}>
        {cms.trustIndicator && <p className="t-meta m-0 mt-2 text-text-3">{cms.trustIndicator}</p>}
      </PageHeader>

      {heroImage && (
        <div className="relative h-[280px] bg-ink lg:h-[440px]">
          <Image src={heroImage} alt="" fill priority sizes="100vw" className="object-cover saturate-[0.75]" />
        </div>
      )}

      <Section ruled>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="flex flex-col gap-3">
            <Eyebrow>{t('about.storyEyebrow')}</Eyebrow>
            <h2 className="t-h2 m-0">{cms.storyTitle}</h2>
          </div>
          <Prose>
            <CmsRichText content={cms.storyContent} />
          </Prose>
        </div>
      </Section>

      <Section tone="fjord">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="flex flex-col gap-3">
            <Eyebrow>{t('about.missionEyebrow')}</Eyebrow>
            <h2 className="t-h2 m-0">{cms.missionTitle}</h2>
          </div>
          <div className="flex flex-col gap-8">
            <p className="m-0 text-[26px] font-light leading-[1.35] tracking-[-0.01em] lg:text-[32px]">{cms.missionStatement}</p>
            <div className="border-t border-ink pt-5">
              <h3 className="m-0 mb-2 text-[22px] font-medium tracking-[-0.02em]">{cms.missionOurVisionLabel}</h3>
              <p className="t-body m-0 max-w-[60ch] text-text-2">{cms.missionVision}</p>
            </div>
          </div>
        </div>
      </Section>

      {kpis && kpis.length > 0 && <FactBand facts={kpiFacts(kpis)} size="lg" />}

      {workshops.length > 0 && (
        <Section>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-3">
              <Eyebrow>{t('about.mapEyebrow')}</Eyebrow>
              <h2 className="t-h2 m-0">{tPortfolio('mapSectionTitle')}</h2>
            </div>
            <ArrowLink href="/portfolio">{t('about.mapLink')}</ArrowLink>
          </div>
          <WorkshopMapWrapper workshops={workshops} />
        </Section>
      )}

      <ClosingBand
        title={cms.closingTitle}
        text={cms.closingDescription}
        primary={{ href: '/entrepreneurs', label: t('cta.owners') }}
        secondary={{ href: '/investors', label: t('cta.investors') }}
      />
    </>
  );
}
