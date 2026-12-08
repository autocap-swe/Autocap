import type { ReactNode } from 'react';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { Container } from './Container';
import { Eyebrow } from './Eyebrow';

export interface NewsRow {
  slug: string;
  title: string;
  /** Short date, e.g. "Nov 2026". */
  date: string;
  imageUrl?: string;
  /** Tailwind object-position class from the article's hero focus. */
  focusClass?: string;
}

interface NewsOnDarkProps {
  eyebrow: string;
  title: string;
  rows: NewsRow[];
  /** Fourth column, e.g. follow/media kit box. Rendered on black. */
  aside?: ReactNode;
  allLabel: string;
}

/**
 * Latest news as its own block on birch: three cards with photo, date and title, and a black
 * media-kit card. Kept apart from the black footer so the two do not run together.
 */
export function NewsOnDark({ eyebrow, title, rows, aside, allLabel }: NewsOnDarkProps) {
  return (
    <section className="bg-birch text-ink">
      <Container className="flex flex-col gap-8 py-12 lg:py-[72px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow className="mb-2">{eyebrow}</Eyebrow>
            <h2 className="t-h2 m-0">{title}</h2>
          </div>
          <Link href="/news" className="group inline-flex items-center gap-1.5 text-[15px] font-semibold text-ink no-underline">
            {allLabel}
            <span aria-hidden="true" className="text-red transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {rows.map(row => (
            <Link key={row.slug} href={`/news/${row.slug}`} className="group flex flex-col bg-white text-ink no-underline">
              <div className="relative aspect-[16/10] overflow-hidden bg-ink">
                {row.imageUrl && (
                  <Image
                    src={row.imageUrl}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
                    className={`object-cover ${row.focusClass ?? ''} saturate-[0.8] transition-transform duration-500 group-hover:scale-[1.03]`}
                  />
                )}
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <span className="t-meta text-text-3">{row.date}</span>
                <span className="text-[17px] font-semibold leading-snug group-hover:text-red">{row.title}</span>
              </div>
            </Link>
          ))}
          {aside && <div className="flex flex-col justify-end gap-3.5 bg-ink p-6 text-white">{aside}</div>}
        </div>
      </Container>
    </section>
  );
}
