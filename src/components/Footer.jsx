import { motion } from "framer-motion";
import {
  IG_HANDLE,
  IG_URL,
  TIKTOK_HANDLE,
  WA_DISPLAY,
  WA_NUMBER,
} from "../data/content";
import { WhatsAppIcon } from "./Icons";

export default function Footer() {
  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    "Halo Admin Darma Party Planner, saya ingin tanya paket & ketersediaan jadwal acara."
  )}`;

  return (
    <>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <span className="footer-brand-name">Darma Party Planner</span>
              <p className="footer-desc">
                Merangkai Keindahan, Menyempurnakan Perayaan. Melayani dekorasi
                acara di Padang &amp; Sumatera Barat sejak 2015.
              </p>
            </div>

            <div>
              <h2 className="footer-heading">Kontak &amp; Jam Layanan</h2>
              <ul className="footer-contact">
                <li>Padang, Sumatera Barat</li>
                <li>Buka Setiap Hari</li>
                <li>
                  <a href={waHref} target="_blank" rel="noopener noreferrer">
                    WhatsApp: {WA_DISPLAY}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="footer-heading">Media Sosial</h2>
              <ul className="footer-links">
                <li>
                  <a href={IG_URL} target="_blank" rel="noopener noreferrer">
                    Instagram: {IG_HANDLE}
                  </a>
                </li>
                <li>TikTok: {TIKTOK_HANDLE}</li>
                <li>
                  <a href="#booking">Cara Booking</a>
                </li>
                <li>
                  <a href="#faq">Pertanyaan Umum</a>
                </li>
                <li>
                  <a href="/admin">Portal Admin</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              &copy; 2026 Darma Party Planner ({IG_HANDLE}). Padang • Est. 2015.
            </span>
            <span>
              Melayani Kota Padang • Bukittinggi • Pariaman • Solok • Sumatera
              Barat
            </span>
          </div>
        </div>
      </footer>

      <motion.a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className="wa-float"
        aria-label="Chat Admin WA Darma Party Planner"
        whileHover={{ y: -3, scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
      >
        <WhatsAppIcon />
        <span>Chat Admin WA</span>
      </motion.a>
    </>
  );
}
