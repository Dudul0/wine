'use client'

import { motion } from 'framer-motion'
import type { Wine } from '@/types/wine'

interface ProductCardProps {
  wine: Wine
  index: number
  onClick: (wine: Wine) => void
}

export function ProductCard({ wine, index, onClick }: ProductCardProps) {
  const getBottleColor = (color: string) => {
    switch (color) {
      case 'Red':
        return 'from-wine-red/80 to-burgundy'
      case 'White':
        return 'from-wine-white/80 to-cream/60'
      default:
        return 'from-pink-300/80 to-pink-500/60'
    }
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      onClick={() => onClick(wine)}
      className="group relative cursor-pointer"
    >
      {/* Card Container */}
      <div className="relative p-6 lg:p-8 border border-gold/20 hover:border-gold/50 bg-graphite-light/30 transition-all duration-500 overflow-hidden">
        {/* Corner Decorations */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-gold/40" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-gold/40" />

        {/* Brand Tag */}
        <div className="absolute top-4 right-4">
          <span className="text-[10px] tracking-[0.2em] uppercase text-gold/80 border border-gold/30 px-2 py-1">
            {wine.brand}
          </span>
        </div>

        {/* Bottle Illustration */}
        <div className="relative h-56 lg:h-64 mb-6 flex items-center justify-center">
          <motion.div
            whileHover={{ scale: 1.05, rotateY: 10 }}
            transition={{ duration: 0.4 }}
            className="relative"
          >
            {/* Bottle Shadow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-4 bg-black/30 rounded-full blur-md" />
            
            {/* Bottle SVG */}
            <svg
              width="80"
              height="200"
              viewBox="0 0 80 200"
              className="relative z-10"
            >
              {/* Bottle Body */}
              <defs>
                <linearGradient id={`bottle-gradient-${wine.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={wine.color === 'Red' ? '#722F37' : '#F7E7CE'} />
                  <stop offset="100%" stopColor={wine.color === 'Red' ? '#4A0E17' : '#E5D4B5'} />
                </linearGradient>
                <linearGradient id={`glass-shine-${wine.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(255,255,255,0.1)" />
                  <stop offset="50%" stopColor="rgba(255,255,255,0.3)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0.1)" />
                </linearGradient>
              </defs>
              
              {/* Cork/Cap */}
              <rect x="30" y="5" width="20" height="15" fill="#8B7355" rx="2" />
              
              {/* Neck */}
              <path
                d="M33 20 L33 50 Q33 55 28 60 L28 70 Q28 75 25 80 L25 200 L55 200 L55 80 Q55 75 52 70 L52 60 Q52 55 47 50 L47 20 Z"
                fill={`url(#bottle-gradient-${wine.id})`}
              />
              
              {/* Glass Shine */}
              <path
                d="M35 50 L35 190 L42 190 L42 50 Z"
                fill={`url(#glass-shine-${wine.id})`}
                opacity="0.4"
              />
              
              {/* Label Area */}
              <rect x="27" y="100" width="26" height="50" fill="#F5F5F0" rx="2" />
              <rect x="29" y="102" width="22" height="46" fill="none" stroke="#D4AF37" strokeWidth="0.5" rx="1" />
              
              {/* Label Text (simplified) */}
              <text x="40" y="118" textAnchor="middle" fontSize="5" fill="#1A1A1A" fontWeight="600">
                PARAHAT
              </text>
              <text x="40" y="130" textAnchor="middle" fontSize="7" fill="#4A0E17" fontFamily="serif">
                {wine.name}
              </text>
              <text x="40" y="140" textAnchor="middle" fontSize="4" fill="#666">
                {wine.type}
              </text>
            </svg>
          </motion.div>

          {/* Color Badge */}
          <div className="absolute bottom-2 right-2">
            <span className={`w-3 h-3 rounded-full block ${
              wine.color === 'Red' ? 'bg-wine-red' : 
              wine.color === 'White' ? 'bg-wine-white' : 'bg-pink-400'
            }`} />
          </div>
        </div>

        {/* Wine Info */}
        <div className="space-y-3">
          <div>
            <h3 className="font-serif text-xl lg:text-2xl text-cream group-hover:text-gold transition-colors duration-300">
              {wine.name}
            </h3>
            <p className="text-xs text-cream/50 tracking-widest uppercase mt-1">
              {wine.type} {wine.color}
            </p>
          </div>

          {/* Quick Specs */}
          <div className="flex items-center gap-4 text-xs text-cream/60">
            <span className="flex items-center gap-1">
              <span className="text-gold">ABV</span> {wine.alc_vol}
            </span>
            <span className="w-px h-3 bg-gold/30" />
            <span className="flex items-center gap-1">
              <span className="text-gold">Serve</span> {wine.temp_service}
            </span>
          </div>

          {/* Volumes */}
          <div className="flex gap-2 mt-3">
            {wine.volumes.map((vol) => (
              <span
                key={vol}
                className="text-[10px] tracking-wider text-cream/40 border border-cream/20 px-2 py-1"
              >
                {vol}
              </span>
            ))}
          </div>
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-burgundy/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

        {/* View Details Indicator */}
        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <span className="text-[10px] tracking-widest uppercase text-gold">
            View Details →
          </span>
        </div>
      </div>
    </motion.article>
  )
}
