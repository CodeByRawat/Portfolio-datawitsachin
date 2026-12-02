import React from 'react'
import { ArrowUpRight } from 'lucide-react'

const TEMPLATES = [
  {
    name: 'Orren Studio',
    kind: 'Architecture studio',
    url: 'https://orren-studio-html.vercel.app',
    framer: 'https://wondrous-course-862147.framer.app',
    image: '/templates/orren-studio.webp',
  },
  {
    name: 'Maison Ardelle',
    kind: 'Interior design studio',
    url: 'https://maison-ardelle-html.vercel.app',
    framer: 'https://blue-report-652037.framer.app',
    image: '/templates/maison-ardelle.webp',
  },
  {
    name: 'Maison Olea',
    kind: 'Interior design studio',
    url: 'https://maison-olea-html.vercel.app',
    framer: 'https://exuberant-quail-375376.framer.app',
    image: '/templates/maison-olea.webp',
  },
  {
    name: 'SOLVÉRA',
    kind: 'Interior studio with style quiz',
    url: 'https://solvera-html.vercel.app',
    framer: 'https://versatile-copy-826114.framer.app',
    image: '/templates/solvera.webp',
  },
]

/* Website templates designed and built by Sachin, each with a live HTML demo and a Framer version */
export function Templates() {
  return (
    <section id="templates" className="mx-auto max-w-[1180px] px-6 pb-24 sm:px-10 md:pb-32">
      <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
        <h2 className="text-4xl font-normal tracking-[-0.02em] sm:text-6xl">Website templates</h2>
        <p className="max-w-[360px] text-[15px] leading-relaxed text-ink/75">
          Multi-page templates for architects and interior studios. Designed and built by me, as plain HTML and in Framer.
        </p>
      </div>

      <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2">
        {TEMPLATES.map((t) => (
          <li key={t.name}>
            <a href={t.url} target="_blank" rel="noreferrer" aria-label={`Open the ${t.name} live demo`} className="group block">
              <div className="overflow-hidden bg-ink/[0.06] p-5 sm:p-7">
                <img
                  src={t.image}
                  alt={`${t.name} template home page`}
                  width={1200}
                  height={750}
                  loading="lazy"
                  className="h-auto w-full transition-transform duration-500 ease-out-strong group-hover:scale-[1.03] motion-reduce:transition-none"
                />
              </div>
              <div className="mt-5 flex items-center justify-between gap-4">
                <h3 className="text-2xl tracking-[-0.01em] sm:text-[1.75rem]">{t.name}</h3>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/25 transition-colors duration-200 ease-out-strong group-hover:border-accent group-hover:bg-accent group-hover:text-paper">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </span>
              </div>
            </a>
            <p className="mt-1 text-[15px] text-muted">
              {t.kind} · HTML demo ·{' '}
              <a href={t.framer} target="_blank" rel="noreferrer" className="underline underline-offset-4 transition-colors duration-200 hover:text-accent">
                Framer version
              </a>
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
