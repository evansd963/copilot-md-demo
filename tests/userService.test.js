const { validateUserRegistration } = require('../src/api/userService');

describe('User Service', () => {
  describe('validateUserRegistration', () => {
    
    test('should return valid for correct user data', () => {
      const userData = {
        email: 'test@example.com',
        password: 'securepassword123'
      };
      const result = validateUserRegistration(userData);
      expect(result.valid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    test('should reject missing email', () => {
      const userData = {
        password: 'securepassword123'
      };
      const result = validateUserRegistration(userData);
      expect(result.valid).toBe(false);
      expect(result.errors).toContain('Valid email is required');
    });

    // TODO: Add more comprehensive tests
    // Ask Copilot to generate tests for:
    // - Invalid email formats
    // - Password too short
    // - Age validation (boundary cases)
    // - Empty inputs
    // - Special characters
    
  });
});
