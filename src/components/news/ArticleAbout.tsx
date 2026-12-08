import { useTranslations } from 'next-intl';

/**
 * Fixed "About AutoCap Group" boilerplate, shown in small font at the bottom
 * of every press release. Text is hardcoded via i18n (en/sv) — same on every
 * press release.
 */
export function ArticleAbout() {
  const t = useTranslations('news');

  return (
    <section className="mx-auto max-w-[760px] px-5 pb-6">
      <div className="border-t border-rule pt-6">
        <h2 className="t-eyebrow mb-2 text-ink">
          {t('aboutHeading')}
        </h2>
        <p className="m-0 text-[13px] leading-[1.6] text-text-2">{t('aboutBody')}</p>
      </div>
    </section>
  );
}
