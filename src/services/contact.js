/**
 * Contact form transport.
 *
 * Set VITE_CONTACT_ENDPOINT in a .env file to any URL that accepts a JSON POST
 * ({ name, email, subject, message }) — your own Express route, Formspree, etc.
 * Until then the form reports that it is not connected and offers a pre-filled email,
 * so visitors never see a fake "message sent" state.
 */
const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT?.trim()

export const isContactConfigured = Boolean(ENDPOINT)

export class ContactNotConfiguredError extends Error {
  constructor() {
    super('Contact endpoint is not configured')
    this.name = 'ContactNotConfiguredError'
  }
}

export async function sendContactMessage(payload, { signal } = {}) {
  if (!ENDPOINT) throw new ContactNotConfiguredError()

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
    signal,
  })
  if (!res.ok) {
    let detail = ''
    try {
      detail = (await res.json())?.message ?? ''
    } catch {
      /* non-JSON error body */
    }
    throw new Error(detail || `Request failed (${res.status})`)
  }
  return res
}

export function buildMailto(to, { name, email, subject, message }) {
  const body = `${message.trim()}\n\n— ${name.trim()}${email.trim() ? ` (${email.trim()})` : ''}`
  return `mailto:${to}?subject=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(body)}`
}
