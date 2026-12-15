"use server"

import { createHash } from "node:crypto"

// Server Action behind the contact form. Server Actions are reachable by direct POST requests,
// so every field is validated here, whatever the browser already checked.
// Messages are emailed through Resend (https://resend.com) and are not stored.

export type ContactField = "name" | "email" | "message"

export type ContactFormState = {
  status: "idle" | "success" | "error"
  message?: string
  fieldErrors?: Partial<Record<ContactField, string>>
  values?: Record<ContactField, string>
}

const limits = { name: 100, email: 254, message: 5000 }
const minimumMessageLength = 10
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const successMessage = "Thanks, your message has been sent. I'll reply by email."
const failureMessage = "Sorry, your message couldn't be sent. Please try again later."

const read = (formData: FormData, key: string) => {
  const value = formData.get(key)
  return typeof value === "string" ? value.trim() : ""
}

export async function sendContactMessage(_previous: ContactFormState, formData: FormData): Promise<ContactFormState> {
  const values = { name: read(formData, "name"), email: read(formData, "email"), message: read(formData, "message") }

  // Honeypot: people never see this field, so a value means an automated submission.
  // Report success so the bot gets no signal, but send nothing.
  if (read(formData, "company")) return { status: "success", message: successMessage }

  const fieldErrors: ContactFormState["fieldErrors"] = {}
  if (!values.name) fieldErrors.name = "Enter your name."
  else if (values.name.length > limits.name) fieldErrors.name = `Use ${limits.name} characters or fewer.`
  if (!emailPattern.test(values.email) || values.email.length > limits.email) fieldErrors.email = "Enter a valid email address."
  if (values.message.length < minimumMessageLength) fieldErrors.message = `Write at least ${minimumMessageLength} characters.`
  else if (values.message.length > limits.message) fieldErrors.message = `Use ${limits.message} characters or fewer.`
  if (Object.keys(fieldErrors).length) {
    return { status: "error", message: "Please correct the highlighted fields.", fieldErrors, values }
  }

  const apiKey = process.env.RESEND_API_KEY
  const recipient = process.env.CONTACT_TO_EMAIL
  if (!apiKey || !recipient) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not set.")
    return { status: "error", message: failureMessage, values }
  }

  const body = JSON.stringify({
    from: process.env.CONTACT_FROM_EMAIL || "Portfolio contact <onboarding@resend.dev>",
    to: [recipient],
    reply_to: values.email,
    subject: `Portfolio message from ${values.name.replace(/\s+/g, " ")}`,
    text: `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`,
  })
  // The same message gets the same key, so a double submit or a retry is sent only once.
  // Resend remembers keys for 24 hours and returns the original result for a repeat.
  const idempotencyKey = `portfolio-contact/${createHash("sha256").update(`${values.name}\n${values.email}\n${values.message}`).digest("hex")}`

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    let status: number | "network"
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json", "Idempotency-Key": idempotencyKey },
        body,
        signal: AbortSignal.timeout(8_000),
      })
      if (response.ok) return { status: "success", message: successMessage }
      status = response.status
    } catch {
      status = "network"
    }
    // Log the status only; never log the visitor's message or address.
    console.error(`Contact form: Resend attempt ${attempt} failed (${status}).`)
    if (!isRetryable(status) || attempt === maxAttempts) break
    await new Promise((resolve) => setTimeout(resolve, retryDelaysMs[attempt - 1]))
  }

  return { status: "error", message: failureMessage, values }
}

const maxAttempts = 3
const retryDelaysMs = [500, 1500]

// Retry only temporary failures: rate limits, server errors, network errors, and 409 while an
// identical request is still in progress. Other 4xx responses (bad key, invalid data) won't recover.
function isRetryable(status: number | "network") {
  return status === "network" || status === 409 || status === 429 || status >= 500
}
