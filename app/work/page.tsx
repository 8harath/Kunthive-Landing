import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Work | Kunthive",
  description: "Portfolio of projects built with care and creativity",
}

const projects = [
  {
    id: 1,
    slug: "ai-dashboard",
    title: "AI Analytics Dashboard",
    description: "Real-time analytics platform powered by machine learning insights",
    tags: ["React", "Next.js", "TensorFlow", "PostgreSQL"],
    image: "/placeholder.svg?key=mtctk",
  },
  {
    id: 2,
    slug: "content-generator",
    title: "Content Generation Tool",
    description: "AI-powered writing assistant for content creators",
    tags: ["Next.js", "OpenAI API", "Tailwind CSS", "TypeScript"],
    image: "/placeholder.svg?key=5dulg",
  },
  {
    id: 3,
    slug: "finance-app",
    title: "Personal Finance Manager",
    description: "Track expenses and investments with intelligent insights",
    tags: ["React", "Node.js", "MongoDB", "Chart.js"],
    image: "/placeholder.svg?key=t34n0",
  },
  {
    id: 4,
    slug: "collaboration-platform",
    title: "Team Collaboration Platform",
    description: "Real-time collaboration tool for distributed teams",
    tags: ["Next.js", "WebSocket", "PostgreSQL", "Redis"],
    image: "/placeholder.svg?key=hpl41",
  },
  {
    id: 5,
    slug: "design-system",
    title: "Component Library",
    description: "Comprehensive design system and component library",
    tags: ["React", "Storybook", "TypeScript", "CSS-in-JS"],
    image: "/placeholder.svg?key=83zvb",
  },
  {
    id: 6,
    slug: "mobile-app",
    title: "Mobile Fitness App",
    description: "Cross-platform fitness tracking and workout planning",
    tags: ["React Native", "Node.js", "Firebase", "Stripe"],
    image: "/placeholder.svg?key=rkbsx",
  },
]

export default function WorkPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-24">
        {/* Hero Section */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="glass-card mb-12">
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Work</h1>
              <p className="text-xl text-white/80">
                A collection of projects built with care, creativity, and a focus on user experience.
              </p>
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <Link key={project.id} href={`/work/${project.slug}`}>
                  <div className="glass-card group cursor-pointer h-full">
                    <div className="mb-4 overflow-hidden rounded-lg">
                      <img
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        className="w-full h-48 object-cover transition-opacity duration-300 group-hover:opacity-90"
                      />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-cream-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-white/70 text-sm mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag, idx) => (
                        <span key={idx} className="px-2 py-1 bg-cream-accent/20 text-cream-accent text-xs rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center text-cream-accent group-hover:gap-2 gap-1 transition-all">
                      <span className="text-sm font-medium">View Project</span>
                      <ArrowRight size={16} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
