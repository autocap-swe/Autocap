import { Container } from './Container';

/** One large quote on birch, name and title under a rule. */
export function PullQuote({ text, name, title }: { text: string; name: string; title?: string }) {
  if (!text) return null;
  return (
    <section className="bg-birch text-ink">
      <Container className="py-14 lg:py-20">
        <figure className="m-0 max-w-[920px]">
          <blockquote className="m-0 text-[26px] font-light leading-[1.35] tracking-[-0.01em] lg:text-[36px]">“{text}”</blockquote>
          <figcaption className="mt-8 border-t border-ink pt-4 text-[15px] text-text-2">
            <strong className="font-semibold text-ink">{name}</strong>
            {title && <> · {title}</>}
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
