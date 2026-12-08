# Agent Instructions

Working rules for AI coding agents contributing to this repository. Keep project-specific requirements, design tokens, and content rules in `PROJECT_SPEC.md`, not here.

Before starting a task, read `AGENTS.md`, `PROJECT_SPEC.md`, and the relevant existing code.

## 1. Source of Truth

- Follow `PROJECT_SPEC.md` for portfolio goals, design direction, approved stack/runtime (`Next.js`, `React`, `TypeScript`, `Tailwind CSS v4`, `Bun`, `Node.js`), content rules, and constraints.
- Do not invent requirements or substitute a different framework, runtime, package manager, styling version, or deployment direction without user approval.
- If the codebase conflicts with `PROJECT_SPEC.md`, inspect both and explain the conflict before changing either.

## 2. Next.js & Dependencies

- Check the installed Next.js version and bundled docs (`node_modules/next/dist/docs/`) or official App Router docs (https://nextjs.org/docs) before using framework-specific APIs.
- Prefer stable, documented APIs and Server Components; use Client Components only when client state, event handlers, or browser APIs require them.
- Use `bun` with `bun.lock` as the single lockfile (`bun add` / `bun remove`); do not run blanket `latest` upgrades or introduce competing lockfiles.
- Inspect `package.json`, installed usage, and Git state before adding or removing dependencies, and verify lint, type-check, build, and tests before and after dependency changes.
- Avoid unnecessary dependencies, abstractions, or configuration files.

## 3. Code Quality & Accessibility

- Inspect relevant code before editing and make focused changes without unrelated refactoring.
- Keep content (`data/portfolio.ts`) separate from presentation where practical.
- Use semantic HTML, accessible names, keyboard support, visible focus states, and valid heading hierarchy.
- Respect `prefers-reduced-motion`, avoid horizontal overflow across viewports, and never make essential functionality hover-only.

## 4. Truthfulness, Privacy & Security

- Never invent projects, achievements, metrics, employers, responsibilities, testimonials, links, or technical experience.
- Never expose confidential employer information, private repositories, internal PRs, team details, secrets, credentials, or personal contact data (such as private email addresses) in code, logs, screenshots, or docs.
- Never publish project claims, screenshots, or external links unless verified, and do not present non-functional controls as working features.

## 5. Workflow & Git

1. Inspect the current Git branch and working tree, preserving unrelated user changes.
2. Make the smallest suitable change following existing conventions.
3. Run relevant checks (`bun run lint`, `bunx tsc --noEmit`, `bun run build`, and `bun run test -- --workers=1` when UI/behavior changes) and inspect the final diff.
4. Report what changed, why, exact checks run, and any remaining risks. Never claim a check passed unless it was actually executed and succeeded after the final edit.
5. Do not stage, commit, push, create branches/remotes, or deploy without explicit user authorization.

## 6. Working Files and Documentation

- Keep permanent root documentation small (`README.md`, `AGENTS.md`, `PROJECT_SPEC.md`, and an approved license if added). Do not create extra root-level Markdown files or duplicate agent instruction files.
- Record approved project-specific decisions in `PROJECT_SPEC.md` and ask before changing material product, architecture, privacy, dependency, or runtime decisions. Update `AGENTS.md` only when general agent workflow rules change.
- Put temporary AI notes, reports, or captures in `.local/` (gitignored). Never stage or commit `.local/` or `.env*` files.
- Review new or changed files (including screenshots and assets) for local paths, personal data, or unverified third-party content before staging.
- Keep the pre-commit guard enabled (`git config core.hooksPath .githooks`) and never bypass it.
