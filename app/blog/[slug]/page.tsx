import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ArrowLeft, Calendar, Clock } from "lucide-react"

export const metadata: Metadata = {
  title: "Blog Post | Kunthive",
  description: "Read the latest thoughts on technology and creativity",
}

const postsData = {
  "ai-creative-partner": {
    title: "Why I Use AI as a Creative Partner, Not a Replacement",
    date: "2024-01-15",
    readTime: "8 min read",
    category: "AI & Creativity",
    image: "/ai-creativity.jpg",
    content: `
      <p>AI isn't here to replace human creativity—it's here to amplify it. As someone who uses AI daily in my work, I've come to understand that the distinction between "AI as tool" and "AI as replacement" is crucial.</p>
      
      <h2>The Creative Partnership</h2>
      <p>When I approach a new project, I think of AI as a thinking partner. It doesn't make the creative decisions—I do. But it helps me explore possibilities faster, question assumptions, and build on ideas more efficiently.</p>
      
      <h2>Where AI Excels</h2>
      <p>AI is phenomenal at:</p>
      <ul>
        <li>Generating variations and exploring design spaces</li>
        <li>Handling routine, repetitive tasks</li>
        <li>Providing suggestions based on patterns</li>
        <li>Accelerating prototyping and iteration</li>
      </ul>
      
      <h2>Where Humans Excel</h2>
      <p>Humans are unmatched at:</p>
      <ul>
        <li>Understanding context and nuance</li>
        <li>Making ethical decisions</li>
        <li>Empathizing with users</li>
        <li>Defining what matters</li>
      </ul>
      
      <p>The future isn't AI vs. Humans. It's humans with AI.</p>
    `,
  },
  "building-for-humans": {
    title: "Building for Humans: Lessons from 20 Projects",
    date: "2024-01-08",
    readTime: "12 min read",
    category: "Product Design",
    image: "/human-centered-design.png",
    content: `
      <p>After building 20+ projects over the years, I've noticed a pattern: the projects that felt best to build and that users loved most had one thing in common—they were designed with real humans at the center.</p>
      
      <h2>Lesson 1: Talk to Your Users</h2>
      <p>This sounds obvious, but I can't stress how often it's skipped. Before building, spend time understanding who you're building for.</p>
      
      <h2>Lesson 2: Simplicity is Underrated</h2>
      <p>The most impressive projects I've built aren't the most complex. They're the ones that make hard things feel simple.</p>
      
      <h2>Lesson 3: Design for the Entire Journey</h2>
      <p>Great products don't just solve a problem—they create a complete experience from onboarding to mastery.</p>
      
      <p>Building for humans means being patient, empathetic, and always remembering: you're solving for real people with real needs.</p>
    `,
  },
  "tech-stack-choices": {
    title: "The Stack I Use and Why It Works for Me",
    date: "2024-01-01",
    readTime: "10 min read",
    category: "Technology",
    image: "/tech-stack-diagram.png",
    content: `
      <p>Choosing a tech stack is one of the most consequential decisions in building a product. After years of experimentation, I've settled on a stack that aligns with my philosophy.</p>
      
      <h2>Frontend: React & Next.js</h2>
      <p>React's component model makes it easy to build UI systematically. Next.js adds server-side rendering, static generation, and API routes—everything needed for modern web apps.</p>
      
      <h2>Styling: Tailwind CSS</h2>
      <p>Tailwind lets me build beautiful UIs quickly without leaving HTML. The utility-first approach means less context switching.</p>
      
      <h2>Backend: Node.js</h2>
      <p>JavaScript everywhere means I can move between frontend and backend without context switching. Express keeps things simple and flexible.</p>
      
      <h2>Database: PostgreSQL</h2>
      <p>PostgreSQL is reliable, powerful, and has years of battle-testing behind it. When data matters, PostgreSQL is the right choice.</p>
      
      <p>The key isn't using the "best" tools—it's using tools that let you build thoughtfully and iterate quickly.</p>
    `,
  },
  "future-of-web": {
    title: "The Future of Web Development in an AI-Augmented World",
    date: "2023-12-25",
    readTime: "11 min read",
    category: "Future Tech",
    image: "/future-technology-cityscape.png",
    content: `
      <p>We're at an inflection point. AI is changing how we build software, and the implications are profound.</p>
      
      <h2>What's Changing</h2>
      <p>The tools are evolving faster than ever. Code generation, design automation, and AI-assisted debugging are becoming standard.</p>
      
      <h2>What's Not</h2>
      <p>What's not changing: the need for human judgment, creativity, and understanding of user needs.</p>
      
      <h2>The Real Opportunity</h2>
      <p>Web developers who learn to work with AI will be exponentially more productive. But this requires understanding both the capabilities and limitations of AI tools.</p>
      
      <p>The future isn't about replacing developers. It's about empowering them to build bigger, better things.</p>
    `,
  },
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = postsData[params.slug as keyof typeof postsData]

  if (!post) {
    return (
      <>
        <Header />
        <main className="min-h-screen pt-24 px-6">
          <div className="max-w-4xl mx-auto">
            <p className="text-white text-center">Post not found</p>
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
          <div className="max-w-3xl mx-auto">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-cream-accent hover:text-cream-light transition-colors"
            >
              <ArrowLeft size={20} />
              Back to Blog
            </Link>
          </div>
        </section>

        {/* Hero Section */}
        <section className="py-12 px-6 bg-gradient-to-b from-blue-primary to-blue-dark/50">
          <div className="max-w-3xl mx-auto">
            <div className="mb-4">
              <span className="text-xs px-3 py-1 bg-cream-accent/20 text-cream-accent rounded-full">
                {post.category}
              </span>
            </div>
            <h1 className="text-5xl md:text-5xl font-bold text-white mb-6">{post.title}</h1>
            <div className="flex items-center gap-6 text-white/70 text-sm">
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                {post.date}
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} />
                {post.readTime}
              </div>
            </div>
          </div>
        </section>

        {/* Featured Image */}
        <section className="py-12 px-6">
          <div className="max-w-3xl mx-auto">
            <div className="glass rounded-2xl overflow-hidden">
              <img src={post.image || "/placeholder.svg"} alt={post.title} className="w-full h-auto" />
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-12 px-6">
          <div className="max-w-3xl mx-auto">
            <div className="prose prose-invert max-w-none">
              <article
                className="text-white/80 space-y-6 leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: post.content
                    .replace(/<p>/g, '<p class="text-white/80">')
                    .replace(/<h2>/g, '<h2 class="text-2xl font-bold text-white mt-8 mb-4">')
                    .replace(/<ul>/g, '<ul class="list-disc list-inside space-y-2">')
                    .replace(/<li>/g, '<li class="text-white/80">'),
                }}
              />
            </div>
          </div>
        </section>

        {/* Author Bio */}
        <section className="py-12 px-6 bg-gradient-to-b from-blue-primary to-blue-dark/50">
          <div className="max-w-3xl mx-auto">
            <div className="glass-card">
              <h3 className="text-xl font-bold text-white mb-3">About the Author</h3>
              <p className="text-white/80">
                Bharath K is a digital product creator exploring the intersection of AI, design, and meaningful
                experiences. He writes about technology, creativity, and the future of work.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
