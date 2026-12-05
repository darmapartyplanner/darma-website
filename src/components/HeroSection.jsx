import { lazy, Suspense, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { WA_NUMBER } from "../data/content";
import { WhatsAppIcon } from "./Icons";
import SmartImage from "./SmartImage";

const BalloonScene3D = lazy(() => import("./BalloonScene3D"));

const heroContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function HeroSection() {
  const [scenePaused, setScenePaused] = useState(false);
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    const update = () => setEnable3D(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    "Halo Admin Darma Party Planner, saya ingin cek ketersediaan tanggal acara."
  )}`;

  return (
    <section className="hero" aria-labelledby="hero-heading">
      {enable3D && (
        <Suspense fallback={null}>
          <BalloonScene3D paused={scenePaused} />
        </Suspense>
      )}

      <div className="container hero-grid">
        <motion.div
          className="hero-content"
          variants={heroContainer}
          initial="hidden"
          animate="show"
        >
          <motion.p className="eyebrow" variants={heroItem}>
            Party Planner Padang Sejak 2015
          </motion.p>

          <motion.h1 id="hero-heading" className="hero-title" variants={heroItem}>
            Merangkai
            <br />
            Keindahan,
            <em>
              Menyempurnakan
              <br />
              Perayaan.
            </em>
          </motion.h1>

          <motion.p className="hero-lead" variants={heroItem}>
            Dekorasi aqiqah, ulang tahun, bridal shower, hingga acara kantor di
            rumah, kafe, dan hotel ternama Padang. Cek kisaran harga dan tanggal
            langsung tanpa ribet.
          </motion.p>

          <motion.div className="hero-cta-group" variants={heroItem}>
            <motion.a
              href="#paket"
              className="btn btn--plum"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Lihat Paket &amp; Harga
            </motion.a>
            <motion.a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--wa"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <WhatsAppIcon />
              Cek Tanggal via WA
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="hero-arch"
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
          >
            <SmartImage
              src="/images/stitch-hero.jpg"
              alt="Dekorasi backdrop lengkung balon pastel merah muda, ivory, dan bunga segar karya Darma Party Planner di hotel Padang"
              width="900"
              height="750"
              loading="eager"
              fetchPriority="high"
            />
          </motion.div>

          <div className="hero-badge">
            <span className="hero-badge__dot" aria-hidden="true" />
            <span>Custom palet warna &amp; hotel ballroom Padang</span>
          </div>

          <button
            type="button"
            className="scene-pause-btn"
            onClick={() => setScenePaused((prev) => !prev)}
          >
            {scenePaused ? "Putar efek 3D" : "Jeda efek 3D"}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
