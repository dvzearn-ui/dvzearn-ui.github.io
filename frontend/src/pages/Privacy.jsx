import { useEffect } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";

// Privacy Policy. No ads are served on this page (Google AdSense policy:
// ads belong on pages with substantial publisher content). This policy
// discloses data practices, advertising, and cookies as required.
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
            Effective date: 2026-12-01. Last updated: 2026-12-01. This policy
            explains what information CodeHatch collects, why, with whom it is
            shared, your choices, and how to contact us.
          </p>

          <h2>Who we are</h2>
          <p>
            This Privacy Policy applies to the CodeHatch website (the
            "site"). CodeHatch publishes original articles about building for
            the web and is ad-supported. If you have questions, use our{" "}
            <Link to="/contact">contact form</Link>.
          </p>

          <h2>Information we collect</h2>
          <p>
            We collect only what we need to run the site and respond to you.
          </p>
          <ul>
            <li>
              <strong>Information you provide.</strong> If you use the contact
              form, we collect your name, email address, subject, and message
              so we can respond. If you subscribe to our newsletter, we collect
              your email address (and optional name) so we can send it. Please
              don't submit passwords, secrets, or other sensitive information.
            </li>
            <li>
              <strong>Advertising and measurement data.</strong> When
              advertising is enabled, our advertising partner (Google AdSense,
              operated by Google) and its partners may collect information to
              serve and measure ads, including cookie identifiers, web beacon
              data, device and browser information, and IP address, and may
              combine it with information from other sites you visit. We do not
              control that processing; it is governed by Google's policies.
            </li>
            <li>
              <strong>Technical data.</strong> Our server may log basic
              operational information (such as request paths and timestamps)
              to run and secure the site. We don't use this to identify you
              and don't sell it.
            </li>
          </ul>

          <h2>Cookies and similar technologies</h2>
          <p>
            CodeHatch does not set first-party cookies for core reading, and
            reading articles requires no account. When advertising is enabled,
            Google AdSense and its partners may set cookies and use similar
            technologies (such as web beacons, pixels, and local storage) on
            your device, and may read your IP address, to serve ads, measure
            ad performance, prevent fraud, and — where you consent — personalize
            ads. See below for your choices.
          </p>

          <h2>Advertising — Google AdSense</h2>
          <p>
            We use Google AdSense to serve advertising on pages with original
            content. Google, as a third-party vendor, uses cookies — including
            the DoubleClick cookie — and other technologies to serve ads based
            on your prior visits to this site and other sites on the Internet.
            Google's use of advertising cookies enables it and its partners to
            serve ads to you based on your visits to this site and/or other
            sites on the Internet. Ads are clearly labeled "Advertisements"
            and kept separate from editorial content.
          </p>
          <p>
            You can learn how Google uses data from sites that use its
            services, and control ad personalization, at:
          </p>
          <ul>
            <li>
              <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer noopener">
                How Google uses information from sites or apps that use our services
              </a>
            </li>
            <li>
              <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noreferrer noopener">
                Google advertising technologies
              </a>
            </li>
            <li>
              <a href="https://adssettings.google.com" target="_blank" rel="noreferrer noopener">
                Google Ads Settings
              </a>{" "}
              (formerly Google Ads Settings at google.com/settings/ads)
            </li>
            <li>
              <a href="https://www.aboutads.info/choices/" target="_blank" rel="noreferrer noopener">
                www.aboutads.info
              </a>{" "}
              (Digital Advertising Alliance opt-out)
            </li>
            <li>
              <a href="https://www.youronlinechoices.com" target="_blank" rel="noreferrer noopener">
                Your Online Choices
              </a>{" "}
              (European ad choices)
            </li>
            <li>
              <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer noopener">
                Google Privacy Policy
              </a>
            </li>
          </ul>
          <p>
            You can opt out of personalized advertising, or use non-personalized
            ads, through the links above and through your browser settings;
            disabling advertising cookies does not prevent the site from
            working. Our advertising partner complies with applicable
            advertising regulations; see Google's AdSense policies for details.
          </p>

          <h2>Consent and your region</h2>
          <p>
            Where required by law (for example in the European Economic Area,
            the United Kingdom, Switzerland, or certain U.S. states), we seek
            your consent before setting non-essential cookies or serving
            personalized ads — for example through a consent message. You can
            withdraw consent at any time through those controls, through your
            browser settings, or by contacting us. Where you do not consent,
            ads may be shown in non-personalized form or not at all. You can
            also opt out of personalized advertising at any time as described
            above, independently of any consent message.
          </p>

          <h2>How we use information</h2>
          <ul>
            <li>To respond to your contact requests and manage your newsletter subscription.</li>
            <li>To operate, secure, and improve the site.</li>
            <li>To serve and measure advertising through Google AdSense, consistent with your choices.</li>
          </ul>
          <p>
            We do not sell your personal information. We don't use your contact
            or newsletter data for advertising.
          </p>

          <h2>Sharing</h2>
          <p>
            We share information only as needed: with Google AdSense to serve
            ads (advertising data, not your contact messages), with service
            providers that help us operate the site, or when required by law.
            We don't share your contact form messages with advertisers.
          </p>

          <h2>Retention</h2>
          <p>
            Contact messages and newsletter records are kept only as long as
            needed to respond and manage the subscription, and can be removed
            on request. Advertising data is controlled by Google under its
            policies.
          </p>

          <h2>Your rights</h2>
          <p>
            Depending on where you live, you may have rights to access,
            correct, delete, or export your personal information, to object to
            or restrict certain processing, or to withdraw consent. To exercise
            any right, use our <Link to="/contact">contact form</Link>. We
            won't discriminate against you for exercising your rights.
          </p>
          <p>
            <strong>California residents (CCPA/CPRA):</strong> We do not sell
            your personal information. Advertising data may be shared with
            Google AdSense as described above, and you can opt out of
            personalized advertising as described above. You have the right to
            know, access, correct, delete, and not be discriminated against;
            contact us to exercise it.
          </p>
          <p>
            <strong>EEA / UK / Switzerland (GDPR/UK GDPR):</strong> Our legal
            bases are consent (for non-essential advertising cookies where
            required), performance of a requested action (responding to you),
            legitimate interests (operating and securing the site), and
            compliance with legal obligations. You can lodge a complaint with
            your local data protection authority.
          </p>

          <h2>Children</h2>
          <p>
            CodeHatch is not directed to children under 13, and we don't
            knowingly collect personal information from them.
          </p>

          <h2>Changes</h2>
          <p>
            We may update this policy; changes are posted on this page with a
            new "Last updated" date.
          </p>

          <h2>Contact us</h2>
          <p>
            Questions about this policy or your data? Use our{" "}
            <Link to="/contact">contact form</Link>.
          </p>
        </div>
      </main>
    </Layout>
  );
}
