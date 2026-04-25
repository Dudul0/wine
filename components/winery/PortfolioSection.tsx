'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import type { Wine, WineFilter } from '@/types/wine'
import { ProductCard } from './ProductCard'
import { ProductDetail } from './ProductDetail'

interface PortfolioSectionProps {
  wines: Wine[]
}

const filters: WineFilter[] = ['All', 'Red', 'White']

export function PortfolioSection({ wines }: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<WineFilter>('All')
  const [selectedWine, setSelectedWine] = useState<Wine | null>(null)
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  const filteredWines = activeFilter === 'All' 
    ? wines 
    : wines.filter(wine => wine.color === activeFilter)

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="relative py-32 lg:py-40 bg-[#1A1A1A]"
    >
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase mb-4 block"
          >
            Our Collection
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-serif text-5xl md:text-6xl text-[#F5F5F5] mb-8"
          >
            Wine Portfolio
          </motion.h2>
        </div>

        {/* Filters */}
        <div className="flex justify-center gap-4 mb-16">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 uppercase tracking-widest text-xs transition-all border ${
                activeFilter === filter 
                ? 'bg-[#D4AF37] border-[#D4AF37] text-black' 
                : 'border-[#D4AF37]/30 text-white/60 hover:border-[#D4AF37]'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredWines.map((wine, index) => (
            <ProductCard
              key={wine.id}
              wine={wine}
              index={index}
              onClick={setSelectedWine}
            />
          ))}
        </motion.div>
      </div>

      {/* ФИКС ОШИБКИ: Модалка рендерится ТОЛЬКО когда выбрано вино */}
      <AnimatePresence>
        {selectedWine && (
          <ProductDetail 
            wine={selectedWine} 
            onClose={() => setSelectedWine(null)} 
          />
        )}
      </AnimatePresence>
    </section>
  )
}