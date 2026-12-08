import type { Metadata } from 'next';
import { LegalDocument } from '@/components/ds';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { getCookiePolicyContent } from '@/lib/cms/cookie-policy';
import { buildMetadata } from '@/lib/cms/seo';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const cms = await getCookiePolicyContent(undefined, locale).catch(() => null);
  const t = await getTranslations({ locale, namespace: 'seoPages.cookies' });
  return buildMetadata(
    { title: t('title'), description: t('description') },
    cms?.seo,
    locale,
    { path: '/cookies' }
  );
}

export default async function CookiePolicyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, v] = await Promise.all([getTranslations('cookiePolicy'), getTranslations('v2.pages')]);

  const cmsPolicy = await getCookiePolicyContent(undefined, locale).catch(() => null);

  const sections = cmsPolicy?.sections ?? [];
  const contactEmail = cmsPolicy?.contactEmail ?? 'kontakt@autocapgroup.se';

  const lastUpdated = cmsPolicy
    ? new Date(cmsPolicy.lastUpdated).toLocaleDateString(locale === 'sv' ? 'sv-SE' : 'en-GB', {
        month: 'long',
        year: 'numeric',
      })
    : null;

  return (
    <LegalDocument
      
      eyebrow={v('legal.eyebrow')}
      title={t('hero.title')}
      updated={lastUpdated ? v('legal.updated', { date: lastUpdated }) : t('hero.lastUpdated')}
      lead={cmsPolicy?.heroDescription}
      contentsLabel={v('legal.contents')}
      sections={sections}
      contactTitle={cmsPolicy?.contactTitle ?? t('contact.title')}
      contactText={cmsPolicy?.contactDescription ?? t('contact.description')}
      contactEmail={contactEmail}
      backToTop={t('backToTop')}
    />
  );
}
