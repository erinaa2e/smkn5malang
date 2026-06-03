import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/hero-section"
import { JurusanSection } from "@/components/jurusan-section"
import { AboutSection } from "@/components/about-section"
import { CTASection } from "@/components/cta-section"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <JurusanSection />
      <AboutSection />
      <CTASection />
      <Footer />
    </main>
  )
}
