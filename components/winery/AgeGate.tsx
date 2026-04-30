'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const STORAGE_KEY = 'parahat_age_verified'

export function AgeGate() {
  const [isVerified, setIsVerified] = useState<boolean | null>(null)
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    // Check localStorage on mount
    const verified = localStorage.getItem(STORAGE_KEY)
    setIsVerified(verified === 'true')
  }, [])

  const handleVerify = () => {
    setIsExiting(true)
    setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, 'true')
      setIsVerified(true)
    }, 800)
  }

  const handleDeny = () => {
    window.location.href = 'https://www.responsibility.org/'
  }

  // Don't render anything while checking localStorage
  if (isVerified === null) {
    return (
      <div className="fixed inset-0 z-[100] bg-graphite flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  // User is verified, don't show gate
  if (isVerified) {
    return null
  }

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-6"
        >
          {/* Background with blur */}
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('/images/hero-vineyard.jpg')` }}
          />
          <div className="absolute inset-0 bg-graphite/80 backdrop-blur-md" />

          {/* Content Card */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative z-10 w-full max-w-md"
          >
            {/* Glassmorphism Card */}
            <div className="relative bg-graphite/60 backdrop-blur-xl border border-gold/30 p-10 md:p-12">
              {/* Decorative corners */}
              <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-gold" />
              <div className="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-gold" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-gold" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-gold" />

              {/* Logo/Brand */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-center mb-8"
              >
                <div className="inline-block">
                  <span className="font-serif text-3xl md:text-4xl tracking-wider text-cream">
                    PARAHAT
                  </span>
                  <div className="w-full h-px bg-gold mt-2" />
                  <span className="text-[10px] tracking-[0.4em] text-gold/80 uppercase">
                    Winery
                  </span>
                </div>
              </motion.div>

              {/* Age Question */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-center mb-10"
              >
                <h2 className="font-serif text-xl md:text-2xl text-cream mb-4 leading-relaxed">
                  Welcome to Our Cellar
                </h2>
                <p className="text-cream/60 text-sm leading-relaxed mb-2">
                  To enter this website, you must be of legal drinking age in your country of residence.
                </p>
                <p className="text-gold/80 text-base font-serif">
                  Are you 18 years or older?
                </p>
              </motion.div>

              {/* Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <button
                  onClick={handleVerify}
                  className="gold-shimmer flex-1 px-8 py-4 bg-gold text-graphite text-xs tracking-[0.2em] uppercase font-medium transition-all duration-300 hover:bg-gold-light focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-graphite"
                >
                  Yes, I Am
                </button>
                <button
                  onClick={handleDeny}
                  className="flex-1 px-8 py-4 border border-gold/40 text-gold/80 text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:border-gold hover:text-gold focus:outline-none focus:ring-2 focus:ring-gold/50 focus:ring-offset-2 focus:ring-offset-graphite"
                >
                  No, I&apos;m Not
                </button>
              </motion.div>

              {/* Disclaimer */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="text-center text-cream/40 text-[10px] tracking-wide mt-8 leading-relaxed"
              >
                By entering this site, you agree to our Terms of Service 
                and confirm that you are of legal drinking age.
              </motion.p>
            </div>
          </motion.div>

          {/* Decorative Elements */}
          <div className="absolute top-1/4 left-10 w-px h-32 bg-gradient-to-b from-transparent via-gold/20 to-transparent hidden lg:block" />
          <div className="absolute top-1/4 right-10 w-px h-32 bg-gradient-to-b from-transparent via-gold/20 to-transparent hidden lg:block" />
        </motion.div>
      )}
    </AnimatePresence>
  )
}