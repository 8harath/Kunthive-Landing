import type { Metadata } from "next"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { HeroSection } from "@/components/sections/hero"
import { FeaturedWorkSection } from "@/components/sections/featured-work"
import { ProcessSection } from "@/components/sections/process"
import { AboutTeaser } from "@/components/sections/about-teaser"
import { BlogPreview } from "@/components/sections/blog-preview"
import { ContactCTA } from "@/components/sections/contact-cta"

export const metadata: Metadata = {
  title: "Kunthive - Bharath K | Digital Product Creator",
  description:
    "Exploring the intersection of AI, design, and meaningful digital experiences. Building applications that add value to life.",
}

export default function Home() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <HeroSection />
        <FeaturedWorkSection />
        <ProcessSection />
        <AboutTeaser />
        <BlogPreview />
        <ContactCTA />
      </main>
      <Footer />
    </>
  )
}
