# SYSTEM DASHBOARD — V1 Canonical Spec

> **Version:** 1.0.0  
> **Last Updated:** 2026-03-30  
> **Status:** Built and verified

---

## Project Overview

Single-page, localStorage-persisted personal operating system dashboard. 12 modules, dark-mode design, integrated Pattern Intelligence layer. Vanilla HTML/CSS/JS — zero frameworks, zero dependencies.

**Location:** `C:\GitHub Local\system-dashboard\`

---

## File Structure

```
system-dashboard/
├── index.html    # App shell, side nav, 12 section containers, modals
├── styles.css    # Dark-mode design system (CSS custom properties)
├── data.js       # Laws library, quote banks, state schema, Pricing OS seeds
├── app.js        # All module logic (single concatenated file)
├── PLAN.md       # This file — canonical spec
└── README.md     # User-facing project overview
```

---

## Architecture Decisions

| Decision | Rationale |
|----------|-----------|
| Single `app.js` file | Avoids ES Module + `file://` issues; works with simple file open |
| No build step | Copy folder → open `index.html` → working app |
| CSS custom properties | Single source for theming; font-size toggle adjusts `--font-base` |
| localStorage with quota monitor | Zero dependencies, instant persistence, warns at 80% capacity |
| Hash-based routing | Works without server, bookmarkable sections, 404 → dashboard fallback |
| Input sanitization via `textContent` + strip on input | Prevents XSS from journal entries and user content |
| Deterministic quote rotation | `daysSinceEpoch % totalQuotes` — same quote all day, predictable cycle |
| `createdAt` on all entry types | History/Progress modules depend on timestamps |
| `state.meta.lastModified` | Export integrity — user knows which export is newer |
| `migrateState()` from day one | Forward-compatible; prevents data loss on schema changes |

---

## Modules

### Dashboard
- Identity statement banner (top)
- Quick Actions bar: Morning Cal, Night Audit, New Journal, Log System
- Cards: Streak, Revenue vs Goal, Activity, Top Patterns
- Quote of the Day (deterministic rotation)
- System overview cards (Income, Business, Knowledge, Energy)
- Urgency banners: "Morning not calibrated", "Night audit at risk", "Week closing"

### Systems
- 4 system cards: Income, Business, Knowledge, Energy
- Each has: toggleable checklist, notes textarea
- Business: weekly metrics (leads, calls, revenue)
- Energy: daily scores (sleep, focus, energy, 1-10)

### Morning Calibration
- Identity statement at top (reinforcement touch point 1)
- Morning quote (Identity/Structure/Execution categories)
- Form: focus, priority system, identity intention, energy level
- "Lock In" ritual button with scale animation
- Shows completion state if already done today

### Night Audit
- Night quote (Leverage/Reality/Patterns categories)
- Form: win, lesson, alignment (yes/no/partial), tomorrow's priority, energy
- "Close the Day" ritual button with animation
- 3-day alignment drift detection (warns if 3 consecutive "No")
- Identity statement as closing affirmation (reinforcement touch point 2)

### Weekly Review
- Week metrics summary: calibrations, audits, revenue vs goal, journal count
- Form: top win, biggest lesson, next week focus, alignment score (1-10)
- Week-closing urgency banner (Friday evening onward)

### Pattern Intelligence
Three tabs:

**Laws Library**
- 17 laws with full detail: essence, explanation, why it matters, healthy/shadow expression, warning signs, diagnostic questions, examples by domain (physical, mental, social, business, spiritual), quotes, related laws
- Full-text search + category filter (Identity, Structure, Execution, Leverage, Reality)
- Click-through detail view with back navigation

**Pattern Mapper**
- 5 guided prompts: situation, tension, dominant law (dropdown), insight, action
- Saved patterns list with law tags and timestamps

**Pattern Decoder**
- Unlocks at 3+ mapped patterns
- Shows: trend rankings, growth signals, potential traps
- References dominant law with healthy expression guidance

### Journal
- CRUD: create, edit, delete entries
- 7 templates: Free Reflection, Situation Analysis, Lesson, Relationship Audit, Business Audit, Identity Audit, System Note
- Tags (comma-separated, max 20 per entry)
- Search across content and tags
- Filter by template
- Max 50,000 chars per entry

### Reinforcement
Four tabs:
- **Daily**: Deterministic quote of the day with copy + save
- **Random**: Random quote with shuffle button
- **Favorites**: User-saved quotes with remove
- **Browse All**: All quotes organized by category

### Pricing OS
Four tabs:

**Doctrine**
- 7 non-negotiable pricing statements
- Metrics: min project price ($500), min quick task ($150), deposit (50%), revisions (2)
- Policies: rush fee, retainer boundaries, partner rates

**Offer Library**
- 5 seed offers: Business Formation, Website Build, Event Photography, Quick-Turn Design, Digital Product
- CRUD modal: name, category, pricing model, base price, range, scope, turnaround, revisions
- Categories: Setup Concierge, Website/Revamp, Photography, Design/Creative, Digital Products, Consulting/Strategy
- Pricing models: Fixed, Retainer, Event Rate, Day Rate, Hourly, Subscription, Licensing, Custom Quote

**Quote Builder**
- Dynamic line items (name + price)
- Running total
- Save quotes with notes
- Copy summary to clipboard
- Saved quotes history

**Pricing Reviews**
- Weekly pricing review form: what worked, adjustments needed, biggest insight
- Review history

### History
- Unified timeline of all entry types (morning, night, journal, pattern, weekly)
- Filter by type
- Default view: this week first, then older
- Color-coded dots by entry type

### Progress
- Current streak
- Total counts: calibrations, audits, journal entries, patterns, weekly reviews, saved quotes
- Identity alignment bar (last 7 audits, percentage)
- Revenue progress bar (current vs goal)

### Settings
- Identity statement (editable)
- Weekly objective (editable)
- Font size selector (S/M/L)
- Animations toggle
- Revenue goal input
- Storage usage bar with percentage
- Export JSON / Import JSON / Reset All Data
- Version and data ownership statement

### Onboarding
- 4-step modal: Welcome → Identity → Systems → Ready
- Dot stepper progress indicator
- Saves identity statement and priority domains
- Does not re-appear after completion

---

## State Schema

```json
{
  "version": "1.0.0",
  "meta": { "lastModified": "ISO-8601", "createdAt": "ISO-8601" },
  "profile": {
    "identityStatement": "string",
    "onboardingComplete": false,
    "priorityDomains": [],
    "weeklyObjective": "string",
    "focusLaws": []
  },
  "systems": {
    "income": { "checklist": {}, "notes": "", "weeklyMetrics": {} },
    "business": { "checklist": {}, "notes": "", "weeklyMetrics": { "leads": 0, "calls": 0, "clients": 0, "revenue": 0 } },
    "knowledge": { "checklist": {}, "notes": "", "weeklyMetrics": {} },
    "energy": { "scores": {}, "notes": "", "weeklyMetrics": {} }
  },
  "dailyLogs": {},
  "morningEntries": [],
  "nightEntries": [],
  "weeklyReviews": [],
  "journalEntries": [],
  "patternMaps": [],
  "patternDecodes": [],
  "favoriteQuotes": [],
  "quoteOfTheWeek": null,
  "pricing": {
    "doctrine": { "...DEFAULT_PRICING_DOCTRINE" },
    "offers": ["...DEFAULT_OFFER_LIBRARY"],
    "quotes": [],
    "projectReviews": [],
    "productizationNotes": [],
    "weeklyPricingReviews": [],
    "revenueGoal": 5000
  },
  "settings": {
    "theme": "dark",
    "fontSize": "medium",
    "animations": true,
    "morningBanner": true,
    "nightBanner": true,
    "revenueGoal": 5000
  }
}
```

---

## Design System

| Token | Value |
|-------|-------|
| Background | `#0f0f0f` |
| Surface | `#1a1a1a` |
| Surface Raised | `#242424` |
| Accent | `#3b82f6` (blue) |
| Success | `#4ade80` (green) |
| Warning | `#f59e0b` (amber) |
| Danger | `#ef4444` (red) |
| Text | `#e5e5e5` |
| Text Secondary | `#a3a3a3` |
| Font | Inter (Google Fonts, system fallback) |
| Breakpoint | 768px (mobile drawer nav) |

---

## Identity Reinforcement Touch Points

1. **Dashboard header** — identity banner visible on load
2. **Morning Calibration** — identity statement at top of ritual
3. **Night Audit** — identity statement as closing affirmation

---

## Phase 2 Roadmap

| Feature | Description |
|---------|-------------|
| IndexedDB migration | Larger storage capacity |
| PWA support | Installable, offline-capable |
| Pattern insights engine | Rule-based auto-detection |
| Data encryption | Optional encrypted export |
| Drag-and-drop journal | Reorder entries, drag to tag |
| Theme marketplace | User-submitted themes |
