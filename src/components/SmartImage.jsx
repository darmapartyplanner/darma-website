import { useState } from "react";

/**
 * SmartImage — Explicit loading skeleton + graceful error & retry handling
 * Ensures zero broken-image icons on slow or interrupted mobile connections.
 */
export default function SmartImage({
  src,
  alt,
  width,
  height,
  loading = "lazy",
  fetchPriority,
  className = "",
}) {
  const [status, setStatus] = useState("loading");
  const [retryKey, setRetryKey] = useState(0);

  const resolvedSrc =
    retryKey === 0 ? src : `${src}${src.includes("?") ? "&" : "?"}retry=${retryKey}`;

  const handleRetry = (e) => {
    e.stopPropagation();
    setStatus("loading");
    setRetryKey((prev) => prev + 1);
  };

  return (
    <div className={`smart-media ${status === "loading" ? "is-loading" : ""}`}>
      {status === "error" ? (
        <div className="smart-media__fallback" role="group" aria-label={alt}>
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="m21 15-5-5L5 21" />
          </svg>
          <span>Foto belum dapat dimuat</span>
          <button
            type="button"
            className="smart-media__retry"
            onClick={handleRetry}
          >
            Coba muat ulang
          </button>
        </div>
      ) : (
        <img
          key={retryKey}
          src={resolvedSrc}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          decoding="async"
          fetchPriority={fetchPriority}
          className={`smart-media__img ${status === "loaded" ? "is-loaded" : ""} ${className}`}
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
        />
      )}
    </div>
  );
}
