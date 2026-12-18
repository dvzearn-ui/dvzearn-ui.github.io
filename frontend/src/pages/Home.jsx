import { Fragment, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AdUnit, ADSLAB_UNITS } from "../lib/ads";
import { fetchArticles } from "../lib/data";
import ArticleCard from "../components/ArticleCard";
import Sidebar from "../components/Sidebar";
import SidebarLeft from "../components/SidebarLeft";
import Layout from "../components/Layout";

export default function Home() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = "CodeHatch — The Developer Digest";
  }, []);

  useEffect(() => {
    let alive = true;
    fetchArticles()
      .then((list) => {
        if (alive) setArticles(list);
      })
      .catch(() => {})
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  const featured = articles.slice(0, 2);
  const rest = articles.slice(2);
  const hasContent = articles.length > 0;

  return (
    <Layout showAd={hasContent}>
      <main className="home">
        <section className="hero">
          <h1>CodeHatch</h1>
          <p>
            Original, practical stories about building for the web — React, CSS,
            performance, database design, and the engineering culture that
            shapes it. Free to read, supported by ads.
          </p>
          <div className="cta">
            <Link className="btn" to="/blog">
              Read the Latest
            </Link>
            <Link className="btn btn-outline" to="/about">
              About
            </Link>
          </div>
        </section>

        <div className="container">
          <SidebarLeft />
          <div className="content">
            {/* Top 728x90 banner: the most visible spot, right under the hero */}
            <AdUnit unit={ADSLAB_UNITS.topBanner} className="banner-ad banner-ad-top" />
            <section className="featured">
              <h2>Featured this week</h2>
              {featured.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
              {loading && articles.length === 0 && (
                <p className="muted">Loading stories…</p>
              )}
            </section>
            <section className="latest">
              <h2>Latest stories</h2>
              {rest.map((article, i) => (
                <Fragment key={article.id}>
                  {/* In-feed ads only between real content, clearly labeled,
                      never on an empty screen, and never more ads than content. */}
                  {i > 0 && i % 4 === 0 && <AdUnit className="infeed-ad" />}
                  <ArticleCard article={article} />
                </Fragment>
              ))}
            </section>
            <AdUnit unit={ADSLAB_UNITS.bottomBanner} className="banner-ad" />
          </div>
          <Sidebar>
            <h3 className="sidebar-title">Most read this week</h3>
            <ul className="sidebar-list">
              {articles.slice(0, 3).map((article) => (
                <li key={article.id}>
                  <Link to={`/article/${article.slug}`}>{article.title}</Link>
                </li>
              ))}
            </ul>
          </Sidebar>
        </div>
      </main>
    </Layout>
  );
}
