import { motion } from "framer-motion";
import { TESTIMONIALS } from "../data/content";

export default function TestimonialsSection() {
  return (
    <section
      id="testimoni"
      className="testimonials-section"
      aria-labelledby="testimonials-heading"
    >
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
        >
          <p className="eyebrow">Testimoni Klien</p>
          <h2 id="testimonials-heading" className="section-title">
            Cerita Pelanggan Kami
          </h2>
          <p className="section-subtitle">
            Kepercayaan klien yang terus kembali untuk setiap momen keluarga.
          </p>
        </motion.div>

        <div className="testimonials-grid testimonials-grid--two">
          {TESTIMONIALS.map((item, idx) => (
            <motion.figure
              key={item.id}
              className={`testimonial-card testimonial-card--${item.cardVariant}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -3 }}
            >
              <div>
                <span className={`badge-pill badge-pill--${item.badgeVariant}`}>
                  {item.badge}
                </span>
                <blockquote>
                  <p>“{item.quote}”</p>
                </blockquote>
              </div>
              <figcaption className="testimonial-card__cap">
                <span className="testimonial-card__author">{item.author}</span>
                <span className="testimonial-card__loc">{item.location}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
