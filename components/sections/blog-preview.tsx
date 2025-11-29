"use client"

import Link from "next/link"
import { ScrollReveal } from "@/components/animations/scroll-reveal"
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container"
import { ArrowRight, Calendar } from "lucide-react"

const posts = [
  {
    id: 1,
    slug: "ai-creative-partner",
    title: "Why I Use AI as a Creative Partner, Not a Replacement",
    excerpt: "Exploring how AI augments creativity and why the human element remains irreplaceable in product design.",
    date: "November 15, 2024",
    readTime: "5 min read",
    category: "AI & Design",
  },
  {
    id: 2,
    slug: "building-for-humans",
    title: "Building for Humans: Lessons from 20 Projects",
    excerpt: "Key principles and patterns I've discovered that consistently lead to better user experiences.",
    date: "November 8, 2024",
    readTime: "8 min read",
    category: "Product Design",
  },
  {
    id: 3,
    slug: "tech-stack-choices",
    title: "The Stack I Use and Why It Works for Me",
    excerpt: "A deep dive into the technologies, tools, and workflows that power my development process.",
    date: "October 28, 2024",
    readTime: "6 min read",
    category: "Development",
  },
]

export function BlogPreview() {
  return (
    <section className="py-24 border-t border-white/10 bg-gradient-to-b from-blue-light/20 to-blue-primary">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <div className="mb-16">
            <p className="text-cream-accent text-sm font-medium uppercase tracking-wider mb-4">Blog</p>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-white text-balance">Thoughts & Writing</h2>
          </div>
        </ScrollReveal>

        <StaggerContainer staggerDelay={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {posts.map((post) => (
              <StaggerItem key={post.id}>
                <Link href={`/blog/${post.slug}`}>
                  <div className="glass-card h-full flex flex-col group cursor-pointer">
                    <div className="mb-4">
                      <span className="text-xs px-2.5 py-1 bg-cream-accent/20 text-cream-light rounded-lg inline-block">
                        {post.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-poppins font-semibold text-white mb-3 group-hover:text-cream-accent transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-white/70 text-sm mb-4 flex-grow">{post.excerpt}</p>
                    <div className="border-t border-white/10 pt-4 space-y-2">
                      <div className="flex items-center gap-2 text-xs text-white/60">
                        <Calendar size={14} />
                        {post.date}
                      </div>
                      <p className="text-xs text-white/60">{post.readTime}</p>
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </div>
        </StaggerContainer>

        <ScrollReveal>
          <div className="text-center">
            <Link href="/blog">
              <button className="inline-flex gap-2 px-8 py-3 bg-cream-accent hover:bg-cream-light text-blue-primary font-semibold rounded-2xl transition-colors">
                Read All Articles
                <ArrowRight size={20} />
              </button>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
