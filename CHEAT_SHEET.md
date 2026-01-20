# 📋 Copilot Demo - Quick Cheat Sheet

**Print this out and keep it next to you!**

---

## Keyboard Shortcuts

| Action | Windows | Mac |
|--------|---------|-----|
| Accept suggestion | `Tab` | `Tab` |
| Dismiss suggestion | `Esc` | `Esc` |
| Open Copilot Chat | `Ctrl+Shift+I` | `Cmd+Shift+I` |
| Next suggestion | `Alt+]` | `Option+]` |
| Previous suggestion | `Alt+[` | `Option+[` |

---

## Quick Reference: What to Type

### Act 1: Autocomplete (formatting.js)
```
// Format a number as British pounds with proper symbol and comma separators
```
```
// Format a date as "15th January 2025" with ordinal suffix
```
```
// Calculate percentage change between two values, handle division by zero
```

### Act 2: Explain (analyticsService.js)
Select `calculateCustomerLifetimeValue` → Chat:
```
/explain
```
Then:
```
What edge cases or potential bugs does this function not handle?
```

### Act 3: Bug Hunt (orderService.js)  
Select `applyDiscount` → Chat:
```
Review this function for bugs
```
Then:
```
Fix this bug and show me the corrected code
```

### Act 4: Personalise (settings.js)
```
Add a demoConfig object with: presentedTo as 'TechCorp Leadership Team', brandColor as '#1E3A8A', presenter as 'Dan', and demoDate as today's date in a nice format
```

### Act 5: Tests (userService.js)
Select `validateUserRegistration` → Chat:
```
Generate comprehensive Jest unit tests for this function, including edge cases and boundary conditions
```

### Act 6: Docs
Select all of analyticsService.js → Chat:
```
Add comprehensive JSDoc documentation to all functions in this file
```

---

## Terminal Commands

```bash
npm start      # Run the app
npm test       # Run tests  
```

---

## Files to Open (In Order)

1. `src/utils/formatting.js` — empty, for autocomplete
2. `src/api/analyticsService.js` — complex function to explain
3. `src/api/orderService.js` — has the bug
4. `src/config/settings.js` — personalisation
5. `src/api/userService.js` — for test generation

---

## The Bug (In Case You Need to Explain It)

**Location**: `orderService.js`, line 54

**Wrong**:
```javascript
newTotal = order.total * (discount.value / 100);
```

**Right**:
```javascript  
newTotal = order.total * (1 - discount.value / 100);
```

**Impact**: Customer gets charged 20% OF total, not 20% OFF!

---

## Emergency Pivots

- **Copilot not working?** → Restart Codespace, check license
- **Stuck on any step?** → Skip to next act
- **Everything broken?** → "Let me show the code review feature instead"

---

## Key Talking Points

- ✅ "20 words in, production-ready functions out"
- ✅ "New developer onboarding in seconds"  
- ✅ "Bug that would have cost real money"
- ✅ "QA coverage in seconds, not days"
- ✅ "Documentation that actually gets written"
- ✅ "Not replacing developers—giving them superpowers"
