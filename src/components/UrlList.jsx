import { useEffect, useState } from "react";
import { deleteUrl, getUserUrls } from "../services/urlService";

function UrlList({ refreshKey }) {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadUrls = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getUserUrls();

      setUrls(data);
    } catch (error) {
      if (error.response) {
        setError(error.response.data?.message || "Unable to load your URLs");
      } else {
        setError("Unable to connect to TinyURL Service");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUrls();
  }, [refreshKey]);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this URL?",
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");

      await deleteUrl(id);

      setUrls((currentUrls) => currentUrls.filter((url) => url.id !== id));
    } catch (error) {
      if (error.response) {
        setError(error.response.data?.message || "Unable to delete URL");
      } else {
        setError("Unable to connect to TinyURL Service");
      }
    }
  };

  /*
   * While loading, don't display the URL list.
   */
  if (loading) {
    return null;
  }

  /*
   * If there are no URLs, don't display
   * the "Your URLs" section at all.
   */
  if (urls.length === 0 && !error) {
    return null;
  }

  return (
    <div className="url-list-card">
      <div className="url-list-header">
        <div>
          <h2>Your URLs</h2>

          <p>Manage your shortened URLs</p>
        </div>

        <span className="url-count">{urls.length}</span>
      </div>

      {error && <p className="error-message">{error}</p>}

      {urls.length > 0 && (
        <div className="url-list">
          {urls.map((url) => (
            <div className="url-item" key={url.id}>
              <div className="url-information">
                <a
                  className="short-url"
                  href={url.shortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {url.shortUrl}
                </a>

                <span className="original-url">{url.originalUrl}</span>

                <span className="created-date">
                  {new Date(url.createdAt).toLocaleString()}
                </span>
              </div>

              <button
                className="delete-button"
                onClick={() => handleDelete(url.id)}
                aria-label="Delete URL"
                title="Delete URL"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4 7H20"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />

                  <path
                    d="M9 7V5.5C9 4.67 9.67 4 10.5 4H13.5C14.33 4 15 4.67 15 5.5V7"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />

                  <path
                    d="M18 7L17.35 18.2C17.29 19.22 16.44 20 15.42 20H8.58C7.56 20 6.71 19.22 6.65 18.2L6 7"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  <path
                    d="M10 11V16"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />

                  <path
                    d="M14 11V16"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default UrlList;
