import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getStoryPageContent } from '@/lib/cms/story-page';
import { CmsRichText } from '@/components/ui/CmsRichText';
import { ClosingBand, Eyebrow, PageHeader, Prose, PullQuote, Section, Timeline } from '@/components/ds';
import { REVALIDATE_HIGH } from '@/lib/cms/revalidate';
import { cmsMediaUrl } from '@/lib/cms/media';
import { buildMetadata } from '@/lib/cms/seo';

function isSameHeading(a?: string | null, b?: string | null): boolean {
  const normalise = (value?: string | null) => (value ?? '').trim().toLowerCase();
  return normalise(a) !== '' && normalise(a) === normalise(b);
}

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const cms = await getStoryPageContent(REVALIDATE_HIGH, locale);
  return buildMetadata(
    {
      title: 'Our Story · AutoCap Group',
      description:
        'How two brothers saw an opportunity to build a different kind of tire service group in Sweden.',
    },
    cms.seo,
    locale,
    { path: '/about/story', fallbackOgImage: cms.heroImage }
  );
}

function TextBlock({ eyebrow, title, children, tone }: { eyebrow?: string; title?: string; children: React.ReactNode; tone?: 'white' | 'fjord' }) {
  return (
    <Section tone={tone} ruled={tone !== 'fjord'}>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div className="flex flex-col gap-3">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          {title && <h2 className="t-h2 m-0">{title}</h2>}
        </div>
        <Prose>{children}</Prose>
      </div>
    </Section>
  );
}

export default async function StoryPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [cms, t] = await Promise.all([getStoryPageContent(REVALIDATE_HIGH, locale), getTranslations('v2.pages')]);
  const heroImage = cmsMediaUrl(cms.heroImage);

  return (
    <>
      <PageHeader eyebrow={t('story.eyebrow')} title={cms.heroHeadline} />

      {heroImage && (
        <div className="relative h-[280px] bg-ink lg:h-[440px]">
          <Image src={heroImage} alt="" fill priority sizes="100vw" className="object-cover saturate-[0.75]" />
        </div>
      )}

      <TextBlock
        eyebrow={t('story.startEyebrow')}
        title={isSameHeading(cms.openingHeadline, cms.heroHeadline) ? undefined : cms.openingHeadline}
      >
        <CmsRichText content={cms.openingContent} />
      </TextBlock>

      <PullQuote text={cms.pullQuoteText} name={cms.pullQuoteAttribution} title={cms.pullQuoteAttributionTitle} />

      <TextBlock eyebrow={t('story.modelEyebrow')} title={cms.modelTitle}>
        <CmsRichText content={cms.modelContent} />
      </TextBlock>

      <TextBlock eyebrow={t('story.visionEyebrow')} title={cms.visionTitle} tone="fjord">
        <CmsRichText content={cms.visionContent} />
      </TextBlock>

      <Section>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="flex flex-col gap-3">
            <Eyebrow>{t('story.timelineEyebrow')}</Eyebrow>
            <h2 className="t-h2 m-0">{cms.timelineTitle}</h2>
          </div>
          <Timeline items={cms.timelineMilestones} />
        </div>
      </Section>

      <ClosingBand
        title={t('story.closingTitle')}
        primary={{ href: '/about/team', label: t('story.closingTeam') }}
        secondary={{ href: '/portfolio', label: t('story.closingCompanies') }}
      />
    </>
  );
}
