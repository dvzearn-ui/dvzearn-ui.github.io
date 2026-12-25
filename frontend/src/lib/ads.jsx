// lib/ads.jsx — AdsLab integration + ad block components.
//
// Placement (see pages/layout for usage):
//   primary      — 300x250 in-feed / in-article ad
//   leftRail     — 160x600 skyscraper in the left column (desktop, sticky)
//   rightRail    — 160x600 skyscraper in the right column (desktop, sticky)
//   topBanner    — 728x90 horizontal banner at the top of the content flow
//   bottomBanner — 728x90 horizontal banner at the bottom of the content flow
//   stickyTop    — 728x90 sticky leaderboard under the header (Layout)
//   stickyBottom — 728x90 sticky bottom bar (Layout, fixed to the viewport)
// Sticky and in-flow ads render only on pages that allow advertising and are
// labeled "Advertisements"; none appear on pages without publisher content
// (404/error, contact, privacy, terms, about, empty lists, loading).
//
// The AdsLab unit/placement IDs below are public (they ship in the page
// source). Nothing secret belongs in a VITE_* value. Ads render only when a
// unit ID is configured; otherwise no script is loaded and nothing renders.
//
// Interstitial ads use the AdsLab SDK (https://adslab.me/api/sdk.js) and are
// frequency-capped: never on first load, never on non-content pages, at most
// once every 5 minutes and 3 per browsing session.

import { createContext, useContext, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { articles as sampleArticles } from "./articles";

// Ads may render only when a unit is configured (AD_ENABLED) AND the current
// page allows advertising (AdsContext; pages without publisher content set
// it false via Layout showAd={false}). Default true.
export const AdsContext = createContext(true);

// Public AdsLab banner units from the dashboard (all are public IDs that ship
// in the page source). Override with .env:
//   VITE_ADSLAB_BANNER_UNIT / VITE_ADSLAB_LEFT_RAIL_UNIT /
//   VITE_ADSLAB_RIGHT_RAIL_UNIT / VITE_ADSLAB_TOP_UNIT /
//   VITE_ADSLAB_BOTTOM_UNIT / VITE_ADSLAB_STICKY_TOP_UNIT /
//   VITE_ADSLAB_STICKY_BOTTOM_UNIT
// `height` is the unit's served size, used to reserve space (no layout shift).
export const ADSLAB_UNITS = {
  primary: {
    id: (import.meta.env.VITE_ADSLAB_BANNER_UNIT || "unit-zqrrx2ayb").trim(),
    height: 250,
  },
  leftRail: {
    id: (import.meta.env.VITE_ADSLAB_LEFT_RAIL_UNIT || "unit-bzl7129mh").trim(),
    height: 600,
  },
  rightRail: {
    id: (import.meta.env.VITE_ADSLAB_RIGHT_RAIL_UNIT || "unit-506yho6jv").trim(),
    height: 600,
  },
  topBanner: {
    id: (import.meta.env.VITE_ADSLAB_TOP_UNIT || "unit-s0bp3y513").trim(),
    height: 90,
  },
  bottomBanner: {
    id: (import.meta.env.VITE_ADSLAB_BOTTOM_UNIT || "unit-hzaxphikx").trim(),
    height: 90,
  },
  stickyTop: {
    id: (import.meta.env.VITE_ADSLAB_STICKY_TOP_UNIT || "unit-1hzsg64cp").trim(),
    height: 90,
  },
  stickyBottom: {
    id: (import.meta.env.VITE_ADSLAB_STICKY_BOTTOM_UNIT || "unit-ts6iiyl7l").trim(),
    height: 90,
  },
};
const ADSLAB_BANNER_SRC = "https://serve.adslab.me/api/banner/js";

// Public AdsLab interstitial placement from the dashboard. Override with:
//   VITE_ADSLAB_INTERSTITIAL_ID=int-xxxxxxxxxxx
export const ADSLAB_INTERSTITIAL_ID = (
  import.meta.env.VITE_ADSLAB_INTERSTITIAL_ID || "int-j1FhIL51UdQd"
).trim();
const ADSLAB_SDK_SRC = "https://adslab.me/api/sdk.js";

// Interstitial frequency caps.
const INTERSTITIAL_MIN_INTERVAL_MS = 5 * 60 * 1000;
const INTERSTITIAL_MAX_PER_SESSION = 3;
const INTERSTITIAL_DELAY_MS = 1500;
// Only on content pages (home, blog, known article slugs), never on 404,
// contact, privacy, etc.
const INTERSTITIAL_ALLOWED_PATH = /^\/(?:$|blog\/?$|article\/[^/]+\/?$)/;
const ARTICLE_PATH = /^\/article\/([^/]+)\/?$/;

const READER_ID_KEY = "codehatch_reader_id";
const INTERSTITIAL_STATE_KEY = "codehatch_interstitial";

// Whether ads can be served. When false, no ad markup, no reserved ad space,
// and no ad script is loaded at all.
export const AD_ENABLED = Object.values(ADSLAB_UNITS).some((unit) => unit.id);

let bannerScriptRequested = false;
let containerCounter = 0;
let sdkRequested = false;

function loadAdslabBannerScript() {
  if (typeof window === "undefined") return;
  // The banner script reads the queue on load and overrides push() afterwards,
  // so entries can be queued before or after it loads.
  if (!Array.isArray(window.adslab_banners)) window.adslab_banners = [];
  if (bannerScriptRequested) return;
  bannerScriptRequested = true;
  if (document.querySelector(`script[src="${ADSLAB_BANNER_SRC}"]`)) return;
  const script = document.createElement("script");
  script.async = true;
  script.src = ADSLAB_BANNER_SRC;
  document.head.appendChild(script);
}

function renderBanner(unitId, containerId) {
  if (!unitId || typeof window === "undefined") return;
  loadAdslabBannerScript();
  (window.adslab_banners = window.adslab_banners || []).push({
    id: unitId,
    container: containerId,
  });
}

// "Advertisements" label shown above every ad unit so ads are clearly
// distinguishable from editorial content.
export function AdLabel() {
  if (!AD_ENABLED) return null;
  return <p className="ad-label">Advertisements</p>;
}

// The reusable ad block component.
//   <AdUnit />                       (primary 300x250)
//   <AdUnit unit={ADSLAB_UNITS.left} />
// Renders the AdsLab banner when the host element enters the viewport
// (lazy, so offscreen ads never mount) and only on pages that allow ads.
export function AdUnit({ unit = ADSLAB_UNITS.primary, className, lazy = true }) {
  const host = useRef(null);
  const fired = useRef(false);
  const adsAllowed = useContext(AdsContext);
  const active = AD_ENABLED && Boolean(unit?.id) && adsAllowed;

  // Stable unique container id for this instance (the AdsLab script matches
  // the queued entry to an element by id).
  const containerId = useRef(null);
  if (containerId.current === null) {
    containerCounter += 1;
    containerId.current = `adslab-banner-${unit.id}-${containerCounter}`;
  }

  useEffect(() => {
    if (!active || fired.current || typeof window === "undefined") return;
    const el = host.current;
    if (!el) return;

    const fire = () => {
      if (fired.current) return;
      fired.current = true;
      renderBanner(unit.id, containerId.current);
    };

    if (!lazy) {
      fire();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            observer.disconnect();
            fire();
          }
        });
      },
      { rootMargin: "80px", threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [active, lazy, unit.id]);

  // When ads are not enabled / not allowed on this page, render nothing: no
  // empty ad frames, no fake ad-looking blocks, no reserved ad space. Pages
  // must stand on their own publisher content.
  if (!active) return null;

  return (
    <div ref={host} className={className}>
      <AdLabel />
      <div
        id={containerId.current}
        className="adslab-container"
        style={{ minHeight: unit.height }}
      />
    </div>
  );
}

// ---------- interstitial ads (AdsLab SDK) ----------

// Stable anonymous reader id, used only to attribute ad views. It is a random
// value stored in this browser's localStorage; it is not linked to identity.
function getReaderId() {
  try {
    let id = window.localStorage.getItem(READER_ID_KEY);
    if (!id) {
      id =
        window.crypto?.randomUUID?.() ||
        `reader-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      window.localStorage.setItem(READER_ID_KEY, id);
    }
    return id;
  } catch {
    return "anonymous";
  }
}

function loadAdslabSdk() {
  if (typeof window === "undefined") return;
  if (!window.ADSLAB_INT) window.ADSLAB_INT = ADSLAB_INTERSTITIAL_ID;
  if (!window.ADSLAB_USER) window.ADSLAB_USER = getReaderId();
  if (sdkRequested) return;
  sdkRequested = true;
  if (document.querySelector(`script[src="${ADSLAB_SDK_SRC}"]`)) return;
  const script = document.createElement("script");
  script.async = true;
  script.src = ADSLAB_SDK_SRC;
  document.head.appendChild(script);
}

function waitForInterstitialSdk(timeoutMs = 10000) {
  return new Promise((resolve) => {
    const started = Date.now();
    const tick = () => {
      if (typeof window.showint_adslab === "function") return resolve(true);
      if (Date.now() - started >= timeoutMs) return resolve(false);
      window.setTimeout(tick, 200);
    };
    tick();
  });
}

async function showInterstitial() {
  if (!ADSLAB_INTERSTITIAL_ID || typeof window === "undefined") return false;
  if (document.getElementById("adslab-overlay")) return false;
  loadAdslabSdk();
  if (!(await waitForInterstitialSdk())) return false;
  try {
    await window.showint_adslab();
    return true;
  } catch {
    // No ad available, blocked, or network error: fail silently.
    return false;
  }
}

function readInterstitialState() {
  try {
    const state = JSON.parse(
      window.sessionStorage.getItem(INTERSTITIAL_STATE_KEY)
    );
    return {
      last: Number(state?.last) || 0,
      count: Number(state?.count) || 0,
    };
  } catch {
    return { last: 0, count: 0 };
  }
}

function saveInterstitialState(state) {
  try {
    window.sessionStorage.setItem(
      INTERSTITIAL_STATE_KEY,
      JSON.stringify(state)
    );
  } catch {
    // Storage unavailable: the in-memory check below still prevents repeats.
  }
}

// Frequency-capped interstitial at natural transition points. Render once,
// inside the router (e.g. in App). Never on first load, never on non-content
// pages, never while an ad is already open.
export function InterstitialAds() {
  const location = useLocation();
  const previousPath = useRef(null);

  useEffect(() => {
    const from = previousPath.current;
    previousPath.current = location.pathname;

    if (!ADSLAB_INTERSTITIAL_ID || from === null) return;
    if (from === location.pathname) return;
    if (!INTERSTITIAL_ALLOWED_PATH.test(location.pathname)) return;
    if (document.visibilityState !== "visible") return;

    // Don't show ads on an unknown article URL (it renders "not found").
    const articleMatch = location.pathname.match(ARTICLE_PATH);
    if (articleMatch) {
      let slug = articleMatch[1];
      try {
        slug = decodeURIComponent(slug);
      } catch {
        // keep the raw slug
      }
      if (!sampleArticles.some((article) => article.slug === slug)) return;
    }

    const state = readInterstitialState();
    const now = Date.now();
    if (state.count >= INTERSTITIAL_MAX_PER_SESSION) return;
    if (now - state.last < INTERSTITIAL_MIN_INTERVAL_MS) return;

    const timer = window.setTimeout(() => {
      // Reserve the slot right before showing so rapid navigations can't
      // double-fire; restore it if no ad could be shown.
      const latest = readInterstitialState();
      if (latest.count >= INTERSTITIAL_MAX_PER_SESSION) return;
      if (Date.now() - latest.last < INTERSTITIAL_MIN_INTERVAL_MS) return;
      saveInterstitialState({ last: Date.now(), count: latest.count + 1 });
      showInterstitial().then((shown) => {
        if (!shown) saveInterstitialState(latest);
      });
    }, INTERSTITIAL_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [location.pathname]);

  return null;
}
