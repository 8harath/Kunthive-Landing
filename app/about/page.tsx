import type { Metadata } from "next"
import AboutClientPage from "./about-client"

export const metadata: Metadata = {
  title: "About | Kunthive",
  description: "Learn about Bharath K and the philosophy behind Kunthive",
}

export default function AboutPage() {
  return <AboutClientPage />
}
