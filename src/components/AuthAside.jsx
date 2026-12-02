import Logo from "./Logo";
import { CopyIcon } from "./icons";

const copy = {
  signin: {
    headline: "Short links, kept in order.",
    body: "Sign in to create, copy, and manage every link you share.",
  },
  register: {
    headline: "One place for every link you share.",
    body: "Create an account to shorten links and keep them together.",
  },
};

function AuthAside({ variant = "signin" }) {
  const content = copy[variant] ?? copy.signin;

  return (
    <aside className="auth-aside">
      <div className="auth-aside-top">
        <Logo tone="light" />
      </div>

      <div className="auth-aside-copy">
        <h2>{content.headline}</h2>
        <p>{content.body}</p>
      </div>

      <div className="preview" aria-hidden="true">
        <div className="preview-head">
          <span className="preview-label">New short link</span>
          <span className="preview-meta">just now</span>
        </div>

        <div className="preview-source">
          acme.studio/notes/2026-q4-launch-plan
        </div>

        <div className="preview-result">
          <span className="preview-short">tinyurl.com/acme-launch</span>
          <span className="preview-copy">
            <CopyIcon size={14} />
          </span>
        </div>

        <div className="preview-list">
          <div className="preview-row">
            <span className="preview-code">tinyurl.com/q4-report</span>
            <span className="preview-meta">2 days ago</span>
          </div>
          <div className="preview-row">
            <span className="preview-code">tinyurl.com/design-spec</span>
            <span className="preview-meta">5 days ago</span>
          </div>
        </div>
      </div>

      <ul className="auth-aside-list">
        <li>Paste a URL, get a short link</li>
        <li>Copy and share it anywhere</li>
        <li>Delete links you no longer need</li>
      </ul>
    </aside>
  );
}

export default AuthAside;
