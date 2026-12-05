export interface ServicePillar {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  targetNeed: string;
  scopeItems: string[];
  verificationNote?: string;
  inquiryContext: string;
}

export interface SupportingService {
  id: string;
  title: string;
  categoryLabel: string;
  description: string;
}

export const CORE_SERVICES: ServicePillar[] = [
  {
    id: "pengadaan",
    slug: "pengadaan-barang-supplier",
    title: "Pengadaan Barang & Supplier",
    shortDescription:
      "Membantu pengadaan berbagai kebutuhan bisnis, mulai dari alat tulis kantor, perlengkapan rumah tangga dan operasional, bahan baku, hingga perangkat elektronik dan jaringan.",
    targetNeed:
      "Dirancang untuk tim procurement, bagian umum (GA), dan pengelola operasional yang membutuhkan mitra pengadaan multi-kategori dalam satu alur komunikasi.",
    scopeItems: [
      "Alat tulis kantor & sekolah (kertas HVS, buku administrasi, amplop, perlengkapan kerja)",
      "Barang konsumsi operasional, kebutuhan rumah tangga & produk kebersihan",
      "Perangkat elektronik kantor, sistem CCTV, jaringan & perlengkapan maintenance",
      "Bahan baku serta material penunjang operasional sesuai spesifikasi permintaan",
    ],
    inquiryContext: "Pengadaan Barang & Supplier",
  },
  {
    id: "pabrikasi",
    slug: "dukungan-kebutuhan-pabrikasi",
    title: "Dukungan Kebutuhan Pabrikasi",
    shortDescription:
      "Membantu pelanggan mendapatkan bahan baku, komponen industri, dan perlengkapan pendukung proses produksi sesuai spesifikasi yang dibutuhkan.",
    targetNeed:
      "Ditujukan bagi pengelola pabrik dan fasilitas produksi yang memerlukan dukungan pemenuhan material industri, komponen teknis, serta kebutuhan kerja lapangan.",
    scopeItems: [
      "Penyediaan bahan baku dan material pendukung operasional pabrik",
      "Komponen industri seperti karet conveyor, gasket flange, dan kain fiber tahan panas",
      "Peralatan penandaan/pengkodean produksi serta perkakas teknis",
      "Koordinasi spesifikasi barang bersama tim sebelum pengajuan penawaran",
    ],
    verificationNote:
      "Cakupan spesifik antara pengadaan material pabrikasi dan pekerjaan fabrikasi teknis dapat didiskusikan langsung bersama tim kami.",
    inquiryContext: "Dukungan Kebutuhan Pabrikasi",
  },
  {
    id: "logistik",
    slug: "logistik-angkutan-barang",
    title: "Logistik & Angkutan Barang",
    shortDescription:
      "Menyediakan dukungan transportasi dan pengiriman barang untuk kebutuhan pabrik maupun perusahaan melalui jalur darat, laut, dan udara.",
    targetNeed:
      "Mendukung perpindahan material, produk jadi, dan kargo perusahaan yang membutuhkan penyesuaian moda transportasi dan tipe armada.",
    scopeItems: [
      "Layanan angkutan barang perusahaan dan kargo via jalur darat, laut, dan udara",
      "Tipe armada yang tercatat pada layanan transportasi: Box, Bak, Losbak, Trailer, dan Dump",
      "Koordinasi pengiriman untuk kebutuhan pabrik, gudang, dan distribusi mitra usaha",
      "Pembahasan rute, volume muatan, dan jadwal penjemputan sesuai kebutuhan bisnis",
    ],
    inquiryContext: "Logistik & Angkutan Barang",
  },
];

export const SUPPORTING_SERVICES: SupportingService[] = [
  {
    id: "transportasi-pengiriman",
    title: "Transportasi & Pengiriman Barang",
    categoryLabel: "Transportasi",
    description:
      "Layanan pengiriman muatan dan kargo bisnis sesuai kebutuhan jadwal dan rute perusahaan.",
  },
  {
    id: "rental-kendaraan",
    title: "Rental Kendaraan",
    categoryLabel: "Mobilitas Operasional",
    description:
      "Dukungan penyewaan kendaraan operasional sebagaimana tercantum pada daftar layanan referensi.",
  },
  {
    id: "jasa-percetakan",
    title: "Jasa Percetakan & Advertising",
    categoryLabel: "Percetakan",
    description:
      "Kebutuhan cetak dokumen usaha dan materi promosi bisnis sesuai permintaan.",
  },
  {
    id: "instalasi-cctv-networking",
    title: "Pemasangan CCTV & Cabling Jaringan",
    categoryLabel: "IT & Keamanan",
    description:
      "Dukungan instalasi perangkat keamanan CCTV dan penataan kabel jaringan kantor atau pabrik.",
  },
];
