import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { PropertiesShowcase } from "@/components/properties-showcase"
import { PricingSection } from "@/components/pricing-section"
import { Footer } from "@/components/footer"
import { Toaster } from "@/components/ui/toaster"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <FeaturesSection />
      <PropertiesShowcase />
      <div id="tarifs">
        <PricingSection />
      </div>
      <Footer />
      <Toaster />
    </main>
  )
}
