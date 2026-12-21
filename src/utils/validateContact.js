const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const LIMITS = { name: 80, email: 120, subject: 120, message: 2000 }

/** Returns an object of field -> error message. Empty object means valid. */
export function validateContact(values) {
  const errors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const subject = values.subject.trim()
  const message = values.message.trim()

  if (!name) errors.name = 'Please enter your name.'
  else if (name.length < 2) errors.name = 'Name looks a little short.'

  if (!email) errors.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address.'

  if (!subject) errors.subject = 'Please add a subject.'
  else if (subject.length < 3) errors.subject = 'Subject should be at least 3 characters.'

  if (!message) errors.message = 'Please write a message.'
  else if (message.length < 20) errors.message = 'Please write at least 20 characters.'
  else if (message.length > LIMITS.message) errors.message = `Please keep it under ${LIMITS.message} characters.`

  return errors
}
