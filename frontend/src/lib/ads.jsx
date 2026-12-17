// lib/ads.jsx — AdsLab integration + ad block components.
//
// Content-first ad placement (see pages for usage):
//   infeed     — occasional in-flow ad between article cards, clearly labeled
//   inarticle  — one ad mid-article on substantial posts
// No ads in the header or footer, none adjacent to navigation, none above a
// title or before the first paragraph, and none on pages without publisher
// content (404/error, contact, privacy, terms, about, empty lists, loading).
// Ads are labeled "Advertisements" and kept visually separate from content.
//
// The AdsLab banner unit ID below is public (it ships in the page source).
// Nothing secret belongs in a VITE_* value. Ads render only when a unit ID
// is configured; otherwise no script is loaded and nothing is rendered.
//
// Interstitial ads (AdsLab SDK) are not wired in yet: they require the
// separate SDK snippet and placement IDs from the AdsLab dashboard.

import { createContext, useContext, useEffect, useRef } from "react";

// Ads may render only when a unit is configured (AD_ENABLED) AND the current
// page allows advertising (AdsContext; pages without publisher content set
// it false via Layout showAd={false}). Default true.
export const AdsContext = createContext(true);

// Public AdsLab banner unit from the dashboard. Override with .env:
//   VITE_ADSLAB_BANNER_UNIT=unit-xxxxxxxxx
const ADSLAB_BANNER_UNIT = (
  import.meta.env.VITE_ADSLAB_BANNER_UNIT || "unit-zqrrx2ayb"
).trim();
const ADSLAB_BANNER_SRC = "https://serve.adslab.me/api/banner/js";

// Whether ads can be served. When false, no ad markup, no reserved ad space,
// and no ad script is loaded at all.
export const AD_ENABLED = Boolean(ADSLAB_BANNER_UNIT);

let bannerScriptRequested = false;
let containerCounter = 0;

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

function renderBanner(containerId) {
  if (!AD_ENABLED || typeof window === "undefined") return;
  loadAdslabBannerScript();
  (window.adslab_banners = window.adslab_banners || []).push({
    id: ADSLAB_BANNER_UNIT,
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
//   <AdUnit className="infeed-ad" />
// Renders the AdsLab banner when the host element enters the viewport
// (lazy, so offscreen ads never mount) and only on pages that allow ads.
export function AdUnit({ className, lazy = true }) {
  const host = useRef(null);
  const fired = useRef(false);
  const adsAllowed = useContext(AdsContext);
  const active = AD_ENABLED && adsAllowed;

  // Stable unique container id for this instance (the AdsLab script matches
  // the queued entry to an element by id).
  const containerId = useRef(null);
  if (containerId.current === null) {
    containerCounter += 1;
    containerId.current = `adslab-banner-${ADSLAB_BANNER_UNIT}-${containerCounter}`;
  }

  useEffect(() => {
    if (!active || fired.current || typeof window === "undefined") return;
    const el = host.current;
    if (!el) return;

    const fire = () => {
      if (fired.current) return;
      fired.current = true;
      renderBanner(containerId.current);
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
  }, [active, lazy]);

  // When ads are not enabled / not allowed on this page, render nothing: no
  // empty ad frames, no fake ad-looking blocks, no reserved ad space. Pages
  // must stand on their own publisher content.
  if (!active) return null;

  return (
    <div ref={host} className={className}>
      <AdLabel />
      <div id={containerId.current} className="adslab-container" />
    </div>
  );
}
