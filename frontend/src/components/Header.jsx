import { Link } from "react-router-dom";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/blog", label: "Blog" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

// Site header holds navigation only. No ads are placed inside the header or
// adjacent to navigation links (Google AdSense ad placement policy); the
// optional leaderboard ad lives in Layout, below the header, above content.
export default function Header() {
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
    </header>
  );
}
