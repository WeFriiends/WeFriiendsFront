// Contract with the Auth0 post-login Action "Force email verification", shared with the iOS app.
const EMAIL_NOT_VERIFIED_PREFIX = 'EMAIL_NOT_VERIFIED:'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_EMAIL_LENGTH = 254

export type UnverifiedEmailError = {
  email: string | null
}

// error_description comes from the URL and can be crafted by anyone,
// so only a well-formed email is passed on to be displayed.
function toSafeEmail(value: string): string | null {
  return value.length <= MAX_EMAIL_LENGTH && EMAIL_PATTERN.test(value)
    ? value
    : null
}

export function parseUnverifiedEmailError(
  errorDescription: string | null
): UnverifiedEmailError | null {
  if (!errorDescription?.startsWith(EMAIL_NOT_VERIFIED_PREFIX)) return null

  const email = errorDescription.slice(EMAIL_NOT_VERIFIED_PREFIX.length)
  return { email: toSafeEmail(email) }
}

export function getUnverifiedEmailFromState(state: unknown): string | null {
  return typeof state === 'object' &&
    state !== null &&
    'email' in state &&
    typeof state.email === 'string'
    ? state.email
    : null
}
