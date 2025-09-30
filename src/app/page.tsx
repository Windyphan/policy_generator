import Header from '@/components/Header'
import Hero from '@/components/Hero'
import HowItWorks from '@/components/HowItWorks'
import Features from '@/components/Features'
import Generator from '@/components/Generator'
import PricingSnippet from '@/components/PricingSnippet'
import FAQ from '@/components/FAQ'
import Footer from '@/components/Footer'
import CookieConsent from '@/components/CookieConsent'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <Features />
        <Generator />
        <PricingSnippet />
        <FAQ />
      </main>
      <Footer />
      <CookieConsent />
    </div>
  )
}
