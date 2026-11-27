// lib/ads.js — Google AdSense integration + ad block components.
//
// Ad placements (see pages for usage):
//   leaderboard — full-width banner at the top of every page
//   sidebar     — desktop right-rail banner
//   infeed      — in-flow ad between article cards (Home / Blog)
//   inarticle   — fluid ad inside article content
//   anchor      — sticky mobile banner at the bottom of the viewport
//   footer      — banner above the footer on every page
//
// To go live: create a Google AdSense account and set in .env:
//   VITE_GOOGLE_ADS_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
//   VITE_GOOGLE_AUTO_ADS=true   (optional: enables Google Auto Ads)
// Slot IDs can be set per slot below. Without a client, placeholder
// "Ad Space" blocks render so the layout stays visible (demo mode).

import { useEffect, useRef } from "react";

// Set VITE_GOOGLE_ADS_CLIENT in .env to override the default below.
const AD_CLIENT =
  (import.meta.env.VITE_GOOGLE_ADS_CLIENT || "").trim();
const AUTO_ADS = (import.meta.env.VITE_GOOGLE_AUTO_ADS || "").trim() === "true";
const AD_ENABLED = Boolean(AD_CLIENT);

export const AD_SLOTS = {
  leaderboard: {
    slot: "APP_LEADERBOARD",
    format: "auto",
    size: ["300x250", "728x90", "320x50"],
    desc: "Full-width banner at the top of the page.",
  },
  sidebar: {
    slot: "APP_SIDEBAR",
    format: "display",
    size: ["300x600", "300x250"],
    desc: "Desktop right-rail banner (top of the right column).",
  },
  sidebarSecondary: {
    slot: "APP_SIDEBAR_RIGHT_2",
    format: "display",
    size: ["300x300", "300x250"],
    desc: "Desktop right-rail banner (second slot, scrolls with page).",
  },
  sidebarLeft: {
    slot: "APP_SIDEBAR_LEFT",
    format: "display",
    size: ["300x600", "300x250"],
    desc: "Desktop left-rail banner (top of the left column).",
  },
  sidebarLeftSecondary: {
    slot: "APP_SIDEBAR_LEFT_2",
    format: "display",
    size: ["300x300", "300x250"],
    desc: "Desktop left-rail banner (second slot, scrolls with page).",
  },
  infeed: {
    slot: "APP_INFEED",
    format: "fluid",
    desc: "In-flow ad between article cards (AdSense in-feed ad).",
  },
  inarticle: {
    slot: "APP_INARTICLE",
    format: "fluid",
    layout: "in-article",
    desc: "In-article ad inside article content.",
  },
  anchor: {
    slot: "APP_ANCHOR",
    format: "display",
    size: ["320x50", "300x250"],
    desc: "Sticky mobile banner at the bottom of the viewport.",
  },
  footer: {
    slot: "APP_FOOTER",
    format: "display",
    size: ["300x250"],
    desc: "Banner above the footer.",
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

// Startup hook: loads the AdSense script and (optionally) enables Auto Ads.
export function runAutoAds() {
  if (!AD_ENABLED) return;
  loadAdsByGoogle();
  if (AUTO_ADS) {
    (window.adsbygoogle = window.adsbygoogle || []).push({
      google_ad_client: AD_CLIENT,
      enable_page_level_ads: true,
    });
  }
}

function renderAd(slotDef, { parent, display } = {}) {
  if (!AD_ENABLED) return;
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

// Thin "Advertisement" label shown above every live ad unit (AdSense policy).
export function AdLabel() {
  if (!AD_ENABLED) return null;
  return <p className="ad-label">Advertisement</p>;
}

// Placeholder rendered while an ad is being placed / in demo mode.
export function AdPlaceholder({ label = "Ad Space", style }) {
  return <div className="ad-placeholder" style={style}>{label}</div>;
}

// The reusable ad block component.
//   <AdUnit slot={AD_SLOTS.leaderboard} display="block" />
// Renders the ad markup when the host element enters the viewport
// (lazy, so offscreen ads never mount).
export function AdUnit({
  slot,
  placeholder = "Ad Space",
  display,
  className,
  lazy = true,
}) {
  const host = useRef(null);
  const fired = useRef(false);

  useEffect(() => {
    if (!AD_ENABLED || !slot || fired.current || typeof window === "undefined") return;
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
  }, [slot, display, lazy]);

  return (
    <div ref={host} className={className}>
      <AdLabel />
      {!AD_ENABLED && <AdPlaceholder label={placeholder} />}
    </div>
  );
}
