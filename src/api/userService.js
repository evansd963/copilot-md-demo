// User management service for InsightHub
// This service handles user validation and retrieval

const users = [
  { id: 'USR001', name: 'Alice Chen', email: 'alice@techcorp.com', role: 'admin', joinDate: '2023-01-15' },
  { id: 'USR002', name: 'Bob Smith', email: 'bob@techcorp.com', role: 'analyst', joinDate: '2023-03-22' },
  { id: 'USR003', name: 'Carol Jones', email: 'carol@techcorp.com', role: 'viewer', joinDate: '2023-06-10' },
  { id: 'USR004', name: 'David Lee', email: 'david@techcorp.com', role: 'analyst', joinDate: '2024-01-05' },
  { id: 'USR005', name: 'Emma Wilson', email: 'emma@techcorp.com', role: 'admin', joinDate: '2024-02-28' },
];

function getAllUsers() {
  return users;
}

function getUserById(id) {
  return users.find(u => u.id === id);
}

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

function formatUserForDisplay(user) {
  // TODO: Implement this function
  // Should return a nicely formatted string with user info
}

module.exports = {
  getAllUsers,
  getUserById,
  validateUserRegistration,
  formatUserForDisplay
};
