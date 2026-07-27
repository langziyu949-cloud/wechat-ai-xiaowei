import type { ReactNode } from 'react'

type SectionTitleProps = {
  eyebrow: string
  title: string
  description?: ReactNode
  align?: 'left' | 'center'
}

export function SectionTitle({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionTitleProps) {
  return (
    <div className={`section-title section-title--${align}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description ? <div className="section-description">{description}</div> : null}
    </div>
  )
}
