"use server"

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

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Portfolio contact <onboarding@resend.dev>",
        to: [recipient],
        reply_to: values.email,
        subject: `Portfolio message from ${values.name.replace(/\s+/g, " ")}`,
        text: `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    })
    if (!response.ok) {
      // Log the status only; never log the visitor's message or address.
      console.error(`Contact form: Resend responded with ${response.status}.`)
      return { status: "error", message: failureMessage, values }
    }
  } catch {
    console.error("Contact form: the request to Resend failed.")
    return { status: "error", message: failureMessage, values }
  }

  return { status: "success", message: successMessage }
}
