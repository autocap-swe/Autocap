import type { ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import { Container } from './Container';
import { Eyebrow } from './Eyebrow';
import { RedRule } from './RedRule';

interface PageHeaderProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  tone?: 'white' | 'ink';
  /** Parent pages, shown as a small trail above the eyebrow. */
  crumbs?: { href: string; label: string }[];
  /** Extra content under the lead, e.g. figures on Investors. */
  children?: ReactNode;
}

/** Sub-page header without image: eyebrow, 64 px title, red rule, lead. */
export function PageHeader({ eyebrow, title, lead, tone = 'white', crumbs, children }: PageHeaderProps) {
  const dark = tone === 'ink';
  return (
    <header className={dark ? 'bg-ink text-white' : 'border-b border-rule bg-white text-ink'}>
      <Container className="flex flex-col gap-[18px] pb-12 pt-14 lg:pt-[72px]">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="-mt-4 mb-2">
            <ol className={`m-0 flex list-none flex-wrap gap-2 p-0 text-[13px] ${dark ? 'text-on-dark-2' : 'text-text-3'}`}>
              {crumbs.map(crumb => (
                <li key={crumb.href} className="flex items-center gap-2">
                  <Link href={crumb.href} className="no-underline hover:text-red">
                    {crumb.label}
                  </Link>
                  <span aria-hidden="true">/</span>
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className="t-h1 m-0 max-w-[18ch]">{title}</h1>
        <RedRule />
        {lead && (
          <p className={`t-lead m-0 max-w-[640px] ${dark ? 'text-on-dark-2' : 'text-text-2'}`}>{lead}</p>
        )}
        {children}
      </Container>
    </header>
  );
}
