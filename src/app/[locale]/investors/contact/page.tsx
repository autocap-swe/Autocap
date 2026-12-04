import type { Metadata } from 'next';
import { ArrowLink, Container, Eyebrow, PageHeader } from '@/components/ds';
import { buildMetadata } from '@/lib/cms/seo';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { InvestorContactForm } from '@/components/investors/InvestorContactForm';
import { getInvestorsPageContent } from '@/lib/cms/investors-page';
import { REVALIDATE_HIGH } from '@/lib/cms/revalidate';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'seoPages.investorsContact' });
  return buildMetadata({ title: t('title'), description: t('description') }, null, locale, {
    path: '/investors/contact',
  });
}


export default async function InvestorsContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, , m, v, cms] = await Promise.all([
    getTranslations('investors'),
    getTranslations('nav'),
    getTranslations('nav.mega'),
    getTranslations('v2.pages'),
    getInvestorsPageContent(REVALIDATE_HIGH, locale),
  ]);

  return (
    <>
      <PageHeader crumbs={[{ href: '/investors', label: t('breadcrumb.investmentCase') }]} eyebrow={v('contact.confidential')} title={cms.contactTitle} lead={cms.contactSubtext} />
      <section className="bg-birch text-ink">
        <Container className="grid grid-cols-1 gap-10 py-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:py-[72px]">
          <div className="flex flex-col gap-4">
            <Eyebrow>{v('contact.nextEyebrow')}</Eyebrow>
            <p className="t-body m-0 max-w-[420px] text-text-2">{t('trustIndicator')}</p>
            <ul className="m-0 mt-2 list-none p-0">
              <li className="border-t border-rule last:border-b">
                <ArrowLink href="/investors" className="py-3.5">{m('investors.caseLabel')}</ArrowLink>
              </li>
              <li className="border-t border-rule last:border-b">
                <ArrowLink href="/investors/metrics" className="py-3.5">{m('investors.metricsLabel')}</ArrowLink>
              </li>
            </ul>
          </div>
          <InvestorContactForm successMessage={cms.contactSuccessMessage} formLabels={cms} />
        </Container>
      </section>
    </>
  );
}
