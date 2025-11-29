"use client"

import Link from "next/link"
import { ScrollReveal } from "@/components/animations/scroll-reveal"
import { ArrowRight } from "lucide-react"

export function ContactCTA() {
  return (
    <section className="py-24 border-t border-white/10 bg-gradient-to-b from-blue-primary via-blue-light/50 to-blue-dark/30">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <ScrollReveal>
          <p className="text-cream-accent text-sm font-medium uppercase tracking-wider mb-4">Next Steps</p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-white mb-6 text-balance">
            Have a Project in Mind?
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p className="text-white/80 text-lg leading-relaxed mb-12 max-w-2xl mx-auto">
            Let's build something meaningful together. Whether you have a fully formed idea or just a spark, I'm here to
            help bring it to life. Fill out the form below, and I'll get back to you within 24–48 hours.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <button className="group px-8 py-3 bg-cream-accent hover:bg-cream-light text-blue-primary font-semibold rounded-2xl transition-colors inline-flex gap-2">
                Get In Touch
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <Link href="/work">
              <button className="px-8 py-3 border-2 border-cream-light text-cream-light hover:bg-white/10 font-semibold rounded-2xl transition-colors">
                View My Work
              </button>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
