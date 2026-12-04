import { Suspense } from 'react';
import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { Header, type MenuData } from '@/components/layout/Header';
import { getArticlesContent } from '@/lib/cms/article';
import { getWorkshopsContent } from '@/lib/cms/workshop';
import { REVALIDATE_HIGH } from '@/lib/cms/revalidate';
import { groupCompanies } from '@/lib/v2/companies';
import { Footer } from '@/components/layout/Footer';
import { BackToTop } from '@/components/layout/BackToTop';
import { CookieConsent } from '@/components/cookie/CookieConsent';
import { CookieConsentProvider } from '@/components/cookie/CookieConsentProvider';
import { LocalizedPathProvider } from '@/contexts/localizedPathContext';
import { GoogleAnalytics } from '@/components/analytics/GoogleAnalytics';
import { COMPANY_INFO } from '@/lib/constants';
import { DEFAULT_OG_IMAGE, SITE_URL } from '@/lib/cms/seo';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
  variable: '--font-manrope',
});

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'sv' }];
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  openGraph: {
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: 'AutoCap Group' }],
  },
  title: 'AutoCap Group · The Nordic tire services platform',
  description:
    'AutoCap Group acquires and operates independent tire service centres across Sweden. Preserving local brands. Empowering entrepreneurs. Building scale.',
  icons: {
    icon: [
      { url: '/AutoCap_Favicon.png', sizes: '16x16', type: 'image/png' },
      { url: '/AutoCap_Favicon@2x.png', sizes: '32x32', type: 'image/png' },
      { url: '/AutoCap_Favicon@3x.png', sizes: '48x48', type: 'image/png' },
    ],
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
};

async function getMenuData(locale: string): Promise<MenuData> {
  const [articles, workshops] = await Promise.all([
    getArticlesContent(REVALIDATE_HIGH, locale).catch(() => []),
    getWorkshopsContent(REVALIDATE_HIGH, locale).catch(() => []),
  ]);
  const acquired = workshops.filter(workshop => workshop.status === 'acquired');
  const companies = groupCompanies(workshops);
  const newest = [...acquired].sort((a, b) => b.yearAcquired - a.yearAcquired || b.id - a.id)[0];
  const latest = articles[0];
  return {
    latestNews: latest ? { title: latest.title, slug: latest.slug, imageUrl: latest.imageUrl, date: latest.publishDate } : undefined,
    latestCompany: newest ? { name: newest.name, slug: newest.slug, imageUrl: newest.imageUrl, city: newest.city } : undefined,
    companies: companies.map(company => ({
      name: company.name,
      city: company.city,
      href: company.workshops.length === 1 ? `/portfolio/${company.workshops[0].slug}` : '/portfolio',
    })),
    workshopCount: acquired.length || undefined,
    companyCount: companies.length || undefined,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [messages, menuData] = await Promise.all([getMessages(), getMenuData(locale)]);
  return (
    <html lang={locale} className={manrope.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Organization',
                  '@id': `${SITE_URL}/#organization`,
                  name: 'AutoCap Group',
                  legalName: COMPANY_INFO.name,
                  url: SITE_URL,
                  logo: `${SITE_URL}/logos/autocap-dark.png`,
                  image: DEFAULT_OG_IMAGE,
                  email: COMPANY_INFO.email,
                  identifier: {
                    '@type': 'PropertyValue',
                    propertyID: 'Organisationsnummer',
                    value: COMPANY_INFO.orgNumber,
                  },
                  address: {
                    '@type': 'PostalAddress',
                    streetAddress: 'Nybrogatan 7',
                    postalCode: '114 34',
                    addressLocality: 'Stockholm',
                    addressCountry: 'SE',
                  },
                  areaServed: 'SE',
                  sameAs: [COMPANY_INFO.linkedInUrl],
                },
                {
                  '@type': 'WebSite',
                  '@id': 'https://autocapgroup.se/#website',
                  url: SITE_URL,
                  name: 'AutoCap Group',
                  publisher: { '@id': `${SITE_URL}/#organization` },
                  inLanguage: locale === 'sv' ? 'sv-SE' : 'en',
                },
              ],
            }),
          }}
        />
      </head>
      <body className="antialiased">
        {/* Partial mitigation for React error 418. While the page hydrates, a second piece of
            work can arrive (Next.js retrying its hidden metadata placeholder at the top of
            <body>). React then restarts, loses its place before <main> and re-renders the whole
            document. Inside a boundary the page hydrates as a separate, later step, which makes
            the collision rarer: 61 of 200 loads failed without it and 19 of 200 with it, at
            80 ms network latency. It does not remove the cause, which is inside the framework. */}
        <Suspense fallback={null}>
          <NextIntlClientProvider messages={messages}>
            <LocalizedPathProvider>
              <CookieConsentProvider>
                <Header menuData={menuData} locale={locale} />
                <main>{children}</main>
                <Footer />
                <BackToTop />
                <CookieConsent />
                <GoogleAnalytics />
              </CookieConsentProvider>
            </LocalizedPathProvider>
          </NextIntlClientProvider>
        </Suspense>
      </body>
    </html>
  );
}
