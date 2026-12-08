import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getSustainabilityPageContent } from '@/lib/cms/sustainability-page';
import { REVALIDATE_HIGH } from '@/lib/cms/revalidate';
import { cmsMediaUrl } from '@/lib/cms/media';
import { buildMetadata } from '@/lib/cms/seo';
import { Eyebrow, PageHeader, Section } from '@/components/ds';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const cms = await getSustainabilityPageContent(REVALIDATE_HIGH, locale);
  return buildMetadata(
    {
      title: 'Sustainability · AutoCap Group',
      description:
        'Our commitment to environmental responsibility across the Nordic tire services platform. Practical steps, honest progress towards sustainability targets.',
    },
    cms.seo,
    locale,
    { path: '/sustainability', fallbackOgImage: cms.heroImage }
  );
}

export default async function SustainabilityPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [cms, t] = await Promise.all([getSustainabilityPageContent(REVALIDATE_HIGH, locale), getTranslations('v2.pages')]);
  const heroImage = cmsMediaUrl(cms.heroImage);

  return (
    <>
      <PageHeader eyebrow={t('sustainability.eyebrow')} title={cms.heroHeadline} lead={cms.heroIntro} />

      {heroImage && (
        <div className="relative h-[280px] bg-ink lg:h-[440px]">
          <Image src={heroImage} alt="" fill priority sizes="100vw" className="object-cover saturate-[0.75]" />
        </div>
      )}

      <Section ruled>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="flex flex-col gap-3">
            <Eyebrow>{t('sustainability.nowEyebrow')}</Eyebrow>
            <h2 className="t-h2 m-0">{cms.whereWeAreTitle}</h2>
          </div>
          <div className="flex flex-col gap-8">
            <p className="t-body m-0 max-w-[68ch] text-[17px] leading-[1.65] text-text-2">{cms.whereWeAreDescription}</p>
            {cms.whereWeAreFocusAreas.length > 0 && (
              <div>
                <p className="m-0 mb-3 text-[15px] font-semibold">{cms.whereWeAreCurrentFocusLabel}</p>
                <ul className="m-0 list-none border-t border-ink p-0">
                  {cms.whereWeAreFocusAreas.map((area, index) => (
                    <li key={index} className="grid grid-cols-[40px_1fr] gap-3 border-b border-rule py-3.5 text-[16px] leading-[1.55]">
                      <span className="text-sm font-semibold text-text-3">{String(index + 1).padStart(2, '0')}</span>
                      <span>{area.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </Section>

      <Section tone="fjord">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="flex flex-col gap-3">
            <Eyebrow>{t('sustainability.nextEyebrow')}</Eyebrow>
            <h2 className="t-h2 m-0">{cms.whereWeAreGoingTitle}</h2>
          </div>
          <div className="flex flex-col gap-6">
            <p className="m-0 max-w-[68ch] text-[17px] leading-[1.65] text-text-2">{cms.whereWeAreGoingDescription}</p>
            {cms.whereWeAreGoingStatement && (
              <p className="m-0 max-w-[40ch] text-[26px] font-light leading-[1.35] tracking-[-0.01em]">{cms.whereWeAreGoingStatement}</p>
            )}
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="flex flex-col gap-3">
            <Eyebrow>{t('sustainability.governanceEyebrow')}</Eyebrow>
            <h2 className="t-h2 m-0">{cms.governanceTitle}</h2>
          </div>
          <div className="flex flex-col gap-6">
            <p className="m-0 max-w-[68ch] text-[17px] leading-[1.65] text-text-2">{cms.governanceDescription}</p>
            {cms.governanceContactEmail && (
              <p className="m-0 border-t border-rule pt-5 text-[15px] text-text-2">
                {cms.governanceContactText}{' '}
                <a href={`mailto:${cms.governanceContactEmail}`} className="font-semibold text-red underline-offset-4 hover:underline">
                  {cms.governanceContactEmail}
                </a>
              </p>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}
