import React, { useMemo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/*
 * White architectural line drawing that builds itself behind the portrait.
 * Drawn in the photo's own pixel space (1670 × 942) so it lines up with the
 * cutout laid on top of it. Order: ground → outlines → floors (bottom up) →
 * mullions → crown, like a building going up.
 */

type Seg = { x1: number; y1: number; x2: number; y2: number; at: number; w?: number }

const GROUND = 880
const OVER = 18 // sketch-style overshoot past each corner

type Block = { x1: number; x2: number; top: number; floor: number; bay: number }

const BLOCKS: Block[] = [
  { x1: 150, x2: 560, top: 470, floor: 58, bay: 82 }, // left wing
  { x1: 560, x2: 1110, top: 270, floor: 50, bay: 69 }, // tower
  { x1: 1110, x2: 1530, top: 400, floor: 58, bay: 84 }, // right wing
]

function buildSegments(): Seg[] {
  const segs: Seg[] = []
  // 1. ground line
  segs.push({ x1: 60, y1: GROUND, x2: 1610, y2: GROUND, at: 0, w: 1.6 })

  // 2. outlines of each block
  BLOCKS.forEach((b, i) => {
    const t = 0.25 + i * 0.12
    segs.push({ x1: b.x1, y1: GROUND + OVER, x2: b.x1, y2: b.top - OVER, at: t, w: 1.6 })
    segs.push({ x1: b.x2, y1: GROUND + OVER, x2: b.x2, y2: b.top - OVER, at: t, w: 1.6 })
    segs.push({ x1: b.x1 - OVER, y1: b.top, x2: b.x2 + OVER, y2: b.top, at: t + 0.35, w: 1.6 })
  })

  // 3. floor slabs, bottom up, all blocks rising together
  BLOCKS.forEach((b) => {
    let n = 0
    for (let y = GROUND - b.floor; y > b.top + 10; y -= b.floor, n++) {
      segs.push({ x1: b.x1 - OVER / 2, y1: y, x2: b.x2 + OVER / 2, y2: y, at: 0.8 + n * 0.07 })
    }
  })

  // 4. mullions (vertical window lines), left to right
  BLOCKS.forEach((b, i) => {
    let n = 0
    for (let x = b.x1 + b.bay; x < b.x2 - 10; x += b.bay, n++) {
      segs.push({ x1: x, y1: GROUND, x2: x, y2: b.top, at: 1.5 + i * 0.1 + n * 0.035, w: 0.7 })
    }
  })

  // 5. stepped crown + mast on the tower
  const t = BLOCKS[1]
  const c1 = { x1: t.x1 + 70, x2: t.x2 - 70, top: t.top - 40 }
  const c2 = { x1: t.x1 + 150, x2: t.x2 - 150, top: t.top - 75 }
  for (const [k, c] of [c1, c2].entries()) {
    const at = 2.1 + k * 0.2
    segs.push({ x1: c.x1, y1: t.top - (k ? 40 : 0), x2: c.x1, y2: c.top, at })
    segs.push({ x1: c.x2, y1: t.top - (k ? 40 : 0), x2: c.x2, y2: c.top, at })
    segs.push({ x1: c.x1 - OVER / 2, y1: c.top, x2: c.x2 + OVER / 2, y2: c.top, at: at + 0.15 })
  }
  const mid = (t.x1 + t.x2) / 2
  segs.push({ x1: mid, y1: c2.top, x2: mid, y2: c2.top - 70, at: 2.55, w: 1.2 })

  // 6. entrance canopy + a few construction guides that run past the drawing
  segs.push({ x1: 700, y1: GROUND - 70, x2: 970, y2: GROUND - 70, at: 2.3, w: 1.4 })
  segs.push({ x1: 30, y1: t.top, x2: 560, y2: t.top, at: 2.4, w: 0.5 })
  segs.push({ x1: 1110, y1: t.top, x2: 1640, y2: t.top, at: 2.4, w: 0.5 })
  return segs
}

export function BuildingLines({ delay = 0, className = '' }: { delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  const segs = useMemo(buildSegments, [])

  return (
    <svg
      viewBox="0 0 1670 942"
      preserveAspectRatio="xMidYMin slice"
      className={className}
      aria-hidden
    >
      <g stroke="#fff" fill="none" strokeLinecap="round" opacity={0.5}>
        {segs.map((s, i) => (
          <motion.line
            key={i}
            x1={s.x1}
            y1={s.y1}
            x2={s.x2}
            y2={s.y2}
            strokeWidth={s.w ?? 1}
            vectorEffect="non-scaling-stroke"
            initial={reduce ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              pathLength: { duration: 0.9, delay: delay + s.at, ease: [0.65, 0, 0.35, 1] },
              opacity: { duration: 0.01, delay: delay + s.at },
            }}
          />
        ))}
      </g>
    </svg>
  )
}
