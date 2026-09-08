import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="not-found-page">
      <div className="not-found-card">
        <div className="brand-icon">
          <span className="brand-arrow">↗</span>
        </div>

        <div className="not-found-code">404</div>

        <h1>Page not found</h1>

        <p>
          Sorry, the page you're looking for doesn't exist or may have been
          moved.
        </p>

        <Link to="/dashboard" className="back-home-button">
          Back to Dashboard
          <span>→</span>
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
