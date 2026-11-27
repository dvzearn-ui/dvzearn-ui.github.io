import { Link } from "react-router-dom";
import { AdUnit, AD_SLOTS } from "../lib/ads";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/blog", label: "Blog" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Header({ showAd = true }) {
  return (
    <header className="site-header">
      <div className="inner">
        <Link className="logo" to="/">
          <span>Code</span>Hatch
        </Link>
        <nav className="site-nav">
          {navItems.map((item) => (
            <Link key={item.to} to={item.to}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      {showAd && (
        <div className="leaderboard-slot">
          <AdUnit slot={AD_SLOTS.leaderboard} placeholder="Leaderboard ad" />
        </div>
      )}
    </header>
  );
}
