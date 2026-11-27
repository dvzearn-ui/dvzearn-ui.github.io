import { Link } from "react-router-dom";

export default function ArticleCard({ article }) {
  return (
    <Link className="article-card" to={`/article/${article.slug}`}>
      {article.image && (
        <img src={article.image} alt={article.title} loading="lazy" />
      )}
      <div className="body">
        <div className="meta">
          <span>{article.category}</span>
          <span>{article.readingTime}</span>
          <span>{article.date}</span>
        </div>
        <h3>{article.title}</h3>
        <p>{article.excerpt}</p>
      </div>
    </Link>
  );
}
