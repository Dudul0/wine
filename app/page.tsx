import { PortfolioSection } from '@/components/winery/PortfolioSection'
import { ContactSection } from '@/components/winery/ContactSection'
import { Footer } from '@/components/winery/Footer'
import { AgeGate } from '@/components/winery/AgeGate'
import { getWines } from '@/lib/wines'
import { AboutSection } from '@/components/winery/AboutSection'
import { Header } from '@/components/winery/Header'
import { Hero } from '@/components/winery/Hero'
import { WineShowcase } from '@/components/winery/WineShowcase'

export default function Home() {
  const wines = getWines()

  return (
    <>
      <AgeGate />
      <main className="min-h-screen bg-background">
        <Header />
        <Hero />
        <AboutSection />
        <WineShowcase/>
        <PortfolioSection wines={wines} />
        <ContactSection />
        <Footer />
      </main>
    </>
  )
}