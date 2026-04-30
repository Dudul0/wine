'use client'

import { useLayoutEffect, useRef } from 'react'
import Link from 'next/link'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const navLinks = [
  { href: '#top', label: 'Home' },
  { href: '#about', label: 'Terroir' },
  { href: '#portfolio', label: 'Collection' },
  { href: '#contact', label: 'Contact' },
]

export function Header() {
  const headerRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (!headerRef.current) return

    const ctx = gsap.context(() => {
      const header = headerRef.current
      const magneticItems = gsap.utils.toArray<HTMLElement>('[data-magnetic-link]')
      const cleanups: Array<() => void> = []

      gsap.fromTo(header, { yPercent: -100 }, { yPercent: 0, duration: 0.9, ease: 'power3.out' })

      ScrollTrigger.create({
        start: 10,
        end: 99999,
        onUpdate: (self) => {
          gsap.to(header, {
            backgroundColor: self.scroll() > 24 ? 'rgba(8, 10, 14, 0.78)' : 'rgba(8, 10, 14, 0.12)',
            borderColor: self.scroll() > 24 ? 'rgba(212, 175, 55, 0.25)' : 'rgba(212, 175, 55, 0.06)',
            backdropFilter: self.scroll() > 24 ? 'blur(14px)' : 'blur(4px)',
            duration: 0.25,
            ease: 'power2.out',
          })
        },
      })

      magneticItems.forEach((item) => {
        const xTo = gsap.quickTo(item, 'x', { duration: 0.35, ease: 'power3.out' })
        const yTo = gsap.quickTo(item, 'y', { duration: 0.35, ease: 'power3.out' })

        const onMove = (event: PointerEvent) => {
          const rect = item.getBoundingClientRect()
          const x = (event.clientX - rect.left) / rect.width - 0.5
          const y = (event.clientY - rect.top) / rect.height - 0.5
          xTo(x * 10)
          yTo(y * 8)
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
    }, headerRef)

    return () => ctx.revert()
  }, [])

  return (
    <header
      ref={headerRef}
      className="fixed left-0 top-0 z-50 w-full border-b border-gold/10 bg-[rgba(8,10,14,0.12)] px-5 py-4 text-cream md:px-10"
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
        <Link href="#top" className="group flex flex-col">
          <span className="font-serif text-2xl tracking-[0.2em] text-cream">PARAHAT</span>
          <span className="text-[10px] uppercase tracking-[0.34em] text-gold/85">Winery</span>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              data-magnetic-link
              className="rounded-full border border-gold/20 px-4 py-2 text-[10px] uppercase tracking-[0.26em] text-cream/75 transition-all duration-300 hover:border-gold/60 hover:text-cream"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
