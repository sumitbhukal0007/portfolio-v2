import { Github, Linkedin } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { ContactForm } from "@/components/contact-form"
import { contactFormEnabled, hasContactMethod, sectionNumbers, socialLinks } from "@/data/portfolio"

const socialIcons = { GitHub: Github, LinkedIn: Linkedin }

export default function Contact() {
  if (!hasContactMethod) return null

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-24 border-t border-border px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading id="contact-title" eyebrow="Contact" title="Get in touch." number={sectionNumbers.contact} file="contact.ts" />
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-12">
          {contactFormEnabled ? <ContactForm /> : null}
          {socialLinks.length ? (
            <div>
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{contactFormEnabled ? "Or find me on" : "Find me on"}</p>
              <ul className="flex items-center gap-2">
                {socialLinks.map((link) => {
                  const Icon = socialIcons[link.label]
                  return (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${link.label} (opens in a new tab)`}
                        title={link.label}
                        className="inline-flex size-10 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        <Icon aria-hidden="true" className="size-4" />
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
