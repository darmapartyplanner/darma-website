/**
 * Data & Konfigurasi Resmi — Darma Party Planner (Padang • Est. 2015)
 * Diimplementasikan dari Stitch Design: "PRD Analysis Assistant / Darma Party Planner - Design System"
 */
export const WA_NUMBER = "6281268512796";
export const WA_DISPLAY = "081268512796";
export const IG_URL = "https://www.instagram.com/darmapartyplanner/";
export const IG_DM_URL = "https://ig.me/m/darmapartyplanner";
export const IG_HANDLE = "@darmapartyplanner";
export const TIKTOK_HANDLE = "@darmapartyplanner";

export const STATS = [
  { value: "11 Tahun", label: "Berpengalaman sejak 2015" },
  { value: "5+ Hotel", label: "Santika, Ibis, ZHM, Axana" },
  { value: "Repeat", label: "Dipercaya klien berulang" },
  { value: "Setiap Hari", label: "Padang & Sumatera Barat" },
];

export const MOMENTS = [
  {
    id: "Ulang Tahun Anak",
    title: "Ulang Tahun Anak",
    meta: "Rumah, kafe & hotel",
    tint: "pink",
    icon: "balloon",
  },
  {
    id: "Aqiqah & Baby Shower",
    title: "Aqiqah & Baby",
    meta: "Backdrop & nama bayi",
    tint: "yellow",
    icon: "moon",
  },
  {
    id: "Bridal Shower",
    title: "Bridal Shower",
    meta: "Estetik untuk foto",
    tint: "lavender",
    icon: "heart",
  },
  {
    id: "Sweet Seventeen",
    title: "Sweet Seventeen",
    meta: "Backdrop & panggung",
    tint: "peach",
    icon: "sparkle",
  },
  {
    id: "Table Decor & Dinner",
    title: "Table Decor",
    meta: "Dinner intim & lamaran",
    tint: "pink",
    icon: "glass",
  },
  {
    id: "Bedroom Surprise",
    title: "Bedroom Surprise",
    meta: "Kejutan ulang tahun",
    tint: "lavender",
    icon: "home",
  },
  {
    id: "Graduation",
    title: "Graduation",
    meta: "Wisuda & syukuran",
    tint: "yellow",
    icon: "sparkle",
  },
  {
    id: "Kantor & Pembukaan Toko",
    title: "Kantor & Toko",
    meta: "Grand opening & gathering",
    tint: "peach",
    icon: "briefcase",
  },
  {
    id: "Backdrop & Photobooth",
    title: "Backdrop & Photobooth",
    meta: "Custom tema & ukuran",
    tint: "pink",
    icon: "flower",
  },
];

export const PACKAGES = [
  {
    id: "pkg-aqiqah",
    badge: "Favorit Ibu Muda",
    badgeVariant: "pink",
    title: "Paket Aqiqah Pastel",
    price: "Mulai dari Rp [Konfirmasi Owner]",
    packageOption: "Paket Aqiqah Pastel",
    moment: "Aqiqah & Baby Shower",
    image: "/images/stitch-aqiqah.jpg",
    alt: "Dekorasi paket Aqiqah Pastel warna mint, ivory, dan emas karya Darma Party Planner",
    palette: ["#b8d4c8", "#faf5eb", "#c9a86a"],
    paletteLabel: "Mint • Ivory • Gold",
    desc: "Backdrop lengkung custom, rangkaian balon organik, bunga artifisial, papan nama anak, serta pasang-bongkar area Padang.",
  },
  {
    id: "pkg-bridal-table",
    badge: "Kafe & Hotel",
    badgeVariant: "lavender",
    title: "Bridal & Table Decor",
    price: "Mulai dari Rp [Konfirmasi Owner]",
    packageOption: "Bridal & Table Decor",
    moment: "Bridal Shower",
    image: "/images/stitch-bridal.jpg",
    alt: "Dekorasi paket Bridal Shower dan Table Decor warna blush pink dan cream",
    palette: ["#e8b4c2", "#fff6ee", "#c9a86a"],
    paletteLabel: "Blush Pink • Cream • Gold",
    desc: "Penataan meja intim lengkap dengan bunga meja, lilin dekoratif, backdrop foto estetik, dan kartu nama tamu.",
  },
  {
    id: "pkg-kids-birthday",
    badge: "Custom Tema",
    badgeVariant: "yellow",
    title: "Ulang Tahun Anak",
    price: "Mulai dari Rp [Konfirmasi Owner]",
    packageOption: "Paket Ulang Tahun Anak",
    moment: "Ulang Tahun Anak",
    image: "/images/stitch-kids.jpg",
    alt: "Dekorasi paket Ulang Tahun Anak warna butter yellow dan lavender",
    palette: ["#f6e6a7", "#d9c8e8", "#f3c7b4"],
    paletteLabel: "Butter Yellow • Lavender • Peach",
    desc: "Backdrop karakter atau pastel ceria, meja kue bertingkat, balon warna pilihan, dan properti foto tematik.",
  },
];

export const VENUE_PILLS = [
  "Santika Premiere",
  "Ibis Padang",
  "ZHM Premiere",
  "Axana Hotel",
  "Marawa Beach Club",
];

export const GALLERY_ITEMS = [
  {
    id: "gal-santika",
    title: "Peach Blossom Arch",
    moment: "Backdrop & Photobooth",
    venue: "Hotel & Ballroom",
    meta: "Ballroom Santika Premiere Padang",
    image: "/images/stitch-santika.jpg",
    alt: "Dekorasi backdrop peach dan ivory di ballroom hotel Padang",
    palette: ["#f2bfa6", "#faf4eb", "#c9a86a"],
    details: "Instalasi backdrop lengkung nuansa peach blossom, balon organik ivory-gold, dan rangkaian bunga segar di Ballroom Santika Premiere Padang.",
  },
  {
    id: "gal-dinner",
    title: "Blush Intimate Dinner",
    moment: "Table Decor & Dinner",
    venue: "Restoran & Kafe",
    meta: "Table Decor • Kafe & Private Room",
    image: "/images/stitch-dinner.jpg",
    alt: "Dekorasi table dinner romantis dengan mawar pastel dan lilin",
    palette: ["#e5b5c0", "#f7eee6", "#b89356"],
    details: "Penataan meja makan intim dengan kain gauze blush, mawar pastel, lilin taper, gelas kristal, dan kartu menu personal.",
  },
  {
    id: "gal-aqiqah",
    title: "Mint & Gold Aqiqah Arch",
    moment: "Aqiqah & Baby Shower",
    venue: "Rumah",
    meta: "Aqiqah & Baby • Rumah Pribadi",
    image: "/images/stitch-aqiqah.jpg",
    alt: "Dekorasi aqiqah pastel warna mint, ivory, dan emas",
    palette: ["#b8d4c8", "#faf5eb", "#c9a86a"],
    details: "Backdrop lengkung aqiqah dengan papan nama custom anak, plinth kayu hangat, serta kombinasi balon mint dan emas.",
  },
  {
    id: "gal-bridal",
    title: "Garden Blush Bridal Shower",
    moment: "Bridal Shower",
    venue: "Restoran & Kafe",
    meta: "Bridal Shower • Kafe & Outdoor",
    image: "/images/stitch-bridal.jpg",
    alt: "Dekorasi bridal shower dengan arch bunga mawar dan meja makan",
    palette: ["#e8b4c2", "#f9dfc9", "#8ea18a"],
    details: "Perpaduan arch bunga mawar pastel, balon peach lembut, serta penataan meja jamuan hangat untuk bridal shower bersama sahabat.",
  },
  {
    id: "gal-kids",
    title: "Pastel Storybook Birthday",
    moment: "Ulang Tahun Anak",
    venue: "Private Room",
    meta: "Ulang Tahun Anak • Private Room",
    image: "/images/stitch-kids.jpg",
    alt: "Dekorasi ulang tahun anak warna butter yellow dan lavender",
    palette: ["#f6e6a7", "#d9c8e8", "#a8b89f"],
    details: "Dekorasi ulang tahun anak berkonsep ceria dengan balon pastel empat warna, tiga silinder pedestal kue, dan papan nama acrylic.",
  },
  {
    id: "gal-grand",
    title: "Blush & Gold Ballroom Arch",
    moment: "Sweet Seventeen",
    venue: "Hotel & Ballroom",
    meta: "Sweet Seventeen & Lamaran • Hotel Padang",
    image: "/images/stitch-hero.jpg",
    alt: "Dekorasi backdrop lengkung balon pastel merah muda, ivory, dan bunga segar di hotel Padang",
    palette: ["#f4ccd4", "#faf4eb", "#c9a86a"],
    details: "Arch lengkung megah dengan balon pearl blush, champagne gold, dan bunga taman untuk perayaan di ballroom hotel berbintang Padang.",
  },
];

export const TESTIMONIALS = [
  {
    id: "testi-1",
    badge: "Pelanggan Repeat",
    badgeVariant: "pink",
    cardVariant: "white",
    quote:
      "Setiap ada acara keluarga di Padang selalu kembali ke Darma. Pengerjaannya rapi, warna pastelnya lembut, dan timnya selalu datang tepat waktu.",
    author: "Ibu Dokter — Pelanggan Repeat",
    location: "Acara Keluarga & Aqiqah • Padang",
  },
  {
    id: "testi-2",
    badge: "ZHM Premiere Padang",
    badgeVariant: "lavender",
    cardVariant: "lavender",
    quote:
      "Meja dan backdrop-nya cantik sekali buat foto bareng teman-teman. Koordinasi dengan pihak hotel juga dibantu penuh sampai selesai.",
    author: "Nadia & Sahabat",
    location: "Bridal Shower • ZHM Premiere Padang",
  },
];

export const STEPS = [
  {
    num: "1",
    title: "Pilih Paket atau Tema",
    desc: "Tentukan kategori acara atau tema galeri yang disukai.",
  },
  {
    num: "2",
    title: "Isi Detail Singkat",
    desc: "Masukkan nama, tanggal acara, dan nama venue di Padang.",
  },
  {
    num: "3",
    title: "Kirim via WhatsApp",
    desc: `Pesan otomatis terisi rapi ke admin ${WA_DISPLAY}.`,
  },
];

export const FAQS = [
  {
    q: "Berapa DP untuk mengunci tanggal dan batas H-pemesanan?",
    a: "Persentase DP, batas pelunasan, dan jadwal booking minimum mengikuti kebijakan resmi owner yang akan dikirimkan admin saat Anda cek tanggal via WhatsApp.",
  },
  {
    q: "Area layanannya di Padang saja atau se-Sumatera Barat?",
    a: "Kami melayani seluruh Kota Padang dan area Sumatera Barat dengan penyesuaian biaya transportasi untuk lokasi di luar Kota Padang.",
  },
  {
    q: "Bisa custom tema dan warna di luar katalog?",
    a: "Bisa. Anda dapat mengirimkan foto referensi atau palet warna yang diinginkan melalui WhatsApp untuk disesuaikan dengan ukuran venue.",
  },
  {
    q: "Bisa dekorasi di rumah, kafe, hotel, dan pantai?",
    a: "Ya, tim kami terbiasa memasang dekorasi di rumah tinggal, kafe, ballroom hotel di Padang, hingga area outdoor seperti Marawa Beach Club.",
  },
  {
    q: "Apakah harga sudah termasuk transport dan bongkar-pasang?",
    a: "Setiap paket utama sudah mencakup jasa pasang dan bongkar oleh tim Darma. Rincian transport per lokasi dijelaskan transparan sebelum DP.",
  },
];
