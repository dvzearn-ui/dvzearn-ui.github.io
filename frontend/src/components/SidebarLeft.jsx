import { AdUnit, ADSLAB_UNITS } from "../lib/ads";

// Left rail: one 160x600 ad (desktop only). Ad rendering is gated by
// AdsContext (Layout showAd), so pages without publisher content never show
// ads here.
export default function SidebarLeft() {
  return (
    <aside className="sidebar-left">
      <div className="sidebar-ad">
        <AdUnit unit={ADSLAB_UNITS.leftRail} />
      </div>
    </aside>
  );
}
