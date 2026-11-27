import { Fragment, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AdUnit, AD_SLOTS } from "../lib/ads";
import { fetchArticle } from "../lib/data";
import Sidebar from "../components/Sidebar";
import SidebarLeft from "../components/SidebarLeft";
import Layout from "../components/Layout";

export default function Article() {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    fetchArticle(slug)
      .then((found) => {
        if (alive) setArticle(found);
      })
      .catch(() => {
        if (alive) setError("Article not found.");
      });
    return () => {
      alive = false;
    };
  }, [slug]);

  useEffect(() => {
    if (article) document.title = `${article.title} — CodeHatch`;
  }, [article]);

  if (!article) {
    return (
      <Layout showAd={false}>
        <main className="article-page">
          <div className="container">
            <div className="content">
              <h1>Article not found</h1>
              <p>{error || "Loading…"}</p>
            </div>
          </div>
        </main>
      </Layout>
    );
  }

  const {
    title,
    image,
    category,
    author,
    authorRole,
    date,
    readingTime,
    excerpt,
    paragraphs,
  } = article;

  return (
    <Layout>
      <main className="article-page">
        <div className="container">
        <SidebarLeft />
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
                  {i === 2 && (
                    <div className="inarticle-ad">
                      <AdUnit
                        slot={AD_SLOTS.inarticle}
                        placeholder="In-article ad"
                        display="block"
                      />
                    </div>
                  )}
                </Fragment>
              ))}
            </div>
          </article>
        </div>
        <Sidebar />
      </div>
      <AdUnit slot={AD_SLOTS.anchor} className="anchor-slot" placeholder="Ad" display="block"   lazy={false}/>
      </main>
    </Layout>
  );
}
