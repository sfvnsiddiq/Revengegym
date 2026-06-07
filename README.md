# REVENGE

**Track Every Rep. Earn Every Pound.**

A mobile-first gym workout tracking application focused on progressive overload, workout history, and strength analytics. Built for personal use with LocalStorage persistence.

## Features

- **Home Dashboard** — Daily quote, today's workout, streak, stats, body weight
- **Active Workout** — Set-by-set tracking with progressive overload indicators
- **History** — Calendar view, search, and filters
- **Analytics** — Recharts progression graphs and volume stats
- **Exercise Management** — Add, edit, delete exercises

## Tech Stack

- React 19 + TypeScript
- Vite
- TailwindCSS v4
- Recharts
- Vitest

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run test` | Run unit tests |
| `npm run test:coverage` | Run tests with coverage report |

## Architecture

```
src/
├── components/     # Reusable UI components
├── pages/          # Route pages
├── context/        # App-wide state
├── services/       # Data layer (swap LocalStorage → API later)
├── types/          # TypeScript interfaces
├── utils/          # Pure calculation functions
├── data/           # Default exercises, quotes, schedule
└── tests/          # Vitest unit tests
```

The `services/` layer abstracts all persistence. To add a FastAPI backend later, implement `IStorageProvider` or replace service methods with API calls — no UI changes required.

## Weekly Schedule

| Day | Workout |
|-----|---------|
| Monday | Push |
| Tuesday | Pull |
| Wednesday | Legs |
| Thursday | Push |
| Friday | Legs |
| Saturday | Rest |
| Sunday | Rest |

## License

Private — personal use only.
