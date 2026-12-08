import React, { useMemo, useRef } from 'react'
import { motion, MotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion'

/*
 * Text that starts pale and turns black word by word as it scrolls into view.
 * Phrases in `highlights` reveal in the accent colour, bold, with a small pop.
 */
export function ScrollRevealText({
  text,
  highlights = [],
  className = '',
}: {
  text: string
  highlights?: string[]
  className?: string
}) {
  const ref = useRef<HTMLHeadingElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = text.split(' ')

  // Mark every word that belongs to one of the highlighted phrases
  const marked = useMemo(() => {
    const norm = (w: string) => w.toLowerCase().replace(/[^\w&-]/g, '')
    const flags = new Array(words.length).fill(false)
    for (const phrase of highlights) {
      const p = phrase.split(' ').map(norm)
      for (let i = 0; i + p.length <= words.length; i++) {
        if (p.every((w, k) => norm(words[i + k]) === w)) for (let k = 0; k < p.length; k++) flags[i + k] = true
      }
    }
    return flags
  }, [text, highlights.join('|')])

  return (
    <h2 ref={ref} className={className} aria-label={text}>
      {words.map((word, i) => (
        <Word
          key={i}
          progress={scrollYProgress}
          range={[i / words.length, (i + 1) / words.length]}
          still={!!reduce}
          highlight={marked[i]}
          joinNext={marked[i] && marked[i + 1]}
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
  highlight,
  joinNext,
}: {
  children: string
  progress: MotionValue<number>
  range: [number, number]
  still: boolean
  highlight: boolean
  joinNext: boolean
}) {
  const opacity = useTransform(progress, range, still ? [1, 1] : [0.15, 1])
  const scale = useTransform(progress, [range[0], range[1], range[1] + 0.04], still || !highlight ? [1, 1, 1] : [0.92, 1.08, 1])

  if (!highlight) {
    return (
      <motion.span aria-hidden style={{ opacity }} className="inline">
        {children}{' '}
      </motion.span>
    )
  }
  return (
    <>
      <motion.span
        aria-hidden
        style={{ opacity, scale }}
        className={`inline-block font-bold text-accent ${joinNext ? 'pr-[0.28em]' : ''}`}
      >
        {children}
      </motion.span>{joinNext ? '' : ' '}
    </>
  )
}
