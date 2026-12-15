import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import { profile, siteMetadata } from "@/data/portfolio"

// Share image for link previews (Open Graph; X/Twitter falls back to it). Prerendered at build
// time from approved profile content, in the dark theme's tokens.
export const alt = `${profile.name}, ${profile.title}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const colors = { background: "#080808", border: "#2A2A2A", ink: "#F5F5F5", muted: "#A1A1AA", accent: "#FF7A45", secondary: "#4FC1B5" }

// Static TTF instances of the site's variable fonts (ImageResponse cannot read woff2).
const font = (file: string) => readFile(join(process.cwd(), "app/fonts/og", file))

export default async function Image() {
  const [display, displayRegular, mono] = await Promise.all([
    font("bricolage-grotesque-latin-600.ttf"),
    font("bricolage-grotesque-latin-400.ttf"),
    font("jetbrains-mono-latin-400.ttf"),
  ])
  const host = new URL(siteMetadata.url).host

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", background: colors.background, color: colors.ink, fontFamily: "Bricolage" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 20px", border: `1px solid ${colors.border}`, borderRadius: 999, fontFamily: "JetBrains Mono", fontSize: 20, letterSpacing: 2.6, color: colors.muted }}>
            <div style={{ width: 12, height: 12, borderRadius: 999, background: colors.secondary }} />
            {profile.title.toUpperCase()}
          </div>
          <div style={{ fontFamily: "JetBrains Mono", fontSize: 22, color: colors.muted }}>{host}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {profile.name.split(" ").map((part) => (
            <div key={part} style={{ fontSize: 168, fontWeight: 600, lineHeight: 0.86, letterSpacing: -10 }}>{part}</div>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 48 }}>
          <div style={{ display: "flex", maxWidth: 900, fontFamily: "Bricolage Regular", fontSize: 36, lineHeight: 1.3, color: colors.muted }}>{profile.introduction}</div>
          <div style={{ width: 56, height: 8, marginBottom: 14, borderRadius: 999, background: colors.accent }} />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Bricolage", data: display, weight: 600, style: "normal" },
        { name: "Bricolage Regular", data: displayRegular, weight: 400, style: "normal" },
        { name: "JetBrains Mono", data: mono, weight: 400, style: "normal" },
      ],
    },
  )
}
