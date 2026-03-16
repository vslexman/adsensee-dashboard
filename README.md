# AdSensee — AdSense Intelligence Dashboard

A full-stack web application that visualises Google AdSense performance data and uses Claude AI to generate actionable insights. Built with Node.js/Express, React 19, and Tailwind CSS, it runs entirely on in-memory demo data so there is nothing to provision before you can start.

---

## Features

- **AI-powered insights** — sends performance data to Claude (claude-sonnet-4) and surfaces summaries, anomaly detection, top-performer analysis, and dollar-value recommendations. Falls back to a computed insights engine when the API is unavailable.
- **Interactive earnings chart** — animated Recharts area chart showing revenue, RPM, impressions, and clicks over any custom date range.
- **KPI stats grid** — six at-a-glance cards (revenue, impressions, clicks, RPM, CTR, page views) with staggered entrance animations.
- **Top ad units table** — ranked table with medal badges, progress bars, and per-unit metrics.
- **Dark / light mode** — animated toggle persisted in `localStorage`; glass-morphism surfaces adapt to both themes.
- **Zero external dependencies** — no PostgreSQL, Redis, or BigQuery required. All data lives in a generated in-memory store (90 days × 5 ad units with realistic weekend dips, upward trends, and random variation).

---

## Tech Stack

| Layer | Technology |
|---|---|
| Backend runtime | Node.js (ESM, `"type": "module"`) |
| Backend framework | Express 4 + Helmet + CORS |
| AI | Anthropic Claude via `@anthropic-ai/sdk` |
| Frontend framework | React 19 + React Router 7 |
| Build tool | Vite 6 |
| Styling | Tailwind CSS 3 + custom CSS tokens |
| Charts | Recharts 2 |
| Animations | Framer Motion 12 |

---

## Project Structure

```
Adsensee/
├── backend/
│   └── src/
│       ├── config/env.js          # Environment config (dotenv with override)
│       ├── data/dummy.js          # In-memory demo data generator
│       ├── db/
│       │   ├── reports.js         # In-memory report queries
│       │   └── insights.js        # In-memory insights store
│       ├── middleware/auth.js     # Demo auth (auto-injects demo user)
│       ├── routes/
│       │   ├── adsense.js         # GET /api/reports, /api/top-units
│       │   └── insights.js        # POST /api/insights/generate, GET /latest
│       ├── services/claude.js     # Claude API + fallback insights engine
│       └── server.js              # Express entry point (port 4000)
└── frontend/
    └── src/
        ├── context/
        │   ├── AuthContext.jsx    # Auth state
        │   └── ThemeContext.jsx   # Dark/light theme + localStorage
        ├── components/
        │   ├── Header.jsx
        │   ├── StatsGrid.jsx
        │   ├── EarningsChart.jsx
        │   ├── InsightCard.jsx
        │   ├── TopUnitsTable.jsx
        │   ├── DatePicker.jsx
        │   └── ThemeToggle.jsx
        ├── hooks/
        │   ├── useReports.js
        │   └── useInsights.js
        ├── pages/
        │   ├── Dashboard.jsx
        │   └── Login.jsx
        └── index.css              # Glass morphism + theme tokens
```

---

## Getting Started

### Prerequisites

- Node.js 18+ (tested on v24)
- npm 9+

### 1. Clone and install

```bash
git clone <repo-url>
cd Adsensee

# Backend
cd backend && npm install

# Frontend
cd ../frontend && npm install
```

### 2. Configure environment

```bash
cp .env.example backend/.env
```

Edit `backend/.env` — the only required value for full functionality is the Anthropic key. Everything else has sensible defaults.

```env
ANTHROPIC_API_KEY=sk-ant-...   # optional — falls back to computed insights
PORT=4000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
SESSION_SECRET=change-me-in-production
```

> **No Anthropic key?** The dashboard still works. The fallback insights engine computes summaries, anomalies, and recommendations directly from the demo data.

### 3. Run

Open two terminals:

```bash
# Terminal 1 — backend (auto-restarts on file changes)
cd backend && npm run dev

# Terminal 2 — frontend (HMR)
cd frontend && npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Demo Data

On startup the backend generates **90 days of synthetic AdSense data** across five ad units:

| Ad Unit | Format |
|---|---|
| Homepage Banner | 728×90 |
| Sidebar Rectangle | 300×250 |
| In-Article Native | Native |
| Footer Leaderboard | 728×90 |
| Mobile Anchor | 320×50 |

Patterns baked in:
- Weekend traffic dip (~65% of weekday volume)
- Gradual upward revenue trend over the 90-day window
- Per-unit randomised variation to mimic real ad inventory

---

## API Reference

All endpoints are prefixed with `/api`.

### Reports

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/reports?start=YYYY-MM-DD&end=YYYY-MM-DD&groupBy=date` | Aggregated earnings data |
| `GET` | `/api/top-units?start=YYYY-MM-DD&end=YYYY-MM-DD` | Ad unit performance ranking |
| `POST` | `/api/sync` | No-op (demo mode) |

### Insights

| Method | Path | Description |
|---|---|---|
| `POST` | `/api/insights/generate` | Generate AI insights for a date range |
| `GET` | `/api/insights/latest` | Fetch the most recent insight |
| `GET` | `/api/insights/history` | All previously generated insights |

---

## Theming

The UI supports **dark** (default) and **light** modes.

- Theme is toggled by adding/removing the `dark` / `light` class on `<html>`.
- Preference is persisted in `localStorage` under the key `adsensee-theme`.
- Custom CSS utility classes (`t-heading`, `t-body`, `t-muted`, `t-label`, `t-faint`, `t-sub`) map to theme-aware colours, avoiding conflicts with Tailwind's dark-mode variants on glass/gradient surfaces.

---

## Docker (optional)

A `docker-compose.yml` is included for running the full stack with containers. Note: the compose file still references Postgres and Redis services from an earlier iteration — for the demo mode build just use the local dev setup above.

```bash
docker compose up --build
```

---

## License

MIT
