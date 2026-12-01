import { useEffect } from "react";
import { Link } from "react-router-dom";
import ContactForm from "../components/ContactForm";
import Sidebar from "../components/Sidebar";
import Layout from "../components/Layout";

// Contact page. No ads are served here (Google AdSense: no ads on screens
// where private communication is the primary focus).
export default function Contact() {
  useEffect(() => {
    document.title = "Contact — CodeHatch";
  }, []);

  return (
    <Layout showAd={false}>
      <main className="page">
        <div className="content">
          <header className="page-intro">
            <h1>Contact CodeHatch</h1>
            <p className="muted">
              We'd love to hear from you. Use the form below to reach the
              CodeHatch editorial team.
            </p>
          </header>

          <ContactForm
            title="Get in Touch"
            subtitle="Questions, corrections, collaboration offers, or just a hello — we read every message."
            ctaLabel="Send Message"
          />

          <section className="contact-details">
            <h2>What you can contact us about</h2>
            <ul>
              <li>Questions or corrections about a published article.</li>
              <li>Editorial suggestions or pitch ideas for future stories.</li>
              <li>Collaboration, sponsorship, or advertising inquiries.</li>
              <li>Privacy requests (see our Privacy Policy) or general feedback.</li>
            </ul>
            <p className="muted">
              We aim to respond within a few business days. Please don't include
              passwords, secrets, or other sensitive information in your
              message. See our <Link to="/privacy">Privacy Policy</Link> for how
              we handle the details you share.
            </p>
          </section>
        </div>
        <Sidebar showAd={false}>
          <h3 className="sidebar-title">Quick links</h3>
          <ul className="sidebar-list">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/blog">Read the Blog</Link>
            </li>
            <li>
              <Link to="/about">About CodeHatch</Link>
            </li>
            <li>
              <Link to="/privacy">Privacy Policy</Link>
            </li>
          </ul>
        </Sidebar>
      </main>
    </Layout>
  );
}
