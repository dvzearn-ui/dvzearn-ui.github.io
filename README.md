# CodeHatch — The Developer Digest

A professional React news/blog site with a Node.js backend and a complete set of monetization ad blocks (Google AdSense ready).

## Monetization ad blocks (in order on every page)

| Ad block | Where it appears |
| --- | --- |
| **Leaderboard** | Full-width banner at the top of every page (728×90 / 300×250 / 320×50) |
| **Left sidebar (2 slots)** | Desktop left-rail banners at the top of the left column (300×600 / 300×250, plus a 300×300 slot) |
| **Right sidebar (2 slots)** | Desktop right-rail banners — top slot (300×600 / 300×250) + second slot (300×300) |
| **In-feed ads** | Between article cards on the homepage and blog list |
| **In-article ads** | Fluid ads inside article content on every post (two placements) |
| **Anchor ad** | Sticky banner at the bottom of the viewport on mobile |
| **Footer ad** | Banner directly above the footer on all pages |
| **Auto Ads** | Optional: Google Publisher's page-level ads via `VITE_GOOGLE_AUTO_ADS=true` |

Each slot is defined in `frontend/src/lib/ads.js` (`AD_SLOTS`) and rendered by the reusable `AdUnit` component, which lazy-loads the ad only when it enters the viewport. All blocks render labeled placeholders in demo mode (no AdSense ID configured).

## Setup

```bash
# Install frontend + backend dependencies
cd frontend && npm install
cd ../backend && npm install
```

Generate the backend article data (single source of truth is `frontend/src/lib/articles.js`):

```bash
node backend/scripts/generate-articles.mjs
```

## Development

```bash
# Terminal 1 — frontend (Vite) on http://localhost:5173
cd frontend && npm run dev

# Terminal 2 — backend + static API on http://localhost:3001
cd backend && npm start
```

## Production

```bash
cd frontend && npm run build   # bundles into frontend/dist
cd backend && npm start        # serves frontend/dist + API on http://localhost:3001
```

## Wiring up real ads

1. Create a Google AdSense account at https://ads.google.com.
2. Add your real IDs in a `.env` file in `frontend/`:

   ```
   VITE_GOOGLE_ADS_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
   VITE_GOOGLE_AUTO_ADS=true
   ```
3. Replace the placeholder slot IDs in `frontend/src/lib/ads.js` with the AdSense slot IDs.
4. Restart the dev server (or re-run `npm run build` + restart the backend).

## API (served by the backend)

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Health check |
| GET | `/api/articles` | Article list (supports `?category=React`) |
| GET | `/api/articles/:slug` | Single article |
| POST | `/api/contact` | Contact form → saved to `backend/data/log.jsonl` |
| POST | `/api/newsletter` | Newsletter signup → saved to `backend/data/log.jsonl` |

## Project structure

```
frontend/                    React app (Vite + React Router + vanilla CSS)
frontend/src/lib/ads.js        AdSense integration + AdUnit component
frontend/src/lib/articles.js   Sample content (single source of truth)
frontend/src/lib/data.js       Fetch layer (backend API + sample fallback)
frontend/src/components/       Header, Footer, ArticleCard, Sidebar, SidebarLeft, forms…
frontend/src/pages/            Home, Blog, Article, About, Contact,
                               Privacy, Terms, NotFound
backend/server.js            Express server: static + JSON API
backend/data/articles.json   Generated article data
backend/scripts/generate-articles.mjs
```
