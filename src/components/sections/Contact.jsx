import { useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { profile, socials } from '../../data/content'
import { validateContact, LIMITS } from '../../utils/validateContact'
import { buildGmailUrl, buildMailto, isContactConfigured, sendContactMessage } from '../../services/contact'
import SectionLabel from '../ui/SectionLabel'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import { SplitHeading, Words } from '../ui/SplitText'

const EMPTY = { name: '', email: '', subject: '', message: '' }
const FIELDS = ['name', 'email', 'subject', 'message']

function Field({ name, label, error, as = 'input', value, inputRef, className = '', ...rest }) {
  const id = useId()
  const errId = `${id}-error`
  const Tag = as
  return (
    <div className={className}>
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="label">
          {label}
        </label>
        {name === 'message' && (
          <span className={`text-xs tabular-nums ${value.length > LIMITS.message ? 'text-coral-ink' : 'text-muted'}`}>
            {value.length}/{LIMITS.message}
          </span>
        )}
      </div>
      <Tag
        id={id}
        ref={inputRef}
        name={name}
        value={value}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errId : undefined}
        className={`mt-2 w-full border-b bg-transparent py-3 text-lg outline-none placeholder:text-ink/55 transition-colors duration-300 ${
          error ? 'border-coral' : 'border-ink/20 hover:border-ink/40 focus:border-ink'
        } ${as === 'textarea' ? 'min-h-32 resize-y' : ''}`}
        {...rest}
      />
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={errId}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-2 text-sm text-coral-ink"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

function ContactForm() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState({ type: 'idle', message: '' })
  const refs = useRef({})
  const honeypot = useRef(null)

  function update(e) {
    const { name, value } = e.target
    const next = { ...values, [name]: value }
    setValues(next)
    if (touched[name]) setErrors((prev) => ({ ...prev, [name]: validateContact(next)[name] }))
    if (status.type === 'error' || status.type === 'handoff') setStatus({ type: 'idle', message: '' })
  }

  function blur(e) {
    const { name } = e.target
    setTouched((t) => ({ ...t, [name]: true }))
    setErrors((prev) => ({ ...prev, [name]: validateContact(values)[name] }))
  }

  async function submit(e) {
    e.preventDefault()
    if (honeypot.current?.value) return // bot

    const found = validateContact(values)
    setErrors(found)
    setTouched({ name: true, email: true, subject: true, message: true })
    const firstInvalid = FIELDS.find((f) => found[f])
    if (firstInvalid) {
      refs.current[firstInvalid]?.focus()
      return
    }

    // No backend connected yet: hand the message to the visitor's email app (clearly labelled on the button).
    if (!isContactConfigured) {
      window.location.href = buildMailto(profile.email, values)
      setStatus({ type: 'handoff', message: '' })
      return
    }

    setStatus({ type: 'submitting', message: '' })
    try {
      await sendContactMessage({
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      })
      setStatus({ type: 'success', message: "Thank you! Your message has been sent. I'll get back to you soon." })
      setValues(EMPTY)
      setTouched({})
      setErrors({})
    } catch (err) {
      setStatus({
        type: 'error',
        message: `Your message couldn't be sent${err?.message ? ` (${err.message})` : ''}. Please try again, or email me at ${profile.email}.`,
      })
    }
  }

  const submitting = status.type === 'submitting'
  const bind = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: update,
    onBlur: blur,
    inputRef: (el) => (refs.current[name] = el),
  })

  return (
    <form noValidate onSubmit={submit} aria-label="Contact form" className="grid gap-8 sm:grid-cols-2">
      <Field label="Name" placeholder="Your name" autoComplete="name" maxLength={LIMITS.name} {...bind('name')} />
      <Field label="Email" type="email" inputMode="email" placeholder="you@example.com" autoComplete="email" maxLength={LIMITS.email} {...bind('email')} />
      <Field label="Subject" placeholder="What would you like to talk about?" maxLength={LIMITS.subject} className="sm:col-span-2" {...bind('subject')} />
      <Field label="Message" as="textarea" rows={4} placeholder="Tell me a little about your project or idea…" className="sm:col-span-2" {...bind('message')} />

      {/* spam trap, hidden from people and assistive tech */}
      <input ref={honeypot} type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <div aria-live="polite" className="sm:col-span-2 empty:hidden">
        {(status.type === 'success' || status.type === 'error') && (
          <p role={status.type === 'error' ? 'alert' : 'status'} className={`text-sm ${status.type === 'success' ? 'text-emerald-700' : 'text-coral-ink'}`}>
            {status.message}
          </p>
        )}
        {/* mailto: does nothing on devices without an email app, so always offer another way */}
        {status.type === 'handoff' && (
          <p role="status" className="text-sm leading-relaxed text-ink-2">
            Your email app should be open now. Nothing happened?{' '}
            <a href={buildGmailUrl(profile.email, values)} target="_blank" rel="noopener noreferrer" className="link-underline font-semibold text-ink">
              Send it with Gmail<span className="sr-only"> (opens in a new tab)</span>
            </a>{' '}
            or write to {profile.email}.
          </p>
        )}
      </div>

      <div className="flex flex-col-reverse items-start gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          {isContactConfigured ? 'I usually reply within a couple of days.' : 'Opens your email app with your message ready to send.'}
        </p>
        <Button type="submit" disabled={submitting} aria-busy={submitting}>
          {submitting ? 'Sending…' : isContactConfigured ? 'Send message →' : 'Send via email →'}
        </Button>
      </div>
    </form>
  )
}

/** Last chapter: heading, then links + form. */
export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative pt-16 pb-18 md:pt-20 md:pb-24">
      <div className="shell">
        <SectionLabel index={5} center>
          Contact
        </SectionLabel>
        <SplitHeading id="contact-title" className="heading justify-center text-center text-5xl leading-[0.95] md:text-7xl">
          <Words>Let's work</Words>
          <Words className="text-coral">together.</Words>
        </SplitHeading>
        <Reveal as="p" className="mx-auto mt-6 max-w-lg text-center leading-relaxed text-ink-2 md:text-lg">
          Have a role, a project or just want to say hello? My inbox is open.
        </Reveal>

        <div className="mt-10 grid gap-12 md:mt-14 lg:grid-cols-12">
          <Reveal variant="left" className="lg:col-span-4">
            <ul className="border-t border-ink/80">
              {socials.map(({ label, href, handle }) => {
                const external = href.startsWith('http')
                return (
                  <li key={label} className="border-b border-line">
                    <a
                      href={href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="group flex items-center justify-between gap-4 py-5"
                    >
                      <span className="min-w-0">
                        <span className="label block">{label}</span>
                        <span className="mt-1 block truncate font-semibold transition-colors group-hover:text-coral-ink">{handle}</span>
                      </span>
                      <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                        ↗
                      </span>
                      {external && <span className="sr-only">(opens in a new tab)</span>}
                    </a>
                  </li>
                )
              })}
            </ul>
          </Reveal>
          <Reveal delay={0.15} className="lg:col-span-7 lg:col-start-6">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
