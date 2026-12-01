// lib/ads.jsx — Google AdSense integration + ad block components.
//
// Google AdSense policy-compliant placement (see pages for usage):
//   sidebar     — one desktop right-rail banner; content stays focal
//   infeed      — occasional in-flow ad between article cards, clearly labeled
//   inarticle   — one fluid ad mid-article on substantial posts
// No ads in the header or footer, none adjacent to navigation, none above a
// title or before the first paragraph.
// No ads on screens without publisher content, error/404, empty, navigation,
// contact/privacy/terms, or private-communication pages; no pop-ups; no
// auto-refresh; no misleading labels (ads are labeled "Advertisements"); no
// fake ad placeholders. Ads are not served when no publisher ID is set.
//
// To go live: create a Google AdSense account and set in .env:
//   VITE_GOOGLE_ADS_CLIENT=ca-pub-XXXXXXXXXXXXXXXX  (your PUBLIC publisher ID;
//     nothing secret belongs in a VITE_* value)
// Replace the per-slot IDs below with your real numeric AdSense slot IDs.
// Google Auto Ads, if used, is enabled in the AdSense console (not in code).
// Keep frontend/public/ads.txt in sync with your publisher ID.

import { createContext, useContext, useEffect, useRef } from "react";

// Ads may render only when BOTH a publisher ID is configured (AD_ENABLED)
// AND the current page allows advertising (AdsContext value; pages without
// publisher content set it false via Layout showAd={false} / Sidebar
// showAd={false}). Default true.
export const AdsContext = createContext(true);

// Set VITE_GOOGLE_ADS_CLIENT in .env to your PUBLIC AdSense publisher ID
// (ca-pub-…). Nothing secret belongs in a VITE_* value. Unset → ads disabled.
const AD_CLIENT =
  (import.meta.env.VITE_GOOGLE_ADS_CLIENT || "").trim();
// Whether real ads can be served. When false, no ad markup, no placeholder
// ad blocks, no reserved ad space, and no AdSense script is loaded at all.
export const AD_ENABLED = Boolean(AD_CLIENT);

export const AD_SLOTS = {
  sidebar: {
    slot: "APP_SIDEBAR",
    format: "display",
    size: ["300x600", "300x250"],
    desc: "Desktop right-rail banner (one slot; content remains focal).",
  },
  infeed: {
    slot: "APP_INFEED",
    format: "fluid",
    desc: "In-flow ad between article cards, clearly labeled.",
  },
  inarticle: {
    slot: "APP_INARTICLE",
    format: "fluid",
    layout: "in-article",
    desc: "In-article ad inside substantial article content.",
  },
};

let scriptLoaded = false;

function loadAdsByGoogle() {
  if (!AD_ENABLED || scriptLoaded || typeof window === "undefined") return;
  scriptLoaded = true;
  if (document.querySelector('script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]')) {
    return;
  }
  const s = document.createElement("script");
  s.async = true;
  s.crossOrigin = "anonymous";
  s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(AD_CLIENT)}`;
  s.setAttribute("data-ad-client", AD_CLIENT);
  document.head.appendChild(s);
}

function renderAd(slotDef, { parent, display } = {}) {
  if (!AD_ENABLED) return;
  // Load the AdSense script lazily, exactly once, and ONLY when an ad unit is
  // actually rendered on a content page. Pages without publisher content
  // never load it, so no ad can appear there. We do NOT push
  // `enable_page_level_ads`: Google AdSense permits only one such push per
  // page, and Auto Ads (if enabled) is controlled in the AdSense console,
  // where non-content pages should be excluded.
  loadAdsByGoogle();
  const el = document.createElement("ins");
  el.className = "adsbygoogle";
  el.style.display = display || "block";
  el.setAttribute("data-ad-client", AD_CLIENT);
  el.setAttribute("data-ad-slot", slotDef.slot);
  if (slotDef.format) el.setAttribute("data-ad-format", slotDef.format);
  if (slotDef.layout) el.setAttribute("data-ad-layout", slotDef.layout);
  if (slotDef.size && !Array.isArray(slotDef.size)) el.setAttribute("data-ad-size", slotDef.size);
  // Responsive ads: allow Google to pick the best size for the viewport.
  if (slotDef.format === "auto" || slotDef.format === "display") {
    el.setAttribute("data-full-width-responsive", "true");
  }
  parent.appendChild(el);
  try {
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  } catch {
    // Ignore AdSense push errors (e.g. ad blockers or duplicate pushes).
  }
}

// "Advertisements" label shown above every live ad unit. Google AdSense
// policy permits only the wording "Advertisements" or "Sponsored Links" for
// ad labels; no other variations are allowed, and ads must be clearly
// distinguishable from publisher content.
export function AdLabel() {
  if (!AD_ENABLED) return null;
  return <p className="ad-label">Advertisements</p>;
}

// Placeholder rendered while an ad is being placed / in demo mode.
// NOTE: AdUnit never renders this inside a live page — fake ad-looking
// blocks could be mistaken for real ads and must not ship. It is exported
// for development previews only.
export function AdPlaceholder({ label = "Advertisements", style }) {
  return <div className="ad-placeholder" style={style}>{label}</div>;
}

// The reusable ad block component.
//   <AdUnit slot={AD_SLOTS.sidebar} display="block" />
// Renders the ad markup when the host element enters the viewport
// (lazy, so offscreen ads never mount).
export function AdUnit({
  slot,
  display,
  className,
  lazy = true,
}) {
  const host = useRef(null);
  const fired = useRef(false);
  const adsAllowed = useContext(AdsContext);
  const active = AD_ENABLED && adsAllowed;

  useEffect(() => {
    if (!active || !slot || fired.current || typeof window === "undefined") return;
    const el = host.current;
    if (!el) return;

    const fire = () => {
      if (fired.current) return;
      fired.current = true;
      renderAd(slot, { parent: el, display });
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
  }, [slot, display, lazy, active]);

  // When ads are not enabled / not allowed on this page, render nothing: no
  // empty ad frames, no fake ad-looking placeholders, no reserved ad space.
  // Pages must stand on their own publisher content.
  if (!active) return null;

  return (
    <div ref={host} className={className}>
      <AdLabel />
    </div>
  );
}
