import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ExternalLink } from 'lucide-react';
import Image from 'next/image';
import { ClosingBand, Eyebrow, PageHeader, Section } from '@/components/ds';
import { regionOf } from '@/lib/v2/companies';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { getWorkshopsContent, getWorkshopBySlugContent } from '@/lib/cms/workshop';
import { ArticleLocalizedPathSetter } from '@/components/news/ArticleLocalizedPathSetter';
import { buildMetadata, localeUrl, localizedSlugPath } from '@/lib/cms/seo';
import { workshopJsonLd } from '@/lib/seo/workshop-json-ld';

const URL_PATTERN = /https?:\/\/[^\s]+/g;

function renderWithLinks(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  URL_PATTERN.lastIndex = 0;
  while ((match = URL_PATTERN.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const url = match[0];
    parts.push(
      <a
        key={match.index}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-red underline-offset-4 hover:underline"
      >
        {url}
      </a>
    );
    lastIndex = match.index + url.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

interface WorkshopDetailPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams({ params }: { params: { locale?: string } }) {
  const workshops = await getWorkshopsContent(undefined, params.locale).catch(() => []);
  return workshops
    .filter(w => typeof w.slug === 'string' && w.slug.length > 0)
    .map(w => ({ slug: w.slug as string }));
}

export async function generateMetadata({ params }: WorkshopDetailPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const workshop = await getWorkshopBySlugContent(slug, undefined, locale).catch(() => null);

  if (!workshop) {
    return { title: 'Workshop Not Found' };
  }

  const meta = buildMetadata(
    { title: `${workshop.name} · AutoCap Group`, description: workshop.description },
    workshop.seo,
    locale,
    {
      paths: {
        en: localizedSlugPath('/portfolio', workshop.localizedSlugs, 'en', locale, slug),
        sv: localizedSlugPath('/portfolio', workshop.localizedSlugs, 'sv', locale, slug),
      },
      fallbackOgImage: workshop.imageUrl,
    }
  );
  return meta;
}

export default async function WorkshopDetailPage({ params }: WorkshopDetailPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const [workshop, t, tRegions, tCompany, nav] = await Promise.all([
    getWorkshopBySlugContent(slug, undefined, locale).catch(() => null),
    getTranslations('portfolio'),
    getTranslations('v2.regions'),
    getTranslations('v2.company'),
    getTranslations('nav'),
  ]);

  if (!workshop) {
    notFound();
  }

  return (
    <article>
      {workshop.localizedSlugs && (
        <ArticleLocalizedPathSetter
          localizedSlugs={workshop.localizedSlugs}
          basePath="/portfolio"
        />
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(workshopJsonLd(workshop, localeUrl(locale, `/portfolio/${slug}`))),
        }}
      />

      <PageHeader
        crumbs={[{ href: '/portfolio', label: nav('ourCompanies') }]}
        eyebrow={`${workshop.city} · ${tRegions(regionOf(workshop))}`}
        title={workshop.name}
      />

      {workshop.imageUrl && (
        <div className="relative h-[280px] bg-ink lg:h-[480px]">
          <Image src={workshop.imageUrl} alt={workshop.name} fill priority sizes="100vw" className="object-cover saturate-[0.8]" />
        </div>
      )}

      <Section>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <dl className="m-0 flex flex-col self-start text-[15px]">
            {[
              [tCompany('since'), String(workshop.yearAcquired)],
              ...(workshop.yearFounded ? [[tCompany('founded'), String(workshop.yearFounded)]] : []),
              [t('detail.cityLabel'), workshop.city],
            ].map(([label, value]) => (
              <div key={label} className="grid grid-cols-[1fr_1fr] gap-4 border-t border-rule py-3.5 last:border-b">
                <dt className="font-semibold">{label}</dt>
                <dd className="m-0 text-text-2">{value}</dd>
              </div>
            ))}
            {workshop.localWebsite && (
              <a
                href={workshop.localWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-ink no-underline hover:text-red"
              >
                {t('detail.visitWebsite')}
                <ExternalLink aria-hidden="true" className="h-4 w-4 text-red" />
              </a>
            )}
          </dl>
          <div className="flex flex-col gap-6">
            <Eyebrow>{t('detail.workshopProfileBadge')}</Eyebrow>
            <p className="m-0 max-w-[60ch] text-[22px] font-light leading-[1.45] tracking-[-0.01em]">{renderWithLinks(workshop.description)}</p>
            {workshop.partnershipNote && (
              <p className="m-0 max-w-[68ch] text-[17px] leading-[1.65] text-text-2">{renderWithLinks(workshop.partnershipNote)}</p>
            )}
            <p className="m-0 max-w-[68ch] border-t border-rule pt-5 text-[15px] leading-[1.6] text-text-2">
              {t('detail.groupBlurb', { name: workshop.name })}
            </p>
          </div>
        </div>
      </Section>

      <ClosingBand
        title={t('detail.ctaTitle')}
        text={t('detail.ctaDescription')}
        primary={{ href: '/entrepreneurs', label: t('detail.ctaButton') }}
        secondary={{ href: '/portfolio', label: t('detail.backToPortfolio') }}
      />
    </article>
  );
}
