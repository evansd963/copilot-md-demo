// User management service for InsightHub
// This service handles user data, validation, and loyalty tiers

const users = [
  { id: 'USR001', name: 'Alice Chen', email: 'alice@techcorp.com', role: 'admin', joinDate: '2023-01-15' },
  { id: 'USR002', name: 'Bob Smith', email: 'bob@techcorp.com', role: 'analyst', joinDate: '2023-03-22' },
  { id: 'USR003', name: 'Carol Jones', email: 'carol@techcorp.com', role: 'viewer', joinDate: '2023-06-10' },
  { id: 'USR004', name: 'David Lee', email: 'david@techcorp.com', role: 'analyst', joinDate: '2024-01-05' },
  { id: 'USR005', name: 'Emma Wilson', email: 'emma@techcorp.com', role: 'admin', joinDate: '2024-02-28' },
];

/**
 * Retrieves all users from the system
 * @returns {Array} Array of user objects
 */
function getAllUsers() {
  return users;
}

/**
 * Finds a user by their unique ID
 * @param {string} id - The user ID to search for
 * @returns {Object|undefined} The user object or undefined if not found
 */
function getUserById(id) {
  return users.find(u => u.id === id);
}

/**
 * Validates user registration data
 * @param {Object} userData - The user data to validate
 * @returns {Object} Validation result with valid flag and errors array
 */
function validateUserRegistration(userData) {
  const errors = [];
  
  if (!userData.email || !userData.email.includes('@')) {
    errors.push('Valid email is required');
  }
  
  if (!userData.password || userData.password.length < 8) {
    errors.push('Password must be at least 8 characters');
  }
  
  if (userData.age && (userData.age < 18 || userData.age > 120)) {
    errors.push('Age must be between 18 and 120');
  }
  
  return { valid: errors.length === 0, errors };
}

/**
 * Formats a user object for display in the UI
 * @param {Object} user - The user object to format
 * @returns {string} Formatted user string
 */
function formatUserForDisplay(user) {
  if (!user) return 'Unknown User';
  return `${user.name} (${user.role}) - ${user.email}`;
}

// TODO: Implement customer loyalty tier calculation
// Should determine tier based on total order value:
// - Bronze: < £500 total spend
// - Silver: £500 - £1,999 total spend
// - Gold: £2,000+ total spend
// See copilot-instructions.md for full tier definitions
function getCustomerTier(customerId, orders) {
  // Not yet implemented
  // Hint: Filter orders by customerId, sum the totals, return tier name
}

// TODO: Implement function to get all customers with their tiers
// Should return array of { user, tier, totalSpend } objects
function getAllCustomersWithTiers(orders) {
  // Not yet implemented
}

module.exports = {
  getAllUsers,
  getUserById,
  validateUserRegistration,
  formatUserForDisplay,
  getCustomerTier,
  getAllCustomersWithTiers
};
