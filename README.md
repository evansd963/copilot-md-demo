# 🚀 GitHub Copilot Agentic Demo

A **10-minute mind-blowing demo** of GitHub Copilot's agentic capabilities for executives. Show AI that understands your codebase, follows your standards, and autonomously implements features across multiple files.

## Quick Start

1. **Fork this repository** to your GitHub account
2. Click **Code** → **Codespaces** → **Create codespace on main**
3. Wait ~2 minutes for the environment to build
4. Open `DEMO_SCRIPT.md` and follow the 3-act script

## What Makes This Demo Different

| Old Demos (2024) | This Demo (2026) |
|-----------------|------------------|
| Autocomplete from comments | **Autonomous multi-file edits** |
| Explain one function | **@workspace understands everything** |
| Generate tests to paste | **Runs tests, fixes failures** |
| Manual copy-paste | **Agent mode does it all** |

## The Three Acts

| Act | Duration | What Happens |
|-----|----------|--------------|
| **1. Context** | 2 mins | Show Copilot knows your coding standards via `copilot-instructions.md` |
| **2. Agentic** | 6 mins | One prompt → 4 files edited → tests written & run → feature complete |
| **3. Result** | 2 mins | Show the working feature, deliver the close |

## What's Included

| File | Purpose |
|------|---------|
| `DEMO_SCRIPT.md` | Full 3-act script with talking points |
| `CHEAT_SHEET.md` | Quick reference + backup prompts |
| `.github/copilot-instructions.md` | Project context for Copilot |
| `src/` | Demo application with TODOs for agent |
| `.devcontainer/` | Pre-configured environment |

## The Demo Application: InsightHub

A business analytics dashboard designed for the agentic demo:
- **TODO stubs** in `userService.js` and `formatting.js` for agent to implement
- **Intentional bug** in `orderService.js` for backup demo
- **Custom instructions** defining British English, GBP currency, tier definitions
- **Clean separation** of concerns for impressive multi-file edits

## Prerequisites

- GitHub account with Copilot license
- Modern web browser
- That's it!

## Demo Duration

**10 minutes** — tight, punchy, impressive.

## The Big Prompt

This is the main agentic task (Act 2):

```
Implement the customer loyalty tier system. 

The getCustomerTier function in userService.js has a TODO - implement it to calculate tiers based on order history (Bronze < £500, Silver £500-1999, Gold £2000+).

Also implement the formatCustomerTier function in formatting.js to return a nice display object with tier name, colour, and emoji.

Then add a new API endpoint GET /api/customers/tiers that returns all customers with their tiers.

Finally, add tests for getCustomerTier in a new test file.

Run the tests to make sure everything works.
```

## Licence

MIT — Use freely for your demos!
