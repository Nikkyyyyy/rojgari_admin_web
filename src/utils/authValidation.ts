const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const nepalMobilePattern = /^(97|98)\d{8}$/
const resetCodePattern = /^\d{6}$/

export function validateRequired(value: string, message: string): string {
  return value.trim() ? '' : message
}

export function validateEmail(value: string): string {
  const requiredError = validateRequired(value, 'Email is required.')
  if (requiredError) return requiredError
  return emailPattern.test(value.trim()) ? '' : 'Enter a valid email address.'
}

export function validatePassword(value: string): string {
  if (!value) return 'Password is required.'
  return value.length >= 8 ? '' : 'Password must contain at least 8 characters.'
}

export function validateFullName(value: string): string {
  if (!value.trim()) return 'Full name is required.'
  const meaningfulCharacters = value.replace(/\s/g, '').length
  return meaningfulCharacters >= 2
    ? ''
    : 'Full name must contain at least 2 meaningful characters.'
}

export function validateNepalMobile(value: string): string {
  const trimmedValue = value.trim()
  if (!trimmedValue) return 'Phone number is required.'
  return nepalMobilePattern.test(trimmedValue)
    ? ''
    : 'Enter a 10-digit Nepal mobile number starting with 97 or 98.'
}

export function validateConfirmation(
  value: string,
  password: string,
): string {
  if (!value) return 'Please confirm your password.'
  return value === password ? '' : 'Passwords must match.'
}

export function validateResetCode(value: string): string {
  if (!value) return 'Verification code is required.'
  return resetCodePattern.test(value)
    ? ''
    : 'Enter the complete 6-digit verification code.'
}
