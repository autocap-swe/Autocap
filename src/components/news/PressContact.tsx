import { Mail } from 'lucide-react'

interface PressContactProps {
  title: string
  description: string
  email: string
}

export function PressContact({ title, description, email }: PressContactProps) {
  return (
    <div className="max-w-[760px] border-t border-ink pt-6">
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className="flex-shrink-0">
          <div className="flex h-11 w-11 items-center justify-center bg-ink">
            <Mail className="h-5 w-5 text-white" />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          <h2 className="m-0 mb-2 text-[26px] font-medium tracking-[-0.02em] text-ink">{title}</h2>
          <p className="m-0 mb-4 text-[15px] text-text-2">{description}</p>
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-2 text-[17px] font-semibold text-red underline-offset-4 hover:underline"
          >
            {email}
          </a>
        </div>
      </div>
    </div>
  )
}
