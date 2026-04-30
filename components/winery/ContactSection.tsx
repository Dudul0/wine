'use client'

import { useLayoutEffect, useRef } from 'react'
import Link from 'next/link'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const socialLinks = [
  { href: 'mailto:export@parahatwinery.tm', label: 'export@parahatwinery.tm' },
  { href: 'https://instagram.com', label: 'Instagram' },
  { href: 'https://maps.google.com', label: 'Akhal Region, Turkmenistan' },
]

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      const magneticLinks = gsap.utils.toArray<HTMLElement>('[data-magnetic-social]')
      const cleanups: Array<() => void> = []

      gsap.set('.contact-headline-line', { yPercent: 115, opacity: 0, willChange: 'transform, opacity' })
      gsap.set('.contact-sub, .contact-meta, .contact-link', { y: 28, opacity: 0, willChange: 'transform, opacity' })

      gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          end: 'bottom bottom',
          scrub: 1.05,
        },
      })
        .to('.contact-headline-line', { yPercent: 0, opacity: 1, stagger: 0.08, duration: 0.75, ease: 'power3.out' }, 0.04)
        .to('.contact-sub', { y: 0, opacity: 1, duration: 0.45 }, 0.12)
        .to('.contact-meta', { y: 0, opacity: 1, duration: 0.45 }, 0.18)
        .to('.contact-link', { y: 0, opacity: 1, stagger: 0.08, duration: 0.5 }, 0.2)

      magneticLinks.forEach((item) => {
        const xTo = gsap.quickTo(item, 'x', { duration: 0.3, ease: 'power3.out' })
        const yTo = gsap.quickTo(item, 'y', { duration: 0.3, ease: 'power3.out' })

        const onMove = (event: PointerEvent) => {
          const rect = item.getBoundingClientRect()
          const x = (event.clientX - rect.left) / rect.width - 0.5
          const y = (event.clientY - rect.top) / rect.height - 0.5
          xTo(x * 14)
          yTo(y * 10)
        }

        const onLeave = () => {
          xTo(0)
          yTo(0)
        }

        item.addEventListener('pointermove', onMove)
        item.addEventListener('pointerleave', onLeave)
        cleanups.push(() => {
          item.removeEventListener('pointermove', onMove)
          item.removeEventListener('pointerleave', onLeave)
        })
      })

      return () => cleanups.forEach((cleanup) => cleanup())
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="contact" ref={sectionRef} className="relative overflow-hidden bg-[#020307] py-28 md:py-36">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(212,175,55,0.14)_0%,rgba(5,7,11,0.8)_46%,rgba(2,3,7,1)_100%)]" />
        <div className="absolute inset-0 opacity-20 [background:repeating-linear-gradient(90deg,transparent_0px,transparent_2px,rgba(255,255,255,0.03)_3px,transparent_4px)]" />
      </div>
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10">
        <div className="border-t border-gold/25 pt-10 md:pt-14">
          <p className="contact-sub mb-5 text-[10px] uppercase tracking-[0.34em] text-gold/78 md:text-xs">Contact</p>

          <h2 className="mb-5 max-w-5xl font-serif text-[clamp(2.2rem,6.3vw,6.4rem)] leading-[0.9] tracking-tight text-cream">
            {['Pour', 'Turkmenistan', 'Into', 'Your', 'Market.'].map((line) => (
              <span key={line} className="mr-[0.14em] inline-block overflow-hidden pb-[0.06em]">
                <span className="contact-headline-line inline-block">{line}</span>
              </span>
            ))}
          </h2>

          <p className="contact-meta mb-12 max-w-3xl text-sm leading-relaxed text-cream/68 md:text-base">
            Export partnerships for Argamak and Disstresso. Dedicated allocation support, custom market strategy, and
            direct coordination from the Akhal cellar team.
          </p>

          <div className="grid gap-8 md:grid-cols-3">
            {socialLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                data-magnetic-social
                className="contact-link group relative inline-flex w-fit items-center overflow-hidden border-b border-gold/25 pb-2 text-xs uppercase tracking-[0.24em] text-cream/78 transition-colors duration-300 hover:text-cream md:text-sm"
              >
                <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-linear-to-r from-gold/60 via-gold to-gold/60 transition-transform duration-500 ease-out group-hover:scale-x-100" />
                <span className="absolute inset-0 -z-10 bg-[radial-gradient(65%_140%_at_50%_120%,rgba(212,175,55,0.28)_0%,rgba(212,175,55,0)_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
