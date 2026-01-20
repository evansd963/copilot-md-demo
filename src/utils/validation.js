// Validation utilities for InsightHub
// These functions ensure data integrity across the platform

/**
 * Validates an email address format
 * @param {string} email - The email address to validate
 * @returns {boolean} True if email is valid
 */
function isValidEmail(email) {
  if (!email || typeof email !== 'string') return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validates password meets security requirements
 * @param {string} password - The password to validate
 * @returns {boolean} True if password meets requirements
 */
function isValidPassword(password) {
  // Password must be at least 8 characters
  return password && typeof password === 'string' && password.length >= 8;
}

// TODO: Implement UK phone number validation
// Should accept formats like: 07911 123456, +44 7911 123456, 020 7946 0958
function isValidPhoneNumber(phone) {
  // Not yet implemented
}

// TODO: Implement UK postcode validation  
// Valid formats: SW1A 1AA, M1 1AE, B33 8TH, CR2 6XH, DN55 1PT
function isValidPostcode(postcode) {
  // Not yet implemented
}

// TODO: Implement order ID validation
// Order IDs follow pattern: ORD followed by 3 digits (e.g., ORD001)
function isValidOrderId(orderId) {
  // Not yet implemented
}

// TODO: Implement customer tier validation
// Valid tiers are: Bronze, Silver, Gold (case-insensitive)
function isValidCustomerTier(tier) {
  // Not yet implemented
}

module.exports = {
  isValidEmail,
  isValidPassword,
  isValidPhoneNumber,
  isValidPostcode,
  isValidOrderId,
  isValidCustomerTier
};
