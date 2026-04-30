'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import type { Wine, WineFilter } from '@/types/wine'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

interface PortfolioSectionProps {
  wines: Wine[]
}

gsap.registerPlugin(ScrollTrigger)

const filters: WineFilter[] = ['All', 'Red', 'White', 'Rosé']

export function PortfolioSection({ wines }: PortfolioSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeFilter, setActiveFilter] = useState<WineFilter>('All')

  const filteredWines = activeFilter === 'All' ? wines : wines.filter((wine) => wine.color === activeFilter)

  useLayoutEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.set('.collection-kicker, .collection-title, .collection-filters', {
        y: 25,
        opacity: 0,
        willChange: 'transform, opacity',
      })
      gsap.set('.collection-card', {
        y: 70,
        opacity: 0,
        scale: 0.88,
        rotateX: 16,
        transformOrigin: '50% 80%',
        willChange: 'transform, opacity',
      })

      gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          end: 'top 30%',
          scrub: 1.1,
        },
      })
        .to('.collection-kicker', { y: 0, opacity: 1, duration: 0.45 }, 0.02)
        .to('.collection-title', { y: 0, opacity: 1, duration: 0.55 }, 0.08)
        .to('.collection-filters', { y: 0, opacity: 1, duration: 0.5 }, 0.14)

      ScrollTrigger.batch('.collection-card', {
        start: 'top 82%',
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            y: 0,
            opacity: 1,
            scale: 1,
            rotateX: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: 'power3.out',
          })
        },
      })

      gsap.utils.toArray<HTMLElement>('.collection-card').forEach((card) => {
        gsap.to(card, {
          yPercent: -7,
          scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.1,
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [activeFilter, filteredWines.length])

  return (
    <section id="portfolio" ref={sectionRef} className="relative overflow-hidden bg-[#04060a] py-28 md:py-36">
      <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
        <div className="mb-16 text-center">
          <p className="collection-kicker mb-4 text-[10px] uppercase tracking-[0.34em] text-gold/80 md:text-xs">
            Collection
          </p>
          <h2 className="collection-title mx-auto mb-8 max-w-3xl font-serif text-[clamp(2.3rem,6.1vw,5.4rem)] leading-[0.92] tracking-tight text-cream">
            Argamak & Disstresso Expressions
          </h2>
        </div>

        <div className="collection-filters mb-14 flex flex-wrap justify-center gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full border px-5 py-2 text-[10px] uppercase tracking-[0.26em] transition-all ${
                activeFilter === filter
                  ? 'border-gold bg-gold text-graphite'
                  : 'border-gold/30 text-cream/70 hover:border-gold/70 hover:text-cream'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {filteredWines.map((wine) => (
            <article
              key={wine.id}
              className="collection-card group relative overflow-hidden rounded-[24px] border border-gold/20 bg-linear-to-b from-[#131720]/95 to-[#07090d]/95 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
            >
              <div className="mb-5 overflow-hidden rounded-xl border border-gold/10">
                <div className="relative aspect-3/4">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(212,175,55,0.24)_0%,rgba(8,10,14,0.82)_58%,rgba(4,6,8,1)_100%)] transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-x-0 bottom-0 h-2/3 bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(5,8,14,0.92)_65%,rgba(5,8,14,1)_100%)]" />
                  <span className="absolute left-4 top-4 text-[10px] uppercase tracking-[0.24em] text-gold/85">
                    {wine.brand}
                  </span>
                  <div className="absolute bottom-4 left-4 right-4 transition-transform duration-700 group-hover:-translate-y-2">
                    <p className="font-serif text-2xl tracking-tight text-cream">{wine.name}</p>
                    <p className="text-xs uppercase tracking-[0.2em] text-cream/70">
                      {wine.color} · {wine.type}
                    </p>
                  </div>
                </div>
              </div>
              <p className="line-clamp-3 text-sm leading-relaxed text-cream/62">{wine.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}