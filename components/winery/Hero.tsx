'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const titleWords = ['PARAHAT', 'WINERY']
const subtitleWords = ['The', 'Art', 'of', 'Turkmen', 'Winemaking']

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1])
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100])

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden"
    >
      {/* Background Image with Ken Burns Effect */}
      <motion.div
        style={{ scale }}
        className="absolute inset-0 z-0"
      >
        <div 
          className="absolute inset-0 animate-ken-burns bg-cover bg-center"
          style={{
            backgroundImage: `url('/images/hero-vineyard.jpg')`,
          }}
        />
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-graphite/70 via-graphite/50 to-graphite" />
        <div className="absolute inset-0 bg-gradient-to-r from-graphite/60 via-transparent to-graphite/60" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity, y }}
        className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6"
      >
        {/* Main Title */}
        <div className="overflow-hidden mb-4">
          <div className="flex flex-wrap justify-center gap-x-6">
            {titleWords.map((word, index) => (
              <motion.span
                key={word}
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 1,
                  delay: 0.5 + index * 0.2,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light tracking-wider text-cream"
              >
                {word}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Gold Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 1 }}
          className="w-32 md:w-48 h-px bg-gold mb-8"
        />

        {/* Subtitle */}
        <div className="overflow-hidden">
          <div className="flex flex-wrap justify-center gap-x-3">
            {subtitleWords.map((word, index) => (
              <motion.span
                key={`${word}-${index}`}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.8,
                  delay: 1.2 + index * 0.1,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                className="text-lg sm:text-xl md:text-2xl tracking-[0.2em] uppercase text-gold/90 font-light"
              >
                {word}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2 }}
          className="mt-10 max-w-2xl text-cream/70 text-sm md:text-base leading-relaxed tracking-wide"
        >
          From the sun-blessed slopes of the Kopetdag mountains to your table, 
          discover wines that embody centuries of tradition and modern excellence.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.3 }}
          className="mt-12 flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#portfolio"
            className="gold-shimmer relative px-10 py-4 bg-gold text-graphite text-xs tracking-[0.2em] uppercase font-medium transition-all duration-300 hover:bg-gold-light"
          >
            Explore Collection
          </a>
          <a
            href="#about"
            className="px-10 py-4 border border-gold/50 text-gold text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:border-gold hover:bg-gold/10"
          >
            Our Story
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2 text-gold/60"
          >
            <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
            <ChevronDown size={20} />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Decorative Corner Elements */}
      <div className="absolute top-8 left-8 w-16 h-16 border-l border-t border-gold/30" />
      <div className="absolute top-8 right-8 w-16 h-16 border-r border-t border-gold/30" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-l border-b border-gold/30" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r border-b border-gold/30" />
    </section>
  )
}
