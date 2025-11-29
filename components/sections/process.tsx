"use client"

import { ScrollReveal } from "@/components/animations/scroll-reveal"
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container"
import { Lightbulb, Pencil, Code, Sparkles } from "lucide-react"

const steps = [
  {
    icon: Lightbulb,
    title: "Discovery",
    description: "Understanding your goals, asking questions, exploring possibilities",
  },
  {
    icon: Pencil,
    title: "Design",
    description: "Creating thoughtful solutions with careful attention to detail",
  },
  {
    icon: Code,
    title: "Build",
    description: "Transforming designs into robust, performant applications",
  },
  {
    icon: Sparkles,
    title: "Refine",
    description: "Polish, optimize, and launch with confidence",
  },
]

export function ProcessSection() {
  return (
    <section className="py-24 border-t border-white/10 bg-gradient-to-b from-blue-primary to-blue-light/30">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <div className="mb-16">
            <p className="text-cream-accent text-sm font-medium uppercase tracking-wider mb-4">Process</p>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-white text-balance">
              How Ideas Become Reality
            </h2>
            <p className="text-white/80 text-lg mt-6 max-w-2xl">
              Every project is unique, but my approach stays consistent: understand deeply, build thoughtfully, and
              iterate until it's right.
            </p>
          </div>
        </ScrollReveal>

        <StaggerContainer staggerDelay={0.12}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <StaggerItem key={index}>
                  <div className="relative">
                    {index < steps.length - 1 && (
                      <div className="hidden lg:block absolute top-12 left-[calc(100%_+_12px)] w-6 h-0.5 bg-cream-accent/20" />
                    )}

                    <div className="glass-card h-full">
                      <div className="w-12 h-12 bg-cream-accent/20 rounded-xl flex items-center justify-center mb-4">
                        <Icon className="text-cream-accent" size={24} />
                      </div>
                      <h3 className="text-lg font-poppins font-semibold text-white mb-2">{step.title}</h3>
                      <p className="text-sm text-white/70 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </StaggerItem>
              )
            })}
          </div>
        </StaggerContainer>
      </div>
    </section>
  )
}
