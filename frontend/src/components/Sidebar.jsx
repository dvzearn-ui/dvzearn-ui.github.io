import { useContext } from "react";
import { AdUnit, AD_SLOTS, AD_ENABLED, AdsContext } from "../lib/ads";

// Right rail. Content first; at most ONE advertising unit per screen
// (Google AdSense policy: not more ads than content; ads must not dominate
// the page; nothing adjacent may be mistaken for navigation).
export default function Sidebar({ children, showAd = true }) {
  const adsAllowed = useContext(AdsContext);
  const show = showAd && AD_ENABLED && adsAllowed;
  return (
    <aside className="sidebar">
      {children}
      {show && (
        <div className="sidebar-ad">
          <AdUnit slot={AD_SLOTS.sidebar} />
        </div>
      )}
    </aside>
  );
}
