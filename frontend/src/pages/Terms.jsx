import { useEffect } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";

// Terms of Service. No ads on this page (Google AdSense policy).
export default function Terms() {
  useEffect(() => {
    document.title = "Terms of Service — CodeHatch";
  }, []);

  return (
    <Layout showAd={false}>
      <main className="page">
        <div className="content">
          <h1>Terms of Service</h1>
          <p className="muted">
            Effective date: 2026-12-01. Last updated: 2026-12-01. These terms
            govern your use of the CodeHatch website.
          </p>

          <h2>About this site</h2>
          <p>
            CodeHatch is a developer digest publishing original articles about
            building for the web. Content is provided for informational and
            educational purposes on an "as is" basis. CodeHatch is not a
            substitute for professional advice; always verify anything critical
            for your own situation.
          </p>

          <h2>Original content and intellectual property</h2>
          <p>
            Articles, images, and other materials on this site are original
            works owned by CodeHatch or used with permission. You may read and
            share links to our pages, but you may not copy, republish, scrape,
            or redistribute our content without permission. Trademarks and
            third-party names belong to their owners. If you believe content
            infringes your rights, contact us through the{" "}
            <Link to="/contact">contact form</Link>.
          </p>

          <h2>Using this website</h2>
          <p>
            You may read articles, subscribe to the newsletter, and contact us
            through the forms — all without creating an account. You agree not
            to misuse the site: no attempting to disrupt it, probe it, inject
            harmful content, scrape content at scale, or use it to generate
            invalid ad traffic. We don't require registration.
          </p>
          <p>
            Contact and newsletter information is handled as described in our{" "}
            <Link to="/privacy">Privacy Policy</Link>. Newsletter subscriptions
            can be cancelled at any time.
          </p>

          <h2>Advertising</h2>
          <p>
            The site is ad-supported. Advertisements are served by Google
            AdSense and other partners, are clearly labeled, and are separate
            from editorial content. We don't endorse advertisers, and ad
            content isn't ours. See our Privacy Policy for advertising and
            cookie disclosures.
          </p>

          <h2>Links to other sites</h2>
          <p>
            Articles may link to third-party sites. We aren't responsible for
            the content, policies, or availability of externally linked sites,
            and linking doesn't imply endorsement.
          </p>

          <h2>No warranties</h2>
          <p>
            The site and its content are provided "as is" and "as available"
            without warranties of any kind, express or implied. We don't
            guarantee accuracy, completeness, or that the site will be
            uninterrupted or error-free. To the extent permitted by law, we
            aren't liable for any indirect or consequential damages arising
            from your use of the site or reliance on its content.
          </p>

          <h2>Changes</h2>
          <p>
            We may update these terms from time to time. Changes are posted on
            this page with a new "Last updated" date. Continued use after
            changes means you accept the updated terms.
          </p>

          <h2>Contact us</h2>
          <p>
            Questions or concerns? Reach us through the{" "}
            <Link to="/contact">contact form</Link>.
          </p>
        </div>
      </main>
    </Layout>
  );
}
