"use client"

import Link from "next/link"
import { ScrollReveal } from "@/components/animations/scroll-reveal"
import { ArrowRight } from "lucide-react"

export function AboutTeaser() {
  return (
    <section className="py-24 border-t border-white/10">
      <div className="max-w-4xl mx-auto px-6">
        <ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
            <div className="md:col-span-2">
              <p className="text-cream-accent text-sm font-medium uppercase tracking-wider mb-4">About Me</p>
              <h2 className="text-4xl font-playfair font-bold text-white mb-6">The Human Behind the Code</h2>
              <p className="text-white/80 text-lg leading-relaxed mb-6">
                I'm an AI-augmented developer passionate about crafting experiences that bridge the gap between
                beautiful design and robust engineering. My approach combines curiosity with pragmatism—asking the right
                questions before building the right solutions.
              </p>
              <p className="text-white/80 text-lg leading-relaxed mb-8">
                I'm deeply interested in the intersection of artificial intelligence, human psychology, and product
                design. Whether building dashboards, interactive experiences, or complete platforms, I bring a
                human-centered perspective to every project.
              </p>
              <Link href="/about">
                <button className="inline-flex gap-2 px-6 py-3 bg-cream-accent hover:bg-cream-light text-blue-primary font-semibold rounded-2xl transition-colors">
                  Learn More About Me
                  <ArrowRight size={20} />
                </button>
              </Link>
            </div>

            <div className="space-y-8">
              {[
                { number: "20+", label: "Projects Completed" },
                { number: "5+", label: "Years Building" },
                { number: "100%", label: "Client Satisfaction" },
              ].map((stat) => (
                <ScrollReveal key={stat.label}>
                  <div className="glass-card text-center">
                    <p className="text-3xl font-poppins font-bold text-cream-accent mb-2">{stat.number}</p>
                    <p className="text-sm text-white/70">{stat.label}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
