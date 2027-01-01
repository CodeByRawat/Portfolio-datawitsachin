import React, { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowDownRight } from 'lucide-react'

import { Preloader } from './components/Preloader'
import { ContactModal, fromBookCall, fromDentalAd } from './components/ContactModal'
import { BuildingLines } from './components/BuildingLines'
import { ScrollRevealText } from './components/ScrollRevealText'
import { ClaudeMcp } from './components/ClaudeMcp'

export const args = {
  name: 'Sachin',
  photo: '/portrait-hero.jpg',
  cutout: '/portrait-cutout.webp',
  role: 'who build spaces',
  email: 'hello@datawithsachin.com',
  phone: '+91 8004466229',
  intro: true,
}

export const argTypes = {
  name: { control: 'text' },
  photo: { control: 'text' },
  cutout: { control: 'text' },
  role: { control: 'text' },
  email: { control: 'text' },
  phone: { control: 'text' },
  intro: { control: 'boolean' },
}

type Props = Partial<typeof args>

export default function Home(props: Props) {
  const { name, photo, cutout, role, email, phone, intro } = { ...args, ...props }
  const firstName = name.split(' ')[0]

  return (
    <div className="bg-paper font-sans text-ink">
      <Preloader key={String(intro)} enabled={intro && !fromDentalAd() && !fromBookCall()} />

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative h-[720px] overflow-x-clip bg-hero text-paper md:h-[900px]">
        <img
          src={photo}
          alt={name}
          className="absolute inset-0 h-full w-full object-cover object-[50%_25%]"
        />
        {/* White lines build a building behind the portrait, then the cut-out sits on top */}
        <BuildingLines
          delay={intro && !fromDentalAd() && !fromBookCall() ? 2.4 : 0.3}
          className="absolute inset-0 h-full w-full"
        />
        <img
          src={cutout}
          alt=""
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_25%]"
        />

        <header className="relative z-30 flex items-center justify-between gap-4 px-6 pt-6 text-[15px] font-medium sm:px-10 sm:pt-8">
          <a href="#top" className="group flex items-center gap-1 whitespace-nowrap">
            <span className="inline-block transition-transform duration-300 ease-out-strong group-hover:rotate-[360deg]">©</span>
            <span><span className="hidden sm:inline">Code by </span>{firstName}</span>
          </a>
          <nav className="flex items-center gap-3 text-[13px] sm:gap-8 sm:text-[15px]">
            {['Work', 'Claude MCP', 'About', 'Blog', 'Contact'].map((item) => (
              <a key={item} href={item === 'Blog' ? '/blog/' : `#${item.toLowerCase().replace(' ', '-')}`} className={`group relative flex-col items-center whitespace-nowrap ${item === 'About' ? 'hidden sm:flex' : 'flex'}`}>
                {item}
                <span className="absolute -bottom-2.5 h-[5px] w-[5px] scale-0 rounded-full bg-paper transition-transform duration-200 ease-out-strong group-hover:scale-100" />
              </a>
            ))}
          </nav>
        </header>

        {/* Role on smaller screens (wide screens show it on the right) */}
        <div className="absolute left-0 top-[58%] z-20 pl-6 md:top-[44%] md:pl-8 lg:hidden">
          <ArrowDownRight className="mb-2 h-5 w-5 md:mb-3 md:h-6 md:w-6" strokeWidth={1.5} />
          <p className="text-lg leading-tight md:text-[1.5rem]">Websites for people</p>
          <p className="text-lg leading-tight md:text-[1.5rem]">{role}</p>
        </div>

        {/* Role on wide screens (smaller screens show it on the left) */}
        <div className="absolute right-[4%] top-[40%] z-10 hidden lg:block 2xl:right-[8%]">
          <ArrowDownRight className="mb-6 h-6 w-6 xl:mb-10" strokeWidth={1.5} />
          <p className="leading-tight lg:text-[2rem] xl:text-[2.6rem]">Websites for people</p>
          <p className="leading-tight lg:text-[2rem] xl:text-[2.6rem]">{role}</p>
        </div>

        {/* Marquee */}
        <div className="absolute bottom-6 left-0 z-10 w-full overflow-hidden sm:bottom-10">
          <div className="animate-marquee flex w-max whitespace-nowrap">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="pr-12 text-[5.5rem] font-medium leading-none tracking-[-0.03em] sm:text-[11rem] lg:text-[14rem]">
                {name} —
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── About ────────────────────────────────────────── */}
      <section id="about" className="relative mx-auto max-w-[1180px] px-6 pb-24 pt-20 sm:px-10 md:pb-36 md:pt-36">
        <div className="grid gap-10 md:grid-cols-[1.7fr_1fr] md:gap-20">
          <ScrollRevealText
            text="I help architecture & interior design studios worldwide attract high-value projects and clients through premium website design that builds trust and converts visitors"
            highlights={['architecture & interior design studios', 'attract high-value projects and clients']}
            className="text-[1.6rem] font-medium uppercase leading-[1.2] tracking-[-0.01em] text-ink sm:text-[2.3rem]"
          />
          <div>
            <p className="text-[17px] leading-relaxed text-ink/80">
              Your projects are visual. Your website should show them the way they deserve, and turn visitors into enquiries.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2 text-[14px]">
              {['Architecture', 'Interior design', 'Home design', 'Real estate projects'].map((niche) => (
                <li key={niche} className="rounded-full border border-ink/20 px-4 py-2">{niche}</li>
              ))}
            </ul>
          </div>
        </div>
        <a
          href="#about"
          className="mt-14 flex h-36 w-36 items-center justify-center rounded-full bg-ink text-[15px] text-paper transition-colors duration-200 ease-out-strong hover:bg-accent md:absolute md:right-[18%] md:-bottom-6 md:mt-0 md:h-[180px] md:w-[180px] md:text-base"
        >
          About me
        </a>
      </section>

      {/* ── Recent work ──────────────────────────────────── */}
      <WorkList />

      {/* ── Claude MCP add-ons ───────────────────────────── */}
      <ClaudeMcp />

      {/* ── Sliding images ───────────────────────────────── */}
      <SlidingRows />

      {/* ── Footer ───────────────────────────────────────── */}
      <Footer name={name} photo={photo} email={email} phone={phone} />
    </div>
  )
}

/* Recent work with a cursor-following preview */
function WorkList() {
  const [hovered, setHovered] = useState<number | null>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 260, damping: 28 })
  const sy = useSpring(y, { stiffness: 260, damping: 28 })

  const onMove = (e: React.MouseEvent) => {
    const rect = listRef.current?.getBoundingClientRect()
    if (!rect) return
    x.set(e.clientX - rect.left)
    y.set(e.clientY - rect.top)
  }

  return (
    <section id="work" className="mx-auto max-w-[1180px] px-6 pb-24 sm:px-10 md:pb-32">
      <p className="mb-8 text-sm text-muted">Recent work</p>
      <div ref={listRef} className="relative" onMouseMove={onMove} onMouseLeave={() => setHovered(null)}>
        {PROJECTS.map((p, i) => (
          <a
            key={p.title}
            href={p.url ?? '#work'}
            {...(p.url ? { target: '_blank', rel: 'noreferrer' } : {})}
            onMouseEnter={() => setHovered(i)}
            className="group flex flex-col gap-2 border-t border-ink/15 py-10 last:border-b sm:flex-row sm:items-center sm:justify-between sm:py-14"
          >
            <h3
              className={`text-4xl font-normal tracking-[-0.02em] transition-[transform,opacity] duration-300 ease-out-strong sm:text-6xl md:group-hover:-translate-x-4 ${
                hovered !== null && hovered !== i ? 'md:opacity-40' : ''
              }`}
            >
              {p.title}
            </h3>
            <p
              className={`text-[15px] transition-[transform,opacity] duration-300 ease-out-strong md:group-hover:translate-x-4 ${
                hovered !== null && hovered !== i ? 'md:opacity-40' : ''
              }`}
            >
              {p.service}
            </p>
          </a>
        ))}

        <AnimatePresence>
          {hovered !== null && (
            <motion.div
              className="pointer-events-none absolute left-0 top-0 z-20 hidden md:block"
              style={{ x: sx, y: sy }}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="relative -translate-x-1/2 -translate-y-1/2">
                <div className="h-[300px] w-[380px] overflow-hidden" style={{ backgroundColor: PROJECTS[hovered].color }}>
                  <img src={PROJECTS[hovered].image} alt="" className="h-full w-full object-cover p-8" />
                </div>
                <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-sm text-paper">
                  View
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </section>
  )
}

/* Two rows of project tiles that drift in opposite directions on scroll */
function SlidingRows() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const left = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['0%', '-12%'])
  const right = useTransform(scrollYProgress, [0, 1], reduce ? ['-12%', '-12%'] : ['-12%', '0%'])

  const rowA = [...SLIDES, ...SLIDES.slice(0, 2)]
  const rowB = [...SLIDES.slice(2), ...SLIDES]

  return (
    <section ref={ref} className="overflow-hidden pb-24 md:pb-40">
      <motion.div style={{ x: left }} className="flex w-[140%] gap-4 sm:gap-6">
        {rowA.map((s, i) => (
          <Tile key={`a-${i}`} {...s} />
        ))}
      </motion.div>
      <motion.div style={{ x: right }} className="mt-4 flex w-[140%] gap-4 sm:mt-6 sm:gap-6">
        {rowB.map((s, i) => (
          <Tile key={`b-${i}`} {...s} />
        ))}
      </motion.div>
    </section>
  )
}

function Tile({ image, color }: { image: string; color: string }) {
  return (
    <div className="flex aspect-[4/3] min-w-0 flex-1 items-center justify-center" style={{ backgroundColor: color }}>
      <img src={image} alt="" className="h-[78%] w-[78%] object-cover" />
    </div>
  )
}

/* Contact footer */
function Footer({ name, photo, email, phone }: { name: string; photo: string; email: string; phone: string }) {
  const [time, setTime] = useState(() => formatTime())
  const [formOpen, setFormOpen] = useState(false)
  useEffect(() => {
    const id = setInterval(() => setTime(formatTime()), 30000)
    return () => clearInterval(id)
  }, [])
  // Ad visitors see the site first, then the form opens
  useEffect(() => {
    if (!fromDentalAd() && !fromBookCall()) return
    const id = setTimeout(() => setFormOpen(true), 1800)
    return () => clearTimeout(id)
  }, [])

  return (
    <footer id="contact" className="bg-ink text-paper">
      <div className="mx-auto max-w-[1180px] px-6 pt-24 sm:px-10 md:pt-40">
        <h2 className="text-[3.25rem] font-normal leading-[1.05] tracking-[-0.03em] sm:text-7xl md:text-[6.5rem]">
          <span className="flex items-center gap-4 sm:gap-6">
            <img src={photo} alt={name} className="h-14 w-14 rounded-full object-cover object-top sm:h-24 sm:w-24" />
            Let’s work
          </span>
          <span className="block">together</span>
        </h2>

        <div className="relative mt-16 border-t border-paper/20 md:mt-24">
          <button
            type="button"
            onClick={() => setFormOpen(true)}
            className="absolute right-0 top-0 flex h-36 w-36 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-[15px] transition-colors duration-200 ease-out-strong hover:bg-accent-strong sm:right-[10%] md:h-[180px] md:w-[180px] md:text-base"
          >
            Get in touch
          </button>
        </div>
        <ContactModal open={formOpen} onClose={() => setFormOpen(false)} email={email} />

        <div className="flex flex-col gap-3 pt-28 sm:flex-row sm:flex-wrap sm:gap-4 md:pt-16">
          <a href={`mailto:${email}`} className="rounded-full border border-paper/25 px-8 py-5 text-center text-[15px] transition-colors duration-200 ease-out-strong hover:border-accent hover:bg-accent">
            {email}
          </a>
          <a href={`tel:${phone.replace(/\s/g, '')}`} className="rounded-full border border-paper/25 px-8 py-5 text-center text-[15px] transition-colors duration-200 ease-out-strong hover:border-accent hover:bg-accent">
            {phone}
          </a>
        </div>

        <div className="mt-24 flex flex-col gap-8 pb-8 text-[15px] sm:flex-row sm:items-end sm:justify-between md:mt-32">
          <div className="flex gap-10">
            <div>
              <p className="mb-3 text-xs text-paper/50">Version</p>
              <p>{new Date().getFullYear()} © Edition</p>
            </div>
            <div>
              <p className="mb-3 text-xs text-paper/50">Local time</p>
              <p>{time} IST (GMT+5:30)</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

function formatTime() {
  return new Date().toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: 'Asia/Kolkata',
  }).toUpperCase()
}

// Portfolio: development studies of award-winning architecture & real estate sites.
// Design credit stays with the original studio on every card and on each site.
const PROJECTS: { title: string; service: string; color: string; image: string; url?: string }[] = [
  {
    title: 'Draftline',
    service: 'Design by Bearplus · Developed by Sachin',
    color: '#e9e6df',
    image: '/work/draftline.jpg',
    url: 'https://draftline-by-sachin.vercel.app',
  },
  {
    title: 'Canopy Residences',
    service: 'Design by Square43 · Developed by Sachin',
    color: '#24392f',
    image: '/work/canopy.jpg',
    url: 'https://canopy-residences-by-sachin.vercel.app',
  },
  {
    title: "The Editor's House",
    service: 'Original design: journalist-house.com · Developed by Sachin',
    color: '#ead9d2',
    image: '/work/editors-house.jpg',
    url: 'https://editors-house-by-sachin.vercel.app',
  },
  {
    title: 'Meridian Residences',
    service: 'Original design: azimuteresidencial.com.br · Developed by Sachin',
    color: '#1d2430',
    image: '/work/meridian.jpg',
    url: 'https://meridian-residences-by-sachin.vercel.app',
  },
  // Sachin's own website themes
  {
    title: 'Orren Studio',
    service: 'Design & development by Sachin',
    color: '#d9d3c7',
    image: '/templates/orren-studio.webp',
    url: 'https://orren-studio-html.vercel.app',
  },
  {
    title: 'Maison Ardelle',
    service: 'Design & development by Sachin',
    color: '#e8e1d6',
    image: '/templates/maison-ardelle.webp',
    url: 'https://maison-ardelle-html.vercel.app',
  },
  {
    title: 'Maison Olea',
    service: 'Design & development by Sachin',
    color: '#d7dccb',
    image: '/templates/maison-olea.webp',
    url: 'https://maison-olea-html.vercel.app',
  },
  {
    title: 'SOLVÉRA',
    service: 'Design & development by Sachin',
    color: '#2b2724',
    image: '/templates/solvera.webp',
    url: 'https://solvera-html.vercel.app',
  },
]

const SLIDES = PROJECTS.map((p) => ({ image: p.image, color: p.color }))
