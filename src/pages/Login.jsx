import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthAside from "../components/AuthAside";
import ColdStartNotice from "../components/ColdStartNotice";
import Logo from "../components/Logo";
import {
  AlertIcon,
  ArrowRightIcon,
  EyeIcon,
  EyeOffIcon,
  LockIcon,
  UserIcon,
} from "../components/icons";
import { login } from "../services/authService";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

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
        setError(
          "Unable to reach the auth service. It may be waking up — please try again in a few minutes.",
        );
      }

      setIsLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <section className="auth-form-panel">
          <div className="auth-form-top">
            <Logo />
          </div>

          <div className="auth-form-body">
            <div className="auth-heading">
              <h1>Sign in</h1>
              <p>Use your TinyURL account to manage your links.</p>
            </div>

            <ColdStartNotice />

            {error && (
              <div className="alert alert--danger" role="alert">
                <AlertIcon size={16} />
                <span>{error}</span>
              </div>
            )}

            <form className="form" onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="username">Username</label>

                <div className="input">
                  <UserIcon className="input-icon" size={18} />

                  <input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      setError("");
                    }}
                    placeholder="your username"
                    autoComplete="username"
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="password">Password</label>

                <div className="input">
                  <LockIcon className="input-icon" size={18} />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError("");
                    }}
                    placeholder="your password"
                    autoComplete="current-password"
                    required
                    disabled={isLoading}
                  />

                  <button
                    type="button"
                    className="input-action"
                    onClick={() => setShowPassword((current) => !current)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    aria-pressed={showPassword}
                    disabled={isLoading}
                  >
                    {showPassword ? (
                      <EyeOffIcon size={18} />
                    ) : (
                      <EyeIcon size={18} />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="button button--primary button--block button--lg"
                disabled={isLoading}
                aria-busy={isLoading}
              >
                {isLoading ? (
                  <>
                    <span className="spinner" />
                    <span>Signing in</span>
                  </>
                ) : (
                  <>
                    <span>Sign in</span>
                    <ArrowRightIcon size={16} />
                  </>
                )}
              </button>
            </form>

            <p className="auth-switch">
              New to TinyURL? <Link to="/register">Create an account</Link>
            </p>
          </div>
        </section>

        <AuthAside variant="signin" />
      </div>
    </div>
  );
}

export default Login;
