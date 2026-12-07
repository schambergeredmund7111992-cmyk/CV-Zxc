import { FeaturedProjects } from "@/components/ai-projects"
import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FFFFFF]">
      <Navigation />
      <HeroSection />
      <FeaturedProjects />
    </main>
  )
}
