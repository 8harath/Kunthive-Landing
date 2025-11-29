import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ArrowLeft, ExternalLink, Github } from "lucide-react"

export const metadata: Metadata = {
  title: "Project | Kunthive",
  description: "Project details and case study",
}

const projectsData = {
  "ai-dashboard": {
    title: "AI Analytics Dashboard",
    description: "Real-time analytics platform powered by machine learning insights",
    image: "/placeholder.svg?key=zc4el",
    tags: ["React", "Next.js", "TensorFlow", "PostgreSQL"],
    overview:
      "Built a comprehensive analytics dashboard that uses machine learning to provide actionable insights. The platform processes millions of data points daily and surfaces anomalies and trends in real-time.",
    features: [
      "Real-time data visualization with 50+ chart types",
      "ML-powered anomaly detection",
      "Custom alert system with smart scheduling",
      "Collaborative annotations and insights",
      "Export to multiple formats",
    ],
    technicalDetails:
      "Frontend: React with Redux for state management, D3.js for advanced visualizations. Backend: Node.js with Express, PostgreSQL for data storage, Python microservices for ML pipelines. Deployed on AWS with auto-scaling.",
    liveUrl: "#",
    githubUrl: "#",
  },
  "content-generator": {
    title: "Content Generation Tool",
    description: "AI-powered writing assistant for content creators",
    image: "/writing-tool.jpg",
    tags: ["Next.js", "OpenAI API", "Tailwind CSS", "TypeScript"],
    overview: "A writing assistant that helps content creators generate, edit, and optimize their content using AI.",
    features: [
      "AI-powered content generation",
      "Multi-language support",
      "Tone and style customization",
      "SEO optimization suggestions",
      "Plagiarism detection",
    ],
    technicalDetails:
      "Built with Next.js App Router, TypeScript for type safety. Integrated OpenAI API for content generation. Tailwind CSS for responsive design.",
    liveUrl: "#",
    githubUrl: "#",
  },
  "finance-app": {
    title: "Personal Finance Manager",
    description: "Track expenses and investments with intelligent insights",
    image: "/finance-app.jpg",
    tags: ["React", "Node.js", "MongoDB", "Chart.js"],
    overview:
      "A personal finance application that helps users track expenses, manage investments, and get intelligent financial insights.",
    features: [
      "Expense tracking with categories",
      "Investment portfolio management",
      "Budget planning and forecasting",
      "Financial goal setting",
      "Monthly reports and analytics",
    ],
    technicalDetails: "React frontend with Chart.js visualizations, Node.js backend, MongoDB for data persistence.",
    liveUrl: "#",
    githubUrl: "#",
  },
  "collaboration-platform": {
    title: "Team Collaboration Platform",
    description: "Real-time collaboration tool for distributed teams",
    image: "/collaboration-tool.png",
    tags: ["Next.js", "WebSocket", "PostgreSQL", "Redis"],
    overview: "A platform that enables seamless real-time collaboration for distributed teams.",
    features: [
      "Real-time document collaboration",
      "Instant messaging",
      "Video conference integration",
      "Project management tools",
      "Time zone awareness",
    ],
    technicalDetails: "WebSocket for real-time updates, Redis for caching, PostgreSQL for persistence.",
    liveUrl: "#",
    githubUrl: "#",
  },
  "design-system": {
    title: "Component Library",
    description: "Comprehensive design system and component library",
    image: "/design-system-abstract.png",
    tags: ["React", "Storybook", "TypeScript", "CSS-in-JS"],
    overview: "A comprehensive design system with 50+ reusable components for building consistent UIs.",
    features: [
      "50+ documented components",
      "Accessibility built-in",
      "Dark mode support",
      "TypeScript types",
      "Storybook integration",
    ],
    technicalDetails: "Built with React and CSS-in-JS, Storybook for documentation and testing.",
    liveUrl: "#",
    githubUrl: "#",
  },
  "mobile-app": {
    title: "Mobile Fitness App",
    description: "Cross-platform fitness tracking and workout planning",
    image: "/fitness-app-interface.png",
    tags: ["React Native", "Node.js", "Firebase", "Stripe"],
    overview:
      "A cross-platform fitness app that tracks workouts, provides personalized recommendations, and integrates with wearables.",
    features: [
      "Workout tracking and logging",
      "Personalized workout plans",
      "Wearable integration",
      "Social challenges",
      "In-app purchases with Stripe",
    ],
    technicalDetails: "React Native for iOS and Android, Firebase for real-time database, Stripe for payments.",
    liveUrl: "#",
    githubUrl: "#",
  },
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projectsData[params.slug as keyof typeof projectsData]

  if (!project) {
    return (
      <>
        <Header />
        <main className="min-h-screen pt-24 px-6">
          <div className="max-w-4xl mx-auto">
            <p className="text-white text-center">Project not found</p>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="min-h-screen pt-24">
        {/* Back Button */}
        <section className="py-8 px-6">
          <div className="max-w-4xl mx-auto">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-cream-accent hover:text-cream-light transition-colors"
            >
              <ArrowLeft size={20} />
              Back to Work
            </Link>
          </div>
        </section>

        {/* Hero Section */}
        <section className="py-12 px-6 bg-gradient-to-b from-blue-primary to-blue-dark/50">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">{project.title}</h1>
            <p className="text-xl text-white/80 mb-8">{project.description}</p>
            <div className="flex flex-wrap gap-3">
              {project.tags.map((tag, idx) => (
                <span key={idx} className="px-3 py-2 bg-cream-accent/20 text-cream-accent rounded-lg">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Project Image */}
        <section className="py-12 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="glass rounded-2xl overflow-hidden">
              <img src={project.image || "/placeholder.svg"} alt={project.title} className="w-full h-auto" />
            </div>
          </div>
        </section>

        {/* Overview */}
        <section className="py-12 px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-6">Overview</h2>
            <div className="glass-card">
              <p className="text-white/80 text-lg leading-relaxed">{project.overview}</p>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-12 px-6 bg-gradient-to-b from-blue-primary to-blue-dark/50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-8">Key Features</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {project.features.map((feature, idx) => (
                <div key={idx} className="glass-card">
                  <p className="text-white/80">{feature}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technical Details */}
        <section className="py-12 px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-6">Technical Details</h2>
            <div className="glass-card">
              <p className="text-white/80 text-lg leading-relaxed">{project.technicalDetails}</p>
            </div>
          </div>
        </section>

        {/* Links */}
        <section className="py-12 px-6 bg-gradient-to-b from-blue-primary to-blue-dark/50">
          <div className="max-w-4xl mx-auto">
            <div className="flex gap-4 flex-wrap">
              <a
                href={project.liveUrl}
                className="inline-flex items-center gap-2 px-6 py-3 bg-cream-accent text-blue-dark font-semibold rounded-lg hover:bg-cream-light transition-colors"
              >
                <ExternalLink size={20} />
                View Live
              </a>
              <a
                href={project.githubUrl}
                className="inline-flex items-center gap-2 px-6 py-3 glass text-cream-accent hover:bg-white/15 transition-colors"
              >
                <Github size={20} />
                View Code
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
