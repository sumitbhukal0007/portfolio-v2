import { CurrentYear } from "@/components/current-year"
import { profile, skills } from "@/data/portfolio"

export default function Footer() {
  return (
    <footer className="border-t border-border px-5 py-7 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© <CurrentYear buildYear={new Date().getFullYear()} /> {profile.name}</p>
        <p className="font-mono">Built with {skills.map((technology) => technology.name).join(" · ")}</p>
      </div>
    </footer>
  )
}
