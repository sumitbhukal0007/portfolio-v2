import { defineConfig, devices } from "@playwright/test"
import { resolve } from "node:path"

process.env.PLAYWRIGHT_BROWSERS_PATH ??= resolve(".playwright-browsers")

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  reporter: "list",
  use: {
    baseURL: "http://localhost:3000",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    // Playwright's Firefox build occasionally crashes the page while axe runs (about 1 in 10
    // runs on Windows, also against the production build). Retry once; retried passes are reported as flaky.
    { name: "firefox", retries: 1, use: { ...devices["Desktop Firefox"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
  ],
  webServer: {
    command: "bun run dev",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    // Placeholder values so the contact form renders. Tests submit only invalid or honeypot
    // messages, which the Server Action rejects before contacting Resend. A dev server that is
    // already running is reused and needs these values too, so stop it before running tests.
    env: { RESEND_API_KEY: "re_test_placeholder", CONTACT_TO_EMAIL: "inbox@example.com" },
  },
})
