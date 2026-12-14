import {
  getUnverifiedEmailFromState,
  parseUnverifiedEmailError,
} from 'utils/emailVerification'

describe('parseUnverifiedEmailError', () => {
  it('extracts the email from the EMAIL_NOT_VERIFIED format', () => {
    expect(
      parseUnverifiedEmailError('EMAIL_NOT_VERIFIED:user+test@gmail.com')
    ).toEqual({ email: 'user+test@gmail.com' })
  })

  it('drops a value that is not an email', () => {
    expect(
      parseUnverifiedEmailError(
        'EMAIL_NOT_VERIFIED:Your account is blocked, call +1 234 567'
      )
    ).toEqual({ email: null })
    expect(parseUnverifiedEmailError('EMAIL_NOT_VERIFIED:')).toEqual({
      email: null,
    })
  })

  it('drops an email longer than 254 characters', () => {
    const longEmail = `${'a'.repeat(250)}@gmail.com`
    expect(
      parseUnverifiedEmailError(`EMAIL_NOT_VERIFIED:${longEmail}`)
    ).toEqual({ email: null })
  })

  it('ignores unrelated errors', () => {
    expect(parseUnverifiedEmailError(null)).toBeNull()
    expect(parseUnverifiedEmailError('Invalid state')).toBeNull()
    expect(
      parseUnverifiedEmailError('Please verify your email before logging in.')
    ).toBeNull()
  })
})

describe('getUnverifiedEmailFromState', () => {
  it('reads a string email only', () => {
    expect(getUnverifiedEmailFromState({ email: 'user@gmail.com' })).toBe(
      'user@gmail.com'
    )
    expect(getUnverifiedEmailFromState({ email: null })).toBeNull()
    expect(getUnverifiedEmailFromState(null)).toBeNull()
  })
})
