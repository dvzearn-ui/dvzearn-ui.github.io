import { AdUnit, ADSLAB_UNITS } from "../lib/ads";

// Right rail: one 160x600 ad (desktop only) plus any supplementary links.
// Ad rendering is gated by AdsContext (Layout showAd), so pages without
// publisher content never show ads here.
export default function Sidebar({ children }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-ad">
        <AdUnit unit={ADSLAB_UNITS.rightRail} />
      </div>
      {children}
    </aside>
  );
}
