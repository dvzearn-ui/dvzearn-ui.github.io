import { AdUnit, AD_SLOTS } from "../lib/ads";

export default function Sidebar({ children, showAd = true }) {
  return (
    <aside className="sidebar">
      {showAd && (
        <>
          <div className="sidebar-ad">
            <AdUnit slot={AD_SLOTS.sidebar} placeholder="Sidebar ad" />
          </div>
          <div className="sidebar-ad sidebar-ad-small">
            <AdUnit slot={AD_SLOTS.sidebarSecondary} placeholder="Sidebar ad" />
          </div>
        </>
      )}
      {children}
    </aside>
  );
}
