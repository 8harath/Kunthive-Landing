"use client"

import Link from "next/link"
import { ScrollReveal } from "@/components/animations/scroll-reveal"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center pt-20 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-32 right-12 w-96 h-96 bg-cream-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-32 -left-48 w-96 h-96 bg-white/8 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-cream-light/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="max-w-2xl">
            <ScrollReveal delay={0}>
              <p className="text-cream-light text-lg mb-6 font-serif italic">Hello, I'm Bharath</p>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h1 className="text-6xl md:text-7xl font-playfair font-bold text-white mb-8 leading-tight text-balance">
                Building Meaningful Digital Experiences
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-xl text-white/90 leading-relaxed max-w-xl mb-8 font-serif">
                I'm the human behind Kunthive—an avid explorer who uses AI as a creative partner to build applications
                that add meaning to life and make work better.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/work" className="inline-flex">
                  <button className="px-6 py-3 bg-cream-accent text-blue-primary font-semibold rounded-2xl hover:bg-cream-light transition-colors flex items-center gap-2 group">
                    View My Work
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
                <Link href="/contact" className="inline-flex">
                  <button className="px-6 py-3 border-2 border-cream-light text-cream-light hover:bg-white/10 rounded-2xl transition-colors font-semibold">
                    Get In Touch
                  </button>
                </Link>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.2}>
            <div className="relative h-96 md:h-full min-h-96 rounded-3xl glass overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white/30">
                  <div className="text-6xl font-bold">K</div>
                  <p className="text-sm mt-4">Hero Image</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
