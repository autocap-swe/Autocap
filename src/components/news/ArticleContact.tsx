import { useTranslations } from 'next-intl';

interface ArticleContactProps {
  name?: string;
  email?: string;
  phone?: string;
  /** Used when no per-article email is set (e.g. default press contact). */
  fallbackEmail?: string;
}

/**
 * Press/media contact block, shown at the bottom of a press release.
 * Per-article (filled in the CMS); falls back to a default email when none set.
 */
export function ArticleContact({ name, email, phone, fallbackEmail }: ArticleContactProps) {
  const t = useTranslations('news');
  const effectiveEmail = email ?? fallbackEmail;

  return (
    <section className="mx-auto max-w-[760px] px-5 pb-14">
      <div className="border-t border-rule pt-6">
        <h2 className="t-eyebrow mb-2 text-red">
          {t('contactHeading')}
        </h2>
        <div className="space-y-0.5 text-[13px] leading-[1.6] text-text-2">
          {name && <p className="m-0 font-semibold text-ink">{name}</p>}
          {effectiveEmail && (
            <p>
              <a href={`mailto:${effectiveEmail}`} className="text-red hover:underline">
                {effectiveEmail}
              </a>
            </p>
          )}
          {phone && (
            <p>
              <a href={`tel:${phone.replace(/\s+/g, '')}`} className="hover:underline">
                {phone}
              </a>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
