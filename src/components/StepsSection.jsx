import { motion } from "framer-motion";
import { STEPS } from "../data/content";

export default function StepsSection() {
  return (
    <section id="booking" className="steps-section" aria-labelledby="steps-heading">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
        >
          <p className="eyebrow">Cara Booking</p>
          <h2 id="steps-heading" className="section-title">
            Booking 3 Langkah ke WhatsApp
          </h2>
          <p className="section-subtitle">
            Tanpa buat akun dan tanpa pembayaran online. Isi ringkas di sini,
            lalu lanjutkan cek tanggal langsung dengan admin.
          </p>
        </motion.div>

        <ol className="steps-grid">
          {STEPS.map((step, idx) => (
            <motion.li
              key={step.num}
              className="step-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: idx * 0.08 }}
              whileHover={{ y: -3 }}
            >
              <span className="step-card__num" aria-hidden="true">
                {step.num}
              </span>
              <h3 className="step-card__title">{step.title}</h3>
              <p className="step-card__desc">{step.desc}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
