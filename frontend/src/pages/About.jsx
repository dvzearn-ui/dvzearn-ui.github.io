import { useEffect } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Layout from "../components/Layout";

// About page. No ads are served on this page (Google AdSense: keep the
// focal point on publisher content; reserve advertising for content pages).
export default function About() {
  useEffect(() => {
    document.title = "About CodeHatch";
  }, []);

  return (
    <Layout showAd={false}>
      <main className="page">
        <div className="content">
          <h1>About CodeHatch</h1>
          <p className="muted">
            CodeHatch is a developer digest: original, practical articles about
            building for the web.
          </p>

          <h2>What we publish</h2>
          <p>
            CodeHatch publishes original articles written and reviewed by our
            editorial team. Topics include React, CSS, JavaScript, performance,
            databases, backend engineering, design, and the engineering culture
            around shipping software. We aim for articles that are accurate,
            useful, and honest: we don't invent statistics, fabricate
            testimonials, copy text from other sites, or pad pages. If we cite a
            number, it's one we can stand behind; when we share an opinion, it
            reads as opinion.
          </p>
          <p>
            Articles are free to read and require no account. We don't sell
            access to content, and we don't hide anything behind a paywall.
          </p>

          <h2>Our editorial standards</h2>
          <ul>
            <li>
              Original content: every article is written for CodeHatch, not
              scraped, syndicated, or machine-generated without review.
            </li>
            <li>
              Accuracy: claims are kept modest and factual; corrections are
              welcome via the contact page.
            </li>
            <li>
              Clarity: plain language, concrete examples, and honest tradeoffs.
            </li>
          </ul>

          <h2>Images</h2>
          <p>
            Article hero images are original artwork created for this site. We
            don't use stock placeholders, and images aren't taken from other
            sites without permission.
          </p>

          <h2>How this site stays free</h2>
          <p>
            CodeHatch is a free, ad-supported site. Advertising is served by
            Google AdSense on pages with substantial original content, with ads
            clearly labeled and kept separate from editorial content. We don't
            ask readers to click ads, we don't place ads to imitate navigation
            or other site features, and we keep the number of ads on a page
            within limits so content remains the focus. We also run a small
            newsletter, the CodeHatch Digest; you can read everything without
            subscribing.
          </p>
          <p>
            See our <Link to="/privacy">Privacy Policy</Link> for how ads,
            cookies, and your data are handled, and our{" "}
            <Link to="/terms">Terms of Service</Link> for the rules of use.
          </p>

          <h2>Contact</h2>
          <p>
            Questions, corrections, or feedback? Use our{" "}
            <Link to="/contact">contact form</Link>. We read every message.
          </p>

          <h2>Technology</h2>
          <p>
            CodeHatch is built with React, Vite, React Router, and vanilla CSS
            on the frontend, and a small Node.js + Express JSON API on the
            backend. Advertising is integrated through Google AdSense.
          </p>
        </div>
        <Sidebar showAd={false}>
          <p className="muted">
            <Link to="/blog">Browse the blog →</Link>
          </p>
          <p className="muted">
            <Link to="/contact">Get in touch →</Link>
          </p>
        </Sidebar>
      </main>
    </Layout>
  );
}
