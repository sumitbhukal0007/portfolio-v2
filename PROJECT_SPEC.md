
# Portfolio V2 — Project Specification

This document records the current project-specific goals, approved direction, constraints, and decisions for Portfolio V2.

It is separate from `AGENTS.md`, which contains stable instructions for AI coding agents.

Treat this as a living specification. Do not silently change material decisions. Propose changes and obtain user approval where indicated.

## 1. Project Goal

Rebuild the existing personal portfolio as a polished, credible, responsive portfolio for a full-stack web developer.

V2 is a redesign, not a requirement to preserve the V1 implementation.

Retain useful configuration and code when it genuinely helps, but do not carry forward outdated UI, placeholder content, abandoned projects, or unnecessary dependencies merely for compatibility.

The portfolio should be distinctive without being over-engineered.

It should be easy to maintain and straightforward to update as projects, skills, and professional information change.

## 2. Visual Direction

The approved direction combines three concepts.

### Editorial Identity

- Oversized name and hero typography.
- Generous whitespace.
- Cool-neutral light surfaces, neutral near-black dark surfaces, and restrained accent colours.
- Terminal/status-panel visual treatment where appropriate.

### Developer Workspace

- Code-editor-style hero element.
- Syntax highlighting.
- Live profile preview.
- Optional replay/typing animation.
- Animation must not delay or hide the actual profile content.

### Bento Layout

- Modular project and content cards.
- Compact floating navigation treatment where it works well.
- Subtle hover and cursor effects, primarily for pointer-based desktop devices.

### Overall Design Principles

- Both light and dark themes, selectable as Light, Dark or System (System follows the operating-system preference). The choice persists in the browser.
- Subtle, purposeful motion.
- Avoid excessive gradients, 3D effects, visual noise, and animation that harms readability or performance.
- Mobile, tablet, laptop, and wide desktop layouts must all be considered.
- Essential functionality must not depend on hover.

## 3. Typography and Initial Colour Tokens

Typography direction:

- Bricolage Grotesque for display typography.
- IBM Plex Sans for body text.
- JetBrains Mono for code-like labels and technical details.

### Light Palette

| Token | Value |
|---|---|
| Background | `#EDF0F3` |
| Surface | `#F8FAFB` |
| Primary text | `#14202B` |
| Muted text | `#5B6874` |
| Border | `#CDD5DC` |
| Accent | `#D9480F` |
| Secondary | `#1C7C74` |

### Dark Palette

| Token | Value |
|---|---|
| Background | `#080808` |
| Surface | `#111111` |
| Raised surface | `#1A1A1A` |
| Elevated surface | `#202020` |
| Primary text | `#F5F5F5` |
| Secondary text | `#A1A1AA` |
| Muted text | `#8C8C8C` (adjusted from `#71717A` for contrast) |
| Border | `#2A2A2A` |
| Accent | `#FF7A45` |
| Secondary | `#4FC1B5` |

These are starting design tokens, not immutable values.

Check contrast and adjust where necessary. Keep theme values centralized, preferably with CSS variables.

## 4. Technology decisions

The following technology direction is approved for Portfolio V2.

| Area | Decision |
|---|---|
| Framework | Next.js App Router 16.4.5 |
| UI library | React 19.3.1 |
| Language | TypeScript 5.x |
| Package manager | Bun 1.4.4 |
| Initial application runtime | Node.js 24.21.0 |
| Styling | Tailwind CSS 4.3.5 (mandatory) |
| Animation | CSS keyframe and transition animations (Motion not installed) |
| Icons | Lucide React |
| Hosting | Evaluate Vercel |
| Backend | Not required for the initial portfolio |
| Database | Not required for the initial portfolio |

### Dependency modernization

- Use mutually compatible stable releases.
- Follow official migration guides.
- Tailwind CSS v4 is a confirmed requirement, not an optional evaluation.
- Check Next.js and React compatibility before selecting versions.
- Avoid blanket dependency upgrades.
- Use one authoritative lockfile (`bun.lock`).

The repository began with a populated `package-lock.json` and an incomplete `pnpm-lock.yaml`. Bun 1.4.4 migrated the npm lockfile into text-based `bun.lock`; all 292 unique package/version pairs matched the npm baseline. A frozen Bun install completed successfully. On 2026-11-07, after re-verifying the Bun package manager and a clean frozen install, the non-authoritative `package-lock.json` and incomplete `pnpm-lock.yaml` were removed; `bun.lock` is the single authoritative lockfile.

`package.json` records `bun@1.4.4` as the package manager and Node.js `24.21.0` as the application runtime. Do not change the application runtime to Bun. The active configuration and versioned lockfile are verified.

Tailwind CSS v4 is mandatory for V2. Inspect the existing CSS, theme configuration, plugins, and browser support before migrating, and use the official upgrade guide: https://tailwindcss.com/docs/upgrade-guide.

## 5. Framework Documentation Policy

The latest applicable official Next.js documentation is the primary authority for Next.js implementation decisions:

https://nextjs.org/docs

Relevant official AI coding agents guide:

https://nextjs.org/docs/app/guides/ai-agents

Use version-matched documentation where possible.

Check documentation bundled with the installed Next.js package (for example, `node_modules/next/dist/docs/`) before relying on general memory or older tutorials.

Use stable, documented APIs.

Follow the App Router conventions supported by the installed version.

Prefer Server Components by default and use Client Components only when client-side behavior requires them.

Google Modern Web Guidance and Vercel Agent Skills may supplement official Next.js documentation for browser APIs, accessibility, UI quality, and React engineering practices.

They do not override official Next.js guidance.

### Useful References

- Google Chrome Modern Web Guidance:
  https://github.com/GoogleChrome/modern-web-guidance

- Vercel Web Design Guidelines:
  https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines

- Vercel React Best Practices:
  https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices

## 6. Architecture and Maintainability Preferences

Keep the existing root-level Next.js structure unless repository inspection shows a clear reason to change it.

A `src/` directory is optional. Do not introduce it merely for consistency.

Architecture preferences:

- Keep editable content separate from UI where practical.
- Centralize profile, projects, experience, skills, navigation, and site metadata where useful.
- Keep feature-specific UI and behavior together.
- Keep genuinely shared primitives in a shared components area.
- Reuse project data for both project listings and detail pages.
- Keep theme tokens centralized.
- Prefer straightforward composition over excessive abstraction.

Possible organizational areas include `features/`, `data/`, and `config/`, but these are not mandatory Next.js conventions.

Inspect the repository and choose the smallest clear structure that supports the actual requirements.

Do not create unnecessary folders, wrapper components, hooks, utilities, or configuration files.

## 7. Intended Content and Pages

Intended site areas:

- Home/hero.
- Selected projects.
- Professional experience.
- Technical skills/stack.
- About.
- Contact.

Potential routes:

- `/about`
- `/work`
- `/work/[slug]`

Create routes only when they add real value.

A well-composed homepage matters more than the number of routes.

### Projects

- Wait for new independent personal projects; company projects must not be presented as independent work.
- Show up to three featured projects after they exist and their functionality, claims, screenshots, repository links, and demo links have been verified.
- Until then, hide the Selected Work section and its navigation link. Do not use fictional project cards, "coming soon" cards, abandoned V1 projects, or invented placeholder projects.
- The project model should allow optional detailed descriptions, technologies, screenshots, repository/demo links, project type, technical decisions, challenges/solutions, and verified outcomes.

### Approved profile copy

- Name: Sumit Bhukal.
- Public title: Full-Stack Developer.
- Hero introduction: “I build web applications with a focus on clean architecture, practical engineering and thoughtful user experiences.”
- Supporting description: “I enjoy working across the stack, from building responsive interfaces to designing APIs and backend systems. I'm particularly interested in understanding how software works beneath the surface and making technical decisions that lead to maintainable, reliable applications.”
- About copy is maintained in `data/portfolio.ts` from the user-approved draft. Keep the language concise and natural; do not add unsupported seniority or achievements.

### Experience and Privacy

- The user has one current employer; do not fabricate a multi-company career history.
- Show the role as Full-Stack Developer / Project Associate, with responsibilities limited to the approved general areas.
- Do not display the employer name, company project names, internal repositories/PRs, confidential implementation details, or employer metrics.
- Dates and duration may be displayed only when verified. Do not infer a duration or approximate experience count; keep date fields optional.
- Do not expose confidential work, internal project names, private PRs, team details, screenshots, or employer metrics.

### Education

Education is deferred. Keep it optional in content data, but do not show an empty education section.

Social profile links (2026-12-15): the user provided GitHub (`https://github.com/sumitbhukal0007`) and LinkedIn (`https://www.linkedin.com/in/sumit-bhukal-831173223`). They are kept in `socialLinks` in `data/portfolio.ts` and shown as compact icon links (no visible handles or URLs) beside the contact form only (not repeated in the footer). Do not add other profiles until the user provides them.

### Contact

No email address is shown publicly (user decision, 2026-11-09). A contact form is planned for a later release.

Contact form (approved 2026-12-15, chosen as the best free option): a Next.js Server Action (`components/contact-action.ts`) validates every field on the server and emails the message through the Resend REST API, with no extra dependency. The visitor's address is set as reply-to. Nothing is stored, and only status codes are logged. Each send carries an `Idempotency-Key` derived from the message, so duplicates within 24 hours are not sent twice. Temporary failures (network errors, 409 for an in-progress duplicate, 429 and 5xx) are retried up to three attempts with backoff. Following Resend's setup guide, the API key should have sending access only, and the sender is `onboarding@resend.dev` until a custom domain exists. Spam protection is a honeypot field. Add Cloudflare Turnstile or rate limiting only if spam appears, and only with approval.

- Configuration: `RESEND_API_KEY` and `CONTACT_TO_EMAIL` (and optionally `CONTACT_FROM_EMAIL`) are server-only environment variables set in Vercel. The recipient address must never appear in code or the client bundle.
- The form renders only when both required variables are set at build time, so it is never a non-functional control. The Contact section and its navigation link appear when the form or the profile links are available.

## 8. Responsive Design, Accessibility and Performance

- Design mobile-first and verify larger breakpoints.
- Use semantic HTML and correct heading hierarchy.
- Provide accessible names and keyboard support for interactive controls.
- Provide visible focus indicators.
- Check text and interactive-state contrast in both themes.
- Respect `prefers-reduced-motion`.
- Avoid layout shifts and oversized client bundles.
- Use image, font, metadata, and rendering optimizations documented for the installed Next.js version.
- Defer non-critical visual effects where appropriate.
- Avoid expensive global event handlers and unnecessary re-renders.
- Cursor-following effects and elaborate hover interactions should not impair touch devices or keyboard users.

## 9. V2 Implementation Sequence

### Phase 1 — Repository Audit

Inspect:

- Git branch, working tree, tracked lockfiles, and relevant history.
- Current Next.js, React, Node.js, Bun, TypeScript, Tailwind, and linting versions/configuration.
- Existing scripts and whether lint, type-check, tests, and production build work.
- Existing routes, components, styles, assets, and reusable code.
- Unused or redundant dependencies/components, with evidence before recommending removal.
- Deployment assumptions and environment-variable handling.
- Gaps between V1 and the agreed V2 direction.

Deliver an audit covering current state, risks, reusable code, replacement/removal candidates, dependency migration sequence, and implementation plan.

### Phase 2 — V2 Foundation

- Maintain V2 in the independent `portfolio-v2` repository, whose initial branch is `main` and whose clean Git history is separate from the original V1 repository.
- Preserve the existing production branch and deployment until V2 is verified.
- Migrate package management to Bun carefully.
- Modernize compatible stable dependencies.
- Establish the agreed project structure, theme foundation, and agent instructions.

### Phase 3 — Design System and Homepage

- Typography, colours, themes, responsive foundations, navigation.
- Hero and interactive code-editor presentation.
- Selected projects, experience, skills, about, and contact sections.

### Phase 4 — Project Detail Pages

- Reusable detail pages driven by verified project data.
- Real screenshots, features, architecture, engineering decisions, and links.

### Phase 5 — Quality and Deployment

- Accessibility.
- Responsive testing.
- Performance.
- SEO.
- Browser compatibility.
- Tests.
- Deployment verification.

Do not begin the full redesign before the repository audit and high-impact decisions are clear.

## 10. V2.0 Release State and Decisions

### V2.0 initial release (2026-11-07)

The initial V2.0 implementation is complete locally. It is not deployed yet. Indexing was approved on 2026-12-15 (see Search and AI discoverability below).

V2.0 presentation decisions:

- **Hero:** the large name is the primary element. One identity statement (a title pill) appears above it, and the approved introduction is emphasised typographically. Decorative shapes that competed with the code workspace were removed. The workspace has a visible, labelled control: Skip while the animation plays (a stop control for WCAG 2.2.2), then Replay.
- **Section headings:** each heading has one number (`NN / Eyebrow`) and a small decorative file label (for example `experience.ts`).
- **Experience:** an editorial ledger with the approved summary. The seven approved responsibilities are grouped under Frontend development, Backend and API integration, and Application engineering and maintenance. The employer, dates and duration remain hidden.
- **Technology:** a compact row of the four technologies verified for this portfolio, each with a factual description of what it is. There are no proficiency indicators.
- **About:** the approved copy at a readable measure, beside a key/value block drawn only from approved copy.
- **Contact:** originally a card-style `mailto:` link. The email was removed on 2026-11-09. Since 2026-12-15 the section holds the contact form with GitHub and LinkedIn icon links beside it (see §7 Contact).
- **Domain:** the production URL is `https://sumitbhukal.vercel.app`. The V1 portfolio currently serves it and will be removed from Vercel so V2 can take it over. `metadataBase`, the canonical link, `og:url`, the sitemap and structured data use it.
- **Navigation:** an active-section indicator, with tap targets of at least 40 px height.
- **Theme control:** a single control that cycles System → Light → Dark. It defaults to System.
- **Metadata:** app icons use an approved-colour "SB." monogram. The share image is described below.
- **Error fallback:** `app/not-found.tsx` provides a themed 404 page matching the portfolio's light/dark tokens and navigation back to `/`.
- **Search and AI discoverability (approved 2026-12-15):** the page is indexable (`index, follow`). `app/robots.ts` allows search engines and AI search/assistant bots, and asks AI training crawlers (GPTBot, ClaudeBot, anthropic-ai, Google-Extended, Applebot-Extended, CCBot, meta-externalagent, Bytespider) not to crawl. `app/sitemap.ts` lists the homepage. `app/page.tsx` embeds schema.org `ProfilePage`/`Person` JSON-LD from approved profile content and the profile links. `app/llms.txt/route.ts` serves a static plain-text profile generated from `data/portfolio.ts`.
- **Share image (approved 2026-12-15):** `app/opengraph-image.tsx` generates a 1200×630 PNG at build time from the profile name, title, introduction and site host, in the dark theme's colours and the site's fonts. `ImageResponse` cannot read woff2, so `app/fonts/og/` holds static TTF instances (Bricolage Grotesque 400/600, JetBrains Mono 400) cut from the self-hosted variable fonts under the same OFL licences. X/Twitter uses the `summary_large_image` card. `llms.txt` mentions the contact form only when it is configured.
- **Landmarks:** `<Footer />` (`components/footer.tsx`) is rendered as a sibling after `<main>` rather than inside `<Contact />`.

### Cross-browser testing (2026-11-25)

- The Playwright end-to-end and accessibility suite runs in three desktop engines: Chromium, Firefox and WebKit (Playwright `Desktop Chrome`, `Desktop Firefox` and `Desktop Safari` device profiles).
- Run the suite serially (`--workers=1`). The workspace animation timing test is unreliable under parallel load in all three engines.
- Firefox tests are retried once. Playwright's Firefox build intermittently crashes the page during the axe scan (seen on Windows, against both the development and production builds). This is not an application or accessibility failure. A retried pass is reported as flaky, and it should not be treated as a clean pass if it becomes frequent. Chromium and WebKit have no retries.
- In WebKit, the skip-link test focuses the link directly, because Safari skips links on Tab by default. Chromium and Firefox verify that it is the first Tab stop.
- Real Safari, iOS and Android devices have not been tested.

### Future additions (V2.1 and later)

Each addition requires verified, user-approved content:

- Independent personal projects. Up to three can be featured; the `Project` data model is ready.
- Verified education details.
- Additional employment information, including dates only if the user wants them shown.
- Further verified technologies.

## 10a. Decisions Still to Confirm

Approved content decisions:

- Show the role and approved general responsibilities only; never show the employer name.
- Defer education. Show GitHub and LinkedIn profile links.
- No public email address. Contact is through the Resend-backed form and the GitHub and LinkedIn links.
- Feature up to three new independent personal projects once verified; do not show company work.
- Keep additional routes driven by verified project content and actual user needs.

Still awaiting content:

- Verified employment dates, if they should be shown.
- New independent personal projects and approved publication details.
- Professional technologies beyond those verified through this portfolio implementation.

## 11. Updating This Specification

This file should evolve as the project develops.

- Record approved project-specific decisions here.
- Keep a concise record of material changes in the change history below.
- Agents may correct clear factual inaccuracies or implementation details that follow approved decisions, explaining the edit in their report.
- Agents must propose material changes to product direction, design, architecture, privacy, dependency policy, framework, or runtime and obtain user approval before applying them.
- Do not put general agent workflow instructions here; those belong in `AGENTS.md`.

### Change History

- Initial specification created from the Portfolio V2 planning discussion.
- Initial toolchain decision: Bun package manager, Node.js application runtime.
- Initial toolchain assessment: Bun was terminal-accessible; the populated npm lockfile and incomplete pnpm lockfile were preserved before migration.
- Framework authority: latest applicable official Next.js documentation.
- Approved V2 tooling: latest compatible stable Next.js, React, and TypeScript; mandatory Tailwind CSS v4; Bun package manager; Node.js runtime; evaluate Vercel for deployment.
- V2 implementation baseline: Next.js 16.4.5, React 19.3.1, TypeScript 5.x, Bun 1.4.4, Node.js 24.21.0, and Tailwind CSS 4.3.5. Bun lockfile migration preserved npm-resolved versions; legacy lockfiles remain pending cleanup approval.
- Approved personal content rules: Full-Stack Developer; role/responsibilities without employer; education/social links deferred; email-only contact; independent personal projects only; no unverified dates, technology claims, company projects, or invented details.
- Approved neutral near-black dark theme direction: page `#080808`, surface `#111111`, raised `#1A1A1A`, elevated `#202020`, border `#2A2A2A`, primary text `#F5F5F5`, secondary text `#A1A1AA`, and muted text `#8C8C8C` adjusted from the proposed `#71717A` to meet contrast on elevated surfaces. Orange `#FF7A45` and teal `#4FC1B5` accents retained; light palette remains unchanged.
- Repository cleanup (2026-11-07): removed unused generated V1 shadcn primitives, duplicate hooks, `lib/utils.ts`, the unused `styles/globals.css`, v0 placeholder images, 41 dependencies used only by that code, and the legacy npm/pnpm lockfiles after verifying a clean frozen Bun install. The detailed report was a private working note and is not part of this repository.
- Light-theme wording corrected (2026-11-07): the approved light palette is cool-neutral (`#EDF0F3`/`#F8FAFB`); the earlier "warm neutral" wording was inconsistent with the approved tokens, which remain unchanged.
- Theme control (2026-11-07): three-state Light/Dark/System selector using `next-themes`, defaulting to System, persisted in local storage.
- V2.0 initial release completed locally (2026-11-07): Hero, section headings, Experience, Technology, About, Contact, navigation, metadata and icons finalized; stale `components.json` removed; package renamed from the `my-v0-project` scaffold name to `sumit-bhukal-portfolio`. The completion report was a private working note and is not part of this repository.
- Contact email confirmed (2026-11-07) and rendered as a `mailto:` link; pending placeholder removed. (Superseded on 2026-11-09; see below.)
- Public repository preparation (2026-11-07): private execution plans, status/logs, research, reports and visual-review captures moved to the ignored `.local/` directory; README and a pre-commit guard added; working-file policy recorded in `AGENTS.md` §8. Not committed or published; license, default-branch strategy and publication still require user approval.
- Clean repository (2026-11-08): this repository was created from an allowlisted copy of the V2 working tree with fresh Git history (branch `main`). V1 history, private working notes, design-research captures, IDE state and the third-party agent skill files (`.agents/`, `skills-lock.json`, pending licensing review) were not carried over.
- Contact email removed (2026-11-09): at the user's request the public email and `mailto:` link were removed. A contact form is planned for later; until a contact method exists, the Contact section and its navigation link are hidden.
- Tailwind CSS v4 migration completed (2026-11-24): removed the legacy v3 `tailwind.config.ts` (its `@config` import) and the `tailwindcss-animate` dependency, which only that config used. Theme tokens now come solely from `@theme` in `app/globals.css`. This also fixed `rounded-lg`, which had resolved to an undefined `--radius` variable.
- Cross-browser testing (2026-11-25): Playwright tests extended from Chromium only to Chromium, Firefox and WebKit, with one retry for Firefox only (see §10 Cross-browser testing).
- Structural, accessibility and documentation updates (2026-12-08): extracted `components/footer.tsx` outside `<main>`, added themed `app/not-found.tsx`, fixed bottom-of-page active nav tracking on tall viewports, refined HeroWorkspace syntax highlighting/ARIA/`translate="no"`/`tabular-nums`, added `touch-action: manipulation`, regenerated `docs/screenshots/` without the removed Contact section/email, extended `e2e/homepage.spec.ts` (45 checks per pass across Chromium/Firefox/WebKit), installed project agent skills in `.agents/skills/` and `skills-lock.json`, and streamlined `AGENTS.md`.
- Contact form, profile links and domain (2026-12-15): added the Server Action + Resend contact form with a honeypot, plus GitHub and LinkedIn icon links beside the form (not duplicated in the footer), which make the Contact section and its navigation link visible. Set `metadataBase`, canonical and `og:url` to `https://sumitbhukal.vercel.app`. The active nav item now prefers the last section once the page is scrolled to the end, because the short Contact section otherwise never became active. Playwright's dev server receives placeholder Resend variables; tests submit only invalid or honeypot messages, so no email is sent. Indexing remains disabled.
- Project skills (2026-12-15): added `next-dev-loop` from `vercel/next.js` (recorded in `skills-lock.json`), which `next-bundle-optimizer` uses to verify fixes in the running app. Its browser half needs the separately installed `agent-browser` CLI. `next-cache-components-optimizer` and `next-partial-prefetching-optimizer` were not added, because the static single-page site uses neither cache components nor navigation prefetching. Skills live in `.agents/skills/` and are linked into the gitignored `.claude/skills/` (directory junctions on Windows).
- Web-design review fixes (2026-12-15): the email field disables spellcheck; after a failed submit, focus moves to the first invalid field; `html` uses `scroll-padding-top: 6rem` in place of per-section `scroll-mt-24`, so anchors and keyboard focus stay clear of the fixed navigation; the hero workspace shows Skip while animating; the footer year updates in the browser (`components/current-year.tsx`) instead of staying at the build year.
- README screenshots removed (2026-12-15): at the user's request, `docs/screenshots/` and the README image table were removed instead of regenerated.
- Search and AI discoverability (2026-12-15): enabled indexing; added `robots.ts` (search and assistant bots allowed, AI training crawlers disallowed), `sitemap.ts`, ProfilePage/Person JSON-LD and a generated `llms.txt`.
- Share image and llms.txt fix (2026-12-15): added the generated Open Graph image with static TTF font instances and the large X/Twitter card; `llms.txt` mentions the contact form only when it is configured.
- Remaining design-review items (2026-12-15): project numbers zero-pad correctly past 9; the source link uses a code icon and the demo link an arrow, both labelled as opening in a new tab; the card lift on hover respects reduced motion; touch devices get a faint accent tap highlight.
