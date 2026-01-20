# 📋 Copilot Agentic Demo - Cheat Sheet

**Keep this open on a second screen!**

---

## Keyboard Shortcuts

| Action | Windows | Mac |
|--------|---------|-----|
| Open Copilot Chat | `Ctrl+Shift+I` | `Cmd+Shift+I` |
| Accept suggestion | `Tab` | `Tab` |
| Dismiss suggestion | `Esc` | `Esc` |
| Inline Chat | `Ctrl+I` | `Cmd+I` |

---

## The Three Acts

### ACT 1: Context Awareness (2 mins)

**Open:** `.github/copilot-instructions.md` (show briefly)

**Prompt:**
```
@workspace How should I format currency values in this project? And what are the customer loyalty tiers?
```

**What to say:** "Copilot reads our company standards automatically."

---

### ACT 2: The Big Agentic Task (6 mins) ⭐

**Switch to Agent mode first!**

**THE PROMPT (copy exactly):**
```
Implement the customer loyalty tier system. 

The getCustomerTier function in userService.js has a TODO - implement it to calculate tiers based on order history (Bronze < £500, Silver £500-1999, Gold £2000+).

Also implement the formatCustomerTier function in formatting.js to return a nice display object with tier name, colour, and emoji.

Then add a new API endpoint GET /api/customers/tiers that returns all customers with their tiers.

Finally, add tests for getCustomerTier in a new test file.

Run the tests to make sure everything works.
```

**Point out as it works:**
- "It's reading the codebase to understand the structure"
- "Notice it's using British English — 'colour' not 'color'"
- "Now it's running the tests..."
- "A test failed — watch it fix itself"

---

### ACT 3: Show It Works (2 mins)

```bash
npm start
```

Then:
```bash
curl http://localhost:3000/api/customers/tiers
```

---

## Backup Prompts (if main demo stalls)

### Quick Win #1: Bug Hunt
Open `src/api/orderService.js`, select `applyDiscount` function:
```
Review this function for bugs that would cost money in production
```

### Quick Win #2: Code Explanation
Open `src/api/analyticsService.js`, select `calculateCustomerLifetimeValue`:
```
Explain this function as if I'm a new developer joining the team
```

### Quick Win #3: Generate & Run Tests
```
Generate comprehensive Jest tests for validateUserRegistration in userService.js, run them, and fix any failures
```

---

## Recovery Commands

| Situation | What to type |
|-----------|-------------|
| Stuck mid-task | `Continue with the implementation` |
| Tests failing | `Read the error and fix the root cause` |
| Incomplete | `What's left to do? Finish it.` |
| Wrong approach | `Stop. Let's try a different approach.` |

---

## Terminal Commands

```bash
npm start      # Run the app (port 3000)
npm test       # Run Jest tests
```

---

## Key Files

| File | Purpose |
|------|---------|
| `.github/copilot-instructions.md` | Company coding standards |
| `src/api/userService.js` | Has TODO for tier function |
| `src/utils/formatting.js` | Has TODO for tier formatter |
| `src/api/orderService.js` | Has the discount bug |
| `src/app.js` | Express server (add endpoints here) |

---

## The Discount Bug (for reference)

**Wrong:**
```javascript
newTotal = order.total * (discount.value / 100);  // Charges 20% OF total
```

**Right:**
```javascript
newTotal = order.total * (1 - discount.value / 100);  // Gives 20% OFF
```

**Impact:** Customer gets charged 20% OF total, not 20% OFF! On a £1000 order with 20% discount, they pay £200 instead of £800.

---

## Key Talking Points

- ✅ "One prompt, four files, tests passing"
- ✅ "It follows our company standards automatically"
- ✅ "Watch it fix its own mistakes"
- ✅ "Not autocomplete — an AI teammate"
- ✅ "Not replacing developers — giving them superpowers"
