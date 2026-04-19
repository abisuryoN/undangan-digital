/**
 * Sanitize a string to prevent XSS attacks.
 * Removes HTML tags and encodes special characters.
 */
export function sanitize(str) {
  if (!str || typeof str !== 'string') return ''
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;')
}

/**
 * Sanitize and return plain text (no HTML entities, just strips tags).
 */
export function sanitizePlain(str) {
  if (!str || typeof str !== 'string') return ''
  // Remove all HTML tags
  const clean = str.replace(/<[^>]*>/g, '')
  // Limit length
  return clean.substring(0, 200)
}
