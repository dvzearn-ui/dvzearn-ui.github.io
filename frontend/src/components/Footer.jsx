import { Link } from "react-router-dom";
import { AdUnit, AD_SLOTS } from "../lib/ads";
import NewsletterForm from "./NewsletterForm";

const footerLinks = [
  { label: "Home", to: "/" },
  { label: "Blog", to: "/blog" },
  { label: "About", to: "/about" },
  { label: "Privacy", to: "/privacy" },
  { label: "Terms", to: "/terms" },
];

function SocialLink({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="social-link"
    >
      {children}
    </a>
  );
}

export default function Footer({ showAd = true }) {
  return (
    <footer className="site-footer">
      {showAd && (
        <div className="footer-ad">
          <AdUnit slot={AD_SLOTS.footer} placeholder="Footer ad" />
        </div>
      )}
      <div className="inner">
        <div className="footer-top">
          <div className="footer-brand">
            <Link className="logo" to="/">
              CodeHatch
            </Link>
            <p>
              The developer digest — fresh stories, deep dives, and what we've
              learned about building for the web.
            </p>
          </div>
          <div className="footer-newsletter">
            <strong>Stay in the loop</strong>
            <NewsletterForm />
          </div>
          <nav className="footer-nav">
            {footerLinks.map((link) => (
              <Link key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="social">
            <SocialLink href="https://github.com/codehatch" label="GitHub">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.48 2 2 6.48 2 12c0 4.31 2.86 7.99 6.83 9.35.5.09.68-.22.68-.48v-1.7c-2.79.6-3.38-1.34-3.38-1.34-.45-1.18-1.11-1.49-1.11-1.49-.91-.62.07-.6.07-.6 1 .07 1.53 1.05 1.53 1.05.9 1.54 2.35 1.1 2.92.84.09-.64.35-1.1.64-1.36-2.23-.25-4.57-1.12-4.57-4.98 0-1.1.39-1.99 1.04-2.69-.1-.25-.45-1.35.1-2.8 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 2.5 0c1.9-1.29 2.74-1.02 2.74-1.02.55 1.45.21 2.55.08 2.8.64.7 1.04 1.6 1.04 2.69 0 3.86-2.35 4.72-4.58 4.97.36.31.67.92.67 1.85v2.74c0 .27.18.58.69.48A9.99 9.99 0 0 0 22 12C22 6.48 17.52 2 12 2z" />
              </svg>
            </SocialLink>
            <SocialLink href="https://twitter.com/codehatch" label="Twitter / X">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                <path d="M18.2 17c-1.9 1.9-4.3 2.9-7.4 2.9H8.6c-3.1 0-5.5-2.4-5.5-5.5V8.5c0-3.1 2.4-5.5 5.5-5.5h3.1c.4 0 1.3.1 2.2.9L18.2 3v3.9zM18.2 17c-1.9 1.9-4.3 2.9-7.4 2.9H8.6c-3.1 0-5.5-2.4-5.5-5.5V8.5c0-3.1 2.4-5.5 5.5-5.5h3.1c.4 0 1.3.1 2.2.9L18.2 3v3.9z" />
                <path d="M6.3 21h4.2c3.1 0 5.5-2.4 5.5-5.5v-4.2c0-1-.3-2-.8-2.7L19 6" />
              </svg>
            </SocialLink>
            <SocialLink href="https://linkedin.com/company/codehatch" label="LinkedIn">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                <path d="M4.98 3.5c-1.1 0-2 .9-2 2V16.5c0 1.1.9 2 2 2h10.4c1.1 0 2-.9 2-2V5.5c0-1.1-.9-2-2-2H4.98zM4.98 4.5h10.4c.5 0 1 .4 1 1V15.5c0 .5-.4 1-1 1H4.98c-.5 0-1-.4-1-1V5.5c0-.5.4-1 1-1z" />
                <path d="M8.2 8.5h2.1v6.2H8.2zM12.6 8.5c.6 0 1.05.15 1.3.45.25.3.38.7.38 1.25 0 .3-.05.55-.15.8-.2.5-.5.85-.85 1.1v3.6h-2.1v-1.5c-.15.2-.3.35-.5.5-.25.2-.5.3-.8.3-.5 0-.9-.45-.9-1.4V9.5c0-.5.1-.85.4-1.1.15-.1.35-.15.6-.15z" />
              </svg>
            </SocialLink>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        © {new Date().getFullYear()} CodeHatch. Made by a small team of developers.
      </div>
    </footer>
  );
}
