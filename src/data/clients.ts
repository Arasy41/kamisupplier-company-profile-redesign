export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
}

export const SERVICE_APPROACH_POINTS = [
  {
    title: "Satu Titik Komunikasi Pengadaan",
    description:
      "Membantu tim procurement dan operasional mengoordinasikan berbagai kategori kebutuhan tanpa harus menghubungi terlalu banyak kontak terpisah.",
  },
  {
    title: "Kejelasan Spesifikasi Sebelum Penawaran",
    description:
      "Setiap permintaan ditinjau terlebih dahulu untuk memastikan kesesuaian barang, jumlah, serta opsi pengiriman sebelum penawaran disiapkan.",
  },
  {
    title: "Kombinasi Supply Barang & Dukungan Logistik",
    description:
      "Selain pemenuhan barang operasional dan kebutuhan industri, pelanggan dapat mendiskusikan kebutuhan transportasi kargo dalam satu rangkaian koordinasi.",
  },
] as const;

/**
 * Kutipan verbatim yang tercatat pada halaman utama situs referensi (https://kamisupplier.com/).
 * Catatan PRD: pastikan persetujuan publikasi ulang dari masing-masing pihak sebelum go-live produksi.
 */
export const REFERENCE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "indocement",
    quote:
      "Sejauh ini kerjasama dengan anda sangat memuaskan. Karena komunikasinya cepat dan responnya juga cepat.",
    author: "PT Indocement Tunggal Prakarsa Tbk.",
    role: "Customer (kutipan situs referensi)",
  },
  {
    id: "ricky-group",
    quote:
      "kamisupplier sangat luar biasa kami sudah lama bekerjasama dengan kamisupplier sebagai supllier di perusaan kami, sangat ramah dan amanah cekatan profesional.",
    author: "Ricky Group",
    role: "Customer (kutipan situs referensi)",
  },
  {
    id: "mamatata",
    quote:
      "Terimakasih atas adanya kamisupplier kami sangat terbantu untuk mencari bahan baku. sangat rekomendasi untuk para industri bersekala UMKM",
    author: "Mamatata Home Care",
    role: "Customer (kutipan situs referensi)",
  },
  {
    id: "janidev",
    quote:
      "Penyedia ramah dan baik hati selalu memberikan hal pelayana yang baik ke pada seluruh konsumen",
    author: "JANIDEV",
    role: "IT Support (kutipan situs referensi)",
  },
];

/**
 * Daftar nama pelanggan yang terpublikasi pada halaman layanan transportasi di situs referensi.
 * Ditampilkan sebagai teks terstruktur tanpa logo hingga izin penggunaan logo resmi dikonfirmasi.
 */
export const REFERENCE_TRANSPORT_CLIENTS: string[] = [
  "PT RICKY GARMENT EXPORTINDO",
  "PT RICKY SPORTINDO",
  "PT RICKY PUTRA GLOBALINDO",
  "PT TAITAT PUTRA REJEKI",
  "PT RICKY GUNZE",
  "CV. MITRA GARMINDO",
  "PT INDUSTRI KARET CIBINONG",
  "PT POLLYMARK REAINDO PLUS",
  "PT LEMINDO ABADI JAYA",
  "PT ANGGANA CATUR PRIMA",
  "PT BINTANG GLOBAL TIMUR",
  "CV. CAHAYA ALAM",
  "PT. IDOLA CAHAYA SEMESTA",
];
