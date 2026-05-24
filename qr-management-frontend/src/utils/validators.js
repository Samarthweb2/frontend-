/**
 * Validate email format
 */
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Validate password strength
 */
export const validatePassword = (password) => {
  if (password.length < 8) return false
  // At least one uppercase letter
  if (!/[A-Z]/.test(password)) return false
  // At least one lowercase letter
  if (!/[a-z]/.test(password)) return false
  // At least one digit
  if (!/\d/.test(password)) return false
  return true
}

/**
 * Validate phone number
 */
export const validatePhoneNumber = (phone) => {
  const phoneRegex = /^[\d\s\-\+\(\)]+$/
  return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10
}

/**
 * Validate URL format
 */
export const validateURL = (url) => {
  try {
    new URL(url)
    return true
  } catch (err) {
    return false
  }
}

/**
 * Validate QR code data
 */
export const validateQRData = (data) => {
  if (!data || typeof data !== 'string') return false
  if (data.length < 1) return false
  if (data.length > 2953) return false // QR code max capacity
  return true
}

/**
 * Validate form required fields
 */
export const validateRequiredFields = (fields) => {
  const errors = {}
  for (const [key, value] of Object.entries(fields)) {
    if (!value || (typeof value === 'string' && value.trim() === '')) {
      errors[key] = `${key} is required`
    }
  }
  return errors
}

/**
 * Validate input length
 */
export const validateLength = (value, min, max) => {
  const length = String(value).length
  return length >= min && length <= max
}

/**
 * Sanitize user input
 */
export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return ''
  return input
    .replace(/[<>]/g, '') // Remove angle brackets
    .trim()
}
