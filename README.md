# Sumit Bhukal — Portfolio

Hi, I'm Sumit, a full-stack developer, and this is the second take on my corner of the web. It's one page, built with Next.js, React, TypeScript and Tailwind CSS v4. Scroll to the top and a little code editor types out a React component, then renders it right beside the code.

## Status

Version 2 is ready for launch and has not been deployed yet. The page can be indexed by search engines.

## Features

- Responsive layout, tested from 320 px phones up to wide desktop screens.
- Light, Dark and System themes. One control cycles between them, and the choice is remembered in the browser.
- A code-editor panel in the hero types out a small React component next to a live preview. It has a Skip control while it plays, a Replay control afterwards, and pauses while scrolled out of view.
- Experience, technology, about and contact sections.
- A contact form that emails messages through [Resend](https://resend.com) from a Next.js Server Action. Nothing is stored, and a honeypot field filters simple bots. GitHub and LinkedIn icon links sit beside the form.
- Search and AI discoverability: `robots.txt` allows search engines and AI search/assistant bots and asks AI training crawlers not to crawl; a sitemap, schema.org profile data (JSON-LD) and an `llms.txt` plain-text profile are generated from `data/portfolio.ts`.
- Accessible navigation: skip link, active-section indicator, visible focus states and keyboard support.
- Reduced-motion support: the typing animation and smooth scrolling are turned off when the operating system asks for reduced motion.

## Technology

- [Next.js](https://nextjs.org/) 16 (App Router)
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/) 5
- [Tailwind CSS](https://tailwindcss.com/) v4
- [next-themes](https://github.com/pacocoursey/next-themes) for theme switching
- [Lucide](https://lucide.dev/) icons
- [Bun](https://bun.sh/) as the package manager, with Node.js as the runtime
- [Playwright](https://playwright.dev/) and [axe-core](https://github.com/dequelabs/axe-core) for end-to-end and accessibility tests

Fonts (Bricolage Grotesque, IBM Plex Sans, JetBrains Mono) are self-hosted from `app/fonts/` under the SIL Open Font License. The license texts are included next to the font files.

## Getting started

### Prerequisites

- Node.js 24.x. `package.json` pins `24.21.0`.
- Bun 1.4.4 or a compatible 1.x release.

### Install and run

```bash
bun install --frozen-lockfile
bun run dev
```

`--frozen-lockfile` installs exactly what `bun.lock` records and fails if it is out of sync with `package.json`. Use it for fresh clones and CI. To change dependencies, use `bun add` or `bun remove` and commit the updated `bun.lock` with `package.json`.

Then open <http://localhost:3000>.

### Validation

```bash
bun run lint            # ESLint
bunx tsc --noEmit       # Type-check
bun run build           # Production build
bun run test -- --workers=1   # Playwright end-to-end tests
```

The tests run in Chromium, Firefox and WebKit. The first time you run them, install those browsers. The Playwright config stores browsers in the ignored `.playwright-browsers/` directory:

```bash
# macOS / Linux
PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers bunx playwright install chromium firefox webkit

# Windows (PowerShell)
$env:PLAYWRIGHT_BROWSERS_PATH=".playwright-browsers"; bunx playwright install chromium firefox webkit
```

Run a single browser with `bun run test -- --project=chromium` (or `firefox`, `webkit`). Firefox tests are retried once, because Playwright's Firefox occasionally crashes the page during the axe scan. A retried pass is reported as flaky.

`bun run test` starts the development server on port 3000 automatically. If a server is already running there, the tests reuse it.

The tests pass placeholder Resend variables to the dev server so the contact form renders. They submit only invalid or honeypot messages, so no email is sent. Because an already-running dev server is reused, stop your own `bun run dev` before running the tests; Next.js does not allow a second dev server in the same folder.

### Environment variables

The site runs without any. The contact form appears only when both required variables are set:

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes | API key from your Resend account |
| `CONTACT_TO_EMAIL` | Yes | Inbox that receives messages. Never shown on the site. |
| `CONTACT_FROM_EMAIL` | No | Sender, e.g. `Portfolio <contact@your-domain>`. Defaults to Resend's test sender `onboarding@resend.dev`, which can deliver only to the email address of your Resend account. |

Locally, put them in `.env.local` (ignored by Git). On Vercel, add them under Project Settings → Environment Variables and redeploy: the homepage is static, so the variables are read at build time.

### Commit safeguard

`.githooks/pre-commit` is a small POSIX shell script. It blocks commits that stage private working files (the ignored `.local/` directory, IDE state, local agent links) or `.env` files. Git does not enable repository hooks automatically, so turn it on once per clone:

```bash
git config core.hooksPath .githooks
```

## Project structure

```text
app/
  layout.tsx        Root layout, fonts, metadata, theme provider
  page.tsx          Homepage composition and profile structured data (JSON-LD)
  not-found.tsx     Themed 404 fallback page
  robots.ts         robots.txt rules for search engines and AI crawlers
  sitemap.ts        sitemap.xml
  llms.txt/         Plain-text profile for AI tools, generated from data/portfolio.ts
  opengraph-image.tsx  Share image for link previews, generated at build time
  globals.css       Tailwind v4 entry point, theme tokens, base styles
  fonts/            Self-hosted fonts and their licenses (og/ holds TTF copies for the share image)
  icon.png, apple-icon.png, favicon.ico
components/         Section components (hero, experience, skills, about, contact, footer, …)
data/
  portfolio.ts      All editable portfolio content
e2e/
  homepage.spec.ts  Playwright end-to-end and accessibility tests
```

## Architecture

- The homepage is a single route made of Server Components. Only the interactive parts are Client Components: the hero workspace animation, the navigation's active-section tracking, the theme toggle and the contact form.
- Content is kept separate from presentation. Profile text, experience, technologies, about facts, contact details, navigation and metadata all live in `data/portfolio.ts`.
- Light and dark theme colours are CSS variables defined in `app/globals.css` and exposed to Tailwind.
- The only server code is the contact form's Server Action, which calls the Resend API. There is no database.

## Customizing content

Edit `data/portfolio.ts`:

- `profile`, `about`, `aboutFacts`: name, title and biography.
- `experience`: roles and grouped responsibilities. Dates are optional.
- `skills`: the technology cards.
- `socialLinks`: the GitHub and LinkedIn icon links. The Contact section and its navigation link appear when these exist or the contact form is configured.
- `projects`: project cards. The Work section and its navigation link appear only when this array is not empty, and section numbers update automatically.

## Testing and accessibility

The Playwright suite in `e2e/homepage.spec.ts` runs in desktop Chromium, Firefox and WebKit and covers:

- content rules
- theme cycling and persistence
- following the system theme
- navigation anchors and landing positions
- heading structure
- top-level footer landmark placement
- mobile tap targets and horizontal overflow
- metadata, the share image, indexing rules, `robots.txt`, the sitemap, `llms.txt` and structured data
- the contact form's validation and honeypot, and the profile links
- the themed 404 fallback page
- the skip link
- reduced motion
- the workspace animation
- hydration errors
- automated WCAG 2.2 AA checks with axe in both themes

Automated checks catch only part of what affects accessibility. Manual screen-reader testing has not been documented yet.

## Limitations

- Projects are not shown yet. Independent personal projects will be added in a future update once they are complete and verified.
- The site URL is `https://sumitbhukal.vercel.app`.
- The tests use Playwright's desktop browser engines. Real Safari, iOS and Android devices have not been tested. In WebKit the skip-link test focuses the link directly, because Safari skips links on Tab by default.

## Roadmap

- Add up to three verified independent personal projects, possibly with detail pages.
- Deploy to Vercel.

## License

No license has been chosen yet. Until one is added, all rights are reserved by the author.
