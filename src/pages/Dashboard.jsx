import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import ColdStartNotice from "../components/ColdStartNotice";
import Navbar from "../components/Navbar";
import UrlForm from "../components/UrlForm";
import UrlList from "../components/UrlList";
import { RefreshIcon } from "../components/icons";
import { deleteUrl, getUserUrls } from "../services/urlService";

function shortCode(shortUrl) {
  try {
    const parsed = new URL(shortUrl);
    return parsed.pathname.replace(/^\/+/, "") || parsed.host;
  } catch {
    return shortUrl;
  }
}

function readError(error, fallback) {
  if (error.response) {
    return error.response.data?.message || fallback;
  }

  return "Unable to connect to the TinyURL service. It may be waking up — please try again in a few minutes.";
}

function Stat({ label, value, mono = false }) {
  return (
    <div className="stat">
      <span className="stat-label">{label}</span>
      <span
        className={`stat-value ${mono ? "stat-value--mono" : ""}`.trim()}
        title={typeof value === "string" ? value : undefined}
      >
        {value}
      </span>
    </div>
  );
}

function Dashboard() {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [showWakeHint, setShowWakeHint] = useState(false);
  const [error, setError] = useState("");
  const [loadedAt, setLoadedAt] = useState(0);
  const hasLoaded = useRef(false);

  const loadUrls = useCallback(async () => {
    setShowWakeHint(false);

    if (hasLoaded.current) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setError("");

    try {
      const data = await getUserUrls();
      setUrls(Array.isArray(data) ? data : []);
      setLoadedAt(Date.now());
    } catch (error) {
      setError(readError(error, "Unable to load your links"));
    } finally {
      hasLoaded.current = true;
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    (async () => {
      try {
        const data = await getUserUrls();

        if (active) {
          setUrls(Array.isArray(data) ? data : []);
          setLoadedAt(Date.now());
        }
      } catch (error) {
        if (active) {
          setError(readError(error, "Unable to load your links"));
        }
      } finally {
        if (active) {
          hasLoaded.current = true;
          setLoading(false);
        }
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!loading) {
      return undefined;
    }

    const timer = setTimeout(() => setShowWakeHint(true), 6000);

    return () => clearTimeout(timer);
  }, [loading]);

  const handleDelete = async (id) => {
    try {
      await deleteUrl(id);
      setUrls((current) => current.filter((url) => url.id !== id));
    } catch (error) {
      setError(readError(error, "Unable to delete link"));

      throw error;
    }
  };

  const stats = useMemo(() => {
    const week = 7 * 24 * 60 * 60 * 1000;

    let thisWeek = 0;
    let latest = null;

    for (const url of urls) {
      const time = new Date(url.createdAt).getTime();

      if (Number.isNaN(time)) {
        continue;
      }

      if (loadedAt && loadedAt - time <= week) {
        thisWeek += 1;
      }

      if (!latest || time > new Date(latest.createdAt).getTime()) {
        latest = url;
      }
    }

    return { total: urls.length, thisWeek, latest };
  }, [urls, loadedAt]);

  return (
    <div className="app-shell">
      <Navbar />

      <main className="app-main">
        <header className="page-head">
          <div>
            <h1>Links</h1>
            <p>Create short links and manage the ones you already share.</p>
          </div>

          <button
            type="button"
            className="button button--secondary button--sm"
            onClick={loadUrls}
            disabled={loading || refreshing}
          >
            <RefreshIcon
              size={15}
              className={refreshing ? "is-spinning" : undefined}
            />
            <span>Refresh</span>
          </button>
        </header>

        {loading && showWakeHint && <ColdStartNotice />}

        <section className="stats" aria-label="Link summary">
          <Stat label="Total links" value={stats.total} />
          <Stat label="Added this week" value={stats.thisWeek} />
          <Stat
            label="Latest link"
            value={stats.latest ? shortCode(stats.latest.shortUrl) : "—"}
            mono
          />
        </section>

        <UrlForm onUrlCreated={loadUrls} />

        <UrlList
          urls={urls}
          loading={loading}
          error={error}
          onDelete={handleDelete}
          onRetry={loadUrls}
        />
      </main>
    </div>
  );
}

export default Dashboard;
