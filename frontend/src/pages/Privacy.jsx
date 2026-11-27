import { useEffect } from "react";
import Layout from "../components/Layout";

export default function Privacy() {
  useEffect(() => {
    document.title = "Privacy Policy — CodeHatch";
  }, []);

  return (
    <Layout showAd={false}>
      <main className="page">
        <div className="content">
        <h1>Privacy Policy</h1>
        <p className="muted">
          Effective date: 2026-11-01. This page covers the data practices of
          the CodeHatch website and its advertising.
        </p>

        <h2>Information we collect</h2>
        <ul>
          <li>
            <strong>Ads and analytics.</strong> When ad units are enabled
            (Google AdSense), ad-related cookies and local storage signals may
            be set on your device to show you relevant ads and measure ad
            performance. Basic page-view analytics (such as page paths and
            referrer) are logged when configured.
          </li>
          <li>
            <strong>Contact form data.</strong> Name, email, subject, and
            message you send from the contact form are stored in server logs
            and used to respond to your inquiry.
          </li>
          <li>
            <strong>Newsletter subscriptions.</strong> Email addresses you
            subscribe to the CodeHatch digest.
          </li>
          <li>
            <strong>Cookies.</strong> Essential cookies keep the site
            functional and support the contact forms; analytics and ad cookies
            are set when those services are enabled.
          </li>
        </ul>

        <h2>Ads &amp; Google AdSense</h2>
        <p>
          We display ads using Google AdSense. Google uses cookies — including
          the DoubleClick cookie — and similar tracking technologies to serve
          ads based on your prior visits to this and other websites. These
          cookies allow Google and its partners to serve ads based on your
          interests and to measure ad performance.
        </p>
        <p>
          You can opt out of personalised advertising by visiting{" "}
          <a href="https://www.google.com/settings/ads" target="_blank" rel="noreferrer noopener">
            Google Ads Settings
          </a>
          {" "}or{" "}
          <a href="https://www.aboutads.info/choices/" target="_blank" rel="noreferrer noopener">
            www.aboutads.info
          </a>
          . See Google's{" "}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer noopener">
            Privacy Policy
          </a>
          {" "}and{" "}
          <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noreferrer noopener">
            Advertising Policies
          </a>
          {" "}for full details on how Google uses data from sites that use its services.
        </p>

        <h2>Cookies &amp; tracking</h2>
        <p>
          We use cookies for essential functionality (form submissions),
          analytics, and ad measurement. You can manage cookies through your
          browser settings; disabling analytics or ad cookies reduces the
          personalization of ads but the site remains fully functional.
        </p>

        <h2>Your rights</h2>
        <p>
          You can access, correct, or delete the contact and newsletter data
          we hold about you by using the{" "}
          <a href="/contact">contact form</a>. We do not sell your personal
          data to third parties for purposes other than what is described
          above.
        </p>
        <p>
          <strong>California residents (CCPA):</strong> We do not sell your
          personal information. If you have questions about your rights under
          the California Consumer Privacy Act, please use the{" "}
          <a href="/contact">contact form</a>.
        </p>
        <p>
          <strong>EEA / UK residents (GDPR):</strong> Where required by law,
          we will seek your consent before setting non-essential cookies (such
          as advertising and analytics cookies). You have the right to
          withdraw consent at any time through your browser settings or by
          contacting us.
        </p>

        <h2>Contact us</h2>
        <p>
          Questions about this policy? Use the{" "}
          <a href="/contact">contact form</a>.
        </p>
      </div>
    </main>
    </Layout>
  );
}
