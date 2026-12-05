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
    const timer = window.setTimeout(dismiss, 1750);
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
          exit={{ opacity: 0, transition: { duration: 0.4, ease: "easeOut" } }}
        >
          <motion.div
            className="splash-card"
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src="/images/stitch-owner-hero.jpg"
              alt="Logo Darma Party Planner 2015"
              className="splash-logo"
              width="96"
              height="96"
            />
            <span className="splash-pill">Kota Padang • Est. 2015</span>
            <h2 className="splash-title">Darma Party Planner</h2>
            <p className="splash-tagline">
              Merangkai Keindahan, Menyempurnakan Perayaan.
            </p>

            <div className="splash-progress" aria-hidden="true">
              <motion.span
                className="splash-progress__bar"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.45, ease: "easeInOut" }}
              />
            </div>

            <p className="splash-status">Memuat katalog dekorasi Padang...</p>

            <button type="button" className="splash-skip-btn" onClick={dismiss}>
              Masuk ke Beranda →
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
