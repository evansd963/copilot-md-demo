# 🚀 GitHub Copilot Agentic Demo Script

## The Pitch (20 seconds)

> "I'm going to show you something that would have seemed like science fiction two years ago. An AI that understands your entire codebase, follows your company's coding standards, and can autonomously implement features across multiple files. Not autocomplete — **an AI teammate**."

---

## Pre-Demo Checklist ✅

**Before the demo:**
- [ ] Open GitHub → This repo → **Code** → **Codespaces** → **Create codespace on main**
- [ ] Wait for container to build (~2 mins)
- [ ] Verify Copilot icon appears in status bar
- [ ] Run `npm test` to verify tests pass
- [ ] Open Copilot Chat (Ctrl/Cmd + Shift + I)
- [ ] **Close all files** — we'll open them fresh

**Just before:**
- [ ] Increase font size: `Cmd/Ctrl + +` (do this 2-3 times)
- [ ] Turn on Do Not Disturb

---

## ACT 1: "Copilot Knows Your Company" (2 mins)

### The Setup
> "First, let me show you something powerful. We've given Copilot context about our organisation."

### Demo Steps

1. **Open `.github/copilot-instructions.md`** — scroll through it briefly
   
   > "This file tells Copilot our coding standards, our business domain, even things like 'we use British English' and 'customers have Bronze, Silver, and Gold tiers'. Copilot reads this for every interaction."

2. **Open Copilot Chat** and type:
   ```
   @workspace How should I format currency values in this project? And what are the customer loyalty tiers?
   ```

3. **Wait for response** — Copilot should reference the instructions file and explain GBP formatting + tier thresholds

### Talking Point
> "I didn't tell it those rules just now. It learned them from our instructions file. Every developer on the team gets the same consistent guidance, automatically."

---

## ACT 2: "The Agentic Task" (6 mins) ⭐ THE MAIN EVENT

### The Setup
> "Now watch this. I'm going to give Copilot a real feature request — the kind that would normally take a developer an afternoon. One prompt. Multiple files. Let's go."

### The Big Ask

**In Copilot Chat, switch to Agent mode** (click the mode selector or use the dropdown), then type:

```
Implement the customer loyalty tier system. 

The getCustomerTier function in userService.js has a TODO - implement it to calculate tiers based on order history (Bronze < £500, Silver £500-1999, Gold £2000+).

Also implement the formatCustomerTier function in formatting.js to return a nice display object with tier name, colour, and emoji.

Then add a new API endpoint GET /api/customers/tiers that returns all customers with their tiers.

Finally, add tests for getCustomerTier in a new test file.

Run the tests to make sure everything works.
```

### What to Point Out (as Copilot works)

**As it edits userService.js:**
> "Watch — it's reading the orders to understand the data structure... now implementing the tier logic with the exact thresholds from our instructions file."

**As it edits formatting.js:**
> "It's jumping to another file now. See how it's using British English — 'colour' not 'color'. That's from our instructions."

**As it creates the API endpoint:**
> "Now it's wiring up a new endpoint... it knows our API conventions from the codebase."

**As it creates/runs tests:**
> "And now tests. Watch — it's actually running them..."

**If tests fail:**
> "Perfect — a test failed. Watch what happens... it reads the error, understands the problem, and fixes it. This is the game-changer."

### Talking Point (when complete)
> "One prompt. Four files touched. Tests written and passing. That's not autocomplete — that's an AI developer who understands the whole system."

---

## ACT 3: "See It Work" (2 mins)

### Demo Steps

1. **In the terminal, run:**
   ```bash
   npm start
   ```

2. **Open the browser** (should auto-open, or click localhost:3000)

3. **In a new terminal or browser, test the new endpoint:**
   ```bash
   curl http://localhost:3000/api/customers/tiers
   ```
   
   Or just show: "We could add this to the dashboard UI with another prompt."

### The Close

> "Let's recap what just happened:
>
> - Copilot understood our **company coding standards** from a config file
> - It implemented a **complete feature across 4 files** from a single prompt
> - It wrote **tests** and **ran them** — fixing its own mistakes
> - It followed our conventions: British English, GBP formatting, our tier definitions
>
> This isn't a typing assistant. This is a **junior developer who never sleeps, never forgets the coding standards, and works at machine speed.**
>
> **The question isn't whether AI will change software development. It's whether your competitors are already using this.**"

---

## Backup Prompts 🆘

If the big ask stalls, try these smaller "wow" moments:

### Quick Win #1: Bug Hunt (2 mins)
Open `src/api/orderService.js`, select the `applyDiscount` function, then ask:
```
Review this function for bugs that would cost money in production
```
*(There's a bug where percentage discount calculates wrongly)*

### Quick Win #2: Explain Complex Code (1 min)
Open `src/api/analyticsService.js`, select `calculateCustomerLifetimeValue`, ask:
```
Explain this function as if I'm a new developer joining the team
```

### Quick Win #3: Generate Tests (2 mins)
```
Generate comprehensive Jest tests for the validateUserRegistration function in userService.js, run them, and fix any that fail
```

---

## Troubleshooting

| If this happens... | Do this... |
|-------------------|-----------|
| Agent not working | Check you're in Agent mode (not Ask or Edit) |
| Copilot seems stuck | Say "Continue" or rephrase the prompt |
| Tests keep failing | "Read the error carefully and fix the root cause" |
| Feature incomplete | "What's left to do? Complete the implementation" |
| Total disaster | "Let me show you a simpler example" → Quick Win #1 |

---

## Questions You'll Get

**"How does it know our coding standards?"**
> "The `.github/copilot-instructions.md` file. Every team can define their own. It's version-controlled like any other code."

**"Is this secure? Does our code leave the organisation?"**
> "With Copilot Business and Enterprise, your code is never used to train models. It stays private."

**"What if it makes mistakes?"**
> "It does, sometimes. But it's like having a junior developer — you review the work. The difference is this junior works 100x faster."

**"How much does this cost?"**
> "About $19-39/month per developer. If it saves an hour a week, it pays for itself in day one."

**"Will this replace our developers?"**
> "No — it replaces the tedious parts of their job. Your developers will do more interesting work, faster. The ones using these tools will outperform those who don't."

