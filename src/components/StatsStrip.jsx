import { motion } from "framer-motion";
import { STATS } from "../data/content";

export default function StatsStrip() {
  return (
    <section className="stats-strip" aria-label="Keunggulan layanan Darma Party Planner">
      <div className="container">
        <ul className="stats-list">
          {STATS.map((item, idx) => (
            <motion.li
              key={item.label}
              className="stats-item"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
            >
              <span className="stats-value">{item.value}</span>
              <span className="stats-label">{item.label}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
