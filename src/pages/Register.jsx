import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthAside from "../components/AuthAside";
import ColdStartNotice from "../components/ColdStartNotice";
import Logo from "../components/Logo";
import {
  AlertIcon,
  ArrowRightIcon,
  AtSignIcon,
  CheckIcon,
  CircleIcon,
  EyeIcon,
  EyeOffIcon,
  LockIcon,
  MailIcon,
  UserIcon,
} from "../components/icons";
import { register } from "../services/authService";

const conditions = [
  {
    key: "length",
    label: "8–16 characters",
    test: (value) => value.length >= 8 && value.length <= 16,
  },
  {
    key: "uppercase",
    label: "One uppercase letter",
    test: (value) => /[A-Z]/.test(value),
  },
  {
    key: "lowercase",
    label: "One lowercase letter",
    test: (value) => /[a-z]/.test(value),
  },
  {
    key: "number",
    label: "One number",
    test: (value) => /[0-9]/.test(value),
  },
  {
    key: "special",
    label: "One special character",
    test: (value) => /[^A-Za-z0-9]/.test(value),
  },
];

function PasswordConditions({ password }) {
  return (
    <div className="conditions">
      <p className="conditions-title">Password must contain</p>

      <ul className="conditions-list">
        {conditions.map((condition) => {
          const met = condition.test(password);

          return (
            <li
              key={condition.key}
              className={met ? "condition is-met" : "condition"}
            >
              {met ? (
                <CheckIcon size={14} strokeWidth={2} />
              ) : (
                <CircleIcon size={14} />
              )}
              <span>{condition.label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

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

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!username.trim()) {
      setError("Username is required");
      return;
    }

    if (username.length < 3 || username.length > 30) {
      setError("Username must be between 3 and 30 characters");
      return;
    }

    if (!email.trim()) {
      setError("Email is required");
      return;
    }

    if (!fullName.trim()) {
      setError("Full name is required");
      return;
    }

    if (!password) {
      setError("Password is required");
      return;
    }

    if (password.length < 8 || password.length > 16) {
      setError("Password must be between 8 and 16 characters");
      return;
    }

    if (!/[a-z]/.test(password)) {
      setError("Password must contain at least one lowercase letter");
      return;
    }

    if (!/[A-Z]/.test(password)) {
      setError("Password must contain at least one uppercase letter");
      return;
    }

    if (!/[0-9]/.test(password)) {
      setError("Password must contain at least one number");
      return;
    }

    if (!/[^A-Za-z0-9]/.test(password)) {
      setError("Password must contain at least one special character");
      return;
    }

    setLoading(true);

    try {
      await register(username, email, fullName, password);

      setSuccess("Account created. Redirecting to sign in.");

      setTimeout(() => {
        navigate("/login");
      }, 1200);
    } catch (error) {
      if (error.response) {
        setError(error.response.data?.message || "Unable to create account");
      } else {
        setError(
          "Unable to reach the auth service. It may be waking up — please try again in a few minutes.",
        );
      }

      setLoading(false);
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
              <h1>Create your account</h1>
              <p>Start creating and managing short links.</p>
            </div>

            <ColdStartNotice />

            {error && (
              <div className="alert alert--danger" role="alert">
                <AlertIcon size={16} />
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="alert alert--success" role="status">
                <CheckIcon size={16} strokeWidth={2} />
                <span>{success}</span>
              </div>
            )}

            <form className="form" onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="username">Username</label>

                <div className="input">
                  <AtSignIcon className="input-icon" size={18} />

                  <input
                    id="username"
                    type="text"
                    placeholder="your username"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      setError("");
                    }}
                    autoComplete="username"
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="email">Email</label>

                <div className="input">
                  <MailIcon className="input-icon" size={18} />

                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError("");
                    }}
                    autoComplete="email"
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="fullName">Full name</label>

                <div className="input">
                  <UserIcon className="input-icon" size={18} />

                  <input
                    id="fullName"
                    type="text"
                    placeholder="your full name"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      setError("");
                    }}
                    autoComplete="name"
                    disabled={loading}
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
                    placeholder="create a password"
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
                    className="input-action"
                    onClick={() => setShowPassword((current) => !current)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    aria-pressed={showPassword}
                    disabled={loading}
                  >
                    {showPassword ? (
                      <EyeOffIcon size={18} />
                    ) : (
                      <EyeIcon size={18} />
                    )}
                  </button>
                </div>

                {password.length > 0 && (
                  <PasswordConditions password={password} />
                )}
              </div>

              <button
                type="submit"
                className="button button--primary button--block button--lg"
                disabled={loading}
                aria-busy={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner" />
                    <span>Creating account</span>
                  </>
                ) : (
                  <>
                    <span>Create account</span>
                    <ArrowRightIcon size={16} />
                  </>
                )}
              </button>
            </form>

            <p className="auth-switch">
              Already have an account? <Link to="/login">Sign in</Link>
            </p>
          </div>
        </section>

        <AuthAside variant="register" />
      </div>
    </div>
  );
}

export default Register;
