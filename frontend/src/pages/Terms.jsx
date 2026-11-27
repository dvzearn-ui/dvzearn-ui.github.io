import { useEffect } from "react";
import Layout from "../components/Layout";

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
          Effective date: 2026-11-01. These terms govern your use of the
          CodeHatch website.
        </p>

        <h2>About this site</h2>
        <p>
          CodeHatch is a developer digest site offering articles and
          blog content. All content is provided for informational purposes on
          an "as is" basis.
        </p>

        <h2>Using this website</h2>
        <p>
          You may read articles, subscribe to the newsletter, and contact us
          through the forms — all without creating an account. We don't
          require registration or sell your personal information to third
          parties (see the{" "}
          <a href="/privacy">Privacy Policy</a>).
        </p>

        <h2>Links to other sites</h2>
        <p>
          Articles may contain links to third-party sites. We're not
          responsible for the content or availability of externally linked
          sites.
        </p>

        <h2>Changes</h2>
        <p>
          We may update these terms from time to time. Changes are posted on
          this page with a new "Effective date."
        </p>

        <h2>Contact us</h2>
        <p>
          Questions or concerns? Reach us through the{" "}
          <a href="/contact">contact form</a>.
        </p>
      </div>
    </main>
    </Layout>
  );
}
