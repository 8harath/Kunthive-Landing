import type React from "react"
import type { Metadata } from "next"
import { Inter, Source_Serif_4, Poppins, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })
const sourceSerif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif" })
const poppins = Poppins({ weight: ["400", "500", "600", "700"], subsets: ["latin"], variable: "--font-poppins" })
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" })

export const metadata: Metadata = {
  title: "Kunthive - Bharath K | Digital Product Creator",
  description:
    "Exploring the intersection of AI, design, and meaningful digital experiences. Building applications that add value to life.",
  keywords: ["portfolio", "product design", "development", "AI", "web applications"],
  authors: [{ name: "Bharath K" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kunthive.com",
    title: "Kunthive - Bharath K",
    description: "Digital product creator exploring AI and meaningful experiences",
    siteName: "Kunthive",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${sourceSerif.variable} ${poppins.variable} ${playfair.variable} font-sans antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  )
}
