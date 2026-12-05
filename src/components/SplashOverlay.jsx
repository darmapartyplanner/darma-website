import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const SPLASH_SEEN_KEY = "darma_splash_seen_v1";

export default function SplashOverlay() {
  const [visible, setVisible] = useState(() => {
    try {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return false;
      }
      return window.sessionStorage.getItem(SPLASH_SEEN_KEY) !== "1";
    } catch {
      return false;
    }
  });

  const dismiss = () => {
    setVisible(false);
    try {
      window.sessionStorage.setItem(SPLASH_SEEN_KEY, "1");
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    if (!visible) return undefined;
    const timer = window.setTimeout(dismiss, 1850);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="splash-overlay"
          role="status"
          aria-live="polite"
          aria-label="Memuat katalog Darma Party Planner"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: "easeOut" } }}
        >
          <div className="splash-screen">
            {/* Top Location Badge */}
            <div className="splash-location-pill">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
              </svg>
              <span>Kota Padang • Est. 2015</span>
            </div>

            {/* Center Brand Logo & Tagline */}
            <motion.div
              className="splash-center"
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src="/images/stitch-owner-hero.jpg"
                alt="Logo Darma Party Planner 2015"
                className="splash-logo-full"
                width="224"
                height="224"
              />
              <div className="splash-brand-text">
                <h2 className="splash-title">Darma Party Planner</h2>
                <p className="splash-tagline">
                  Merangkai Keindahan, Menyempurnakan Perayaan.
                </p>
              </div>
            </motion.div>

            {/* Bottom Loading Progress & Quick Entry */}
            <div className="splash-footer">
              <div
                className="splash-progress"
                role="progressbar"
                aria-label="Memuat katalog dekorasi"
                aria-valuenow={70}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <motion.span
                  className="splash-progress__bar"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1.55, ease: "easeInOut" }}
                />
              </div>

              <span className="splash-status">
                Memuat katalog dekorasi Padang...
              </span>

              <button
                type="button"
                className="splash-enter-link"
                onClick={dismiss}
              >
                Masuk ke Beranda
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
