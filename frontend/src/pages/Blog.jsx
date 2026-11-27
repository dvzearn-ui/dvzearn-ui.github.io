import { Fragment, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AdUnit, AD_SLOTS } from "../lib/ads";
import { fetchArticles } from "../lib/data";
import { CATEGORIES } from "../lib/articles";
import ArticleCard from "../components/ArticleCard";
import Sidebar from "../components/Sidebar";
import SidebarLeft from "../components/SidebarLeft";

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

  return (
    <Layout showAd={articles.length > 0}>
      <main className="blog">
      <div className="container">
        <SidebarLeft showAd={articles.length > 0} />
        <div className="content">
          <h1>Blog</h1>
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
          {filtered.map((article, i) => (
            <Fragment key={article.id}>
              {i > 0 && i % 3 === 0 && (
                <AdUnit slot={AD_SLOTS.infeed} className="infeed-ad" placeholder="In-feed ad" />
              )}
              <ArticleCard article={article} />
            </Fragment>
          ))}
          {!loading && filtered.length === 0 && (
            <p className="muted">No posts in this category.</p>
          )}
        </div>
        <Sidebar showAd={articles.length > 0} />
      </div>
    </main>
    </Layout>
  );
}
