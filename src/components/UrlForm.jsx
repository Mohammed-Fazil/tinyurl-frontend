import { useState } from "react";
import { createShortUrl } from "../services/urlService";
import CopyButton from "./CopyButton";
import { AlertIcon, ArrowRightIcon, ArrowUpRightIcon, LinkIcon } from "./icons";

function UrlForm({ onUrlCreated }) {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setShortUrl("");

    if (!url.trim()) {
      setError("Enter a URL to shorten");
      return;
    }

    try {
      setLoading(true);

      const data = await createShortUrl(url);

      setShortUrl(data.shortUrl);
      setUrl("");

      if (onUrlCreated) {
        onUrlCreated();
      }
    } catch (error) {
      if (error.response) {
        setError(error.response.data?.message || "Unable to create short URL");
      } else {
        setError("Unable to connect to the TinyURL service");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="card create-card" aria-labelledby="create-title">
      <div className="card-head">
        <div>
          <h2 id="create-title">Shorten a link</h2>
          <p>Paste a long URL and get a short one.</p>
        </div>
      </div>

      <form className="create-form" onSubmit={handleSubmit}>
        <div className={`input ${error ? "input--invalid" : ""}`.trim()}>
          <LinkIcon className="input-icon" size={18} />
          <input
            id="url-input"
            type="url"
            placeholder="https://example.com/your-long-link"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              setError("");
            }}
            disabled={loading}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "create-error" : undefined}
          />
        </div>

        <button
          type="submit"
          className="button button--primary"
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="spinner" />
              <span>Shortening</span>
            </>
          ) : (
            <>
              <span>Shorten</span>
              <ArrowRightIcon size={16} />
            </>
          )}
        </button>
      </form>

      {error && (
        <p id="create-error" className="form-error" role="alert">
          <AlertIcon size={14} />
          <span>{error}</span>
        </p>
      )}

      {shortUrl && (
        <div className="result" aria-live="polite">
          <div className="result-main">
            <span className="result-label">Short link</span>
            <a
              className="result-link"
              href={shortUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {shortUrl}
            </a>
          </div>

          <div className="result-actions">
            <CopyButton value={shortUrl} label="Copy" />
            <a
              className="button button--secondary button--sm"
              href={shortUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open
              <ArrowUpRightIcon size={14} />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}

export default UrlForm;
