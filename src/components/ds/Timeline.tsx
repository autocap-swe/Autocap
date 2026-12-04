export interface TimelineItem {
  year: string;
  title: string;
  description?: string;
  status?: 'completed' | 'current' | 'future';
}

/** Vertical timeline: year column, red dot for done, ring for now, grey for targets. */
export function Timeline({ items, tone = 'light' }: { items: TimelineItem[]; tone?: 'light' | 'dark' }) {
  if (items.length === 0) return null;
  const dark = tone === 'dark';
  return (
    <ol className="m-0 list-none p-0">
      {items.map((item, index) => {
        const future = item.status === 'future';
        const dot = future
          ? `border ${dark ? 'border-on-dark-2' : 'border-text-3'} bg-transparent`
          : item.status === 'current'
            ? 'border-2 border-red bg-transparent'
            : 'bg-red';
        return (
          <li
            key={`${item.year}-${index}`}
            className={`grid grid-cols-[88px_20px_1fr] gap-x-4 sm:grid-cols-[140px_20px_1fr] sm:gap-x-6 ${future ? 'opacity-70' : ''}`}
          >
            <span className={`pt-0.5 text-sm font-semibold tracking-[0.02em] ${dark ? 'text-on-dark-2' : 'text-text-2'}`}>{item.year}</span>
            <span aria-hidden="true" className="relative flex justify-center">
              <span className={`relative z-10 mt-1.5 h-3 w-3 rounded-full ${dot}`} />
              {index < items.length - 1 && (
                <span className={`absolute bottom-0 top-1.5 w-px ${dark ? 'bg-rule-dark-2' : 'bg-rule'}`} />
              )}
            </span>
            <div className="pb-9">
              <h3 className={`m-0 text-[19px] font-semibold leading-snug ${dark ? 'text-white' : 'text-ink'}`}>{item.title}</h3>
              {item.description && (
                <p className={`m-0 mt-1.5 text-[15px] leading-[1.55] ${dark ? 'text-on-dark-2' : 'text-text-2'}`}>{item.description}</p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
