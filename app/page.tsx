import HeroSection from "@/components/hero-section"
import { WhyHireLoop } from "@/components/why-hireloop"
import { HowItWorks } from "@/components/how-it-works"
import { TrustedBy } from "@/components/trusted-by"
import { Reviews } from "@/components/reviews"
import { Faq } from "@/components/faq"
import { CtaSection } from "@/components/cta-section"

export default function Page() {
  return (
    <main className="w-full">
      <HeroSection />
      <WhyHireLoop />
      <HowItWorks />
      <TrustedBy />
      <Reviews />
      <Faq />
      <CtaSection />
    </main>
  )
}
