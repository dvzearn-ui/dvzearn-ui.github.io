// Original editorial content for CodeHatch — The Developer Digest.
// This file is the single source of truth; backend/data/articles.json is
// generated from it by backend/scripts/generate-articles.mjs.
//
// Content policy notes (Google AdSense):
//   - Every article is original, written and reviewed by the CodeHatch
//     editorial team; nothing is scraped, syndicated, or auto-generated.
//   - No placeholder text, no "lorem ipsum", no fabricated testimonials.
//   - Hero images are original artwork hosted on this site (see public/images).
//   - Claims are kept factual and modest; unverifiable statistics are avoided.

export const articles = [
  {
    id: "1",
    slug: "building-a-production-react-app-with-vite",
    title: "Building a Production React App with Vite",
    category: "React",
    tag: "react",
    excerpt:
      "A practical guide to starting with Vite, structuring src as the project grows, handling environment variables safely, and avoiding the traps that show up after the prototype works.",
    author: "CodeHatch Editorial",
    date: "2026-10-05",
    readingTime: "9 min",
    image: "/images/building-a-production-react-app-with-vite.svg",
    paragraphs: [
      "Vite has become the default way to start a React project for good reason: a dev server that starts in well under a second, hot module replacement that keeps your component state while you edit, and a production build that needs no configuration to get you a working bundle. But the things that make the first ten minutes pleasant are not the same things that make month six pleasant. The traps in a Vite + React project almost never appear at scaffold time; they appear when a codebase that grew organically around a working prototype starts to creak.",
      "The single most common regret we see in real teams is letting the src tree grow without a shape. Everything ends up in one components folder, helper functions pile up in index files, and data fetching is sprinkled across components. Before long, nobody can tell which modules are safe to change because nobody can tell what depends on what. The fix is unglamorous: pick a small number of top-level folders and keep to them.",
      "A structure that scales, in plain terms, looks like this. src/components/ holds reusable UI that knows nothing about your business rules — buttons, inputs, cards, layout primitives. src/features/ holds feature-owned modules that bundle the components, hooks, and data fetching for one part of the app, so a feature can be read, tested, and moved as a unit. src/lib/ holds framework-agnostic utilities: data access, formatting, small pure helpers. src/pages/ or src/routes/ holds the thin layer that wires features to URLs. A single global stylesheet for tokens plus resets, with per-feature CSS colocated with the feature, beats one enormous stylesheet.",
      "Routing is where many Vite starters quietly accumulate debt. React Router (or your router of choice) should own the route table, and each route should render a thin page component that composes feature modules rather than containing everything inline. Lazy-loading routes with dynamic import() keeps the initial bundle small as the app grows, which matters for both user experience and for any downstream tooling that measures page quality. If you server-render or pre-render, keep the route definitions in one place so the client and server agree.",
      "Environment variables in Vite are compile-time, not runtime, and only variables prefixed with VITE_ are exposed to browser code. Two consequences follow. First, anything prefixed VITE_ is public: it is inlined into your shipped JavaScript, so never put a secret, private key, or database credential behind that prefix. Second, changing an environment variable requires rebuilding; there is no runtime injection unless you add it yourself. A safe pattern is to keep all secrets on the server, expose a small JSON API, and route every request in the browser through one fetcher module so you have a single place to handle authentication, error shapes, and fallbacks.",
      "For that one fetcher, a thin wrapper around fetch earns its keep. Centralize the base URL, attach headers, normalize errors into a single shape, and — during development and demos — fall back to local sample data when the backend is unreachable, so the UI can be reviewed without the full stack running. Keeping network code out of components also makes components trivially testable: you assert on rendered output for a given input, not on how fetch was called.",
      "Testing deserves to be part of the structure from the start, not bolted on. Colocate a test file next to each module, test behavior a user can observe rather than internal state, and keep a small set of end-to-end smoke tests for the critical paths. Vitest shares Vite's config and transform pipeline, so unit tests need no extra toolchain. The goal is not coverage for its own sake; it is a suite you trust enough to run before every merge.",
      "Finally, build output should be verified, not assumed. Run the production build in CI, serve the dist folder, and load it in a real browser. Check that no VITE_ secret snuck into the bundle, that routes work on a hard refresh, and that asset paths are correct. A clean local start means little if the built artifact fails; shipping is the test that counts.",
    ],
  },
  {
    id: "2",
    slug: "css-grid-and-flexbox-when-to-use-what",
    title: "CSS Grid and Flexbox: When to Use What",
    category: "CSS",
    tag: "css",
    excerpt:
      "A clear rule of thumb, concrete examples for layouts people actually build, and the differences that trip up even experienced developers when choosing between grid and flexbox.",
    author: "CodeHatch Editorial",
    date: "2026-09-28",
    readingTime: "8 min",
    image: "/images/css-grid-and-flexbox-when-to-use-what.svg",
    paragraphs: [
      "Grid and flexbox solve overlapping problems, which is why choosing between them feels confusing. The shortest reliable rule is about dimensionality. Flexbox is for one-dimensional layouts: a row or a column where items are distributed along a single axis, often with an alignment or wrapping problem. Grid is for two-dimensional layouts: rows and columns together, where you want to place items into tracks and align them independently in both directions. If you find yourself fighting to keep items aligned across rows in a flex container, that is usually a signal to reach for grid.",
      "A header with a logo on the left, navigation in the middle, and actions on the right is the canonical flex case. The items sit inline along one axis, each can size itself, and you control distribution with justify-content and alignment with align-items. Nothing needs to line up across a second row. The same is true for a single row of buttons, a breadcrumb trail, or a toolbar. One dimension, flex.",
      "A card grid is the canonical grid case. You want items to flow into as many columns as fit, every card to stretch to the same height in its row, and gutters between tracks. With grid, a compact rule like repeat(auto-fit, minmax(16rem, 1fr)) gives you a responsive grid with no media queries and no JavaScript. Flexbox can approximate it with flex-wrap, but you lose track-based alignment and items in the last row will size differently unless you add extra rules.",
      "One case people routinely mess up is using grid where a simpler tool wins. A component that only stacks children vertically does not need display: grid at all; display: block, or a flex column if you need gap, is clearer. Conversely, a flex container with wrapping items that lack minmax()-style constraints wraps unevenly, and items in the final row stretch to fill space in surprising ways; grid's track sizing is the robust answer for responsive grids. Choosing the simpler primitive also makes your CSS easier to debug.",
      "Both layout systems share alignment vocabulary, which helps. justify-* controls the main axis in flex and the inline axis in grid; align-* controls the cross axis in flex and the block axis in grid; place-* sets both at once. gap works in both. minmax(), fr units, and auto-fit / auto-fill are grid features worth learning well, because they replace a pile of breakpoint math. And auto margins still push flex items and grid items apart in either system.",
      "In practice, compose them rather than choosing once per page. Use grid for the page skeleton — header, sidebar, main, footer in named areas — and flex inside individual regions for toolbars, card internals, and form rows. The two are designed to nest. A grid track can contain a flex container and vice versa, and keeping each layer responsible for exactly one dimension keeps the CSS small.",
      "A final practical note: inspect, don't guess. Browser devtools show you grid tracks and flex lines live. Toggling overlays reveals why an item is the size it is, whether a flex item is shrinking because of min-width: auto, or whether a grid track is being squeezed by an intrinsic minimum. Most layout bugs that look like grid-versus-flex mistakes are really a min-size or overflow issue, and the overlay shows it immediately.",
    ],
  },
  {
    id: "3",
    slug: "designing-database-schemas-for-speed-and-maintainability",
    title: "Designing Database Schemas for Speed and Maintainability",
    category: "Backend",
    tag: "sql",
    excerpt:
      "How to think about normalization, indexing, and common access patterns before your first migration, and which decisions you'll regret later if you skip them.",
    author: "CodeHatch Editorial",
    date: "2026-09-14",
    readingTime: "10 min",
    image: "/images/designing-database-schemas-for-speed-and-maintainability.svg",
    paragraphs: [
      "Most schema problems are not discovered in code review; they are discovered in production, when a query that was fast on a thousand rows takes seconds on a million. The good news is that a handful of habits applied before the first migration prevent the majority of them. The recurring mistakes are designing for only the feature in front of you and designing with no access patterns in mind at all. A schema is a bet on how data will be read and written; make the bet deliberately.",
      "Start by listing your access patterns. Before you draw a single table, write down the top queries you expect: reads by id, reads by user, reads in a time range, joins you need, writes you must support, and any uniqueness you must enforce. Then shape tables so those queries are cheap. This single exercise prevents more pain than any amount of theory about normal forms, because it forces you to notice, early, what will actually be queried.",
      "Normalize to remove duplication and keep a single source of truth, but don't normalize blindly. The goal of normalization is to avoid update anomalies — having to change the same fact in many places — and to make data integrity enforceable. Yet read-heavy workloads often justify a measured amount of denormalization: storing a computed column, keeping a cached count, or copying a stable attribute onto a child row to avoid a join. The rule is to denormalize only with a clear reason and a clear way to keep the copies correct, such as triggers or updates in a transaction.",
      "Indexes are the second most common source of slow applications, and they are double-edged. Every index speeds reads on its columns but slows writes, because each insert and update must also maintain it, and consumes disk. Compound indexes should match the leading columns of your queries — an index on (a, b) serves filters on a and on a, b but not on b alone. Partial indexes, which index only rows matching a condition, can shrink a large table by an order of magnitude for the queries that matter. And the cheapest index is the one you don't have: if you create an index and never query that column, drop it.",
      "Constraints are part of schema speed and safety. A uniqueness constraint both prevents duplicate data and often replaces an application-level check plus its index; declaring NOT NULL where the data truly requires a value moves errors from runtime to write time; foreign keys keep relationships honest. Let the database enforce invariants it can, rather than hoping every code path checks.",
      "Primary key choice has longer-term consequences than it appears. Auto-incrementing integers are compact and keep B-tree inserts ordered, which is good for locality. Random UUIDv4 keys are convenient and collision-safe across systems but hurt insert locality because new keys land all over the index. If you need globally unique, roughly time-ordered ids, prefer ULIDs or time-ordered UUIDs. Whatever you choose, keep keys stable — changing a primary key later is a painful migration.",
      "Finally, plan for evolution. Schemas change; migrations should be additive and reversible where possible, prefer adding columns over rewriting tables, and keep backwards compatibility during deploys. Wrap risky changes in transactions, and always measure rather than assume: run EXPLAIN on your real queries against realistic data volumes. The most repeated honest reminder in database work is that the database is rarely the bottleneck — until you make it one with a missing index or an accidental cross join.",
    ],
  },
  {
    id: "4",
    slug: "how-web-monetization-works-for-publishers",
    title: "How Web Monetization Works for Publishers",
    category: "Industry",
    tag: "industry",
    excerpt:
      "A clear, honest overview of how publishers earn on the web: advertising, subscriptions, newsletters, and what good monetization does and does not depend on.",
    author: "CodeHatch Editorial",
    date: "2026-08-30",
    readingTime: "8 min",
    image: "/images/how-web-monetization-works-for-publishers.svg",
    paragraphs: [
      "Publishers have always needed a way to fund the work of making content, and on the modern web there are several distinct models. It helps to separate them clearly, because the choice shapes both revenue and reader trust. Advertising pays for free access by placing sponsored content alongside your own. Subscriptions and paywalls exchange content for payment. Sponsorships and branded content are direct deals between a publisher and an advertiser. Newsletters and content syndication build an audience you can monetize in more than one way. Most sites eventually mix several of these rather than relying on exactly one.",
      "Display advertising is the most common model for content sites, and within it the details matter. Ads are matched to context and audience, priced in auctions, and served by networks that handle targeting, measurement, and payment. A publisher's practical levers are placement (where ads sit and how many there are), inventory quality (genuine content on pages where ads belong), and reducing ad clutter that drives readers away. Importantly, advertising works best alongside content people actually want to read; aggressive ad density usually lowers both revenue and trust.",
      "With Google AdSense specifically, a publisher keeps the large majority of revenue, ads are served on a content page only when there is genuine content to sit beside, and compliance with publisher policies is a hard requirement. That means no fake or placeholder content, no encouraging clicks on ads, no ads on empty or error pages, no more ads than content, honest labeling of ads, and a clear privacy policy that discloses advertising and cookie use. Getting these right is not optional politeness; it is a condition of keeping ads serving at all.",
      "Subscriptions and paywalls are increasingly viable, especially for audiences that value depth. The tradeoff is friction: a small paying audience can be worth more than a large free one, but you must justify the subscription with content that is consistently good. Many publishers combine a free tier with an optional paid tier rather than walling everything off.",
      "Email remains a durable channel and a monetization asset. A newsletter that readers choose to receive builds a direct relationship independent of search or ad platforms, and it can be monetized through sponsorships or a paid tier. Because you keep the audience, newsletters pair naturally with a website's own content. What matters is consent: readers should opt in, be able to unsubscribe easily, and see clearly what they will receive.",
      "Across every model, honest, substantial, original content is the foundation. Readers fund what they trust; advertisers and networks fund what is safe to appear beside; subscribers pay for what is worth paying for. Monetization is downstream of quality, and no placement trick substitutes for content that genuinely serves the reader. Build that first, and pick the funding model second.",
    ],
  },
  {
    id: "5",
    slug: "writing-component-tests-that-actually-catch-bugs",
    title: "Writing Component Tests That Actually Catch Bugs",
    category: "React",
    tag: "react",
    excerpt:
      "How to choose what to test in components, when to mock, and habits that keep a test suite honest and useful instead of giving false confidence.",
    author: "CodeHatch Editorial",
    date: "2026-08-11",
    readingTime: "9 min",
    image: "/images/writing-component-tests-that-actually-catch-bugs.svg",
    paragraphs: [
      "A test suite that always passes proves nothing. The point of testing a component is to have something that would fail if the behavior broke, so that you can change code with confidence. Most teams that struggle with unit testing components are not writing too few tests; they are writing tests that assert on things that don't matter, and then trusting the green checkmark.",
      "The most common mistake is testing implementation details. Asserting on snapshots of internal state, checking that a particular hook was called, or mocking away half your modules so you are really only testing your mocks creates tests that pass while the feature is broken and break while the feature still works. The signal to look for is coupling: if a harmless refactor that preserves behavior breaks your tests, you are testing how the code is built, not what it does.",
      "A better rule is to test what a user can observe. Render the component, interact with it the way a person would — click, type, submit, navigate — and assert on what appears: visible text, roles, enabled or disabled state, what was sent to a callback, what a mocked network call received. Tools like Testing Library are built around this: query by role and accessible name, not by CSS class or internal structure. For each component, one or two solid behavioral tests usually beat ten brittle ones.",
      "If you can't think of what a user would notice, the component may be too small to test on its own. Tiny presentational pieces are often better verified through the component that uses them. Conversely, logic that has nothing to do with rendering — formatting, validation, reducing state — should be pulled out into plain functions and tested directly, without rendering at all. A good component test then only checks that the component wires those pure pieces together and renders the result.",
      "Mocking deserves restraint. Mock the network boundary and the clock, not your own modules. Replace fetch with a controlled response so you can test loading, success, and error states deterministically; mock timers so you don't wait on real time; but let your real components and real state logic run. Over-mocking turns a test into a re-statement of your assumptions rather than a check against reality.",
      "Habits keep the suite honest. Always run the tests against the real code, not against a fixture of your own expectations; a test that compares a value to itself proves nothing. Use property-style assertions where cheap — invariants rather than exact strings when content depends on external data like timestamps or fetched content. Write a test that fails first, watch it fail, then make it pass. And don't edit a test just to make it green; if a test looks wrong, fix it deliberately and say why.",
      "Finally, treat the suite as something that must keep earning its place. Fast, deterministic, meaningful tests get run; slow or flaky ones get skipped, which quietly removes the safety net. Keep tests independent, avoid order dependence, and clean up after each one. A small, trustworthy suite you actually run on every change is worth far more than a large one that everyone ignores.",
    ],
  },
  {
    id: "6",
    slug: "how-to-reduce-api-latency",
    title: "How to Reduce API Latency",
    category: "Performance",
    tag: "performance",
    excerpt:
      "A practical approach to making an API faster: measure first, then parallelize, cache, trim work, and reduce round trips — with honest notes on what usually pays off and what usually doesn't.",
    author: "CodeHatch Editorial",
    date: "2026-07-22",
    readingTime: "9 min",
    image: "/images/how-to-reduce-api-latency.svg",
    paragraphs: [
      "API latency compounds. A slow endpoint makes every page that depends on it feel slow, and small per-request costs add up across a busy service. But intuition about what's slow is usually wrong, so the first step isn't optimizing — it's measuring. Before changing anything, instrument the endpoint, capture realistic traffic, and look at the distribution, not just the average. Median latency can look healthy while a slow tail quietly hurts a fraction of users.",
      "Measure where time goes. A request's latency is roughly the time spent in your code plus the time spent waiting on everything it calls: databases, caches, other services, the network. Trace a slow request end to end and attribute time to each hop. The biggest win is usually not micro-optimizing your own code; it's removing or shrinking the slowest upstream call, and the only way to know which one that is, is to measure it.",
      "Parallelize independent work. If a handler needs data from two unrelated sources, don't await one and then the other; start both and await them together. Sequential awaits turn independent latencies into a sum; concurrent ones turn them into a max. The caveat is not to create contention — hammering a shared database with unbounded parallelism can make everything slower, so cap concurrency.",
      "Reduce round trips. Every network call has overhead independent of how much data it moves. Fetch what you need in one query instead of N+1 queries in a loop; batch requests; and don't make a chain where each call needs the previous one's result unless it truly does. Fewer, larger round trips usually beat many small ones.",
      "Cache what's expensive and stable. Responses that are costly to compute and safe to reuse can be cached at several layers: in-process, in a shared cache, at the edge, or via HTTP caching headers for clients. Cache correctness is the hard part — decide what may be cached, for how long, and how it's invalidated. Caching identity- or authorization-sensitive data without care is a correctness and security bug, not just a performance one.",
      "Trim work on the hot path. Cut cold-start cost by reducing what's loaded at startup, move heavy work off the request path into background jobs, return only the fields callers need, and validate inputs early so you fail fast instead of doing work you'll throw away. Avoid accidental quadratic behavior in your own code. Sending preload and connection hints can shave time off downstream connections.",
      "Some things usually don't pay off: rewriting working code before measuring, micro-optimizing a path that isn't hot, adding complexity to shave a millisecond that no user notices, or caching things that are cheap and changing anyway. Optimize against a budget — a target latency for the endpoint — and stop when you meet it. Re-measure after each change under the same conditions, because a change that helps in isolation can be swamped by everything else, and a regression is easy to miss without numbers.",
      "Put it together as a loop: establish a baseline, find the dominant cost, apply one change, measure again, keep what helps. Latency work is empirical. The goal isn't a number for its own sake; it's a service that responds quickly and predictably, with a safety margin, while staying correct.",
    ],
  },
  {
    id: "7",
    slug: "dark-mode-in-react-without-flash-of-light-content",
    title: "Dark Mode in React Without Flash of Light Content",
    category: "Design",
    tag: "design",
    excerpt:
      "A reliable approach to theming in React: read the saved and OS preference before the app renders, avoid the flash of light content, and respect the user's choice.",
    author: "CodeHatch Editorial",
    date: "2026-07-10",
    readingTime: "7 min",
    image: "/images/dark-mode-in-react-without-flash-of-light-content.svg",
    paragraphs: [
      "Dark mode is easy to add and surprisingly easy to get wrong. The classic failure is a flash of light content: the page paints in the default light theme for a moment, then snaps to dark once JavaScript runs and applies the saved preference. On a fast machine it's a blink; on a slow one it's a jarring strobe on every page load. The root cause is timing — the theme is applied after first paint instead of before it.",
      "The reliable fix is to apply the theme as early as possible, before the app renders. A small inline script in the document head, running before any stylesheets or app bundle, reads the saved preference, falls back to the operating system preference, and sets a class or data attribute on the html element. CSS keyed off that attribute then paints the correct theme on the very first frame. Because this script runs before paint and doesn't wait for your React bundle, there's nothing to flash.",
      "Decide where the theme lives. Read the saved choice from localStorage (wrapped in a try/catch, since storage can be unavailable), and use the prefers-color-scheme media query as the default when the user hasn't chosen. Save the user's explicit choice back to storage when they toggle. Keep the value simple — light, dark, or system — and resolve system to a concrete theme at apply time.",
      "Store the preference under a stable key and version it if your shape changes. The inline head script and your React code must agree on the key and the attribute name, or you'll reintroduce the flash. Keeping one tiny shared constant, duplicated verbatim in the inline script, is a small price for consistency.",
      "Inside React, expose the current theme through context and a setter, rather than reading the DOM in each component. A context provider holds the theme state, applies changes to the html element, and persists them. Components consume it where needed. If you want many components to react to changes efficiently, a small external store with useSyncExternalStore is a clean pattern, but plain context is enough for most apps.",
      "Style with CSS variables, not duplicated rulesets. Define your palette once as custom properties on the root, override them under the dark selector, and reference the variables everywhere. Set color-scheme on the html element so native form controls, scrollbars, and selection follow the active theme, and make sure media embeds and images that aren't theme-aware don't break contrast. Also verify contrast ratios in both themes; a color that reads well in light can fail in dark.",
      "Don't force a choice. Offer light, dark, and system, default to respecting the OS, and remember the user's selection. And don't reset the preference from inside a simple toggle; a toggle between light and dark plus a separate 'system' option in settings serves users who want to pin a mode and users who want to follow their device. Test the real thing: reload in each mode, toggle with the app open, and confirm there's no flash and no hydration mismatch.",
    ],
  },
  {
    id: "8",
    slug: "a-migration-playbook-from-vuejs-to-react",
    title: "A Migration Playbook from Vue.js to React",
    category: "JavaScript",
    tag: "javascript",
    excerpt:
      "How to migrate a growing Vue app to React incrementally without a stop-the-world rewrite: routing, shared design systems, phased strategy, and tooling.",
    author: "CodeHatch Editorial",
    date: "2026-06-28",
    readingTime: "9 min",
    image: "/images/a-migration-playbook-from-vuejs-to-react.svg",
    paragraphs: [
      "Rewriting a working application from scratch is one of the most reliable ways to lose months and ship regressions. The teams that migrate frameworks successfully tend to do it incrementally, shipping value the whole way, rather than pausing feature work for a big-bang rewrite. Moving a Vue application to React doesn't require throwing away what already works; it requires a clear seam to migrate across.",
      "The guiding principle is 'same app, different framework.' Keep behavior, URLs, and data contracts stable while swapping what renders them. Work route by route and feature by feature, always behind your normal review and testing, so at any moment the app still ships. A shared design system keeps the brand consistent while the underlying framework changes underneath it, so users can't tell which parts have moved.",
      "Pick the seam first. Routing is usually the cleanest boundary: stand up the React router, and render migrated React pages for some routes while the Vue app handles the rest, or mount React inside Vue (and vice versa) at a container. Within a route, migrate leaf components before containers, because leaves have fewer dependencies. Keep shared state in a framework-agnostic layer or sync it at the boundary rather than reaching across.",
      "Pick the overall strategy by team size and risk. Small apps can cut over in a couple of contained steps once the shared design system is in place. Larger apps can run both frameworks in parallel for months, sending new features to React while old routes deprecate naturally, then retire the Vue code once nothing references it. Feature flags let you ship the migration dark and turn it on per route or per audience.",
      "A shared design system pays for itself here. Extract presentational components and design tokens that aren't tied to either framework, or maintain parallel thin wrappers, so visual consistency doesn't depend on which framework renders a given screen. This reduces the surface area you must rewrite and keeps the UI stable during the transition.",
      "Tooling matters as much as framework choice. Pick a test harness that can run against both stacks so you can verify equivalent behavior before and after, keep rendering consistent (don't let one half server-render while the other doesn't, or output will differ), and invest in type safety. Even moving toward types in the Vue app first makes the React side safer; the cost of a bad migration is debugging unfamiliar framework internals in a half-converted app.",
      "Finally, verify behavior, not just rendering. Run your end-to-end tests against each migrated route, compare output, and watch error monitoring during rollout. Migrate state management and data fetching last, once components are stable, and remove the old framework only when nothing imports it. A phased migration with a stable shippable app at every step is slower to start than a rewrite and far faster to finish.",
    ],
  },
];

export const CATEGORIES = [...new Set(articles.map((a) => a.category))].sort();
