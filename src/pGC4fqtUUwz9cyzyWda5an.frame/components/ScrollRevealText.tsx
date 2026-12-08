import React, { useRef } from 'react'
import { motion, MotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion'

/* Text that starts pale and turns black word by word as it scrolls into view. */
export function ScrollRevealText({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = text.split(' ')

  return (
    <h2 ref={ref} className={className} aria-label={text}>
      {words.map((word, i) => (
        <Word
          key={i}
          progress={scrollYProgress}
          range={[i / words.length, (i + 1) / words.length]}
          still={!!reduce}
        >
          {word}
        </Word>
      ))}
    </h2>
  )
}

function Word({
  children,
  progress,
  range,
  still,
}: {
  children: string
  progress: MotionValue<number>
  range: [number, number]
  still: boolean
}) {
  const opacity = useTransform(progress, range, still ? [1, 1] : [0.15, 1])
  return (
    <motion.span aria-hidden style={{ opacity }} className="inline">
      {children}{' '}
    </motion.span>
  )
}
