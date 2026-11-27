// lib/data.js — fetch layer over the backend JSON API.
// Falls back to the sample data in lib/articles.js when the backend
// isn't running, so the frontend still works (and demo ads still render).

import { articles as sampleArticles } from "./articles";

export async function fetchArticles() {
  try {
    const res = await fetch("/api/articles");
    if (res.ok) {
      return await res.json();
    }
  } catch {
    // Backend not running — fall through to sample data.
  }
  return sampleArticles;
}

export async function fetchArticle(slug) {
  try {
    const res = await fetch(`/api/articles/${encodeURIComponent(slug)}`);
    if (res.ok) {
      return await res.json();
    }
  } catch {
    // Backend not running — fall through to sample data.
  }
  return sampleArticles.find((a) => a.slug === slug);
}
