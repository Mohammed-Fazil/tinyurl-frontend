import { Link } from "react-router-dom";
import Logo from "../components/Logo";
import { ArrowRightIcon } from "../components/icons";

function NotFound() {
  return (
    <div className="notfound-page">
      <div className="notfound-card">
        <Logo />

        <div className="notfound-body">
          <p className="notfound-code">404</p>
          <h1>Page not found</h1>
          <p>The page you are looking for does not exist or has moved.</p>
        </div>

        <Link to="/dashboard" className="button button--primary">
          Back to dashboard
          <ArrowRightIcon size={16} />
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
