import { Link, useNavigate } from "react-router-dom";
import Logo from "./Logo";
import { LogoutIcon } from "./icons";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link
          to="/dashboard"
          className="topbar-brand"
          aria-label="TinyURL dashboard"
        >
          <Logo />
        </Link>

        <div className="topbar-actions">
          <button
            type="button"
            className="button button--ghost button--sm"
            onClick={handleLogout}
            aria-label="Log out"
          >
            <LogoutIcon size={16} />
            <span className="logout-label">Log out</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
