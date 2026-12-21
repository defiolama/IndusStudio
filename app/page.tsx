import { Hero } from '@/components/marketing/hero'
import { Features } from '@/components/marketing/features'
import { HowItWorks } from '@/components/marketing/how-it-works'
import { Templates } from '@/components/marketing/templates'
import { Pricing } from '@/components/marketing/pricing'
import { FAQ } from '@/components/marketing/faq'
import { CTA } from '@/components/marketing/cta'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'

export default function HomePage() {
  return (
    <div className="studio-landing flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-1">
        <Hero />
        <div id="features"><Features /></div>
        <div id="how-it-works"><HowItWorks /></div>
        <div id="templates"><Templates /></div>
        <div id="pricing"><Pricing /></div>
        <div id="faq"><FAQ /></div>
        <CTA />
      </main>
      
      <Footer />
    </div>
  )
}
