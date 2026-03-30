# System Dashboard

> A single-page, localStorage-persisted personal operating system dashboard.

## Overview

System Dashboard is a local-first personal operating system for tracking systems, calibrating daily rituals, mapping behavioral patterns, and reinforcing identity-aligned execution. Everything runs in your browser — no cloud, no tracking, no dependencies.

## Modules

| Module | Purpose |
|--------|---------|
| **Dashboard** | Overview with streak, revenue, activity, and quote of the day |
| **Systems** | Track 4 core systems: Income, Business, Knowledge, Energy |
| **Morning Calibration** | Daily intention-setting ritual with identity reinforcement |
| **Night Audit** | End-of-day reflection with alignment tracking |
| **Weekly Review** | Aggregate metrics and strategic reflection |
| **Pattern Intelligence** | 17 laws library, pattern mapper, and decoder |
| **Journal** | Template-driven entries with tags and search |
| **Reinforcement** | Browse, save, and internalize operating quotes |
| **Pricing OS** | Doctrine, offer library, quote builder, and pricing reviews |
| **History** | Unified timeline of all entries |
| **Progress** | Streaks, consistency metrics, and alignment trends |
| **Settings** | Identity, preferences, data export/import/reset |

## Getting Started

1. Open `index.html` in your browser
2. Complete the onboarding (3 steps)
3. Start your first Morning Calibration

For full functionality, serve via a local server:

```bash
npx serve
# or
python -m http.server 8000
```

## Data Ownership

All data is stored in your browser's `localStorage`. There is no server, no cloud sync, and no tracking. You own your data completely.

- **Export** your data anytime as JSON from Settings
- **Import** a previous export to restore data
- **Reset** clears everything and starts fresh

## Tech Stack

- Vanilla HTML, CSS, JavaScript
- Zero dependencies
- Inter font (Google Fonts CDN, with system font fallback)
- Inline SVG icons

## File Structure

```
system-dashboard/
├── index.html    # App shell, navigation, section containers
├── styles.css    # Dark-mode design system (CSS custom properties)
├── data.js       # Laws library, quote banks, state schema, Pricing OS seeds
├── app.js        # All module logic (single file)
├── PLAN.md       # Architecture plan
└── README.md     # This file
```

## License

Personal use. Built for [Justice](https://setupconcierge.com).
