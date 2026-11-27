import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  useEffect(() => {
    document.title = "404 — Page not found";
  }, []);

  return (
    <main className="page">
      <div className="content">
        <h1>404 — Page not found</h1>
        <p className="muted">
          The page you're looking for doesn't exist or may have moved. Maybe
          it's behind a good story.
        </p>
        <div className="btn-row">
          <Link className="btn-primary" to="/">
            Back to the home page
          </Link>
        </div>
      </div>
    </main>
  );
}
