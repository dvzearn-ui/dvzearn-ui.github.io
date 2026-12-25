import Header from "./Header";
import Footer from "./Footer";
import { AdsContext, AD_ENABLED, ADSLAB_UNITS, AdUnit } from "../lib/ads";

// Page shell.
//   showAd — render advertising on content pages only. Pages without
//   publisher content (Contact, Privacy, Terms, About, 404, empty/loading
//   screens) set showAd={false}; nothing renders when no ad unit is
//   configured. The value is exposed to every ad unit via AdsContext.
//
// Sticky ads (obvious, always-visible placements on content pages only):
//   - sticky leaderboard directly under the header (.sticky-stack, sticky)
//   - sticky bottom bar fixed to the viewport bottom (.sticky-bottom-ad)
// Neither is placed inside the header/footer markup, and both are clearly
// labeled "Advertisements" via AdUnit.
export default function Layout({ children, showAd = true }) {
  const showStickyAds = showAd && AD_ENABLED;

  return (
    <AdsContext.Provider value={showAd}>
      <div className={showStickyAds ? "layout has-sticky-ads" : "layout"}>
        <div className="sticky-stack">
          <Header />
          {showStickyAds && (
            <div className="sticky-top-ad">
              <AdUnit unit={ADSLAB_UNITS.stickyTop} />
            </div>
          )}
        </div>
        {children}
        <Footer />
        {showStickyAds && (
          <div className="sticky-bottom-ad">
            <AdUnit unit={ADSLAB_UNITS.stickyBottom} />
          </div>
        )}
      </div>
    </AdsContext.Provider>
  );
}
