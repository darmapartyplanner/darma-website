import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { FAQS } from "../data/content";

export default function FaqSection() {
  const accordionRef = useRef(null);
  const [allOpen, setAllOpen] = useState(false);

  const handleToggleAll = () => {
    const container = accordionRef.current;
    if (!container) return;
    const nextOpen = !allOpen;
    for (const details of container.querySelectorAll(":scope > details")) {
      details.open = nextOpen;
    }
    setAllOpen(nextOpen);
  };

  const syncToggleState = () => {
    const container = accordionRef.current;
    if (!container) return;
    const items = Array.from(container.querySelectorAll(":scope > details"));
    setAllOpen(items.length > 0 && items.every((d) => d.open));
  };

  return (
    <section id="faq" className="faq-section" aria-labelledby="faq-heading">
      <div className="container faq-wrapper">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
        >
          <p className="eyebrow">Informasi &amp; Ketentuan</p>
          <h2 id="faq-heading" className="section-title">
            Pertanyaan yang sering muncul
          </h2>
          <p className="section-subtitle">
            Panduan singkat mengenai waktu pemesanan, penyesuaian desain, hingga
            teknis pemasangan di lokasi acara.
          </p>
        </motion.div>

        <div className="faq-toolbar">
          <button
            type="button"
            className="faq-toggle-all"
            aria-expanded={allOpen}
            onClick={handleToggleAll}
          >
            <span className="expand-label">Buka semua jawaban</span>
            <span className="collapse-label">Tutup semua jawaban</span>
          </button>
        </div>

        <div
          ref={accordionRef}
          className="faq-accordion"
          onToggleCapture={syncToggleState}
        >
          {FAQS.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <div className="faq-answer">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
