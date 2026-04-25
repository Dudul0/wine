'use client'

import { motion } from 'framer-motion'
import type { Wine } from '@/types/wine'

interface SpecsGridProps {
  wine: Wine
}

const specItems = [
  { key: 'alc_vol', label: 'Alcohol', icon: '🍷' },
  { key: 'sugar_content', label: 'Sugar', icon: '🍬' },
  { key: 'temp_service', label: 'Serving Temp', icon: '🌡️' },
  { key: 'calories', label: 'Calories', icon: '⚡' },
]

export function SpecsGrid({ wine }: SpecsGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4">
      {specItems.map((item, index) => (
        <motion.div
          key={item.key}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
          className="p-4 border border-gold/20 bg-graphite-light/30 hover:border-gold/40 transition-colors"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg">{item.icon}</span>
            <span className="text-[10px] tracking-widest uppercase text-gold/70">
              {item.label}
            </span>
          </div>
          <p className="font-serif text-lg text-cream">
            {wine[item.key as keyof Wine] as string}
          </p>
        </motion.div>
      ))}

      {/* Volumes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        className="col-span-2 p-4 border border-gold/20 bg-graphite-light/30"
      >
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg">📦</span>
          <span className="text-[10px] tracking-widest uppercase text-gold/70">
            Available Volumes
          </span>
        </div>
        <div className="flex gap-3">
          {wine.volumes.map((vol) => (
            <span
              key={vol}
              className="px-4 py-2 border border-gold/30 text-cream text-sm tracking-wide hover:bg-gold/10 transition-colors cursor-default"
            >
              {vol}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Tasting Notes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.5 }}
        className="col-span-2 p-6 border border-gold/20 bg-graphite-light/30 space-y-4"
      >
        <h4 className="text-[10px] tracking-widest uppercase text-gold mb-4">
          Tasting Notes
        </h4>
        
        <div className="space-y-4">
          <div>
            <span className="text-xs text-cream/50 uppercase tracking-wider">Aroma</span>
            <p className="text-cream/80 text-sm mt-1 leading-relaxed">
              {wine.tasting_notes.aroma}
            </p>
          </div>
          
          <div>
            <span className="text-xs text-cream/50 uppercase tracking-wider">Palate</span>
            <p className="text-cream/80 text-sm mt-1 leading-relaxed">
              {wine.tasting_notes.palate}
            </p>
          </div>
          
          <div>
            <span className="text-xs text-cream/50 uppercase tracking-wider">Food Pairing</span>
            <p className="text-cream/80 text-sm mt-1 leading-relaxed">
              {wine.tasting_notes.pairing}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
