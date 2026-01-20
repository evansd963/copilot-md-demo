// Formatting utilities for InsightHub
// All monetary values should use British Pounds (GBP)
// All dates should use British English format

/**
 * Formats a number as British Pounds with proper symbol and comma separators
 * @param {number} amount - The amount to format
 * @returns {string} Formatted currency string (e.g., "£1,234.56")
 */
export function formatGBP(amount) {
  if (typeof amount !== 'number' || isNaN(amount)) return '£0.00';
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
  }).format(amount);
}

/**
 * Formats a date as "15th January 2025" with ordinal suffix
 * @param {Date} date - The date to format
 * @returns {string} Formatted date string with ordinal
 */
export function formatDateWithOrdinal(date) {
  if (!(date instanceof Date) || isNaN(date)) return 'Invalid Date';
  
  const day = date.getDate();
  const month = date.toLocaleString('en-GB', { month: 'long' });
  const year = date.getFullYear();

  const getOrdinalSuffix = (n) => {
    if (n > 3 && n < 21) return 'th';
    switch (n % 10) {
      case 1: return 'st';
      case 2: return 'nd';
      case 3: return 'rd';
      default: return 'th';
    }
  };

  return `${day}${getOrdinalSuffix(day)} ${month} ${year}`;
}

/**
 * Calculates percentage change between two values, handles division by zero
 * @param {number} oldValue - The original value
 * @param {number} newValue - The new value
 * @returns {number} The percentage change
 */
export function calculatePercentageChange(oldValue, newValue) {
  if (oldValue === 0) {
    return newValue === 0 ? 0 : Infinity;
  }
  return ((newValue - oldValue) / Math.abs(oldValue)) * 100;
}

// TODO: Implement customer tier badge formatter
// Should return an object with: { tier: 'Gold', colour: '#FFD700', icon: '👑' }
// Tiers: Bronze (< £500), Silver (£500-£1999), Gold (£2000+)
export function formatCustomerTier(totalSpend) {
  // Not yet implemented - see copilot-instructions.md for tier definitions
}

// TODO: Implement order status formatter
// Should return formatted status with appropriate emoji
// e.g., "completed" → "✅ Completed", "pending" → "⏳ Pending"
export function formatOrderStatus(status) {
  // Not yet implemented
}