'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const terriorFeatures = [
  {
    title: 'Akhal Region',
    description: 'Our vineyards are nestled in the legendary Akhal region, where the ancient Silk Road once passed. The unique microclimate creates wines of exceptional character.',
    icon: '🏔️',
  },
  {
    title: 'Kopetdag Mountains',
    description: 'The majestic Kopetdag range provides natural protection and altitude-driven temperature variations, essential for developing complex wine profiles.',
    icon: '⛰️',
  },
  {
    title: 'Karakum Influence',
    description: 'The nearby Karakum desert brings warm days and cool nights, concentrating sugars and preserving acidity in our indigenous grape varieties.',
    icon: '🌅',
  },
  {
    title: 'Italian Excellence',
    description: 'State-of-the-art Italian winemaking equipment ensures that our traditional grapes are transformed into wines meeting international standards.',
    icon: '🍷',
  },
]

const AnimatedText = ({ text, className }: { text: string; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const words = text.split(' ')

  return (
    <div ref={ref} className={className}>
      {words.map((word, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{
            duration: 0.5,
            delay: index * 0.05,
            ease: [0.25, 0.1, 0.25, 1],
          }}
          className="inline-block mr-[0.3em]"
        >
          {word}
        </motion.span>
      ))}
    </div>
  )
}

export function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-32 lg:py-40 bg-graphite overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF37' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-20 lg:mb-28">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="inline-block text-gold text-xs tracking-[0.4em] uppercase mb-6"
          >
            Our Terroir
          </motion.span>
          
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-cream mb-8 leading-tight">
            <AnimatedText text="Where Ancient Land Meets Modern Craft" />
          </h2>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="w-24 h-px bg-gold mx-auto mb-8"
          />

          <AnimatedText
            text="Turkmenistan's winemaking heritage stretches back millennia. At PARAHAT WINERY, we honor this legacy while embracing innovation, creating wines that tell the story of our extraordinary land."
            className="text-cream/70 text-base md:text-lg leading-relaxed max-w-2xl mx-auto"
          />
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {terriorFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.15 }}
              className="group relative p-8 lg:p-10 border border-gold/20 hover:border-gold/50 transition-all duration-500 bg-graphite-light/50"
            >
              {/* Corner Accent */}
              <div className="absolute top-0 right-0 w-12 h-12 border-t border-r border-gold/40 transition-all duration-500 group-hover:w-16 group-hover:h-16" />
              
              <div className="relative z-10">
                <span className="text-3xl mb-6 block">{feature.icon}</span>
                <h3 className="font-serif text-2xl text-cream mb-4 group-hover:text-gold transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-cream/60 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quote Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 1 }}
          className="mt-24 lg:mt-32 max-w-3xl mx-auto text-center"
        >
          <div className="relative">
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 font-serif text-6xl text-gold/30">"</span>
            <blockquote className="font-serif text-2xl md:text-3xl text-cream/90 italic leading-relaxed">
              Every bottle of PARAHAT wine carries within it the spirit of Turkmenistan — 
              the warmth of its sun, the strength of its mountains, and the pride of its people.
            </blockquote>
            <span className="absolute -bottom-4 right-1/4 font-serif text-6xl text-gold/30">"</span>
          </div>
          <div className="mt-10">
            <div className="w-16 h-px bg-gold mx-auto mb-4" />
            <p className="text-gold text-sm tracking-widest uppercase">Master Winemaker</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
