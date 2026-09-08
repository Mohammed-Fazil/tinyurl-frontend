import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../services/authService";

function Register() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const passwordConditions = {
    length: password.length >= 8 && password.length <= 16,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // Username validation
    if (!username.trim()) {
      setError("Username is required");
      return;
    }

    if (username.length < 3 || username.length > 30) {
      setError("Username must be between 3 and 30 characters");
      return;
    }

    // Email validation
    if (!email.trim()) {
      setError("Email is required");
      return;
    }

    // Full name validation
    if (!fullName.trim()) {
      setError("Full name is required");
      return;
    }

    // Password validation
    if (!password) {
      setError("Password is required");
      return;
    }

    if (password.length < 8 || password.length > 16) {
      setError("Password must be between 8 and 16 characters");
      return;
    }

    if (!/[a-z]/.test(password)) {
      setError("Password must contain at least 1 lowercase letter");
      return;
    }

    if (!/[A-Z]/.test(password)) {
      setError("Password must contain at least 1 uppercase letter");
      return;
    }

    if (!/[0-9]/.test(password)) {
      setError("Password must contain at least 1 digit");
      return;
    }

    if (!/[^A-Za-z0-9]/.test(password)) {
      setError("Password must contain at least 1 special character");
      return;
    }

    setLoading(true);

    try {
      await register(username, email, fullName, password);

      setSuccess("Account created successfully. Redirecting to login...");

      setTimeout(() => {
        navigate("/login");
      }, 1200);
    } catch (error) {
      if (error.response) {
        setError(error.response.data?.message || "Unable to create account");
      } else {
        setError("Unable to connect to Auth Service");
      }

      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">
        {/* ================= LEFT SIDE ================= */}

        <div className="register-section">
          {/* Brand */}

          <div className="brand">
            <div className="brand-icon">
              <span className="brand-arrow">↗</span>
            </div>

            <div>
              <h1 className="brand-name">
                Tiny<span>URL</span>
              </h1>

              <p className="brand-tagline">Short links. Big possibilities.</p>
            </div>
          </div>

          {/* Register Content */}

          <div className="register-content">
            <h1>Create your account</h1>

            <p className="register-subtitle">
              Start creating simple links with TinyURL.
            </p>

            <form onSubmit={handleSubmit}>
              {/* ================= USERNAME ================= */}

              <div className="register-input-group">
                <label htmlFor="username">Username</label>

                <input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    setError("");
                  }}
                  autoComplete="username"
                  disabled={loading}
                />
              </div>

              {/* ================= EMAIL ================= */}

              <div className="register-input-group">
                <label htmlFor="email">Email</label>

                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  autoComplete="email"
                  disabled={loading}
                />
              </div>

              {/* ================= FULL NAME ================= */}

              <div className="register-input-group">
                <label htmlFor="fullName">Full Name</label>

                <input
                  id="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    setError("");
                  }}
                  autoComplete="name"
                  disabled={loading}
                />
              </div>

              {/* ================= PASSWORD ================= */}

              <div className="register-input-group">
                <label htmlFor="password">Password</label>

                <div className="register-password-wrapper">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError("");
                    }}
                    autoComplete="new-password"
                    disabled={loading}
                  />

                  <button
                    type="button"
                    className="register-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    disabled={loading}
                  >
                    {showPassword ? "◉" : "◌"}
                  </button>
                </div>

                {/* ================= PASSWORD CONDITIONS ================= */}

                {password.length > 0 && (
                  <div className="password-conditions">
                    <p className="password-conditions-title">
                      Password must contain:
                    </p>

                    {/* Length */}

                    <div
                      className={
                        passwordConditions.length
                          ? "password-condition valid"
                          : "password-condition"
                      }
                    >
                      <span className="condition-icon">
                        {passwordConditions.length ? "✓" : "○"}
                      </span>

                      <span>8–16 characters</span>
                    </div>

                    {/* Uppercase */}

                    <div
                      className={
                        passwordConditions.uppercase
                          ? "password-condition valid"
                          : "password-condition"
                      }
                    >
                      <span className="condition-icon">
                        {passwordConditions.uppercase ? "✓" : "○"}
                      </span>

                      <span>1 uppercase letter</span>
                    </div>

                    {/* Lowercase */}

                    <div
                      className={
                        passwordConditions.lowercase
                          ? "password-condition valid"
                          : "password-condition"
                      }
                    >
                      <span className="condition-icon">
                        {passwordConditions.lowercase ? "✓" : "○"}
                      </span>

                      <span>1 lowercase letter</span>
                    </div>

                    {/* Number */}

                    <div
                      className={
                        passwordConditions.number
                          ? "password-condition valid"
                          : "password-condition"
                      }
                    >
                      <span className="condition-icon">
                        {passwordConditions.number ? "✓" : "○"}
                      </span>

                      <span>1 number</span>
                    </div>

                    {/* Special Character */}

                    <div
                      className={
                        passwordConditions.special
                          ? "password-condition valid"
                          : "password-condition"
                      }
                    >
                      <span className="condition-icon">
                        {passwordConditions.special ? "✓" : "○"}
                      </span>

                      <span>1 special character</span>
                    </div>
                  </div>
                )}
              </div>

              {/* ================= ERROR ================= */}

              {error && <div className="register-error">{error}</div>}

              {/* ================= SUCCESS ================= */}

              {success && <div className="register-success">{success}</div>}

              {/* ================= SUBMIT ================= */}

              <button
                type="submit"
                className="register-button"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="button-spinner"></span>
                    <span>Creating Account...</span>
                  </>
                ) : (
                  <>
                    <span>Create Account</span>
                    <span className="register-arrow">→</span>
                  </>
                )}
              </button>
            </form>

            {/* Login Link */}

            <p className="login-link-text">
              Already have an account?
              <Link to="/login">Sign in</Link>
            </p>
          </div>
        </div>

        {/* ================= RIGHT HERO ================= */}

        <div className="register-hero">
          <div className="register-hero-content">
            <span className="register-hero-label">
              SIMPLE&nbsp; • &nbsp;SAFE&nbsp; • &nbsp;YOURS
            </span>

            <h2>
              Your links,
              <br />
              simplified.
            </h2>

            <div className="register-hero-line" />

            <p>
              Create short links and keep everything organized in one place.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
