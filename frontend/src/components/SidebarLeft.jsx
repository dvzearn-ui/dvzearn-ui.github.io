import { AdUnit, AD_SLOTS } from "../lib/ads";

// Left column rail — two stacked ad blocks.
export default function SidebarLeft({ children, showAd = true }) {
  return (
    <aside className="sidebar-left">
      {showAd && (
        <>
          <div className="sidebar-ad">
            <AdUnit slot={AD_SLOTS.sidebarLeft} placeholder="Left sidebar ad" />
          </div>
          <div className="sidebar-ad sidebar-ad-small">
            <AdUnit
              slot={AD_SLOTS.sidebarLeftSecondary}
              placeholder="Left sidebar ad"
            />
          </div>
        </>
      )}
      {children}
    </aside>
  );
}
