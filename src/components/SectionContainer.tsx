import { HTMLAttributes, PropsWithChildren } from 'react'

export function SectionContainer({
  className,
  children,
}: PropsWithChildren<{ className?: string }>) {
  return (
    <section
      className={[
        'section',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div className="container">{children}</div>
    </section>
  )
}
