import type { ReactNode } from 'react';

/** Running text from the CMS in v2 typography: 17 px, generous line height, muted colour. */
export function Prose({ children, className = '', tone = 'light' }: { children: ReactNode; className?: string; tone?: 'light' | 'dark' }) {
  const colour = tone === 'dark' ? 'text-on-dark-2 [&_strong]:text-white' : 'text-text-2 [&_strong]:text-ink';
  return (
    <div
      className={`max-w-[68ch] text-[17px] leading-[1.65] ${colour} [&_a]:text-red [&_a]:underline-offset-4 [&_blockquote]:my-8 [&_blockquote]:border-l-[3px] [&_blockquote]:border-red [&_blockquote]:pl-6 [&_blockquote]:text-[22px] [&_blockquote]:font-light [&_blockquote]:not-italic [&_blockquote]:leading-[1.4] [&_blockquote]:text-ink [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:text-[28px] [&_h2]:font-medium [&_h2]:tracking-[-0.02em] [&_h2]:text-ink [&_h3]:mb-2 [&_h3]:mt-8 [&_h3]:text-[22px] [&_h3]:font-medium [&_h3]:text-ink [&_li]:mb-2 [&_p]:mb-5 [&_p:last-child]:mb-0 [&_ul]:mb-5 [&_ul]:list-disc [&_ul]:pl-5 ${className}`}
    >
      {children}
    </div>
  );
}
