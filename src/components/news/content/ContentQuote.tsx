import { Quote } from 'lucide-react'

interface ContentQuoteProps {
  content: string
  attribution?: string
  role?: string
}

export function ContentQuote({ content, attribution, role }: ContentQuoteProps) {
  return (
    <div className="my-10 border-l-[3px] border-red pl-6">
      <div className="flex items-start">
        <Quote aria-hidden="true" className="hidden" />
        <div>
          <blockquote className="m-0 text-[22px] font-light leading-[1.45] text-ink lg:text-[24px]">
            &ldquo;{content}&rdquo;
          </blockquote>
          {attribution && (
            <div className="mt-4">
              <p className="m-0 font-semibold text-ink">{attribution}</p>
              {role && <p className="m-0 text-sm text-text-2">{role}</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
