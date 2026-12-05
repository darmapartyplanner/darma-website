import { motion } from "framer-motion";
import { MOMENTS } from "../data/content";
import { MomentIcon } from "./Icons";

export default function MomentsSection({ selectedMoment, onSelectMoment }) {
  return (
    <section id="kategori" className="moments-section" aria-labelledby="moments-heading">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
        >
          <p className="eyebrow">9 Layanan Dekorasi</p>
          <h2 id="moments-heading" className="section-title">
            Pilih Kategori Acara Anda
          </h2>
          <p className="section-subtitle">
            Sembilan layanan dekorasi yang bisa disesuaikan dengan tema, warna,
            dan lokasi acara.
          </p>
        </motion.div>

        <div className="moments-grid">
          {MOMENTS.map((item, idx) => {
            const isActive = selectedMoment === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                className={`moment-card moment-card--${item.tint}`}
                aria-pressed={isActive}
                onClick={() => onSelectMoment(item.id)}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.38, delay: idx * 0.04 }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.985 }}
              >
                <span className="moment-card__text">
                  <span className="moment-card__title">{item.title}</span>
                  <span className="moment-card__meta">{item.meta}</span>
                </span>
                <span className="moment-card__icon" aria-hidden="true">
                  <MomentIcon name={item.icon} />
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
