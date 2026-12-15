"use client"

import { useActionState, useEffect, useRef } from "react"
import { Send } from "lucide-react"
import { sendContactMessage, type ContactField, type ContactFormState } from "@/components/contact-action"

const initialState: ContactFormState = { status: "idle" }

const fields: Array<{ name: ContactField; label: string; type?: string; autoComplete: string; maxLength: number; spellCheck?: boolean }> = [
  { name: "name", label: "Name", autoComplete: "name", maxLength: 100 },
  { name: "email", label: "Email", type: "email", autoComplete: "email", maxLength: 254, spellCheck: false },
  { name: "message", label: "Message", autoComplete: "off", maxLength: 5000 },
]

const inputClass =
  "w-full rounded-2xl border border-border bg-background px-4 py-3 text-base text-ink transition-colors placeholder:text-muted-subtle focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-[invalid=true]:border-accent"

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContactMessage, initialState)
  const formRef = useRef<HTMLFormElement>(null)

  // After a failed submit, move focus to the first invalid field so keyboard and screen-reader
  // users land on the problem. Each submit returns a new state object, so this runs once per submit.
  useEffect(() => {
    if (state.fieldErrors) formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
  }, [state])

  return (
    <form ref={formRef} action={formAction} noValidate aria-describedby="contact-form-note" className="rounded-3xl border border-border bg-surface p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((field) => {
          const error = state.fieldErrors?.[field.name]
          const id = `contact-${field.name}`
          const shared = {
            id,
            name: field.name,
            required: true,
            maxLength: field.maxLength,
            autoComplete: field.autoComplete,
            spellCheck: field.spellCheck,
            defaultValue: state.values?.[field.name] ?? "",
            "aria-invalid": error ? true : undefined,
            "aria-describedby": error ? `${id}-error` : undefined,
            className: inputClass,
          }
          return (
            <div key={field.name} className={field.name === "message" ? "sm:col-span-2" : undefined}>
              <label htmlFor={id} className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{field.label}</label>
              {field.name === "message" ? <textarea {...shared} rows={6} className={`${inputClass} resize-y`} /> : <input {...shared} type={field.type ?? "text"} />}
              {error ? <p id={`${id}-error`} className="mt-2 text-sm text-accent-ink">{error}</p> : null}
            </div>
          )
        })}
      </div>

      {/* Honeypot for bots: hidden from people and assistive technology, and skipped by Tab. */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor="contact-company">Leave this field empty</label>
        <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="contact-form-note" className="text-sm text-muted">Your message is emailed to me and isn&apos;t stored on this site.</p>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-background transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-60"
        >
          {pending ? "Sending…" : "Send message"}
          <Send aria-hidden="true" className="size-4" />
        </button>
      </div>
      <p role="status" className={`mt-4 text-sm empty:hidden ${state.status === "error" ? "text-accent-ink" : "text-secondary"}`}>
        {state.message}
      </p>
    </form>
  )
}
