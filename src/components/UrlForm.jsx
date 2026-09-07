import { useState } from "react";
import { createShortUrl } from "../services/urlService";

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
      setError("Please enter a URL");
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
        setError("Unable to connect to TinyURL Service");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="url-form-card">
      <h2>Shorten a URL</h2>

      <p className="url-form-description">
        Enter a long URL and create a simple short link.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="url-input-container">
          <input
            type="url"
            placeholder="https://example.com/your-long-url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            disabled={loading}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Creating..." : "Shorten URL"}
          </button>
        </div>
      </form>

      {error && <p className="error-message">{error}</p>}

      {shortUrl && (
        <div className="short-url-result">
          <span>Your short URL</span>

          <a href={shortUrl} target="_blank" rel="noopener noreferrer">
            {shortUrl}
          </a>
        </div>
      )}
    </div>
  );
}

export default UrlForm;
