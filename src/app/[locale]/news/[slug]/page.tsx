import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { getArticlesContent, getArticleBySlugContent } from '@/lib/cms/article';
import { ArticleHeader } from '@/components/news/ArticleHeader';
import { ArticleIngress } from '@/components/news/ArticleIngress';
import { ArticleBody } from '@/components/news/ArticleBody';
import { ArticleContact } from '@/components/news/ArticleContact';
import { ArticleAbout } from '@/components/news/ArticleAbout';
import { RelatedArticles } from '@/components/news/RelatedArticles';
import { ArticleActions } from '@/components/news/ArticleActions';
import { ArticleLocalizedPathSetter } from '@/components/news/ArticleLocalizedPathSetter';
import { buildMetadata, localizedSlugPath } from '@/lib/cms/seo';
import { COMPANY_INFO } from '@/lib/constants';

interface ArticleDetailPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams({ params }: { params: { locale?: string } }) {
  const articles = await getArticlesContent(undefined, params.locale).catch(() => []);
  return articles
    .filter(a => typeof a.slug === 'string' && a.slug.length > 0)
    .map(a => ({ slug: a.slug as string }));
}

export async function generateMetadata({ params }: ArticleDetailPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const article = await getArticleBySlugContent(slug, undefined, locale);

  if (!article) {
    return { title: 'Article Not Found' };
  }

  const meta = buildMetadata(
    { title: `${article.title} · AutoCap Group`, description: article.excerpt },
    article.seo,
    locale,
    {
      paths: {
        en: localizedSlugPath('/news', article.localizedSlugs, 'en', locale, slug),
        sv: localizedSlugPath('/news', article.localizedSlugs, 'sv', locale, slug),
      },
      fallbackOgImage: article.imageUrl,
    }
  );
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      type: 'article',
      publishedTime: article.publishDate,
    },
  };
}

export default async function ArticleDetailPage({ params }: ArticleDetailPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const [article, t] = await Promise.all([
    getArticleBySlugContent(slug, undefined, locale),
    getTranslations('news'),
  ]);

  if (!article) {
    notFound();
  }

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: article.imageUrl,
    datePublished: article.publishDate,
    author: {
      '@type': 'Person',
      name: article.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'AutoCap Group',
      logo: {
        '@type': 'ImageObject',
        url: 'https://autocapgroup.se/logos/autocap-dark.png',
      },
    },
  };

  return (
    <article className="bg-white">
      {article.localizedSlugs && (
        <ArticleLocalizedPathSetter localizedSlugs={article.localizedSlugs} basePath="/news" />
      )}

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mx-auto max-w-[920px] px-5 pt-8">
        <ol className="m-0 flex list-none flex-wrap gap-2 p-0 text-[13px] text-text-3">
          <li>
            <Link href="/news" className="no-underline hover:text-red">
              {t('breadcrumbNews')}
            </Link>
          </li>
        </ol>
      </nav>

      {/* Article Header */}
      <ArticleHeader article={article} />

      {/* Article Actions */}
      <div className="mx-auto max-w-[760px] px-5">
        <ArticleActions />
      </div>

      {/* Ingress (lead paragraph) — leads directly into the body */}
      {article.ingress && <ArticleIngress ingress={article.ingress} />}

      {/* Article Body */}
      {article.fullContent && <ArticleBody content={article.fullContent} />}

      {/* About AutoCap Group boilerplate — press releases only */}
      {article.category === 'Press Release' && <ArticleAbout />}

      {/* Press contact — below the About text; fallback on press releases, opt-in elsewhere */}
      {(article.category === 'Press Release' ||
        article.pressContactName ||
        article.pressContactEmail ||
        article.pressContactPhone) && (
        <ArticleContact
          name={article.pressContactName}
          email={article.pressContactEmail}
          phone={article.pressContactPhone}
          fallbackEmail={article.category === 'Press Release' ? COMPANY_INFO.email : undefined}
        />
      )}

      {/* Related Articles */}
      <RelatedArticles articles={article.relatedArticles ?? []} />
    </article>
  );
}
