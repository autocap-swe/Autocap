import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { getAcquisitionProcessContent } from '@/lib/cms/acquisition-process';
import { buildMetadata } from '@/lib/cms/seo';
import { ClosingBand, NumberedRows, PageHeader, Section } from '@/components/ds';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const cms = await getAcquisitionProcessContent(undefined, locale).catch(() => null);
  const t = await getTranslations({ locale, namespace: 'seoPages.entrepreneursProcess' });
  return buildMetadata(
    { title: t('title'), description: t('description') },
    cms?.seo,
    locale,
    { path: '/entrepreneurs/process' }
  );
}

export default async function ProcessPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, nav, acquisitionProcess] = await Promise.all([
    getTranslations('entrepreneurs'),
    getTranslations('nav'),
    getAcquisitionProcessContent(undefined, locale).catch(() => null),
  ]);

  const steps = [...(acquisitionProcess?.steps ?? [])]
    .sort((a, b) => a.stepNumber - b.stepNumber)
    .map(step => ({ title: step.title, text: step.description }));

  return (
    <>
      <PageHeader
        crumbs={[{ href: '/entrepreneurs', label: t('breadcrumb.entrepreneurs') }]}
        eyebrow={t('processPage.badge')}
        title={acquisitionProcess?.heading || t('processPage.title')}
        lead={acquisitionProcess?.intro}
      >
        {acquisitionProcess?.totalTimeline && (
          <p className="m-0 mt-2 inline-flex w-fit items-center gap-2 border border-ink px-3.5 py-2 text-sm font-semibold">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-red" />
            {acquisitionProcess.totalTimeline}
          </p>
        )}
      </PageHeader>

      <Section>
        <NumberedRows rows={steps} />
      </Section>

      <ClosingBand
        title={t('processPage.closingTitle')}
        text={t('processPage.closingDescription')}
        primary={{ href: '/entrepreneurs/contact', label: acquisitionProcess?.ctaText || nav('entrepreneurs.contact') }}
        secondary={{ href: '/entrepreneurs/why', label: nav('entrepreneurs.whyAutoCap') }}
      />
    </>
  );
}
