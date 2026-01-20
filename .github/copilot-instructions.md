# Copilot Instructions for InsightHub

## Project Overview
InsightHub is a B2B analytics dashboard for enterprise customers. It provides business intelligence, customer analytics, and order management capabilities.

## Coding Standards

### Language & Style
- Use **British English** for all comments, strings, and documentation (e.g., "colour" not "color", "organisation" not "organization")
- Use **ES6+ JavaScript** features (arrow functions, destructuring, template literals)
- Prefer `const` over `let`, never use `var`
- Use meaningful variable names that describe business concepts

### Documentation
- All functions must have **JSDoc comments** with @param and @returns
- Include @throws for functions that can throw errors
- Add inline comments for complex business logic

### Error Handling
- All public functions must validate their inputs
- Return structured error objects: `{ success: false, error: 'message' }`
- Never throw exceptions in API handlers; catch and return error responses

### Testing
- Use **Jest** for all tests
- Test file naming: `*.test.js` in the `tests/` folder
- Each test should have a descriptive name explaining the scenario
- Include edge cases: null, undefined, empty arrays, boundary values

## Business Domain

### Customer Tiers
Customers are categorised into loyalty tiers based on their total order value:
- **Bronze**: Less than £500 total spend
- **Silver**: £500 - £1,999 total spend  
- **Gold**: £2,000+ total spend

### Currency
- All monetary values are in **British Pounds (GBP)**
- Format as `£1,234.56` with comma separators
- Always round to 2 decimal places

### Date Formats
- Display dates as: "15th January 2025" (with ordinal suffix)
- Store dates as ISO 8601: "2025-01-15"

## File Structure
```
src/
  api/         # Backend services (userService, orderService, analyticsService)
  config/      # Configuration (settings.js)
  utils/       # Utility functions (formatting, validation)
  app.js       # Express server
public/        # Frontend (index.html, styles.css)
tests/         # Jest test files
```

## API Conventions
- All API routes start with `/api/`
- Return JSON responses with consistent structure
- Use HTTP status codes appropriately (200, 400, 404, 500)
