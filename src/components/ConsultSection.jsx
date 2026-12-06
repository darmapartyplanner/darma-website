import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  IG_HANDLE,
  IG_URL,
  MOMENTS,
  PACKAGES,
  WA_DISPLAY,
  WA_NUMBER,
} from "../data/content";
import BriefModal from "./BriefModal";
import { WhatsAppIcon } from "./Icons";
import { createBookingApi } from "../utils/api";

const DRAFT_STORAGE_KEY = "darma_party_planner_draft_v2";

const INITIAL_VALUES = {
  nama: "",
  kategori_momen: "",
  tanggal: "",
  lokasi: "",
  paket: "Belum menentukan — minta rekomendasi",
  catatan: "",
};

function loadSavedDraft() {
  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return INITIAL_VALUES;
    const parsed = JSON.parse(raw);
    return { ...INITIAL_VALUES, ...parsed };
  } catch {
    return INITIAL_VALUES;
  }
}

function computeDateNotice(dateStr) {
  if (!dateStr) return "";
  const chosen = new Date(`${dateStr}T00:00:00`);
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const diffDays = Math.round((chosen - now) / 86400000);
  if (diffDays < 0) {
    return "Tanggal yang dipilih sudah lewat. Silakan pilih tanggal acara berikutnya.";
  }
  if (diffDays <= 3) {
    return "Untuk acara mendesak (H-3 atau kurang), silakan langsung chat admin via tombol WA.";
  }
  return "";
}

export default function ConsultSection({ prefill, nameInputRef }) {
  const [formValues, setFormValues] = useState(loadSavedDraft);
  const [hasSavedDraft, setHasSavedDraft] = useState(false);
  const [edited, setEdited] = useState({ nama: false, kategori_momen: false });
  const [errors, setErrors] = useState({ nama: false, kategori_momen: false });
  const [dateNotice, setDateNotice] = useState(() =>
    computeDateNotice(loadSavedDraft().tanggal)
  );
  const [briefText, setBriefText] = useState("");
  const [briefModalOpen, setBriefModalOpen] = useState(false);
  const momentSelectRef = useRef(null);

  useEffect(() => {
    const isDirty =
      formValues.nama.trim() !== "" ||
      formValues.kategori_momen !== "" ||
      formValues.tanggal !== "" ||
      formValues.lokasi.trim() !== "" ||
      formValues.catatan.trim() !== "";

    setHasSavedDraft(isDirty);
    try {
      if (isDirty) {
        window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(formValues));
      } else {
        window.localStorage.removeItem(DRAFT_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota / privacy mode restrictions
    }
  }, [formValues]);

  useEffect(() => {
    if (!prefill) return;
    setFormValues((prev) => ({
      ...prev,
      kategori_momen: prefill.moment || prev.kategori_momen,
      paket: prefill.packageOption || prev.paket,
      catatan: prefill.notes !== undefined ? prefill.notes : prev.catatan,
    }));
    if (prefill.moment) {
      setErrors((prev) => ({ ...prev, kategori_momen: false }));
    }
  }, [prefill]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));

    if (name === "tanggal") {
      setDateNotice(computeDateNotice(value));
    }

    if (name === "nama" || name === "kategori_momen") {
      setEdited((prev) => ({ ...prev, [name]: true }));
      if (value.trim() !== "") {
        setErrors((prev) => ({ ...prev, [name]: false }));
      }
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if ((name === "nama" || name === "kategori_momen") && edited[name]) {
      setErrors((prev) => ({ ...prev, [name]: value.trim() === "" }));
    }
  };

  const handleClearDraft = () => {
    setFormValues(INITIAL_VALUES);
    setEdited({ nama: false, kategori_momen: false });
    setErrors({ nama: false, kategori_momen: false });
    setDateNotice("");
    try {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const nameInvalid = formValues.nama.trim() === "";
    const momentInvalid = formValues.kategori_momen.trim() === "";

    setEdited({ nama: true, kategori_momen: true });
    setErrors({ nama: nameInvalid, kategori_momen: momentInvalid });

    if (nameInvalid) {
      nameInputRef?.current?.focus();
      return;
    }
    if (momentInvalid) {
      momentSelectRef.current?.focus();
      return;
    }

    const lines = [
      "Halo Admin Darma Party Planner, saya ingin cek jadwal & kisaran harga:",
      "",
      `• Nama: ${formValues.nama.trim()}`,
      `• Jenis Acara: ${formValues.kategori_momen.trim()}`,
      `• Tanggal Acara: ${formValues.tanggal.trim() || "Belum ditentukan"}`,
      `• Venue / Lokasi: ${formValues.lokasi.trim() || "Kota Padang"}`,
      `• Pilihan Paket: ${formValues.paket.trim()}`,
      `• Catatan Tema: ${formValues.catatan.trim() || "-"}`,
    ];

    const compiledBrief = lines.join("\n");
    setBriefText(compiledBrief);

    createBookingApi({
      client: formValues.nama.trim(),
      packageName: `${formValues.kategori_momen.trim()} — ${formValues.paket.trim()}`,
      dateTime: formValues.tanggal.trim() || "Tanggal fleksibel",
      venue: formValues.lokasi.trim() || "Kota Padang",
      status: "pending",
      notes: formValues.catatan.trim(),
    });

    const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
      compiledBrief
    )}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    setBriefModalOpen(true);
  };

  const minDateToday = new Date().toISOString().split("T")[0];

  return (
    <section
      id="konsultasi"
      className="consult-section"
      aria-labelledby="consult-heading"
    >
      <div className="container consult-grid">
        <motion.div
          className="consult-copy"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.48 }}
        >
          <p className="eyebrow">Cek Jadwal &amp; Harga</p>
          <h2 id="consult-heading" className="section-title">
            Sudah punya
            <br />
            tanggal dan
            <br />
            venue acara?
          </h2>
          <p>
            Isi detail singkat acara Anda di samping. Pesan akan terformat
            otomatis dan langsung terhubung ke admin{" "}
            <strong>Darma Party Planner ({WA_DISPLAY})</strong>.
          </p>
          <p>
            Melayani dekorasi di rumah tinggal, kafe, hotel berbintang Padang,
            hingga area Sumatera Barat setiap hari.
          </p>
          <p className="consult-direct">
            WhatsApp Admin:{" "}
            <a
              href={`https://wa.me/${WA_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {WA_DISPLAY}
            </a>
            <br />
            Instagram &amp; TikTok:{" "}
            <a href={IG_URL} target="_blank" rel="noopener noreferrer">
              {IG_HANDLE}
            </a>
          </p>
        </motion.div>

        <motion.div
          className="consult-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          <div className="consult-card__head">
            <h3 id="form-heading" className="consult-card__title">
              Kirim Detail ke WhatsApp
            </h3>
            {hasSavedDraft && (
              <div className="draft-bar">
                <span className="draft-pill">Draf tersimpan</span>
                <button
                  type="button"
                  className="draft-clear-btn"
                  onClick={handleClearDraft}
                >
                  Kosongkan
                </button>
              </div>
            )}
          </div>

          <form
            action={`https://wa.me/${WA_NUMBER}`}
            method="GET"
            aria-labelledby="form-heading"
            noValidate
            onSubmit={handleSubmit}
          >
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="client-name">
                  Nama Lengkap <span className="req" aria-hidden="true">*</span>
                </label>
                <input
                  ref={nameInputRef}
                  type="text"
                  id="client-name"
                  name="nama"
                  className="form-control"
                  autoComplete="name"
                  required
                  aria-invalid={errors.nama ? "true" : undefined}
                  aria-describedby="err-name"
                  placeholder="Contoh: Nadia Putri"
                  value={formValues.nama}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                <span id="err-name" className="field-error" hidden={!errors.nama}>
                  Mohon isi nama lengkap atau panggilan Anda.
                </span>
              </div>

              <div className="form-field">
                <label htmlFor="event-moment">
                  Jenis Acara <span className="req" aria-hidden="true">*</span>
                </label>
                <select
                  ref={momentSelectRef}
                  id="event-moment"
                  name="kategori_momen"
                  className="select-control"
                  required
                  aria-invalid={errors.kategori_momen ? "true" : undefined}
                  aria-describedby="err-moment"
                  value={formValues.kategori_momen}
                  onChange={handleChange}
                  onBlur={handleBlur}
                >
                  <option value="">Pilih kategori...</option>
                  {MOMENTS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.title}
                    </option>
                  ))}
                  <option value="Acara Spesial Lainnya">
                    Acara Spesial Lainnya
                  </option>
                </select>
                <span
                  id="err-moment"
                  className="field-error"
                  hidden={!errors.kategori_momen}
                >
                  Mohon pilih salah satu jenis acara.
                </span>
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="event-date">Tanggal Acara</label>
                <input
                  type="date"
                  id="event-date"
                  name="tanggal"
                  min={minDateToday}
                  className="form-control"
                  value={formValues.tanggal}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="event-location">Venue / Lokasi Acara</label>
                <input
                  type="text"
                  id="event-location"
                  name="lokasi"
                  className="form-control"
                  autoComplete="address-level2"
                  placeholder="Contoh: Santika / ZHM / Rumah di Padang"
                  value={formValues.lokasi}
                  onChange={handleChange}
                />
              </div>
            </div>

            {dateNotice && (
              <p className="form-notice" role="status" aria-live="polite">
                {dateNotice}
              </p>
            )}

            <div className="form-field">
              <label htmlFor="event-package">Pilihan Paket</label>
              <select
                id="event-package"
                name="paket"
                className="select-control"
                value={formValues.paket}
                onChange={handleChange}
              >
                <option value="Belum menentukan — minta rekomendasi">
                  Belum menentukan — minta rekomendasi
                </option>
                {PACKAGES.map((pkg) => (
                  <option key={pkg.id} value={pkg.packageOption}>
                    {pkg.packageOption}
                  </option>
                ))}
                <option value="Tema Custom sesuai Galeri / Referensi">
                  Tema Custom sesuai Galeri / Referensi
                </option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="event-notes">Paket / Catatan Tema (Opsional)</label>
              <textarea
                id="event-notes"
                name="catatan"
                className="form-control"
                rows="3"
                placeholder="Contoh: Warna pastel mint-gold, nama anak di backdrop, atau meja untuk 10 orang..."
                value={formValues.catatan}
                onChange={handleChange}
              />
            </div>

            <motion.button
              type="submit"
              className="btn btn--wa"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <WhatsAppIcon />
              Kirim via WhatsApp
            </motion.button>
          </form>
        </motion.div>
      </div>

      <BriefModal
        briefText={briefText}
        open={briefModalOpen}
        onClose={() => setBriefModalOpen(false)}
      />
    </section>
  );
}
