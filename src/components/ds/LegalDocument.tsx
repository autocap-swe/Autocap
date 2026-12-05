import type { ReactNode } from 'react';
import { Container } from './Container';
import { PageHeader } from './PageHeader';

export interface LegalSection {
  id: string;
  title: string;
  content: string[];
}

interface LegalDocumentProps {
  eyebrow: string;
  title: string;
  updated?: string;
  lead?: string;
  contentsLabel: string;
  sections: LegalSection[];
  contactTitle: string;
  contactText: string;
  contactEmail: string;
  backToTop: string;
  banner?: ReactNode;
}

/** Privacy and cookie policies: header, contents list beside the text, contact at the end. */
export function LegalDocument(props: LegalDocumentProps) {
  const { eyebrow, title, updated, lead, contentsLabel, sections, contactTitle, contactText, contactEmail, backToTop, banner } = props;
  return (
    <>
      {banner}
      <PageHeader eyebrow={eyebrow} title={title} lead={lead}>
        {updated && <p className="t-meta m-0 mt-2 text-text-3">{updated}</p>}
      </PageHeader>
      <section className="bg-white text-ink">
        <Container className="grid grid-cols-1 gap-10 py-12 lg:grid-cols-[280px_1fr] lg:gap-16 lg:py-[72px]">
          {sections.length > 0 && (
            <nav aria-label={contentsLabel} className="lg:sticky lg:top-24 lg:self-start">
              <p className="t-eyebrow m-0 mb-3 text-red">{contentsLabel}</p>
              <ol className="m-0 list-none border-t border-rule p-0 text-sm">
                {sections.map(section => (
                  <li key={section.id} className="border-b border-rule">
                    <a href={`#${section.id}`} className="block py-2.5 text-text-2 no-underline hover:text-red">
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <div className="flex max-w-[760px] flex-col gap-12">
            {sections.map(section => (
              <div key={section.id} id={section.id} className="scroll-mt-24">
                <h2 className="m-0 mb-4 text-[26px] font-medium leading-tight tracking-[-0.02em]">{section.title}</h2>
                <div className="flex flex-col gap-4">
                  {section.content.map((paragraph, index) => (
                    <p key={index} className="m-0 whitespace-pre-line text-[16px] leading-[1.7] text-text-2">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ))}
            <div className="border-t border-ink pt-6">
              <h2 className="m-0 mb-3 text-[26px] font-medium tracking-[-0.02em]">{contactTitle}</h2>
              <p className="m-0 mb-4 text-[16px] leading-[1.7] text-text-2">{contactText}</p>
              <a href={`mailto:${contactEmail}`} className="text-[17px] font-semibold text-red underline-offset-4 hover:underline">
                {contactEmail}
              </a>
            </div>
            <a href="#" className="text-sm text-text-3 no-underline hover:text-red">
              {backToTop}
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}
