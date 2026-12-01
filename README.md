# CodeHatch — The Developer Digest

A professional React blog/news site with a Node.js backend, **original editorial content**, and a policy-compliant Google AdSense integration.

## Content & AdSense policy

The site is built to satisfy Google AdSense content and ad-placement policies:

- **Original, substantial content.** Every article is original, written and reviewed by the CodeHatch editorial team — no scraped, syndicated, auto-generated, or placeholder text. No "lorem ipsum", no empty or under-construction pages.
- **No misleading claims.** Factual, modest wording; no fabricated statistics, testimonials, or authors. See the editorial standards on the About page.
- **Original images.** Hero/card images are original artwork hosted on this site (`frontend/public/images/*.svg`); no stock placeholders (e.g. no picsum.photos), no copied media.
- **No ads on screens without publisher content.** Ads render only on substantial content pages. They are **not** shown on Contact, Privacy, Terms, About, 404/error, empty category filters, or loading screens, and nothing renders when no publisher ID is configured. Unknown URLs return HTTP 404. See `frontend/src/components/Layout.jsx` (`showAd`) and `frontend/src/lib/ads.jsx`.
- **Clear ad labels, no misleading formatting.** Ads are labeled exactly **"Advertisements"**, kept visually separate from content, not adjacent to navigation or buttons, not styled to mimic content, no fake ad placeholders, no pop-ups/pop-unders, no auto-refresh, no click-encouragement. No ads in the header, footer, or anchor overlay; no left-rail ads; nothing above a title or before the first paragraph.
- **Not more ads than content.** At most one in-article + one sidebar + occasional in-feed ad per page; content remains the focus. Reserved space avoids layout shift.
- **No fabricated external links.** No social profiles we can't verify; third-party links only to real, relevant destinations.
- **Required pages present and linked:** **About**, **Contact** (form), **Privacy Policy** (with Google AdSense/advertising-cookie disclosures, GDPR/CCPA, opt-outs, contact), **Terms of Service**.
- **`ads.txt`.** `frontend/public/ads.txt` authorizes `google.com, pub-…, DIRECT, f08c47fec0942fa0`; keep it in sync with your AdSense publisher ID and ensure `/ads.txt` is served at the site root.
- **Privacy / consent.** Advertising and cookie use are disclosed; ad personalization opt-outs are linked; non-essential cookies aren't required for reading. Where required by law, consent is obtained before non-essential advertising cookies (configure Google's consent message in the AdSense console).
- **AdSense script hygiene.** The AdSense script is loaded **once**, only when a publisher ID is configured, and **lazily** only when an ad unit renders on a content page. No hardcoded publisher ID in HTML; `VITE_*` values are public (only the public publisher ID belongs there).

## Monetization ad blocks (policy-compliant set)

| Ad block | Where it appears |
| --- | --- |
| **In-feed ads** | Occasionally between article cards on the homepage and blog list (only between real content, clearly labeled) |
| **In-article ad** | One fluid ad mid-article on substantial posts (not before the first paragraph, not adjacent to controls) |
| **Right sidebar (one slot)** | Desktop right-rail banner; content remains the focal point |
| **Auto Ads** | Optional, configured in the **AdSense console** (not in code); exclude non-content pages |

Each slot is defined in `frontend/src/lib/ads.jsx` (`AD_SLOTS`) and rendered by the reusable `AdUnit` component, which lazy-loads the ad only when it enters the viewport and renders **nothing** when ads aren't enabled. Real AdSense numeric slot IDs must replace the `APP_*` placeholders for ads to fill.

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

1. Create a Google AdSense account at https://ads.google.com and ensure your site meets the [AdSense program policies](https://support.google.com/adsense/answer/48182) (original content, required pages, etc.).
2. Add your **public** publisher ID in `.env` in `frontend/` (see `.env.example`):

   ```
   VITE_GOOGLE_ADS_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
   ```
3. Replace the placeholder slot IDs in `frontend/src/lib/ads.jsx` with your real numeric AdSense slot IDs.
4. Keep `frontend/public/ads.txt` in sync with the same `pub-…` ID; serve `/ads.txt`.
5. Optionally enable **Auto Ads** in the AdSense console and exclude non-content pages; nothing extra is needed in code.
6. Restart the dev server (or re-run `npm run build` + restart the backend).

With no `VITE_GOOGLE_ADS_CLIENT`, no AdSense script loads and no ad slots render (demo mode); pages stand entirely on their own content.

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
frontend/src/lib/ads.jsx        AdSense integration + AdUnit component (policy-compliant)
frontend/src/lib/articles.js    Original article content (single source of truth)
frontend/src/lib/data.js        Fetch layer (backend API + sample fallback)
frontend/public/images/         Original SVG artwork (no placeholder/stock images)
frontend/public/ads.txt         AdSense authorized-sellers file
frontend/public/404.html        404 fallback (SPA)
frontend/src/components/        Header, Footer, ArticleCard, Sidebar, Layout, forms…
frontend/src/pages/             Home, Blog, Article, About, Contact, Privacy, Terms, NotFound
backend/server.js               Express server: static + JSON API (+404 for unknown routes)
backend/data/articles.json      Generated article data
backend/scripts/generate-articles.mjs
```
