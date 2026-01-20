// Validation utilities for InsightHub

function isValidEmail(email) {
  // Basic email validation
  return email && email.includes('@') && email.includes('.');
}

function isValidPassword(password) {
  // Password must be at least 8 characters
  return password && password.length >= 8;
}

// TODO: Add more validation functions
// - isValidPhoneNumber
// - isValidPostcode (UK format)
// - isValidCreditCard (just format, not actual validation)
// - isValidDate

module.exports = {
  isValidEmail,
  isValidPassword
};
