# Darma Party Planner (`@darmapartyplanner`) — Website Dekorasi & Party Planner

Website resmi untuk **Darma Party Planner** ([`@darmapartyplanner`](https://www.instagram.com/darmapartyplanner/)), penyedia jasa dekorasi acara & *party planner* di **Kota Padang & Sumatera Barat** (ulang tahun, *sweet seventeen*, *bridal shower*, *romantic dinner*, aqiqah, lamaran/engagement, hingga *intimate wedding*).

## Tech Stack

- **JavaScript (ES Modules + React JSX)** dengan **Vite**
- **Three.js (`three`)** — Kanvas 3D interaktif balon pastel *satin/pearl* & partikel bokeh hangat dengan efek paralaks kursor di area Hero.
- **Framer Motion (`framer-motion`)** — Animasi masuk bertahap (*staggered reveal*), *scroll-triggered reveal*, transisi tata letak galeri real-time (`AnimatePresence` + `layout`), serta dukungan penuh `reducedMotion="user"`.

## Kustomisasi Cepat (Nomor WhatsApp & Paket)

Seluruh teks, harga paket, daftar FAQ, tautan Instagram, dan nomor WhatsApp admin tersimpan terpusat di satu file:
- `src/data/content.js` → ubah `WA_NUMBER` dan `WA_DISPLAY` sesuai nomor WhatsApp aktif admin `@darmapartyplanner`.

## Cara Menjalankan Proyek

```bash
cd /Users/vikyfand/explore/perayaan-decor
npm run dev
```

Lalu buka `http://localhost:5173` di browser.
