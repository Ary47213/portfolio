import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { FaEnvelope } from 'react-icons/fa'
import { profile, socialLinks } from '../../data/portfolio'
import type { ContactFormErrors, ContactFormValues } from '../../types/portfolio'
import { ScrollReveal } from '../ui/ScrollReveal'
import { SectionHeading } from '../ui/SectionHeading'

const initialValues: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

function validateContact(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {}

  if (!values.name.trim()) errors.name = 'Enter your name.'

  if (!values.email.trim()) {
    errors.email = 'Enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }

  if (!values.subject.trim()) errors.subject = 'Enter a subject.'
  if (!values.message.trim()) errors.message = 'Enter a message.'

  return errors
}

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(initialValues)
  const [errors, setErrors] = useState<ContactFormErrors>({})
  const [feedback, setFeedback] = useState<{
    kind: 'error' | 'success'
    message: string
  } | null>(null)

  const handleChange =
    (field: keyof ContactFormValues) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = event.currentTarget.value
      setValues((current) => ({ ...current, [field]: value }))
      setErrors((current) => {
        const next = { ...current }
        delete next[field]
        return next
      })
      setFeedback(null)
    }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors = validateContact(values)
    setErrors(nextErrors)

    const firstInvalidField = (
      ['name', 'email', 'subject', 'message'] as const
    ).find((field) => nextErrors[field])

    if (firstInvalidField) {
      setFeedback({
        kind: 'error',
        message: 'Please correct the highlighted fields and submit again.',
      })
      window.requestAnimationFrame(() => {
        document.getElementById(`contact-${firstInvalidField}`)?.focus()
      })
      return
    }

    setFeedback({
      kind: 'success',
      message:
        'Validation passed, but your message has not been sent. This form is not connected to an email service yet.',
    })
  }

  return (
    <section
      aria-labelledby="contact-heading"
      className="px-5 py-20 sm:px-8 sm:py-28"
      id="contact"
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            description="Have a question or want to connect? Use the form or reach me directly through the links."
            eyebrow="Open channel / 06"
            id="contact-heading"
            title="Let’s make something memorable."
          />
        </ScrollReveal>

        <div className="grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
          <ScrollReveal>
            <form
              className="rounded-2xl border border-white/10 bg-panel p-6 sm:p-8"
              noValidate
              onSubmit={handleSubmit}
            >
              <p className="mb-6 text-sm leading-6 text-muted">
                Client-side validation only. Submitting does not send or store
                your message yet.
              </p>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    className="mb-2 block text-sm font-medium text-copy"
                    htmlFor="contact-name"
                  >
                    Name <span className="text-cyan">Required</span>
                  </label>
                  <input
                    autoComplete="name"
                    className="w-full rounded-lg border border-white/10 bg-void/70 px-4 py-3 text-copy outline-none transition placeholder:text-muted/60 focus:border-cyan/60 focus:ring-2 focus:ring-cyan/15"
                    id="contact-name"
                    name="name"
                    onChange={handleChange('name')}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    aria-invalid={Boolean(errors.name)}
                    required
                    value={values.name}
                  />
                  {errors.name && (
                    <p className="mt-2 text-sm text-magenta" id="contact-name-error">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    className="mb-2 block text-sm font-medium text-copy"
                    htmlFor="contact-email"
                  >
                    Email <span className="text-cyan">Required</span>
                  </label>
                  <input
                    autoComplete="email"
                    className="w-full rounded-lg border border-white/10 bg-void/70 px-4 py-3 text-copy outline-none transition placeholder:text-muted/60 focus:border-cyan/60 focus:ring-2 focus:ring-cyan/15"
                    id="contact-email"
                    name="email"
                    onChange={handleChange('email')}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    aria-invalid={Boolean(errors.email)}
                    required
                    type="email"
                    value={values.email}
                  />
                  {errors.email && (
                    <p className="mt-2 text-sm text-magenta" id="contact-email-error">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    className="mb-2 block text-sm font-medium text-copy"
                    htmlFor="contact-subject"
                  >
                    Subject <span className="text-cyan">Required</span>
                  </label>
                  <input
                    className="w-full rounded-lg border border-white/10 bg-void/70 px-4 py-3 text-copy outline-none transition placeholder:text-muted/60 focus:border-cyan/60 focus:ring-2 focus:ring-cyan/15"
                    id="contact-subject"
                    name="subject"
                    onChange={handleChange('subject')}
                    aria-describedby={
                      errors.subject ? 'contact-subject-error' : undefined
                    }
                    aria-invalid={Boolean(errors.subject)}
                    required
                    value={values.subject}
                  />
                  {errors.subject && (
                    <p
                      className="mt-2 text-sm text-magenta"
                      id="contact-subject-error"
                    >
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    className="mb-2 block text-sm font-medium text-copy"
                    htmlFor="contact-message"
                  >
                    Message <span className="text-cyan">Required</span>
                  </label>
                  <textarea
                    className="min-h-36 w-full resize-y rounded-lg border border-white/10 bg-void/70 px-4 py-3 text-copy outline-none transition placeholder:text-muted/60 focus:border-cyan/60 focus:ring-2 focus:ring-cyan/15"
                    id="contact-message"
                    name="message"
                    onChange={handleChange('message')}
                    aria-describedby={
                      errors.message ? 'contact-message-error' : undefined
                    }
                    aria-invalid={Boolean(errors.message)}
                    required
                    rows={5}
                    value={values.message}
                  />
                  {errors.message && (
                    <p
                      className="mt-2 text-sm text-magenta"
                      id="contact-message-error"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              {feedback && (
                <p
                  className={`mt-5 rounded-lg border px-4 py-3 text-sm leading-6 ${
                    feedback.kind === 'error'
                      ? 'border-magenta/30 bg-magenta/5 text-magenta'
                      : 'border-cyan/30 bg-cyan/5 text-cyan'
                  }`}
                  role={feedback.kind === 'error' ? 'alert' : 'status'}
                >
                  {feedback.message}
                </p>
              )}

              <button
                className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg bg-cyan px-5 py-3 font-semibold text-void transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
                type="submit"
              >
                <FaEnvelope aria-hidden="true" size={15} />
                Submit message
              </button>
            </form>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <aside className="h-full rounded-2xl border border-white/10 bg-panel p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.15em] text-cyan">
                Direct contact
              </p>
              <h3 className="mt-3 font-display text-xl font-semibold text-copy">
                Reach me here
              </h3>
              <a
                className="mt-5 inline-flex items-center gap-3 break-all text-copy transition hover:text-cyan focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
                href={`mailto:${profile.email}`}
              >
                <FaEnvelope aria-hidden="true" className="shrink-0 text-cyan" />
                {profile.email}
              </a>
              <div className="mt-7 border-t border-white/10 pt-6">
                <p className="mb-3 font-mono text-xs uppercase tracking-[0.15em] text-muted">
                  Elsewhere
                </p>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((link) => {
                    const Icon = link.icon

                    return (
                      <a
                        className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm text-muted transition hover:border-cyan/40 hover:text-cyan focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
                        href={link.href}
                        key={link.label}
                        rel="noreferrer"
                        target="_blank"
                      >
                        <Icon aria-hidden="true" size={16} />
                        {link.label}
                      </a>
                    )
                  })}
                </div>
              </div>
            </aside>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
