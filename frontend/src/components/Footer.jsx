import { Link } from "react-router-dom";
import NewsletterForm from "./NewsletterForm";

// Footer navigation. No ads are placed inside the footer or adjacent to
// footer navigation links (Google AdSense ad placement policy).
// No external links to social profiles are rendered: we don't link to
// accounts we can't verify ("linking to content that doesn't exist").
const footerLinks = [
  { label: "Home", to: "/" },
  { label: "Blog", to: "/blog" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Terms of Service", to: "/terms" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="inner">
        <div className="footer-top">
          <div className="footer-brand">
            <Link className="logo" to="/">
              CodeHatch
            </Link>
            <p>
              CodeHatch is a developer digest: original articles about building
              for the web — React, CSS, performance, databases, and engineering
              culture.
            </p>
            <p className="footer-contact">
              Questions or feedback?{" "}
              <Link to="/contact">Contact us</Link>.
            </p>
          </div>
          <div className="footer-newsletter">
            <strong>Stay in the loop</strong>
            <p className="newsletter-note">
              Occasional email updates on new stories. No spam. Unsubscribe
              anytime. See our <Link to="/privacy">Privacy Policy</Link>.
            </p>
            <NewsletterForm />
          </div>
          <nav className="footer-nav" aria-label="Footer">
            {footerLinks.map((link) => (
              <Link key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      <div className="footer-bottom">
        © {new Date().getFullYear()} CodeHatch. Original content. All rights
        reserved.
      </div>
    </footer>
  );
}
