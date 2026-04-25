'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const footerLinks = {
  collection: [
    { label: 'DISSTRESSO', href: '#portfolio' },
    { label: 'ARGAMAK', href: '#portfolio' },
    { label: 'Limited Editions', href: '#portfolio' },
  ],
  company: [
    { label: 'Our Story', href: '#about' },
    { label: 'Terroir', href: '#about' },
    { label: 'Winemaking', href: '#about' },
  ],
  trade: [
    { label: 'Export Inquiry', href: '#contact' },
    { label: 'Distribution', href: '#contact' },
    { label: 'Press & Media', href: '#contact' },
  ],
}

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-graphite border-t border-gold/20">
      {/* Main Footer */}
      <div className="container mx-auto px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block mb-6">
              <div className="flex flex-col items-start">
                <span className="font-serif text-3xl font-semibold tracking-wider text-cream">
                  PARAHAT
                </span>
                <span className="text-[10px] tracking-[0.3em] text-gold uppercase">
                  Winery
                </span>
              </div>
            </Link>
            <p className="text-cream/50 text-sm leading-relaxed max-w-sm mb-8">
              Crafting exceptional wines from the heart of Turkmenistan since the foundations 
              of ancient winemaking traditions. Where the Silk Road once carried treasures, 
              we now share ours with the world.
            </p>
            
            {/* Certifications */}
            <div className="flex items-center gap-4">
              <div className="px-3 py-2 border border-gold/30 text-[10px] tracking-widest uppercase text-gold/70">
                ISO 22000
              </div>
              <div className="px-3 py-2 border border-gold/30 text-[10px] tracking-widest uppercase text-gold/70">
                HACCP
              </div>
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-8">
            {/* Collection */}
            <div>
              <h4 className="text-[10px] tracking-[0.3em] uppercase text-gold mb-6">
                Collection
              </h4>
              <ul className="space-y-3">
                {footerLinks.collection.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-cream/60 text-sm hover:text-gold transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-[10px] tracking-[0.3em] uppercase text-gold mb-6">
                Company
              </h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-cream/60 text-sm hover:text-gold transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Trade */}
            <div>
              <h4 className="text-[10px] tracking-[0.3em] uppercase text-gold mb-6">
                Trade
              </h4>
              <ul className="space-y-3">
                {footerLinks.trade.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-cream/60 text-sm hover:text-gold transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gold/10">
        <div className="container mx-auto px-6 lg:px-12 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-cream/40 text-xs tracking-wider">
              © {currentYear} PARAHAT WINERY. All rights reserved.
            </p>
            
            <div className="flex items-center gap-6">
              <Link
                href="#"
                className="text-cream/40 text-xs hover:text-gold transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="#"
                className="text-cream/40 text-xs hover:text-gold transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                href="#"
                className="text-cream/40 text-xs hover:text-gold transition-colors"
              >
                Cookie Settings
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Age Verification Notice */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-burgundy/20 border-t border-gold/10"
      >
        <div className="container mx-auto px-6 lg:px-12 py-4">
          <p className="text-center text-cream/50 text-xs">
            By accessing this site, you confirm that you are of legal drinking age in your country of residence.
            Please enjoy responsibly.
          </p>
        </div>
      </motion.div>

      {/* Decorative Element */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-t from-gold/20 to-transparent" />
    </footer>
  )
}
