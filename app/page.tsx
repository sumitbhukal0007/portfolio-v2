import Hero from "@/components/hero"
import About from "@/components/about"
import Experience from "@/components/experience"
import Projects from "@/components/projects"
import Skills from "@/components/skills"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import Navigation from "@/components/navigation"
import { profile, siteMetadata, socialLinks } from "@/data/portfolio"

// Structured data so search engines and AI agents can read who this page is about.
// Built only from approved profile content and the user-provided profile links.
const profileJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: siteMetadata.url,
  mainEntity: {
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    description: profile.introduction,
    url: siteMetadata.url,
    sameAs: socialLinks.map((link) => link.href),
  },
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd).replace(/</g, "\\u003c") }}
      />
      <a href="#main-content" className="sr-only fixed left-4 top-4 z-[60] rounded-lg bg-ink px-4 py-3 text-background focus:not-sr-only focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
        Skip to content
      </a>
      <Navigation />
      <main id="main-content">
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
