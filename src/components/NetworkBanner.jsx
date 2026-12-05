import { useEffect, useState } from "react";

export default function NetworkBanner() {
  const [isOffline, setIsOffline] = useState(
    typeof navigator !== "undefined" ? !navigator.onLine : false
  );

  useEffect(() => {
    const goOffline = () => setIsOffline(true);
    const goOnline = () => setIsOffline(false);

    window.addEventListener("offline", goOffline);
    window.addEventListener("online", goOnline);
    return () => {
      window.removeEventListener("offline", goOffline);
      window.removeEventListener("online", goOnline);
    };
  }, []);

  if (!isOffline) return null;

  return (
    <div className="network-banner" role="status" aria-live="polite">
      <div className="container network-banner__inner">
        <span className="network-banner__dot" aria-hidden="true" />
        <span>
          Koneksi internet sedang terputus. Anda tetap dapat menjelajahi halaman
          dan menyalin draf rencana acara untuk dikirim nanti.
        </span>
      </div>
    </div>
  );
}
