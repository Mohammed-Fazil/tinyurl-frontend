import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../services/authService";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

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
    setIsLoading(true);

    try {
      const data = await login(username, password);

      localStorage.setItem("token", data.token);

      navigate("/dashboard");
    } catch (error) {
      if (error.response) {
        setError(
          error.response.data?.message || "Invalid username or password",
        );
      } else {
        setError("Unable to connect to Auth Service");
      }

      setIsLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        {/* ================= LEFT SIDE ================= */}

        <section className="login-section">
          {/* Logo */}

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

          {/* Login content */}

          <div className="login-content">
            <h2>Welcome back</h2>

            <p className="login-subtitle">Sign in to your TinyURL account</p>

            {error && <div className="error-message">{error}</div>}

            <form onSubmit={handleSubmit}>
              {/* Username */}

              <div className="input-group">
                <label htmlFor="username">Username</label>

                <div className="input-wrapper">
                  <svg
                    className="input-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      cx="12"
                      cy="8"
                      r="4"
                      stroke="currentColor"
                      strokeWidth="2"
                    />

                    <path
                      d="M4 21C4 17.134 7.582 14 12 14C16.418 14 20 17.134 20 21"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>

                  <input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      setError("");
                    }}
                    placeholder="Enter your username"
                    autoComplete="username"
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>

              {/* Password */}

              <div className="input-group">
                <label htmlFor="password">Password</label>

                <div className="input-wrapper">
                  <svg
                    className="input-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect
                      x="5"
                      y="10"
                      width="14"
                      height="11"
                      rx="2"
                      stroke="currentColor"
                      strokeWidth="2"
                    />

                    <path
                      d="M8 10V7C8 4.79 9.79 3 12 3C14.21 3 16 4.79 16 7V10"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />

                    <circle cx="12" cy="15.5" r="1" fill="currentColor" />
                  </svg>

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError("");
                    }}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    disabled={isLoading}
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    disabled={isLoading}
                  >
                    {showPassword ? (
                      <svg viewBox="0 0 24 24" fill="none">
                        <path
                          d="M3 3L21 21"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />

                        <path
                          d="M10.6 10.6C10.22 10.98 10 11.5 10 12C10 13.1 10.9 14 12 14C12.5 14 13.02 13.78 13.4 13.4"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />

                        <path
                          d="M9.88 4.24C10.56 4.08 11.27 4 12 4C17.5 4 21 12 21 12C21 12 20.05 14.17 18.2 16.15"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />

                        <path
                          d="M6.61 6.61C4.35 8.39 3 12 3 12C3 12 6.5 20 12 20C13.73 20 15.25 19.44 16.54 18.54"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="none">
                        <path
                          d="M2.5 12C2.5 12 6 5 12 5C18 5 21.5 12 21.5 12C21.5 12 18 19 12 19C6 19 2.5 12 2.5 12Z"
                          stroke="currentColor"
                          strokeWidth="2"
                        />

                        <circle
                          cx="12"
                          cy="12"
                          r="3"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                      </svg>
                    )}
                  </button>
                </div>

                {/* Password Conditions */}

                {password.length > 0 && (
                  <div className="password-conditions">
                    <p className="password-conditions-title">
                      Password must contain:
                    </p>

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

              {/* Sign In */}

              <button
                type="submit"
                className="signin-button"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <span className="button-spinner"></span>
                    <span>Signing In...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In</span>
                    <span className="arrow">→</span>
                  </>
                )}
              </button>
            </form>

            {/* Register */}

            <p className="register-text">
              New here?
              <Link to="/register">Create an account</Link>
            </p>
          </div>
        </section>

        {/* ================= RIGHT SIDE ================= */}

        <section className="hero-section">
          <div className="hero-content">
            <span className="hero-label">
              SIMPLE&nbsp;&nbsp;•&nbsp;&nbsp;SAFE&nbsp;&nbsp;•&nbsp;&nbsp;YOURS
            </span>

            <h2>
              Turn long URLs
              <br />
              into simple links.
            </h2>

            <div className="hero-line"></div>

            <p>
              Shorten, Share, Manage.
              <br />
              All in one place.
            </p>
          </div>

          {/* Decorative chain */}

          <div className="chain-decoration">
            <div className="chain-ring ring-one"></div>
            <div className="chain-ring ring-two"></div>
          </div>

          {/* Features */}

          <div className="features">
            <div className="feature">
              <div className="feature-icon">⚡</div>

              <div>
                <strong>Fast</strong>
                <span>Create short links in seconds</span>
              </div>
            </div>

            <div className="feature">
              <div className="feature-icon">◇</div>

              <div>
                <strong>Secure</strong>
                <span>Your data is protected</span>
              </div>
            </div>

            <div className="feature">
              <div className="feature-icon">▮▮▮</div>

              <div>
                <strong>Manage</strong>
                <span>Keep track of your links</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Login;
