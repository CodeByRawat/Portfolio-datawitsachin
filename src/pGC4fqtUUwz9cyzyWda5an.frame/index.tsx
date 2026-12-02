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
import { ArrowDownRight, Laptop, MountainSnow, Wifi, X } from 'lucide-react'

import { Preloader } from './components/Preloader'
import { ContactModal, fromDentalAd } from './components/ContactModal'
import { DentalSites } from './components/DentalSites'
import { Templates } from './components/Templates'

export const args = {
  name: 'Sachin',
  photo: '/portrait-hero.jpg',
  location: 'Somewhere in the mountains',
  role: 'Designer & Developer',
  email: 'hello@datawithsachin.com',
  phone: '+91 8004466229',
  intro: true,
}

export const argTypes = {
  name: { control: 'text' },
  photo: { control: 'text' },
  location: { control: 'text' },
  role: { control: 'text' },
  email: { control: 'text' },
  phone: { control: 'text' },
  intro: { control: 'boolean' },
}

type Props = Partial<typeof args>

export default function Home(props: Props) {
  const { name, photo, location, role, email, phone, intro } = { ...args, ...props }
  const firstName = name.split(' ')[0]

  return (
    <div className="bg-paper font-sans text-ink">
      <Preloader key={String(intro)} enabled={intro && !fromDentalAd()} />

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative h-[720px] overflow-x-clip bg-hero text-paper md:h-[900px]">
        <img
          src={photo}
          alt={name}
          className="absolute inset-0 h-full w-full object-cover object-[50%_25%]"
        />

        <header className="relative z-30 flex items-center justify-between gap-4 px-6 pt-6 text-[15px] font-medium sm:px-10 sm:pt-8">
          <a href="#top" className="group flex items-center gap-1 whitespace-nowrap">
            <span className="inline-block transition-transform duration-300 ease-out-strong group-hover:rotate-[360deg]">©</span>
            <span><span className="hidden sm:inline">Code by </span>{firstName}</span>
          </a>
          <nav className="flex items-center gap-4 text-[14px] sm:gap-8 sm:text-[15px]">
            {['Work', 'About', 'Blog', 'Contact'].map((item) => (
              <a key={item} href={item === 'Blog' ? '/blog/' : `#${item.toLowerCase()}`} className="group relative flex flex-col items-center whitespace-nowrap">
                {item}
                <span className="absolute -bottom-2.5 h-[5px] w-[5px] scale-0 rounded-full bg-paper transition-transform duration-200 ease-out-strong group-hover:scale-100" />
              </a>
            ))}
          </nav>
        </header>

        {/* Location tab */}
        <LocationTab location={location} role={role} />

        {/* Role on wide screens (smaller screens show it under the location pill) */}
        <div className="absolute right-[4%] top-[40%] z-10 hidden lg:block 2xl:right-[8%]">
          <ArrowDownRight className="mb-6 h-6 w-6 xl:mb-10" strokeWidth={1.5} />
          <p className="leading-tight lg:text-[2rem] xl:text-[2.6rem]">Freelance</p>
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
          <h2 className="text-[1.75rem] leading-[1.35] tracking-[-0.01em] sm:text-[2.3rem]">
            Helping brands to stand out in the digital era. Together we will set the new status quo. No nonsense, always on the cutting edge.
          </h2>
          <div>
            <p className="text-[17px] leading-relaxed text-ink/80">
              The combination of my passion for design, code &amp; interaction positions me in a unique place in the web design world.
            </p>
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

      {/* ── Website templates ───────────────────────────── */}
      <Templates />

      {/* ── Dental websites ──────────────────────────────── */}
      <DentalSites />

      {/* ── Sliding images ───────────────────────────────── */}
      <SlidingRows />

      {/* ── Footer ───────────────────────────────────────── */}
      <Footer name={name} photo={photo} email={email} phone={phone} />
    </div>
  )
}

/* Clickable location pill that opens a "working remotely" card */
const OFFICES = [
  'a cabin above the clouds',
  'a café at the end of a hill road',
  'a village with surprisingly good Wi-Fi',
  'a balcony facing the snow peaks',
]

function LocationTab({ location, role }: { location: string; role: string }) {
  const [open, setOpen] = useState(false)
  const [office, setOffice] = useState(0)
  const wrapRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false)
    }
    const id = reduce ? undefined : setInterval(() => setOffice((o) => (o + 1) % OFFICES.length), 2200)
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onDown)
      if (id) clearInterval(id)
    }
  }, [open, reduce])

  return (
    <div className="absolute left-0 top-[58%] z-20 md:top-[44%]">
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="remote-card"
        className="group flex items-center gap-4 rounded-r-full bg-ink py-2 pl-6 pr-2 text-left md:gap-8 md:py-3 md:pl-8 md:pr-3"
      >
        <p className="max-w-[7rem] text-[14px] leading-snug md:max-w-[7.5rem] md:text-[17px]">{location}</p>
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-hero transition-colors duration-200 ease-out-strong group-hover:bg-accent md:h-[84px] md:w-[84px]">
          {open ? (
            <X className="h-5 w-5 md:h-8 md:w-8" strokeWidth={1.25} />
          ) : (
            <MountainSnow className="h-5 w-5 transition-transform duration-300 ease-out-strong group-hover:-translate-y-0.5 md:h-9 md:w-9" strokeWidth={1.25} />
          )}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="remote-card"
            role="dialog"
            aria-label="Working remotely"
            className="absolute left-4 top-full mt-3 w-[calc(100vw-2rem)] max-w-[360px] rounded-3xl bg-paper p-6 text-ink shadow-2xl md:left-6 md:p-7"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
          >
            <p className="text-xs uppercase tracking-[0.14em] text-muted">Remote, by choice</p>
            <h3 className="mt-3 text-[1.6rem] leading-tight tracking-[-0.01em]">
              I don’t have an office. I have a view.
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-ink/75">
              I work fully remote from small towns and hill stations, wherever the mountains are close and the Wi-Fi holds up.
            </p>

            <div className="mt-5 rounded-2xl bg-ink/[0.05] px-4 py-3">
              <p className="text-xs text-muted">Today’s office</p>
              <div className="relative h-6 overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={office}
                    className="text-[15px]"
                    initial={{ y: 14, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -14, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                  >
                    {OFFICES[office]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            <ul className="mt-5 space-y-2.5 text-[15px]">
              <li className="flex items-center gap-3"><Laptop className="h-4 w-4 text-accent" strokeWidth={1.5} /> Fully remote, async-friendly</li>
              <li className="flex items-center gap-3"><Wifi className="h-4 w-4 text-accent" strokeWidth={1.5} /> Calls across time zones</li>
              <li className="flex items-center gap-3"><MountainSnow className="h-4 w-4 text-accent" strokeWidth={1.5} /> Clear head, focused work</li>
            </ul>

            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-6 inline-flex rounded-full bg-ink px-6 py-3 text-[14px] text-paper transition-colors duration-200 ease-out-strong hover:bg-accent"
            >
              Work with me from anywhere
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>

      {/* Role, shown under the pill on smaller screens so it stays off the face */}
      <div className="mt-4 pl-6 md:mt-5 md:pl-8 lg:hidden">
        <ArrowDownRight className="mb-2 h-5 w-5 md:mb-3 md:h-6 md:w-6" strokeWidth={1.5} />
        <p className="text-lg leading-tight md:text-[1.5rem]">Freelance</p>
        <p className="text-lg leading-tight md:text-[1.5rem]">{role}</p>
      </div>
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

      <div className="mt-16 flex justify-center">
        <a
          href="#work"
          className="rounded-full border border-ink/25 px-12 py-6 text-[15px] transition-colors duration-200 ease-out-strong hover:border-accent hover:bg-accent hover:text-paper"
        >
          More work <sup className="ml-0.5">8</sup>
        </a>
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
    if (!fromDentalAd()) return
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

const PROJECTS: { title: string; service: string; color: string; image: string; url?: string }[] = [
  {
    title: 'Dr. Divya Mishra',
    service: 'Website Development',
    color: '#33222a',
    image: '/work/dr-divya-mishra.jpg',
    url: 'https://drdivyamishra.com',
  },
  {
    title: 'TWICE',
    service: 'Interaction & Development',
    color: '#d8d2c9',
    image: 'https://cdn.magicpatterns.com/patterns/generated-images/8b0a7fa2-2682-4be7-a79e-efad5c719d9a.jpg',
  },
  {
    title: 'The Damai',
    service: 'Design & Development',
    color: '#2f4136',
    image: 'https://cdn.magicpatterns.com/patterns/generated-images/f1cda727-c837-4951-ba2c-5a4e0fb1b09e.jpg',
  },
  {
    title: 'FABRIC™',
    service: 'Design & Development',
    color: '#c9c9c7',
    image: 'https://cdn.magicpatterns.com/patterns/generated-images/c39f0e56-bdcd-44c7-9ec4-7bd42da8f13d.jpg',
  },
  {
    title: 'Aanstekelijk',
    service: 'Design & Development',
    color: '#e5874c',
    image: 'https://cdn.magicpatterns.com/patterns/generated-images/ff32a826-88f9-458b-a7ed-4a8aa6c267e0.jpg',
  },
]

const SLIDES = PROJECTS.map((p) => ({ image: p.image, color: p.color }))
