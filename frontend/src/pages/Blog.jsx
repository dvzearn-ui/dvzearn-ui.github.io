import { Fragment, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AdUnit, ADSLAB_UNITS } from "../lib/ads";
import { fetchArticles } from "../lib/data";
import { CATEGORIES } from "../lib/articles";
import ArticleCard from "../components/ArticleCard";
import Sidebar from "../components/Sidebar";
import SidebarLeft from "../components/SidebarLeft";
import Layout from "../components/Layout";

export default function Blog() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") || "All";

  useEffect(() => {
    document.title = "Blog — CodeHatch";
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

  const filtered =
    category === "All" ? articles : articles.filter((a) => a.category === category);

  const setCategory = (value) => {
    setSearchParams(value === "All" ? {} : { category: value });
  };

  // No ads on screens without publisher content: if a category filter yields
  // no articles, this page is effectively empty, so ads are suppressed.
  const hasContent = filtered.length > 0;

  return (
    <Layout showAd={hasContent}>
      <main className="blog">
        <div className="container">
          <SidebarLeft />
          <div className="content">
            <h1>Blog</h1>
            <p className="muted blog-intro">
              Original articles on web development. Browse everything or filter
              by topic.
            </p>
            <nav className="filter-row" aria-label="Filter by category">
              {["All", ...CATEGORIES].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={cat === category ? "filter active" : "filter"}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </nav>
            {/* Top 728x90 banner, directly above the story list */}
            {filtered.length > 0 && (
              <AdUnit unit={ADSLAB_UNITS.topBanner} className="banner-ad banner-ad-top" />
            )}
            {filtered.map((article, i) => (
              <Fragment key={article.id}>
                {i > 0 && i % 4 === 0 && <AdUnit className="infeed-ad" />}
                <ArticleCard article={article} />
              </Fragment>
            ))}
            {!loading && filtered.length === 0 && (
              <p className="muted">No posts in this category.</p>
            )}
            {filtered.length > 0 && (
              <AdUnit unit={ADSLAB_UNITS.bottomBanner} className="banner-ad" />
            )}
          </div>
          <Sidebar />
        </div>
      </main>
    </Layout>
  );
}
