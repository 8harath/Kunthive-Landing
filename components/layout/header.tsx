"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { usePathname } from "next/navigation"

const navigation = [
  { name: "About", href: "/about" },
  { name: "Work", href: "/work" },
  { name: "Process", href: "/process" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
]

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const isActive = (href: string) => pathname === href

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-blue-dark/90 backdrop-blur-md border-b border-white/10" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-gradient-to-br from-cream-accent to-cream-light rounded-xl flex items-center justify-center">
            <span className="text-blue-primary font-bold text-sm">K</span>
          </div>
          <span className="font-semibold text-white hidden sm:inline font-poppins">Kunthive</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-3">
          {navigation.map((item) => {
            const active = isActive(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2 rounded-xl transition-all duration-300 text-sm font-medium relative group ${
                  active
                    ? "bg-white/20 text-cream-accent border border-white/30 backdrop-blur-md"
                    : "text-white/70 hover:text-white hover:bg-white/10 hover:border hover:border-white/20 border border-transparent backdrop-blur-sm"
                }`}
              >
                {item.name}
                {!active && (
                  <span className="absolute bottom-1 left-4 h-0.5 w-0 bg-cream-accent rounded-full transition-all duration-300 group-hover:w-[calc(100%-32px)]" />
                )}
              </Link>
            )
          })}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-white hover:bg-white/10 rounded-xl transition-colors border border-transparent hover:border-white/20"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-blue-dark/95 backdrop-blur-md border-b border-white/10">
          <div className="px-6 py-4 space-y-2">
            {navigation.map((item) => {
              const active = isActive(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block px-4 py-3 rounded-xl transition-all duration-300 ${
                    active
                      ? "bg-white/20 text-cream-accent border border-white/30"
                      : "text-white hover:text-cream-accent hover:bg-white/10 border border-transparent"
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.name}
                </Link>
              )
            })}
          </div>
        </div>
      )}
    </header>
  )
}
