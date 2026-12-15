import { about, contactFormEnabled, experience, profile, siteMetadata, skills, socialLinks } from "@/data/portfolio"

// A plain-text profile for AI tools (the llms.txt convention), generated from the same approved
// content as the homepage. Prerendered as a static file.
export const dynamic = "force-static"

export function GET() {
  const lines = [
    `# ${profile.name}`,
    "",
    `> ${profile.title}. ${profile.introduction}`,
    "",
    profile.supportingDescription,
    "",
    "## About",
    "",
    ...about.flatMap((paragraph) => [paragraph, ""]),
    "## Experience",
    "",
    ...experience.flatMap((entry) => [
      `### ${entry.role}${entry.current ? " (current)" : ""}`,
      "",
      ...(entry.summary ? [entry.summary, ""] : []),
      ...entry.responsibilityGroups.flatMap((group) => [`${group.title}:`, ...group.items.map((item) => `- ${item}`), ""]),
    ]),
    "## Technologies used to build this portfolio",
    "",
    ...skills.map((skill) => `- ${skill.name} (${skill.role})`),
    "",
    "## Links",
    "",
    // Mention the form only when it is configured, like the page itself (read at build time).
    `- [Portfolio](${siteMetadata.url})${contactFormEnabled ? ": contact form in the Contact section" : ""}`,
    ...socialLinks.map((link) => `- [${link.label}](${link.href})`),
    "",
  ]

  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
