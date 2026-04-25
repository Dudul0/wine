'use client'

import { useRef, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { X } from 'lucide-react'
import type { Wine } from '@/types/wine'
import { SpecsGrid } from './SpecsGrid'

interface ProductDetailProps {
  wine: Wine | null
  onClose: () => void
}

export function ProductDetail({ wine, onClose }: ProductDetailProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const bottleY = useTransform(scrollYProgress, [0, 1], [0, -50])

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (wine) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [wine])

  return (
    <AnimatePresence>
      {wine && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="fixed inset-0 bg-graphite/95 backdrop-blur-sm" />

          {/* Modal Content */}
          <motion.div
            ref={containerRef}
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 w-full max-w-6xl mx-4 my-8 lg:my-16"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute -top-12 right-0 p-2 text-cream/60 hover:text-gold transition-colors group"
              aria-label="Close details"
            >
              <X size={24} className="group-hover:rotate-90 transition-transform duration-300" />
            </button>

            <div className="border border-gold/30 bg-graphite overflow-hidden">
              {/* Header */}
              <div className="p-6 lg:p-8 border-b border-gold/20 flex items-center justify-between">
                <div>
                  <span className="text-[10px] tracking-[0.3em] uppercase text-gold/60 mb-2 block">
                    {wine.brand} Collection
                  </span>
                  <h2 className="font-serif text-3xl lg:text-4xl text-cream">
                    {wine.name}
                  </h2>
                  <p className="text-cream/50 text-sm mt-1 tracking-wider uppercase">
                    {wine.type} {wine.color} Wine
                  </p>
                </div>
                <div className={`w-4 h-4 rounded-full ${
                  wine.color === 'Red' ? 'bg-wine-red' : 
                  wine.color === 'White' ? 'bg-wine-white' : 'bg-pink-400'
                }`} />
              </div>

              {/* Content */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                {/* Left: Specs */}
                <div className="p-6 lg:p-8 border-b lg:border-b-0 lg:border-r border-gold/20">
                  <h3 className="text-[10px] tracking-[0.3em] uppercase text-gold mb-6">
                    Technical Specifications
                  </h3>
                  <SpecsGrid wine={wine} />
                </div>

                {/* Right: Bottle & Description */}
                <div className="p-6 lg:p-8 flex flex-col">
                  {/* Bottle Visualization with Parallax */}
                  <motion.div
                    style={{ y: bottleY }}
                    className="flex-1 flex items-center justify-center py-8 lg:py-12"
                  >
                    <div className="relative">
                      {/* Glow Effect */}
                      <div className={`absolute inset-0 blur-3xl opacity-30 rounded-full ${
                        wine.color === 'Red' ? 'bg-wine-red' : 'bg-gold/30'
                      }`} />
                      
                      {/* Large Bottle SVG */}
                      <svg
                        width="140"
                        height="350"
                        viewBox="0 0 80 200"
                        className="relative z-10 drop-shadow-2xl"
                      >
                        <defs>
                          <linearGradient id={`detail-bottle-gradient-${wine.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor={wine.color === 'Red' ? '#8B3A42' : '#FBF3E0'} />
                            <stop offset="50%" stopColor={wine.color === 'Red' ? '#722F37' : '#F7E7CE'} />
                            <stop offset="100%" stopColor={wine.color === 'Red' ? '#4A0E17' : '#E5D4B5'} />
                          </linearGradient>
                          <linearGradient id={`detail-shine-${wine.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="rgba(255,255,255,0.05)" />
                            <stop offset="30%" stopColor="rgba(255,255,255,0.25)" />
                            <stop offset="70%" stopColor="rgba(255,255,255,0.1)" />
                            <stop offset="100%" stopColor="rgba(255,255,255,0.05)" />
                          </linearGradient>
                        </defs>
                        
                        {/* Foil Cap */}
                        <rect x="28" y="2" width="24" height="8" fill="#D4AF37" rx="2" />
                        
                        {/* Cork */}
                        <rect x="30" y="8" width="20" height="14" fill="#8B7355" rx="1" />
                        
                        {/* Neck */}
                        <path
                          d="M33 22 L33 48 Q33 53 28 58 L28 68 Q28 73 25 78 L25 198 Q25 200 27 200 L53 200 Q55 200 55 198 L55 78 Q55 73 52 68 L52 58 Q52 53 47 48 L47 22 Z"
                          fill={`url(#detail-bottle-gradient-${wine.id})`}
                        />
                        
                        {/* Glass Shine */}
                        <path
                          d="M34 48 L34 195 L44 195 L44 48 Z"
                          fill={`url(#detail-shine-${wine.id})`}
                        />
                        
                        {/* Neck Ring */}
                        <ellipse cx="40" cy="65" rx="13" ry="3" fill={wine.color === 'Red' ? '#5A2029' : '#D4C4A5'} opacity="0.5" />
                        
                        {/* Label */}
                        <rect x="26" y="95" width="28" height="60" fill="#FAFAF8" rx="2" />
                        <rect x="28" y="97" width="24" height="56" fill="none" stroke="#D4AF37" strokeWidth="0.8" rx="1" />
                        
                        {/* Label Content */}
                        <text x="40" y="112" textAnchor="middle" fontSize="4" fill="#1A1A1A" fontWeight="500" letterSpacing="0.1em">
                          PARAHAT
                        </text>
                        <line x1="32" y1="116" x2="48" y2="116" stroke="#D4AF37" strokeWidth="0.5" />
                        <text x="40" y="127" textAnchor="middle" fontSize="6" fill="#4A0E17" fontFamily="serif" fontStyle="italic">
                          {wine.name}
                        </text>
                        <text x="40" y="137" textAnchor="middle" fontSize="3.5" fill="#666" letterSpacing="0.05em">
                          {wine.type.toUpperCase()} {wine.color.toUpperCase()}
                        </text>
                        <text x="40" y="147" textAnchor="middle" fontSize="3" fill="#888">
                          {wine.alc_vol}
                        </text>
                        
                        {/* Bottom punt */}
                        <ellipse cx="40" cy="196" rx="12" ry="4" fill={wine.color === 'Red' ? '#3A1A1F' : '#C4B49F'} />
                      </svg>
                    </div>
                  </motion.div>

                  {/* Description */}
                  <div className="mt-auto">
                    <h3 className="text-[10px] tracking-[0.3em] uppercase text-gold mb-4">
                      About This Wine
                    </h3>
                    <p className="text-cream/70 text-sm leading-relaxed">
                      {wine.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer CTA */}
              <div className="p-6 lg:p-8 border-t border-gold/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-cream/50 text-sm text-center sm:text-left">
                  Interested in adding {wine.name} to your portfolio?
                </p>
                <motion.a
                  href="#contact"
                  onClick={onClose}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="gold-shimmer relative px-8 py-3 border border-gold text-gold text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:bg-gold hover:text-graphite"
                >
                  Request Export Conditions
                </motion.a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
