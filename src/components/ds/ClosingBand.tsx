import type { ReactNode } from 'react';
import { ButtonLink } from './Button';
import { Container } from './Container';
import { Eyebrow } from './Eyebrow';
import { RedRule } from './RedRule';

interface ClosingAction {
  href: string;
  label: string;
}

interface ClosingBandProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  text?: ReactNode;
  primary?: ClosingAction;
  secondary?: ClosingAction;
}

/** Black closing band at the bottom of sub-pages: title, text and up to two buttons. */
export function ClosingBand({ eyebrow, title, text, primary, secondary }: ClosingBandProps) {
  return (
    <section className="bg-ink text-white">
      <Container className="grid grid-cols-1 gap-8 py-14 lg:grid-cols-[3fr_2fr] lg:items-end lg:gap-16 lg:py-20">
        <div className="flex flex-col gap-4">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h2 className="t-h2 m-0 max-w-[20ch] text-white">{title}</h2>
          <RedRule />
          {text && <p className="t-lead m-0 max-w-[600px] text-on-dark-2">{text}</p>}
        </div>
        {(primary || secondary) && (
          <div className="flex flex-wrap gap-3 lg:justify-end">
            {primary && <ButtonLink href={primary.href}>{primary.label}</ButtonLink>}
            {secondary && (
              <ButtonLink href={secondary.href} variant="outline-light">
                {secondary.label}
              </ButtonLink>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}
