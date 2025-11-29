"use client"

import Link from "next/link"
import { ScrollReveal } from "@/components/animations/scroll-reveal"
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container"
import { ArrowRight } from "lucide-react"

const projects = [
  {
    id: 1,
    slug: "ai-dashboard",
    title: "AI Analytics Dashboard",
    description: "Real-time analytics platform powered by machine learning insights",
    tags: ["React", "Next.js", "TensorFlow", "PostgreSQL"],
  },
  {
    id: 2,
    slug: "content-generator",
    title: "Content Generation Tool",
    description: "AI-powered writing assistant for content creators",
    tags: ["Next.js", "OpenAI API", "Tailwind CSS", "TypeScript"],
  },
  {
    id: 3,
    slug: "finance-app",
    title: "Personal Finance Manager",
    description: "Track expenses and investments with intelligent insights",
    tags: ["React", "Node.js", "MongoDB", "Chart.js"],
  },
  {
    id: 4,
    slug: "collaboration-platform",
    title: "Team Collaboration Platform",
    description: "Real-time collaboration tool for distributed teams",
    tags: ["Next.js", "WebSocket", "PostgreSQL", "Redis"],
  },
]

export function FeaturedWorkSection() {
  return (
    <section className="py-24 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <div className="mb-16">
            <p className="text-cream-accent text-sm font-medium uppercase tracking-wider mb-4">Selected Work</p>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-white text-balance">
              Projects Built with Care
            </h2>
          </div>
        </ScrollReveal>

        <StaggerContainer staggerDelay={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {projects.map((project) => (
              <StaggerItem key={project.id}>
                <Link href={`/work/${project.slug}`}>
                  <div className="glass-card h-full group cursor-pointer">
                    <div className="h-48 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl mb-4 flex items-center justify-center text-white/20">
                      <div className="text-4xl font-bold">📊</div>
                    </div>
                    <h3 className="text-xl font-poppins font-semibold text-white mb-2 group-hover:text-cream-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-white/70 mb-4 text-sm">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="text-xs px-2.5 py-1 bg-cream-accent/20 text-cream-light rounded-lg">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </div>
        </StaggerContainer>

        <ScrollReveal>
          <div className="text-center">
            <Link href="/work">
              <button className="inline-flex gap-2 px-8 py-3 bg-cream-accent hover:bg-cream-light text-blue-primary font-semibold rounded-2xl transition-colors">
                View All Projects
                <ArrowRight size={20} />
              </button>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
