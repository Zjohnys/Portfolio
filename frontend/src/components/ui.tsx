import { motion, type HTMLMotionProps } from 'framer-motion'
import type { ReactNode } from 'react'

const EASE = [0.22, 1, 0.36, 1] as const

type RevealProps = HTMLMotionProps<'div'> & { delay?: number }

/** Fade + leve subida ao entrar na viewport. */
export function Reveal({ delay = 0, children, ...props }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

type SectionHeadingProps = {
  index: string
  eyebrow: string
  title: ReactNode
  description?: ReactNode
}

export function SectionHeading({ index, eyebrow, title, description }: SectionHeadingProps) {
  return (
    <Reveal className="mb-14 max-w-2xl sm:mb-16">
      <p className="eyebrow mb-4">
        <span className="text-zinc-500">{index} /</span> {eyebrow}
      </p>
      <h2 className="text-balance text-3xl font-semibold tracking-tight text-zinc-50 sm:text-5xl sm:tracking-tightest">
        {title}
      </h2>
      {description && <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">{description}</p>}
    </Reveal>
  )
}
