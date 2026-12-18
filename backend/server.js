// backend/server.js — serves the built React app (frontend/dist) and a small JSON API.
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json({ limit: "2mb" }));

// Serve the built frontend. Run `npm run build` in ../frontend first.
app.use(express.static(path.join(__dirname, "..", "frontend", "dist")));

// Load articles (generated from frontend/src/lib/articles.js).
const articles = JSON.parse(
  fs.readFileSync(path.join(__dirname, "data", "articles.json"), "utf8")
);

// GET /api/articles — list (supports ?category=React etc.)
app.get("/api/articles", (req, res) => {
  const category = req.query.category;
  const list = category ? articles.filter((a) => a.category === category) : articles;
  res.json(list);
});

// GET /api/articles/:slug — single article
app.get("/api/articles/:slug", (req, res) => {
  const article = articles.find((a) => a.slug === req.params.slug);
  if (!article) return res.status(404).json({ error: "Article not found" });
  res.json(article);
});

// POST /api/contact — save contact form submissions (log; email if configured later).
app.post("/api/contact", (req, res) => {
  const { name, email, subject, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ error: "name, email and message are required" });
  }
  logEntry({
    ts: new Date().toISOString(),
    type: "contact",
    name,
    email,
    subject: subject || "",
    message,
  });
  res.json({ ok: true });
});

// POST /api/newsletter — save newsletter subscriptions.
app.post("/api/newsletter", (req, res) => {
  const { name, email } = req.body || {};
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "A valid email is required" });
  }
  logEntry({ ts: new Date().toISOString(), type: "newsletter", name: name || "", email });
  res.json({ ok: true });
});

function logEntry(entry) {
  const file = path.join(__dirname, "data", "log.jsonl");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.appendFileSync(file, JSON.stringify(entry) + "\n");
  console.log("[codehatch-api]", JSON.stringify(entry));
}

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

// SPA fallback: serve index.html for any unmatched GET — the client-side
// router (React Router) renders it. Unknown pages (not a known route, and not
// an existing article slug) are served the SPA shell WITH a 404 status so
// they aren't seen as real no-content pages; no ads render on them.
const KNOWN_ROUTES = [
  /^\/$/,
  /^\/blog\/?$/,
  /^\/about\/?$/,
  /^\/contact\/?$/,
  /^\/privacy\/?$/,
  /^\/terms\/?$/,
];

// Arcade slugs (keep in sync with frontend/src/games/index.js). Only real
// games get a 200; unknown game URLs get a 404.
const GAME_SLUGS = new Set([
  "dont-press-the-button",
  "bubble-wrap",
  "wake-the-cat",
  "claw-machine",
  "emoji-rebus",
  "parking-perfection",
]);

app.get("*", (req, res) => {
  const p = req.path;
  let known = KNOWN_ROUTES.some((re) => re.test(p));
  const articleMatch = p.match(/^\/article\/([^/]+)\/?$/);
  if (articleMatch) {
    let slug = articleMatch[1];
    try {
      slug = decodeURIComponent(slug);
    } catch {
      // leave slug as-is
    }
    known = articles.some((a) => a.slug === slug);
  }
  const gameMatch = p.match(/^\/games\/([^/]+)\/?$/);
  if (gameMatch) {
    known = GAME_SLUGS.has(gameMatch[1]);
  }
  res
    .status(known ? 200 : 404)
    .sendFile(path.join(__dirname, "..", "frontend", "dist", "index.html"));
});

app.listen(PORT, () => {
  console.log(`[codehatch-api] ready on http://localhost:${PORT}`);
});
