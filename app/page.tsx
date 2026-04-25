import { Header } from '@/components/winery/Header'
import { Hero } from '@/components/winery/Hero'
import { AboutSection } from '@/components/winery/AboutSection'
import { PortfolioSection } from '@/components/winery/PortfolioSection'
import { ContactSection } from '@/components/winery/ContactSection'
import { Footer } from '@/components/winery/Footer'
import { getWines } from '@/lib/wines'

export default function Home() {
  // Fetch wines data - can be swapped with async fetch('/api/wines') later
  const wines = getWines()

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <AboutSection />
      <PortfolioSection wines={wines} />
      <ContactSection />
      <Footer />
    </main>
  )
}
