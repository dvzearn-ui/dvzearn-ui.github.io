# CodeHatch Arcade

A React mini-games site (plus a developer blog) with a Node.js backend, **original editorial content**, and a content-first **AdsLab** advertising integration.

## The arcade

The home page is the arcade hub. Games live in `frontend/src/games/` and are listed in `frontend/src/games/index.js` (`GAMES`); each playable game is routed at `/games/:slug` by `frontend/src/pages/Game.jsx`.

| Game | Status |
| --- | --- |
| Don't Press the Button | Playable |
| Bubble Wrap | Playable |
| Wake the Cat | Playable |
| Claw Machine | Playable |
| Emoji Rebus | Playable |
| Parking Perfection | Playable |

To add a game: create a component in `frontend/src/games/`, add it to `GAMES` with a slug, emoji and tagline, and it appears on the hub automatically.

## Content & advertising standards

The site is built around original, substantial content and clean ad placement:

- **Original, substantial content.** Every article is original, written and reviewed by the CodeHatch editorial team — no scraped, syndicated, auto-generated, or placeholder text. No "lorem ipsum", no empty or under-construction pages.
- **No misleading claims.** Factual, modest wording; no fabricated statistics, testimonials, or authors. See the editorial standards on the About page.
- **Original images.** Hero/card images are original artwork hosted on this site (`frontend/public/images/*.svg`); no stock placeholders, no copied media.
- **Ads only on publisher-content pages.** Ads render only on substantial content pages. They are **not** shown on Contact, Privacy, Terms, About, 404/error, empty category filters, or loading screens, and nothing renders when no ad unit is configured. Unknown URLs return HTTP 404. See `frontend/src/components/Layout.jsx` (`showAd`) and `frontend/src/lib/ads.jsx`.
- **Clear ad labels, no misleading formatting.** Ads are labeled exactly **"Advertisements"**, kept visually separate from content, not adjacent to navigation or buttons, not styled to mimic content, no fake ad placeholders, no pop-ups/pop-unders, no auto-refresh, no click-encouragement. No ads in the header or footer, no left-rail ads, nothing above a title or before the first paragraph.
- **Not more ads than content.** At most one in-article and occasional in-feed ad per page; content remains the focus. Reserved space avoids layout shift.
- **No fabricated external links.** Third-party links only to real, relevant destinations.
- **Required pages present and linked:** **About**, **Contact** (form), **Privacy Policy** (advertising/cookie disclosures, GDPR/CCPA, opt-outs, contact), **Terms of Service**.
- **Privacy / consent.** Advertising and cookie use are disclosed; ad personalization opt-outs are linked; non-essential cookies aren't required for reading. Where required by law, consent is needed before non-essential advertising cookies.
- **Ad script hygiene.** The AdsLab banner script is loaded **once**, **lazily**, only when an ad unit renders on a content page. No ad script in HTML; `VITE_*` values are public (only public unit IDs belong there).

## AdsLab integration

The integration lives in `frontend/src/lib/ads.jsx`:

- Queue entry: `{ id: "<unit id>", container: "<container element id>" }` pushed to `window.adslab_banners`.
- Script: `https://serve.adslab.me/api/banner/js` (loaded once, async).
- Unit IDs are public and configurable via `VITE_ADSLAB_BANNER_UNIT`, `VITE_ADSLAB_LEFT_RAIL_UNIT`, `VITE_ADSLAB_RIGHT_RAIL_UNIT`, `VITE_ADSLAB_TOP_UNIT`, `VITE_ADSLAB_BOTTOM_UNIT`, `VITE_ADSLAB_STICKY_TOP_UNIT`, `VITE_ADSLAB_STICKY_BOTTOM_UNIT` (defaults in `ads.jsx`).

| Ad block | Unit | Where it appears |
| --- | --- | --- |
| **In-feed ad** | `unit-zqrrx2ayb` (300x250) | Occasionally between article cards on the homepage and blog list (only between real content, clearly labeled) |
| **In-article ad** | `unit-zqrrx2ayb` (300x250) | One ad mid-article on substantial posts (not before the first paragraph, not adjacent to controls) |
| **Left rail** | `unit-bzl7129mh` (160x600) | Desktop left column on Home/Blog/Article |
| **Right rail** | `unit-506yho6jv` (160x600) | Desktop right column on Home/Blog/Article |
| **Top banner** | `unit-s0bp3y513` (728x90) | Top of the content area (Home under the hero; Blog above the list; Article after the first paragraph) |
| **Bottom banner** | `unit-hzaxphikx` (728x90) | Bottom of the content area (Home/Blog/Article) |
| **Sticky top** | `unit-1hzsg64cp` (728x90) | Sticky leaderboard directly under the header, on content pages (Layout) |
| **Sticky bottom** | `unit-ts6iiyl7l` (728x90) | Sticky bottom bar fixed to the viewport bottom, on content pages (Layout) |

`AdUnit` lazy-loads the ad when its container enters the viewport and renders **nothing** when ads are disabled or the page doesn't allow ads. `AdsContext` (set by `Layout showAd`) gates advertising per page.

**Interstitial ads** use the AdsLab SDK (`https://adslab.me/api/sdk.js`, `showint_adslab()`), rendered by `InterstitialAds` in `App.jsx` with `window.ADSLAB_INT` / `window.ADSLAB_USER` configured from `ads.jsx`. They are frequency-capped: never on first load, never on non-content pages (404, contact, privacy, unknown article slugs), at most once every 5 minutes, and 3 per browsing session. Caps live in `ads.jsx` (`INTERSTITIAL_*`).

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

## Advertising configuration

1. Get a banner unit ID from the AdsLab dashboard.
2. Optionally override the default in `.env` in `frontend/` (see `.env.example`):

   ```
   VITE_ADSLAB_BANNER_UNIT=unit-xxxxxxxxx
   ```

3. Rebuild / restart. With no unit ID, no AdsLab script loads and no ad slots render; pages stand entirely on their own content.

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
frontend/                       React app (Vite + React Router + vanilla CSS)
frontend/src/lib/ads.jsx        AdsLab integration + AdUnit component
frontend/src/lib/articles.js    Original article content (single source of truth)
frontend/src/lib/data.js        Fetch layer (backend API + sample fallback)
frontend/public/images/         Original SVG artwork (no placeholder/stock images)
frontend/public/404.html        404 fallback (SPA)
frontend/src/components/        Header, Footer, ArticleCard, Sidebar, Layout, forms…
frontend/src/pages/             Home, Blog, Article, About, Contact, Privacy, Terms, NotFound
backend/server.js               Express server: static + JSON API (+404 for unknown routes)
backend/data/articles.json      Generated article data
backend/scripts/generate-articles.mjs
```
