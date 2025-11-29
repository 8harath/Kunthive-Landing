import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Blog | Kunthive",
  description: "Thoughts on building, learning, and creating with AI",
}

const posts = [
  {
    id: 1,
    slug: "ai-creative-partner",
    title: "Why I Use AI as a Creative Partner, Not a Replacement",
    excerpt:
      "AI isn't here to replace human creativity—it's here to amplify it. In this post, I explore how AI augments the creative process and why that distinction matters.",
    date: "2024-01-15",
    readTime: "8 min read",
    category: "AI & Creativity",
    image: "/ai-creativity.jpg",
  },
  {
    id: 2,
    slug: "building-for-humans",
    title: "Building for Humans: Lessons from 20 Projects",
    excerpt:
      "After building 20+ projects, I've learned that the best products aren't built for technology—they're built for people. Here are my top lessons.",
    date: "2024-01-08",
    readTime: "12 min read",
    category: "Product Design",
    image: "/human-centered-design.png",
  },
  {
    id: 3,
    slug: "tech-stack-choices",
    title: "The Stack I Use and Why It Works for Me",
    excerpt:
      "A deep dive into my technology choices: Next.js, React, TypeScript, and why these tools align with my philosophy of building thoughtfully.",
    date: "2024-01-01",
    readTime: "10 min read",
    category: "Technology",
    image: "/tech-stack-diagram.png",
  },
  {
    id: 4,
    slug: "future-of-web",
    title: "The Future of Web Development in an AI-Augmented World",
    excerpt:
      "What does web development look like when AI handles routine tasks? Exploring the opportunities and challenges ahead.",
    date: "2023-12-25",
    readTime: "11 min read",
    category: "Future Tech",
    image: "/future-technology-cityscape.png",
  },
]

export default function BlogPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-24">
        {/* Hero Section */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="glass-card mb-12">
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Blog</h1>
              <p className="text-xl text-white/80">Thoughts on building, learning, and creating with AI.</p>
            </div>
          </div>
        </section>

        {/* Posts Grid */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {posts.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`}>
                  <div className="glass-card group cursor-pointer">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="md:w-48 flex-shrink-0 overflow-hidden rounded-lg">
                        <img
                          src={post.image || "/placeholder.svg"}
                          alt={post.title}
                          className="w-full h-32 md:h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="flex-grow">
                        <div className="mb-2">
                          <span className="text-xs px-2 py-1 bg-cream-accent/20 text-cream-accent rounded">
                            {post.category}
                          </span>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cream-accent transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-white/70 mb-4 line-clamp-2">{post.excerpt}</p>
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-white/60">
                            {post.date} • {post.readTime}
                          </div>
                          <div className="flex items-center text-cream-accent group-hover:gap-2 gap-1 transition-all">
                            <span className="text-sm font-medium">Read More</span>
                            <ArrowRight size={16} />
                          </div>
                        </div>
                      </div>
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
