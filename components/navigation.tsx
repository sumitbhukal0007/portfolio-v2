import Link from "next/link"
import { profile, navigationItems } from "@/data/portfolio"
import { NavLinks } from "@/components/nav-links"
import { ThemeToggle } from "@/components/theme-toggle"

export default function Navigation() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-2 pt-3 min-[360px]:px-3 sm:px-6 sm:pt-5">
      <nav aria-label="Main navigation" className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-0 rounded-full border border-border/80 bg-surface/90 px-1 py-1.5 shadow-[0_8px_32px_rgba(20,32,43,0.08)] backdrop-blur-xl sm:gap-3">
        <Link href="#home" className="inline-flex min-h-10 items-center justify-self-start whitespace-nowrap rounded-full pl-2 sm:pl-4 font-display text-sm font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-base">
          <span className="sm:hidden">{profile.name.split(" ")[0]}</span><span className="hidden sm:inline">{profile.name}</span><span className="ml-2 hidden font-mono text-[10px] font-normal uppercase tracking-[0.12em] text-muted lg:inline">/ portfolio</span>
        </Link>
        <NavLinks items={navigationItems} />
        {/* Mirrors the brand link's left padding so both ends sit the same distance from the edge. */}
        <div className="flex justify-end pr-2 sm:pr-4">
          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}
