'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Send, MapPin, Mail, Phone } from 'lucide-react'

export function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-32 lg:py-40 bg-graphite"
    >
      {/* Background Image */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('/images/hero-vineyard.jpg')`,
          }}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/90 to-graphite" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-16 lg:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="inline-block text-gold text-xs tracking-[0.4em] uppercase mb-6"
          >
            Partner With Us
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-cream mb-6"
          >
            Request Export Conditions
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="w-24 h-px bg-gold mx-auto mb-6"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-cream/60 text-base md:text-lg max-w-xl mx-auto"
          >
            Interested in bringing Turkmenistan&apos;s finest wines to your market? 
            We&apos;d love to discuss partnership opportunities.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 max-w-6xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {isSubmitted ? (
              <div className="h-full flex items-center justify-center p-8 border border-gold/30">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full border border-gold flex items-center justify-center mx-auto mb-6">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', bounce: 0.5 }}
                    >
                      <Send className="w-6 h-6 text-gold" />
                    </motion.div>
                  </div>
                  <h3 className="font-serif text-2xl text-cream mb-3">
                    Thank You
                  </h3>
                  <p className="text-cream/60 text-sm">
                    Your inquiry has been received. Our export team will contact you within 48 hours.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-gold/70 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 bg-transparent border border-gold/30 text-cream text-sm focus:border-gold focus:outline-none transition-colors placeholder:text-cream/30"
                      placeholder="John Smith"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-gold/70 mb-2">
                      Company *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 bg-transparent border border-gold/30 text-cream text-sm focus:border-gold focus:outline-none transition-colors placeholder:text-cream/30"
                      placeholder="Wine Imports Ltd."
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-gold/70 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 bg-transparent border border-gold/30 text-cream text-sm focus:border-gold focus:outline-none transition-colors placeholder:text-cream/30"
                      placeholder="john@company.com"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-gold/70 mb-2">
                      Country *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 bg-transparent border border-gold/30 text-cream text-sm focus:border-gold focus:outline-none transition-colors placeholder:text-cream/30"
                      placeholder="United Kingdom"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] tracking-[0.2em] uppercase text-gold/70 mb-2">
                    Products of Interest
                  </label>
                  <select
                    className="w-full px-4 py-3 bg-graphite border border-gold/30 text-cream text-sm focus:border-gold focus:outline-none transition-colors"
                  >
                    <option value="">Select a collection</option>
                    <option value="disstresso">DISSTRESSO Collection</option>
                    <option value="argamak">ARGAMAK Collection</option>
                    <option value="both">Both Collections</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] tracking-[0.2em] uppercase text-gold/70 mb-2">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 bg-transparent border border-gold/30 text-cream text-sm focus:border-gold focus:outline-none transition-colors resize-none placeholder:text-cream/30"
                    placeholder="Tell us about your import requirements..."
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full gold-shimmer relative px-8 py-4 border border-gold text-gold text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:bg-gold hover:text-graphite disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={14} />
                      Submit Inquiry
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            {/* Info Cards */}
            <div className="space-y-4">
              <div className="p-6 border border-gold/20 bg-graphite-light/30 group hover:border-gold/40 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="p-3 border border-gold/30 text-gold">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg text-cream mb-1">Winery & Headquarters</h4>
                    <p className="text-cream/60 text-sm leading-relaxed">
                      Akhal Region, Kopetdag Foothills<br />
                      Turkmenistan, 744000
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 border border-gold/20 bg-graphite-light/30 group hover:border-gold/40 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="p-3 border border-gold/30 text-gold">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg text-cream mb-1">Export Inquiries</h4>
                    <p className="text-cream/60 text-sm">
                      export@parahatwinery.tm
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 border border-gold/20 bg-graphite-light/30 group hover:border-gold/40 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="p-3 border border-gold/30 text-gold">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg text-cream mb-1">International Sales</h4>
                    <p className="text-cream/60 text-sm">
                      +993 12 XXX XXXX
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="p-6 border border-gold/30 bg-burgundy/10">
              <h4 className="font-serif text-xl text-cream mb-4">
                Why Partner With PARAHAT?
              </h4>
              <ul className="space-y-3 text-cream/70 text-sm">
                <li className="flex items-start gap-3">
                  <span className="text-gold">✓</span>
                  Exclusive indigenous grape varieties unavailable elsewhere
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gold">✓</span>
                  Italian winemaking equipment ensuring consistent quality
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gold">✓</span>
                  Flexible MOQ for new market entry
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gold">✓</span>
                  Full export documentation and logistics support
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
