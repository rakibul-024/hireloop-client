import HeroSection from "@/components/hero-section"
import { WhyHireLoop } from "@/components/why-hireloop"
import { HowItWorks } from "@/components/how-it-works"

export default function Page() {
  return (
    <main className="w-full">
      <HeroSection />
      <WhyHireLoop />
      <HowItWorks />
    </main>
  )
}
