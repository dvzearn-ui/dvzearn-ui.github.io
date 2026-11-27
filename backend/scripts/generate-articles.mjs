// backend/scripts/generate-articles.mjs
// Single source of truth for article content: frontend/src/lib/articles.js.
// Run: node backend/scripts/generate-articles.mjs
// (Re-run after editing articles; the backend serves the generated file.)
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { articles } from "../../frontend/src/lib/articles.js";

const out = join(dirname(fileURLToPath(import.meta.url)), "..", "data", "articles.json");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify(articles, null, 2) + "\n");
console.log("Wrote", out, `(${articles.length} articles)`);
