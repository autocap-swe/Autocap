import type { Metadata } from 'next';
import { LegalDocument } from '@/components/ds';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { getPrivacyPolicyContent } from '@/lib/cms/privacy-policy';
import { PolicyChangeBanner } from '@/components/privacy/PolicyChangeBanner';
import { buildMetadata } from '@/lib/cms/seo';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const cms = await getPrivacyPolicyContent(undefined, locale).catch(() => null);
  return buildMetadata(
    {
      title: 'Privacy Policy · AutoCap Group',
      description:
        'AutoCap Group privacy policy — how we collect, use, and protect your personal data in compliance with GDPR.',
    },
    cms?.seo,
    locale,
    { path: '/privacy-policy' }
  );
}

export default async function PrivacyPolicyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, v] = await Promise.all([getTranslations('privacyPolicy'), getTranslations('v2.pages')]);

  const cmsPolicy = await getPrivacyPolicyContent(undefined, locale).catch(() => null);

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
      banner={cmsPolicy ? <PolicyChangeBanner version={cmsPolicy.version} lastUpdated={cmsPolicy.lastUpdated} /> : undefined}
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
