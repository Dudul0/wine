'use client'

import { useLayoutEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const terroirFacts = [
  'Akhal vineyards rooted in mineral-rich foothills.',
  'Kopetdag airflow preserves freshness and aromatic tension.',
  'Ancient varieties shaped into modern precision.',
]

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.set('.terroir-title-word', { yPercent: 110, opacity: 0, willChange: 'transform, opacity' })
      gsap.set('.terroir-kicker, .terroir-copy, .terroir-fact', { y: 30, opacity: 0, willChange: 'transform, opacity' })
      gsap.set('.terroir-image', { scale: 1.24, yPercent: 8, willChange: 'transform' })

      gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 68%',
          end: 'bottom 30%',
          scrub: 1.15,
        },
      })
        .to('.terroir-image', { scale: 1.02, yPercent: -6, ease: 'none' }, 0)
        .to('.terroir-vignette', { opacity: 0.42, ease: 'none' }, 0)
        .to('.terroir-title-word', { yPercent: 0, opacity: 1, stagger: 0.08, duration: 0.7, ease: 'power3.out' }, 0.08)
        .to('.terroir-kicker', { y: 0, opacity: 1, duration: 0.45 }, 0.1)
        .to('.terroir-copy', { y: 0, opacity: 1, duration: 0.55 }, 0.18)
        .to('.terroir-fact', { y: 0, opacity: 1, stagger: 0.1, duration: 0.45 }, 0.25)
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className=" h-screen relative overflow-hidden bg-[#05070b] py-28 md:py-36">
      <div className="absolute inset-0">
 
        <div className="terroir-vignette absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(212,175,55,0.12)_0%,rgba(8,10,14,0.6)_48%,rgba(4,6,10,0.95)_100%)]" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-12 px-6 md:px-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <div>
          <p className="terroir-kicker mb-6 text-[10px] uppercase tracking-[0.36em] text-gold/80 md:text-xs">Terroir</p>
          <h2 className="max-w-[14ch] font-serif text-[clamp(2.4rem,6.2vw,5.8rem)] leading-[0.9] tracking-tight text-cream">
            {['Turkmen', 'Sun.', 'Mountain', 'Air.', 'Vineyard', 'Depth.'].map((word) => (
              <span key={word} className="mr-[0.15em] inline-block overflow-hidden pb-[0.06em]">
                <span className="terroir-title-word inline-block">{word}</span>
              </span>
            ))}
          </h2>
        </div>

        <div className="space-y-5 rounded-2xl border border-gold/20 bg-[rgba(8,10,14,0.45)] p-7 backdrop-blur-md">
          <p className="terroir-copy text-sm leading-relaxed text-cream/78 md:text-base">
            From the Akhal foothills to the cool breath of Kopetdag, every parcel brings structure, lift, and
            precision to PARAHAT wines. Argamak and Disstresso translate this landscape into bottles with a long,
            mineral finish.
          </p>
          <ul className="space-y-3">
            {terroirFacts.map((fact) => (
              <li key={fact} className="terroir-fact border-l border-gold/40 pl-4 text-xs uppercase tracking-[0.22em] text-cream/70">
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
