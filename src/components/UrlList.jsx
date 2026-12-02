import { useState } from "react";
import CopyButton from "./CopyButton";
import {
  AlertIcon,
  ArrowUpRightIcon,
  LinkIcon,
  RefreshIcon,
  TrashIcon,
} from "./icons";

function parseShortUrl(shortUrl) {
  try {
    const parsed = new URL(shortUrl);
    return {
      domain: parsed.host,
      code: parsed.pathname.replace(/^\/+/, ""),
    };
  } catch {
    return { domain: shortUrl, code: "" };
  }
}

function formatDate(value) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function focusCreateInput() {
  const input = document.getElementById("url-input");

  if (!input) {
    return;
  }

  input.scrollIntoView({ behavior: "smooth", block: "center" });
  input.focus({ preventScroll: true });
}

function EmptyState() {
  return (
    <div className="empty">
      <span className="empty-icon">
        <LinkIcon size={20} />
      </span>
      <h3>No links yet</h3>
      <p>Shorten your first link and it will show up here.</p>
      <button
        type="button"
        className="button button--secondary button--sm"
        onClick={focusCreateInput}
      >
        Create a link
      </button>
    </div>
  );
}

function Skeleton() {
  return (
    <div className="skeleton-list" aria-hidden="true">
      {[0, 1, 2].map((row) => (
        <div className="skeleton-row" key={row}>
          <span className="skeleton" style={{ width: "58%" }} />
          <span className="skeleton" style={{ width: "84%" }} />
          <span className="skeleton" style={{ width: "46%" }} />
          <span className="skeleton" style={{ width: "64%" }} />
        </div>
      ))}
    </div>
  );
}

function UrlList({ urls, loading, error, onDelete, onRetry }) {
  const [confirmingId, setConfirmingId] = useState(null);

  const handleDelete = async (id) => {
    try {
      await onDelete(id);
      setConfirmingId(null);
    } catch {
      setConfirmingId(null);
    }
  };

  return (
    <section className="card list-card" aria-labelledby="links-title">
      <div className="card-head list-head">
        <div>
          <h2 id="links-title">Your links</h2>
          <p>Every link you have shortened.</p>
        </div>

        <span className="count" aria-label={`${urls.length} links`}>
          {urls.length}
        </span>
      </div>

      {error && (
        <div className="alert alert--danger list-alert" role="alert">
          <AlertIcon size={16} />
          <span>{error}</span>
          <button type="button" className="alert-action" onClick={onRetry}>
            <RefreshIcon size={14} />
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <Skeleton />
      ) : urls.length === 0 ? (
        error ? null : <EmptyState />
      ) : (
        <div
          className="link-table"
          role="table"
          aria-label="Your shortened links"
        >
          <div className="link-table-head" role="row">
            <span role="columnheader">Short link</span>
            <span role="columnheader">Destination</span>
            <span role="columnheader">Created</span>
            <span role="columnheader" className="sr-only">
              Actions
            </span>
          </div>

          {urls.map((url) => {
            const { domain, code } = parseShortUrl(url.shortUrl);

            return (
              <div className="link-row" role="row" key={url.id}>
                <div className="link-cell link-cell--short" role="cell">
                  <a
                    className="short-link"
                    href={url.shortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="short-link-domain">{domain}</span>
                    <span className="short-link-code">/{code}</span>
                  </a>
                </div>

                <div className="link-cell link-cell--dest" role="cell">
                  <span className="dest" title={url.originalUrl}>
                    {url.originalUrl}
                  </span>
                </div>

                <div className="link-cell link-cell--date" role="cell">
                  <time dateTime={url.createdAt}>
                    {formatDate(url.createdAt)}
                  </time>
                </div>

                <div className="link-cell link-cell--actions" role="cell">
                  {confirmingId === url.id ? (
                    <span className="confirm">
                      <button
                        type="button"
                        className="button button--danger button--sm"
                        onClick={() => handleDelete(url.id)}
                      >
                        Delete
                      </button>
                      <button
                        type="button"
                        className="button button--ghost button--sm"
                        onClick={() => setConfirmingId(null)}
                      >
                        Cancel
                      </button>
                    </span>
                  ) : (
                    <>
                      <CopyButton
                        value={url.shortUrl}
                        iconOnly
                        label="Copy short link"
                      />

                      <a
                        className="icon-button"
                        href={url.shortUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Open short link"
                        title="Open"
                      >
                        <ArrowUpRightIcon size={16} />
                      </a>

                      <button
                        type="button"
                        className="icon-button icon-button--danger"
                        onClick={() => setConfirmingId(url.id)}
                        aria-label="Delete link"
                        title="Delete"
                      >
                        <TrashIcon size={16} />
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default UrlList;
