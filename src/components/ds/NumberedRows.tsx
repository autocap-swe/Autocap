export interface NumberedRow {
  title: string;
  text: string;
  /** Small label to the right of the title, e.g. a duration. */
  meta?: string;
}

/** Rows divided by rules: large light number, title, text. Used for reasons and process steps. */
export function NumberedRows({ rows, tone = 'light' }: { rows: NumberedRow[]; tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark';
  return (
    <ol className={`m-0 list-none border-t p-0 ${dark ? 'border-rule-dark-2' : 'border-ink'}`}>
      {rows.map((row, index) => (
        <li
          key={row.title}
          className={`grid grid-cols-[56px_1fr] gap-x-5 border-b py-7 sm:grid-cols-[96px_1fr] lg:grid-cols-[120px_minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-x-10 lg:py-9 ${dark ? 'border-rule-dark-2' : 'border-rule'}`}
        >
          <span className={`text-[40px] font-light leading-none tracking-[-0.03em] lg:text-[56px] ${dark ? 'text-white' : 'text-ink'}`}>
            {String(index + 1).padStart(2, '0')}
          </span>
          <div className="flex flex-col gap-1.5">
            <h3 className={`m-0 text-[22px] font-medium leading-tight tracking-[-0.02em] lg:text-[26px] ${dark ? 'text-white' : 'text-ink'}`}>
              {row.title}
            </h3>
            {row.meta && <span className="t-meta text-red">{row.meta}</span>}
          </div>
          <p className={`col-start-2 m-0 mt-3 text-[16px] leading-[1.6] lg:col-start-3 lg:mt-0 lg:text-[17px] ${dark ? 'text-on-dark-2' : 'text-text-2'}`}>
            {row.text}
          </p>
        </li>
      ))}
    </ol>
  );
}
