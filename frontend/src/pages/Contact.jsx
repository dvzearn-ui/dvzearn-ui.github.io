import { useEffect } from "react";
import ContactForm from "../components/ContactForm";
import Sidebar from "../components/Sidebar";
import SidebarLeft from "../components/SidebarLeft";
import Layout from "../components/Layout";

export default function Contact() {
  useEffect(() => {
    document.title = "Contact — CodeHatch";
  }, []);

  return (
    <Layout showAd={false}>
      <main className="page">
        <SidebarLeft showAd={false} />
      <div className="content">
        <ContactForm
          title="Get in Touch"
          subtitle="Questions, collaboration offers, or just a hello — we read every message."
          ctaLabel="Send Message"
        />
      </div>
      <Sidebar showAd={false}>
        <h3 className="sidebar-title">Quick links</h3>
        <ul className="sidebar-list">
          <li>
            <a href="/">Home</a>
          </li>
          <li>
            <a href="/blog">Read the Blog</a>
          </li>
        </ul>
      </Sidebar>
    </main>
    </Layout>
  );
}
