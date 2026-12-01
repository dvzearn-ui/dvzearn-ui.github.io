import { useEffect } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";

// 404 page. No ads are served on error screens (Google AdSense policy:
// no ads on screens without publisher content / error pages). Full
// navigation and footer (incl. Privacy / Terms) remain available.
export default function NotFound() {
  useEffect(() => {
    document.title = "404 — Page not found";
  }, []);

  return (
    <Layout showAd={false}>
      <main className="page">
        <div className="content">
          <h1>404 — Page not found</h1>
          <p className="muted">
            The page you're looking for doesn't exist or may have moved. It's
            not a screen with content, so no advertising is shown here.
          </p>
          <ul className="sidebar-list" style={{ maxWidth: 360 }}>
            <li>
              <Link to="/">Return to the home page</Link>
            </li>
            <li>
              <Link to="/blog">Browse all articles</Link>
            </li>
            <li>
              <Link to="/contact">Contact us</Link>
            </li>
          </ul>
          <div className="btn-row">
            <Link className="btn-primary" to="/">
              Back to the home page
            </Link>
          </div>
        </div>
      </main>
    </Layout>
  );
}
