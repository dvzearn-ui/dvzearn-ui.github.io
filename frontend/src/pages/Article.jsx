import { Fragment, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AdUnit, AD_SLOTS, AD_ENABLED } from "../lib/ads";
import { fetchArticle } from "../lib/data";
import Sidebar from "../components/Sidebar";
import Layout from "../components/Layout";

function setMetaDescription(content) {
  let el = document.querySelector('meta[name="description"]');
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("name", "description");
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export default function Article() {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setArticle(null);
    fetchArticle(slug)
      .then((found) => {
        if (!alive) return;
        setArticle(found || null);
      })
      .catch(() => {
        if (alive) setArticle(null);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [slug]);

  useEffect(() => {
    if (article) {
      document.title = `${article.title} — CodeHatch`;
      if (article.excerpt) setMetaDescription(article.excerpt);
    }
  }, [article]);

  // Loading state: no ads on a page that has no publisher content yet.
  if (loading && !article) {
    return (
      <Layout showAd={false}>
        <main className="article-page">
          <div className="container">
            <div className="content">
              <p className="muted">Loading…</p>
            </div>
          </div>
        </main>
      </Layout>
    );
  }

  // Unknown article: a "screen without publisher content" — never serve ads.
  if (!article) {
    return (
      <Layout showAd={false}>
        <main className="article-page">
          <div className="container">
            <div className="content">
              <h1>Article not found</h1>
              <p>
                We couldn't find that article. It may have moved, or the link
                may be out of date. Try browsing{" "}
                <Link to="/blog">all articles</Link> or return to the{" "}
                <Link to="/">home page</Link>.
              </p>
            </div>
          </div>
        </main>
      </Layout>
    );
  }

  const { title, image, category, author, authorRole, date, readingTime, excerpt, paragraphs } =
    article;

  // In-article ad only for substantial articles, placed mid-content (never
  // between the title and the first paragraph, never adjacent to controls).
  const showInArticleAd = Array.isArray(paragraphs) && paragraphs.length >= 4;
  const adAfter = 2; // insert after the third paragraph

  return (
    <Layout>
      <main className="article-page">
        <div className="container">
          <div className="content">
            <article className="article">
              {image && <img className="article-hero" src={image} alt={title} />}
              <header className="article-header">
                <p className="category">{category}</p>
                <h1>{title}</h1>
                <div className="article-meta">
                  <span>
                    {author}
                    {authorRole ? ` — ${authorRole}` : ""}
                  </span>
                  <span>{date}</span>
                  <span>{readingTime}</span>
                </div>
                <p className="article-lead">{excerpt}</p>
              </header>
              <div className="article-body">
                {paragraphs.map((para, i) => (
                  <Fragment key={i}>
                    <p>{para}</p>
                    {showInArticleAd && i === adAfter && AD_ENABLED && (
                      <div className="inarticle-ad">
                        <AdUnit slot={AD_SLOTS.inarticle} display="block" />
                      </div>
                    )}
                  </Fragment>
                ))}
              </div>
            </article>
          </div>
          <Sidebar />
        </div>
      </main>
    </Layout>
  );
}
