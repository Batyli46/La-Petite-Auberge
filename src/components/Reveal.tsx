import { useInView } from 'framer-motion'
import { motion } from 'framer-motion'
import { useRef } from 'react'

export function Reveal({
  children,
  className,
  variant = 'fade',
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  variant?: 'fade' | 'slide'
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-120px' })

  const initial =
    variant === 'slide'
      ? { opacity: 0, y: 40 }
      : { opacity: 0 }
  const animate = isInView
    ? { opacity: 1, y: 0 }
    : { opacity: 0, y: variant === 'slide' ? 40 : 0 }

  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={animate}
      transition={{ duration: 0.7, ease: 'easeOut', delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
