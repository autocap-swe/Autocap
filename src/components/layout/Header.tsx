'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { LanguageSelector } from './LanguageSelector';
import { Wordmark } from './Wordmark';

/** Data for the featured cards in the large menu. Fetched by the layout; every field optional. */
export interface MenuData {
  latestNews?: { title: string; slug: string; imageUrl?: string; date: string };
  latestCompany?: { name: string; slug: string; imageUrl?: string; city: string };
  companies?: { name: string; href: string; city: string }[];
  workshopCount?: number;
  companyCount?: number;
}

interface MenuLink {
  href: string;
  label: string;
  text?: string;
}

interface NavSection {
  key: string;
  href: string;
  label: string;
  intro?: string;
  links?: MenuLink[];
}

/** Pages whose hero is a full-bleed video or photo: the header sits transparent on top. */
export const OVERLAY_PATHS: readonly string[] = ['/'];

function useSections(data?: MenuData): NavSection[] {
  const t = useTranslations('nav');
  const m = useTranslations('nav.mega');
  return [
    {
      key: 'portfolio',
      href: '/portfolio',
      label: t('ourCompanies'),
      intro: m('portfolio.intro'),
      links: [
        { href: '/portfolio', label: m('portfolio.all'), text: m('portfolio.allText') },
        ...(data?.companies ?? []).map(company => ({ href: company.href, label: company.name, text: company.city })),
      ],
    },
    {
      key: 'entrepreneurs',
      href: '/entrepreneurs',
      label: t('entrepreneurs.label'),
      intro: m('entrepreneurs.intro'),
      links: [
        { href: '/entrepreneurs', label: t('entrepreneurs.overview'), text: m('entrepreneurs.overview') },
        { href: '/entrepreneurs/process', label: t('entrepreneurs.howItWorks'), text: m('entrepreneurs.process') },
        { href: '/entrepreneurs/why', label: t('entrepreneurs.whyAutoCap'), text: m('entrepreneurs.why') },
        { href: '/entrepreneurs/contact', label: m('entrepreneurs.contactLabel'), text: m('entrepreneurs.contact') },
      ],
    },
    {
      key: 'investors',
      href: '/investors',
      label: t('investors'),
      intro: m('investors.intro'),
      links: [
        { href: '/investors', label: m('investors.caseLabel'), text: m('investors.case') },
        { href: '/investors/why', label: m('investors.whyLabel'), text: m('investors.why') },
        { href: '/investors/metrics', label: m('investors.metricsLabel'), text: m('investors.metrics') },
        { href: '/investors/contact', label: m('investors.contactLabel'), text: m('investors.contact') },
      ],
    },
    {
      key: 'about',
      href: '/about',
      label: t('about.label'),
      intro: m('about.intro'),
      links: [
        { href: '/about', label: t('about.companyOverview'), text: m('about.overview') },
        { href: '/about/story', label: t('about.ourStory'), text: m('about.story') },
        { href: '/about/team', label: t('about.leadershipBoard'), text: m('about.team') },
        { href: '/sustainability', label: t('sustainability'), text: m('about.sustainability') },
      ],
    },
    {
      key: 'news',
      href: '/news',
      label: t('newsShort'),
      intro: m('news.intro'),
      links: [
        { href: '/news', label: t('news.overview'), text: m('news.all') },
        { href: '/news/media-kit', label: t('news.mediaKit'), text: m('news.mediaKit') },
      ],
    },
    { key: 'contact', href: '/contact', label: t('contact') },
  ];
}

function sectionHrefs(section: NavSection): string[] {
  return [section.href, ...(section.links?.map(link => link.href) ?? [])];
}

function isActive(pathname: string, section: NavSection): boolean {
  return sectionHrefs(section).some(href => pathname === href || pathname.startsWith(`${href}/`));
}

function formatDate(iso: string, locale: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString(locale === 'sv' ? 'sv-SE' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

function FeaturedCard({ section, data, locale }: { section: NavSection; data?: MenuData; locale: string }) {
  const m = useTranslations('nav.mega');
  const photo = (href: string, imageUrl: string | undefined, eyebrow: string, title: string, meta?: string) => (
    <Link href={href} className="group relative flex h-full min-h-[300px] flex-col justify-end overflow-hidden bg-ink p-7 text-white no-underline">
      {imageUrl && (
        <Image
          src={imageUrl}
          alt=""
          fill
          sizes="420px"
          className="object-cover opacity-75 saturate-[0.7] transition-transform duration-500 group-hover:scale-[1.03]"
        />
      )}
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,17,17,0)_25%,rgba(17,17,17,0.85)_100%)]" />
      <div className="relative flex flex-col gap-2">
        <span className="t-eyebrow text-white">{eyebrow}</span>
        <span className="text-[26px] font-medium leading-[1.15] tracking-[-0.02em]">{title}</span>
        {meta && <span className="text-sm text-on-dark-2">{meta}</span>}
      </div>
    </Link>
  );

  if (section.key === 'portfolio' && data?.latestCompany) {
    const company = data.latestCompany;
    return photo(`/portfolio/${company.slug}`, company.imageUrl, m('portfolio.featured'), company.name, company.city);
  }
  if (section.key === 'news' && data?.latestNews) {
    const news = data.latestNews;
    return photo(`/news/${news.slug}`, news.imageUrl, m('news.featured'), news.title, formatDate(news.date, locale));
  }
  if (section.key === 'about') {
    return photo('/about/story', '/images/Our Story.webp', m('about.featured'), m('about.featuredTitle'));
  }
  if (section.key === 'investors' && data?.workshopCount) {
    return (
      <Link href="/investors" className="group flex h-full min-h-[300px] flex-col justify-between bg-ink p-7 text-white no-underline">
        <span className="t-eyebrow text-red">{m('investors.featured')}</span>
        <dl className="m-0 grid grid-cols-2 gap-6">
          <div>
            <dd className="t-figure-md m-0">{data.workshopCount}</dd>
            <dt className="t-meta text-on-dark-2">{m('investors.workshops')}</dt>
          </div>
          {data.companyCount ? (
            <div>
              <dd className="t-figure-md m-0">{data.companyCount}</dd>
              <dt className="t-meta text-on-dark-2">{m('investors.companies')}</dt>
            </div>
          ) : null}
        </dl>
        <span className="inline-flex items-center gap-1.5 text-[15px] font-semibold">
          {m('investors.featuredLink')}
          <span aria-hidden="true" className="text-red transition-transform group-hover:translate-x-0.5">
            →
          </span>
        </span>
      </Link>
    );
  }
  return (
    <Link href="/entrepreneurs/contact" className="group flex h-full min-h-[300px] flex-col justify-between bg-birch p-7 text-ink no-underline">
      <span className="t-eyebrow text-red">{m('entrepreneurs.featured')}</span>
      <span className="text-[26px] font-medium leading-[1.15] tracking-[-0.02em]">{m('entrepreneurs.featuredTitle')}</span>
      <span className="inline-flex items-center gap-1.5 text-[15px] font-semibold">
        {m('entrepreneurs.featuredLink')}
        <span aria-hidden="true" className="text-red transition-transform group-hover:translate-x-0.5">
          →
        </span>
      </span>
    </Link>
  );
}

function MegaPanel({ section, data, pathname, locale, onNavigate }: {
  section: NavSection;
  data?: MenuData;
  pathname: string;
  locale: string;
  onNavigate: () => void;
}) {
  const m = useTranslations('nav.mega');
  const links = section.links ?? [];
  const many = links.length > 5;
  return (
    <div className="mx-auto grid max-w-[1440px] grid-cols-[minmax(220px,1fr)_minmax(0,2fr)_minmax(300px,1.3fr)] gap-12 px-16 py-12">
      <div className="flex flex-col gap-4 border-r border-rule pr-10">
        <p className="m-0 text-[40px] font-light leading-[1.05] tracking-[-0.03em]">{section.label}</p>
        {section.intro && <p className="m-0 text-[15px] leading-[1.55] text-text-2">{section.intro}</p>}
        <Link href={section.href} onClick={onNavigate} className="group mt-2 inline-flex items-center gap-1.5 text-[15px] font-semibold text-ink no-underline">
          {m('goTo', { section: section.label })}
          <span aria-hidden="true" className="text-red transition-transform group-hover:translate-x-0.5">
            →
          </span>
        </Link>
      </div>
      <ul className={`m-0 grid list-none content-start p-0 ${many ? 'grid-cols-2 gap-x-10' : 'grid-cols-1'}`}>
        {links.map(link => {
          const current = pathname === link.href;
          return (
            <li key={`${link.href}-${link.label}`} className="border-b border-rule">
              <Link
                href={link.href}
                onClick={onNavigate}
                aria-current={current ? 'page' : undefined}
                className="group flex items-center justify-between gap-6 py-4 text-ink no-underline"
              >
                <span className="flex flex-col gap-0.5">
                  <span className={`text-[17px] font-semibold leading-snug group-hover:text-red ${current ? 'text-red' : ''}`}>{link.label}</span>
                  {link.text && <span className="text-sm leading-snug text-text-2">{link.text}</span>}
                </span>
                <span aria-hidden="true" className="text-lg text-red opacity-0 transition-opacity group-hover:opacity-100">
                  ↗
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <div onClick={onNavigate}>
        <FeaturedCard section={section} data={data} locale={locale} />
      </div>
    </div>
  );
}

export function Header({ overlay, menuData, locale = 'en' }: { overlay?: boolean; menuData?: MenuData; locale?: string }) {
  const pathname = usePathname();
  const t = useTranslations('nav');
  const sections = useSections(menuData);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [openKey, setOpenKey] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const svEnabled = process.env.NEXT_PUBLIC_ENABLE_SV === 'true';
  const open = sections.find(section => section.key === openKey && section.links);
  const isOverlay = (overlay ?? OVERLAY_PATHS.includes(pathname)) && !open && !mobileOpen;

  const close = useCallback(() => {
    setOpenKey(null);
    setMobileOpen(false);
  }, []);

  useEffect(() => {
    close();
  }, [pathname, close]);

  useEffect(() => {
    if (!openKey && !mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openKey, mobileOpen, close]);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenKey(null), 160);
  };

  const shell = isOverlay
    ? 'absolute inset-x-0 top-0 z-50 text-white'
    : `${OVERLAY_PATHS.includes(pathname) ? 'absolute inset-x-0 top-0' : 'sticky top-0'} z-50 border-b border-rule bg-white text-ink`;

  return (
    <>
      <header className={shell} onMouseLeave={scheduleClose} onMouseEnter={cancelClose}>
        <nav aria-label="Global" className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-6 px-5 lg:px-16">
          <Link href="/" className="no-underline">
            <Wordmark tone={isOverlay ? 'white' : 'dark'} className="h-8" />
          </Link>

          <ul className="m-0 hidden list-none items-center gap-8 p-0 xl:flex">
            {sections.map(section => {
              const active = isActive(pathname, section);
              const expanded = openKey === section.key;
              const tone = active || expanded ? 'text-red' : 'hover:text-red';
              if (!section.links) {
                return (
                  <li key={section.key} onMouseEnter={() => setOpenKey(null)}>
                    <Link href={section.href} aria-current={active ? 'page' : undefined} className={`text-sm font-medium no-underline ${tone}`}>
                      {section.label}
                    </Link>
                  </li>
                );
              }
              return (
                <li key={section.key} onMouseEnter={() => setOpenKey(section.key)}>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls="mega-menu"
                    onClick={() => setOpenKey(expanded ? null : section.key)}
                    className={`inline-flex min-h-11 items-center gap-1 text-sm font-medium ${tone}`}
                  >
                    {section.label}
                    <ChevronDown aria-hidden="true" className={`h-3.5 w-3.5 transition-transform ${expanded ? 'rotate-180' : ''}`} />
                  </button>
                </li>
              );
            })}
            {svEnabled && (
              <li onMouseEnter={() => setOpenKey(null)}>
                <LanguageSelector variant="toggle" />
              </li>
            )}
          </ul>

          <button
            type="button"
            className="-mr-2 inline-flex h-11 w-11 items-center justify-center xl:hidden"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <span className="sr-only">{mobileOpen ? t('closeMenu') : t('openMenu')}</span>
            {mobileOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </nav>

        {open && (
          <div id="mega-menu" className="absolute inset-x-0 top-full hidden border-b border-rule bg-white text-ink shadow-[0_24px_48px_-24px_rgba(17,17,17,0.25)] xl:block">
            <MegaPanel section={open} data={menuData} pathname={pathname} locale={locale} onNavigate={close} />
          </div>
        )}

        {mobileOpen && (
          <div className="max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-rule bg-white text-ink xl:hidden">
            <ul className="m-0 list-none px-5 py-2">
              {sections.map(section => {
                const expanded = mobileSection === section.key;
                return (
                  <li key={section.key} className="border-b border-rule">
                    {section.links ? (
                      <>
                        <button
                          type="button"
                          aria-expanded={expanded}
                          onClick={() => setMobileSection(expanded ? null : section.key)}
                          className={`flex w-full items-center justify-between py-4 text-left text-[22px] font-medium tracking-[-0.02em] ${isActive(pathname, section) ? 'text-red' : ''}`}
                        >
                          {section.label}
                          <ChevronDown aria-hidden="true" className={`h-5 w-5 transition-transform ${expanded ? 'rotate-180' : ''}`} />
                        </button>
                        {expanded && (
                          <ul className="m-0 list-none pb-4 pl-0">
                            {section.links.map(link => (
                              <li key={`${link.href}-${link.label}`}>
                                <Link href={link.href} className="flex flex-col gap-0.5 py-2.5 text-ink no-underline">
                                  <span className={`text-base font-semibold ${pathname === link.href ? 'text-red' : ''}`}>{link.label}</span>
                                  {link.text && <span className="text-sm text-text-2">{link.text}</span>}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </>
                    ) : (
                      <Link href={section.href} className={`block py-4 text-[22px] font-medium tracking-[-0.02em] no-underline ${isActive(pathname, section) ? 'text-red' : 'text-ink'}`}>
                        {section.label}
                      </Link>
                    )}
                  </li>
                );
              })}
              {svEnabled && (
                <li className="py-4">
                  <LanguageSelector variant="toggle" />
                </li>
              )}
            </ul>
          </div>
        )}
      </header>
      {open && (
        <div
          aria-hidden="true"
          onClick={() => setOpenKey(null)}
          onMouseEnter={scheduleClose}
          className="fixed inset-0 z-40 hidden bg-ink/40 xl:block"
        />
      )}
    </>
  );
}
