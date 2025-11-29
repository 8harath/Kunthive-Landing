"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

export default function AboutClientPage() {
  const skills = [
    { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
    { category: "Backend", items: ["Node.js", "Express", "PostgreSQL", "MongoDB"] },
    { category: "AI/ML", items: ["LLMs", "Prompt Engineering", "AI Integration", "Machine Learning"] },
    { category: "Tools", items: ["Figma", "Git", "Docker", "AWS"] },
  ]

  return (
    <>
      <Header />
      <main className="min-h-screen pt-24">
        {/* Hero Section */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="glass-card mb-12">
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">About Me</h1>
              <p className="text-xl text-white/80 leading-relaxed">
                I'm Bharath K, a digital product creator obsessed with building meaningful experiences. I see AI not as
                a replacement for creativity, but as a creative partner that amplifies human potential.
              </p>
            </div>
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="py-20 px-6 bg-gradient-to-b from-blue-primary to-blue-dark/50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-8">My Philosophy</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="glass-card">
                <h3 className="text-xl font-semibold text-cream-accent mb-4">Curiosity-Driven</h3>
                <p className="text-white/80">
                  I believe the best solutions come from deeply understanding problems. I ask questions first, code
                  second.
                </p>
              </div>
              <div className="glass-card">
                <h3 className="text-xl font-semibold text-cream-accent mb-4">Human-Centered</h3>
                <p className="text-white/80">
                  Technology should serve people, not the other way around. Every project is built with real humans in
                  mind.
                </p>
              </div>
              <div className="glass-card">
                <h3 className="text-xl font-semibold text-cream-accent mb-4">AI-Augmented</h3>
                <p className="text-white/80">
                  I leverage AI as a thinking partner. It helps me write better code, design faster, and explore
                  possibilities.
                </p>
              </div>
              <div className="glass-card">
                <h3 className="text-xl font-semibold text-cream-accent mb-4">Continuous Learning</h3>
                <p className="text-white/80">
                  The tech industry moves fast. I stay ahead through constant learning, experimentation, and sharing
                  knowledge.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-12">Skills & Technologies</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {skills.map((skillGroup, idx) => (
                <div key={idx} className="glass-card">
                  <h3 className="text-xl font-semibold text-cream-accent mb-4">{skillGroup.category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((item, i) => (
                      <span key={i} className="px-3 py-1 bg-cream-accent/20 text-cream-accent rounded-full text-sm">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interests Section */}
        <section className="py-20 px-6 bg-gradient-to-b from-blue-primary to-blue-dark/50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-8">Beyond Code</h2>
            <div className="glass-card">
              <p className="text-white/80 mb-4">
                Outside of work, I'm passionate about neuroscience, philosophy, and the future of human-AI
                collaboration. I enjoy writing about technology's impact on society and occasionally tinker with
                experimental projects.
              </p>
              <p className="text-white/80">
                When I'm not thinking about code, you'll find me exploring new ideas, reading research papers, or
                contributing to the open-source community.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
