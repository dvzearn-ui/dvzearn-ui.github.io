// Sample content for CodeHatch — identical to the backend's copy
// (backend/data/articles.json). Used as a fallback when the backend is down
// and as the source of truth for the frontend demo data.

export const articles = [
  {
    id: "1",
    slug: "building-a-production-react-app-with-vite",
    title: "Building a Production React App with Vite",
    category: "React",
    tag: "react",
    excerpt:
      "A practical walkthrough: zero-config starts, a structure that scales, and the patterns that actually matter in production.",
    author: "Mira Chen",
    authorRole: "Senior Frontend Engineer",
    date: "2026-10-05",
    readingTime: "8 min",
    image: "https://picsum.photos/id/1021/1200/630",
    paragraphs: [
      "Starting with Vite is great for speed — dev startup in under a second and instant HMR — but the tradeoffs show up later. Most teams regret one thing: letting the src tree grow organically after the prototype works.",
      "The structure I now reach for: src/components/ for reusable UI, src/features/ for feature-owned modules that bundle their routes and data fetching, src/lib/ for utilities (data access, ads, date helpers), and src/styles/ for global plus per-feature CSS. A root styles.css that sets the palette and resets is still worth it.",
      "Environment variables: Vite exposes anything prefixed with VITE_ to the client, so keep secrets off the frontend entirely. For the API I route everything through one fetcher in src/lib/data.js that falls back to sample data when the backend is down — handy during development and demos.",
    ],
  },
  {
    id: "2",
    slug: "css-grid-and-flexbox-when-to-use-what",
    title: "CSS Grid and Flexbox: When to Use What",
    category: "CSS",
    tag: "css",
    excerpt:
      "A rule of thumb and a few concrete cases: when to reach for grid, when flexbox is the better tool, and how to avoid the classic confusion.",
    author: "Theo Marsh",
    authorRole: "Web Platform Engineer",
    date: "2026-09-28",
    readingTime: "6 min",
    image: "https://picsum.photos/id/1025/1200/630",
    paragraphs: [
      "The common rule of thumb: use Flexbox for one-dimensional layouts (a row or column of items, often with an alignment problem) and Grid for two-dimensional ones (rows and columns, or independent alignment of tracks).",
      "Example: a header with logo, nav and actions is a one-dimensional flex row — each item sits inline with its own sizing. A card grid is a two-dimensional grid: items flow into rows and columns and you want the items themselves to stretch. Flex can do that with flex-wrap, but it stops when you need track-based alignment.",
      "One case people mess up: `display: grid` on a component that only needs children stacked vertically — a simple `display: block` is clearer. Another: `flex-wrap` with `minmax()`-less items wraps unevenly; grid `repeat(auto-fit, minmax(...))` is the robust answer for responsive grids.",
    ],
  },
  {
    id: "3",
    slug: "designing-database-schemas-for-speed-and-maintainability",
    title: "Designing Database Schemas for Speed and Maintainability",
    category: "Backend",
    tag: "sql",
    excerpt:
      "How to think about normalization, indexing, and common access patterns before the first migration.",
    author: "Priya Nair",
    authorRole: "Data Engineer",
    date: "2026-09-14",
    readingTime: "10 min",
    image: "https://picsum.photos/id/1031/1200/630",
    paragraphs: [
      "The first mistake teams make is designing for the current feature set. The second is designing with no access patterns in mind at all. A schema is a bet on how data will be read and written, so start by listing the top five queries you expect — and measure them later.",
      "Indexes are the second most common source of slow apps. Compound indexes should match the leading columns of your queries, partial indexes can shrink a big table by an order of magnitude, and a uniqueness constraint often replaces a check. If you create an index and never query that column, drop it.",
      "UUIDv4 primary keys are convenient but hurt B-tree locality; prefer ULIDs or time-ordered UUIDs if you care about insert locality, and remember that most teams overthink this — the database is rarely the bottleneck unless you say so.",
    ],
  },
  {
    id: "4",
    slug: "the-state-of-web-monetization-in-2026",
    title: "The State of Web Monetization in 2026",
    category: "Industry",
    tag: "industry",
    excerpt:
      "A landscape survey: display ads, header bidding maturity, and the stubborn relevance of subscriptions and email capture.",
    author: "Ravi Patel",
    authorRole: "Ads & Monetization Editor",
    date: "2026-08-30",
    readingTime: "7 min",
    image: "https://picsum.photos/id/1041/1200/630",
    paragraphs: [
      "Header bidding is now standard for display ads, but programmatic also grew into short-form video on publisher sites, a category that lets publishers choose constraints (duration, caps, brand safety) rather than leaving it to the demand side.",
      "The core lesson for smaller publishers: chase big ad units in your biggest verticals (finance, crypto, and health sites typically pay 2-4x for CPMs), use floor prices with some flexibility, and never disable your direct ad sales channel — even if it's only selling to a handful of prospects.",
      "Subscriptions, paywalls, and email capture remain surprisingly effective, especially for technical audiences. Content syndication into newsletters (like this site's weekly digest) is a well-understood revenue lever that pairs nicely with ad blocks.",
    ],
  },
  {
    id: "5",
    slug: "writing-component-tests-that-actually-catch-bugs",
    title: "Writing Component Tests That Actually Catch Bugs",
    category: "React",
    tag: "react",
    excerpt:
      "How to pick what to test, when to mock, and the one habit that keeps test suites honest: run them against the code, not the test.",
    author: "Mira Chen",
    authorRole: "Senior Frontend Engineer",
    date: "2026-08-11",
    readingTime: "9 min",
    image: "https://picsum.photos/id/1051/1200/630",
    paragraphs: [
      "Most teams fail at unit testing components by testing implementation details: asserting on snapshots of internal state or mocking half their modules away. Tests that pass while the feature is broken prove nothing.",
      "A better rule: for each component, write one or two behavioral tests that describe what a user can observe and assert. If you can't think of what the user would notice, the component is probably too small to test — consider extraction instead.",
      "Two habits matter: always run the suite against the code (not a fixture of your own expectations), and use property-like assertions where cheap — e.g., invariants, not exact strings, when the content depends on external data such as photos or timestamps.",
    ],
  },
  {
    id: "6",
    slug: "how-i-reduced-api-latency-by-68-percent",
    title: "How I Reduced API Latency by 68%",
    category: "Performance",
    tag: "performance",
    excerpt:
      "The five wins behind the biggest latency wins on a fast edge endpoint — nothing exotic, just careful thinking.",
    author: "Theo Marsh",
    authorRole: "Web Platform Engineer",
    date: "2026-07-22",
    readingTime: "5 min",
    image: "https://picsum.photos/id/1061/1200/630",
    paragraphs: [
      "Latency work compounds: each of the five wins below was worth ~10-15ms individually, and together they took the p50 from ~320ms to ~100ms. In order: (1) parallelize independent upstream calls, (2) cache identity-heavy responses at the edge, (3) trim cold-start by reducing the module graph, (4) send the right headers to preload DNS and connections, and (5) validate inputs at the edge instead of deep in the stack.",
      "The most productive step was telemetry first: measuring, not guessing, which hops dominate. Don't start optimizing from first principles — instrument, then prioritize by the latency budget you actually have.",
    ],
  },
  {
    id: "7",
    slug: "dark-mode-in-react-without-flash-of-light-content",
    title: "Dark Mode in React Without Flash of Light Content",
    category: "Design",
    tag: "design",
    excerpt:
      "A small module and a body class swap — no layout shift, no flash — and a settings loader that respects the user's OS preference.",
    author: "Priya Nair",
    authorRole: "Design Engineer",
    date: "2026-07-10",
    readingTime: "6 min",
    image: "https://picsum.photos/id/1071/1200/630",
    paragraphs: [
      "The classic flash of light content happens when the theme applies after hydration. To avoid it, read the saved preference (and OS preference as a fallback) in an inline script that runs before the app boots, and store it in localStorage as JSON.",
      "For in-app toggling, use a context with a lazy `useSyncExternalStore` so every consumer re-renders when the theme flips — and make sure the CSS uses `color-scheme` on `html` so form controls, scrollbars, and select inputs follow along.",
      "Tip: don't let users reset their preference from inside a theme toggle; offer it in settings. Users who switch often rarely know which mode they want until they've seen one.",
    ],
  },
  {
    id: "8",
    slug: "a-migration-playbook-from-vuejs-to-react",
    title: "A Migration Playbook from Vue.js to React",
    category: "JavaScript",
    tag: "javascript",
    excerpt:
      "How to migrate a growing Vue 2 app to React without a stop-the-world rewrite: incremental routing, shared design systems, and phased migration.",
    author: "Ravi Patel",
    authorRole: "Software Architect",
    date: "2026-06-28",
    readingTime: "7 min",
    image: "https://picsum.photos/id/1081/1200/630",
    paragraphs: [
      "Most successful migrations use the 'same app, different framework' rule: route-by-route, feature-by-feature, always behind a flag, with a shared design system to keep the brand consistent while the codebase transitions.",
      "Pick the migration strategy by team size. Small apps: cut over in a couple of big steps and rename pain points as they come up. Large apps: run both frameworks in parallel for months, letting new features go to the new stack while old ones deprecate naturally.",
      "Tooling matters as much as the framework: pick a test harness that can run against both stacks, keep SSR/SSG consistent, and invest in type-safety now (even TS→JS interop) because the cost of a bad migration is debugging unfamiliar framework internals.",
    ],
  },
];

export const CATEGORIES = [...new Set(articles.map((a) => a.category))].sort();
