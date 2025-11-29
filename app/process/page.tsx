import type { Metadata } from "next"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { CheckCircle } from "lucide-react"

export const metadata: Metadata = {
  title: "Process | Kunthive",
  description: "How I approach projects and deliver results",
}

const steps = [
  {
    number: 1,
    title: "Discovery",
    description: "I start by asking questions and understanding your goals deeply.",
    details: [
      "Initial consultation and goal alignment",
      "Market and user research",
      "Competitive analysis",
      "Requirements documentation",
    ],
  },
  {
    number: 2,
    title: "Strategy & Planning",
    description: "Creating a roadmap that leads to your desired outcome.",
    details: [
      "Technology stack selection",
      "Architecture design",
      "Timeline and milestone planning",
      "Risk assessment",
    ],
  },
  {
    number: 3,
    title: "Design & Development",
    description: "Building with both aesthetics and functionality in mind.",
    details: [
      "UI/UX design and prototyping",
      "Agile development sprints",
      "Regular progress updates",
      "Iterative feedback integration",
    ],
  },
  {
    number: 4,
    title: "Testing & Refinement",
    description: "Ensuring everything works perfectly before launch.",
    details: ["Comprehensive QA testing", "Performance optimization", "Security audit", "Final polish and refinements"],
  },
  {
    number: 5,
    title: "Launch & Support",
    description: "Deploying your project and providing ongoing support.",
    details: [
      "Production deployment",
      "Monitoring and analytics setup",
      "Training and documentation",
      "Ongoing maintenance and support",
    ],
  },
]

export default function ProcessPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-24">
        {/* Hero Section */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="glass-card mb-12">
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">My Process</h1>
              <p className="text-xl text-white/80">
                Every project is unique, but my approach stays consistent: understand deeply, build thoughtfully, and
                iterate until it's right.
              </p>
            </div>
          </div>
        </section>

        {/* Process Steps */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {steps.map((step, idx) => (
                <div key={idx} className="glass-card group">
                  <div className="flex gap-6">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-16 w-16 rounded-full bg-cream-accent/20 group-hover:bg-cream-accent/30 transition-colors">
                        <span className="text-2xl font-bold text-cream-accent">{step.number}</span>
                      </div>
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-2xl font-bold text-white mb-2">{step.title}</h3>
                      <p className="text-white/80 mb-4">{step.description}</p>
                      <ul className="grid md:grid-cols-2 gap-2">
                        {step.details.map((detail, i) => (
                          <li key={i} className="flex items-start gap-2 text-white/70 text-sm">
                            <CheckCircle size={16} className="text-cream-accent flex-shrink-0 mt-0.5" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-6 bg-gradient-to-b from-blue-primary to-blue-dark/50">
          <div className="max-w-4xl mx-auto text-center">
            <div className="glass-card">
              <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Project?</h2>
              <p className="text-white/80 mb-8">Let's discuss your vision and how I can help bring it to life.</p>
              <a
                href="/contact"
                className="inline-flex px-8 py-3 bg-cream-accent text-blue-dark font-semibold rounded-lg hover:bg-cream-light transition-colors"
              >
                Get In Touch
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
