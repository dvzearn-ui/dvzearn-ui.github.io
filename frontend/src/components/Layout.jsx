import Header from "./Header";
import Footer from "./Footer";
import { AdsContext } from "../lib/ads";

// Page shell. Header and footer contain navigation only — no ads.
//
// Advertising policy (Google AdSense): ads are rendered ONLY on substantial
// publisher-content pages, inside content, clearly labeled, not adjacent to
// navigation, not above a title / before the first paragraph, not in the
// header or footer, and not more ads than content. Pages without publisher
// content (Contact, Privacy, Terms, About, 404, empty/loading screens) set
// showAd={false}; nothing renders when no publisher ID is configured. The
// value is exposed to every ad unit via AdsContext.
export default function Layout({ children, showAd = true }) {
  return (
    <AdsContext.Provider value={showAd}>
      <div className="layout">
        <Header />
        {children}
        <Footer />
      </div>
    </AdsContext.Provider>
  );
}
