import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import SidebarLeft from "../components/SidebarLeft";
import Layout from "../components/Layout";

export default function About() {
  useEffect(() => {
    document.title = "About CodeHatch";
  }, []);

  return (
    <Layout>
      <main className="page">
        <SidebarLeft />
      <div className="content">
        <h1>About CodeHatch</h1>
        <p className="muted">
          The developer digest — where we learn what really works and share it.
        </p>
        <p>
          CodeHatch started as a small project for sharing what we build. Over
          time it grew into a site for stories about building for the web:
          performance, React, CSS, database design, and the culture around it.
        </p>
        <h2>How this site stays free</h2>
        <p>
          The site is free and runs ads: leaderboards, left/right sidebars,
          in-flow and in-article ads — all served by Google AdSense. We also
          run a small newsletter ("CodeHatch Digest") with weekly summaries
          of the stories we publish.
        </p>
        <h2>Credits</h2>
        <p>
          Photos are Lorem Picsum placeholders; copy is written by the team.
          We appreciate open source — see the tech stack section below.
        </p>
        <h2>Tech stack</h2>
        <ul>
          <li>Frontend: React, Vite, React Router, vanilla CSS</li>
          <li>
            Backend: Node.js + Express (serves the built frontend and a small
            JSON API)
          </li>
          <li>
            Ads: Google AdSense — AdSense-ready slots defined in{" "}
            <code>src/lib/ads.js</code>
          </li>
        </ul>
      </div>
      <Sidebar>
        <p className="muted">
          <Link to="/blog">Browse the blog →</Link>
        </p>
      </Sidebar>
    </main>
    </Layout>
  );
}
