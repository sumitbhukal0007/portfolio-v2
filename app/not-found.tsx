import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import Footer from "@/components/footer"
import { ThemeToggle } from "@/components/theme-toggle"
import { profile } from "@/data/portfolio"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-ink">
      <header className="px-3 pt-3 sm:px-6 sm:pt-5">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-border/80 bg-surface/90 px-2 py-1.5 shadow-[0_8px_32px_rgba(20,32,43,0.08)] backdrop-blur-xl">
          <Link href="/" className="inline-flex min-h-10 items-center rounded-full px-3 font-display text-sm font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:px-4 sm:text-base">
            {profile.name}
            <span className="ml-2 hidden font-mono text-[10px] font-normal uppercase tracking-[0.12em] text-muted sm:inline">/ portfolio</span>
          </Link>
          <ThemeToggle />
        </nav>
      </header>

      <main id="main-content" className="flex flex-1 items-center px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto w-full max-w-7xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-ink">
            <span className="text-muted">404 / </span>Not found
          </p>
          <h1 className="mt-4 font-display text-5xl font-semibold leading-[0.94] tracking-[-0.045em] sm:text-7xl">
            Page not found.
          </h1>
          <p className="mt-5 max-w-md text-base leading-7 text-muted sm:text-lg sm:leading-8">
            The page you requested does not exist or may have moved.
          </p>
          <div className="mt-8">
            <Link
              href="/"
              className="hero-primary-action group inline-flex min-h-12 items-center gap-3 rounded-full bg-ink px-5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:hover:translate-y-0"
            >
              <ArrowLeft aria-hidden="true" className="size-4 transition-transform group-hover:-translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:transform-none" />
              Back to portfolio
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
