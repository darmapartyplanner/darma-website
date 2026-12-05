import { motion } from "framer-motion";
import { VENUE_PILLS } from "../data/content";

export default function VenuesBanner() {
  return (
    <section className="venues-banner" aria-labelledby="venues-heading">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <p className="eyebrow">Fleksibilitas Lokasi</p>
          <h2 id="venues-heading" className="section-title">
            Beragam ruang, satu perhatian pada detail
          </h2>
          <p className="section-subtitle">
            Kami menyesuaikan ukuran rangka, pencahayaan, dan palet warna agar
            menyatu harmonis dengan arsitektur lokasi acara Anda.
          </p>
        </motion.div>

        <ul className="venue-pills">
          {VENUE_PILLS.map((pill, idx) => (
            <motion.li
              key={pill}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              whileHover={{ y: -2 }}
            >
              {pill}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
