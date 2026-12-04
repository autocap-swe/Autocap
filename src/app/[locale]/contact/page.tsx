import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { getContactContent } from '@/lib/cms/contact';
import { GeneralContactForm } from '@/components/contact/GeneralContactForm';
import { buildMetadata } from '@/lib/cms/seo';
import { Link } from '@/i18n/navigation';
import { COMPANY_INFO } from '@/lib/constants';
import { Container, Eyebrow, PageHeader } from '@/components/ds';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const content = await getContactContent(undefined, locale).catch(() => null);
  return buildMetadata(
    {
      title: 'Contact · AutoCap Group',
      description: 'Get in touch — for workshop owners, investors, media, or general enquiries.',
    },
    content?.seo,
    locale,
    { path: '/contact' }
  );
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [content, t, v] = await Promise.all([
    getContactContent(undefined, locale).catch(() => null),
    getTranslations({ locale, namespace: 'common' }),
    getTranslations({ locale, namespace: 'v2.pages' }),
  ]);
  if (!content) notFound();
  const { hero, routing, generalInquiry, companyInfo, formLabels } = content;

  const specializedCards = [
    {
      ...content.specializedCards[0],
      title: t('contactCards.investors.title'),
      description: t('contactCards.investors.description'),
      ctaText: t('contactCards.investors.cta'),
    },
    {
      ...content.specializedCards[1],
      title: t('contactCards.workshopOwners.title'),
      description: t('contactCards.workshopOwners.description'),
      ctaText: t('contactCards.workshopOwners.cta'),
    },
  ];

  return (
    <>
      <PageHeader eyebrow={v('contact.eyebrow')} title={hero.title} lead={hero.description} />

      <section className="border-b border-rule bg-white text-ink">
        <Container className="py-12 lg:py-[72px]">
          {routing.text && <p className="t-body m-0 mb-8 max-w-[640px] text-text-2">{routing.text}</p>}
          <div className="grid grid-cols-1 border-l border-t border-rule md:grid-cols-2">
            {specializedCards.map(card => (
              <Link
                key={card.ctaLink}
                href={card.ctaLink}
                className="group flex flex-col gap-3 border-b border-r border-rule p-6 text-ink no-underline transition-colors hover:bg-birch lg:p-10"
              >
                <h2 className="m-0 text-[26px] font-medium leading-tight tracking-[-0.02em]">{card.title}</h2>
                <p className="m-0 max-w-[48ch] text-[15px] leading-[1.55] text-text-2">{card.description}</p>
                <span className="mt-2 inline-flex items-center gap-1.5 text-[15px] font-semibold">
                  {card.ctaText.trim()}
                  <span aria-hidden="true" className="text-red transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-birch text-ink">
        <Container className="grid grid-cols-1 gap-10 py-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:py-[72px]">
          <div className="flex flex-col gap-4">
            <Eyebrow>{v('contact.generalEyebrow')}</Eyebrow>
            <h2 className="t-h2 m-0">{generalInquiry.title}</h2>
            <dl className="m-0 mt-4 flex flex-col text-[15px]">
              {[
                [v('contact.email'), <a key="e" href={`mailto:${companyInfo.email}`} className="text-ink underline-offset-4 hover:underline">{companyInfo.email}</a>],
                [v('contact.address'), companyInfo.address],
                [v('contact.company'), `${COMPANY_INFO.name} · ${COMPANY_INFO.orgNumber}`],
                ...(companyInfo.businessHours ? [[v('contact.hours'), companyInfo.businessHours]] : []),
              ].map(([label, value]) => (
                <div key={String(label)} className="grid grid-cols-[110px_1fr] gap-4 border-t border-rule py-3 last:border-b">
                  <dt className="font-semibold">{label}</dt>
                  <dd className="m-0 whitespace-pre-line text-text-2">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <GeneralContactForm successMessage={generalInquiry.successMessage} formLabels={formLabels} />
        </Container>
      </section>
    </>
  );
}
