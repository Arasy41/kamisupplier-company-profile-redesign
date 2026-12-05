export type ProductCategorySlug =
  | "alat-industri"
  | "atk-kantor"
  | "elektronik-networking"
  | "operasional-kebersihan";

export interface ProductCategory {
  slug: ProductCategorySlug;
  name: string;
  shortTitle: string;
  description: string;
}

export interface CatalogProduct {
  id: string;
  name: string;
  category: ProductCategorySlug;
  specNote?: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    slug: "alat-industri",
    name: "Alat Industri & Perkakas",
    shortTitle: "Alat Industri",
    description:
      "Komponen industri, material karet teknis, mesin pengkodean, serta perkakas tangan untuk kebutuhan pabrik dan pemeliharaan.",
  },
  {
    slug: "atk-kantor",
    name: "ATK Kantor & Sekolah",
    shortTitle: "ATK & Administrasi",
    description:
      "Kertas cetak, buku administrasi keuangan, amplop, perlengkapan tulis, hingga kursi staf untuk operasional kantor dan sekolah.",
  },
  {
    slug: "elektronik-networking",
    name: "Elektronik & Networking",
    shortTitle: "Elektronik & Jaringan",
    description:
      "Perangkat jaringan, kamera keamanan CCTV, printer multifungsi, konektor kabel, serta perlengkapan elektronik kerja.",
  },
  {
    slug: "operasional-kebersihan",
    name: "Kebutuhan Operasional & Kebersihan",
    shortTitle: "Operasional & Kebersihan",
    description:
      "Produk pembersih fasilitas, kantong limbah operasional, serta kebutuhan bahan konsumsi yang tercatat pada katalog referensi.",
  },
];

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  // Alat Industri & Perkakas
  {
    id: "ind-1",
    name: "Karet Gasket Flange Klingrit MM",
    category: "alat-industri",
    specNote: "Material gasket industri",
  },
  {
    id: "ind-2",
    name: "Karet Conveyor Industri",
    category: "alat-industri",
    specNote: "Komponen lini produksi",
  },
  {
    id: "ind-3",
    name: "Karet Side Wall Konveyor Range",
    category: "alat-industri",
    specNote: "Komponen konveyor",
  },
  {
    id: "ind-4",
    name: "Mesin Pengkodean Resolusi Tinggi Squid Ink COPilot 256",
    category: "alat-industri",
    specNote: "Pengkodean kemasan",
  },
  {
    id: "ind-5",
    name: "Mesin Pengkodean — Handheld Thermal Inkjet Printer",
    category: "alat-industri",
    specNote: "Printer pengkodean portabel",
  },
  {
    id: "ind-6",
    name: "One Tinta Breakaway Valve For Fuel Dispenser",
    category: "alat-industri",
    specNote: "Komponen dispenser",
  },
  {
    id: "ind-7",
    name: "Tang Potong Tekiro Mini Ukuran 4.5 Inch (N-R)",
    category: "alat-industri",
    specNote: "Ukuran 4.5 inch",
  },
  {
    id: "ind-8",
    name: "Tang Potong Kennedy 160MM/6.3/8\" Pro-Torq Diag / Cut Nipper 1000V Ins",
    category: "alat-industri",
    specNote: "Insulasi 1000V, 160 mm",
  },
  {
    id: "ind-9",
    name: "Karet Spon Underlayer / Karet Peredam",
    category: "alat-industri",
    specNote: "Karet & plastik teknis",
  },
  {
    id: "ind-10",
    name: "Polyacetal Polymer / Sheet",
    category: "alat-industri",
    specNote: "Lembaran polimer",
  },
  {
    id: "ind-11",
    name: "Texturized Fiber Glass Cloth / Kain Fiber Tahan Panas",
    category: "alat-industri",
    specNote: "Material tahan panas",
  },

  // ATK Kantor & Sekolah
  {
    id: "atk-1",
    name: "Kertas HVS A4 PaperOne 70 Gram",
    category: "atk-kantor",
    specNote: "Ukuran A4, 70 gsm",
  },
  {
    id: "atk-2",
    name: "Kertas HVS A4 FC PaperOne 75 Gsm",
    category: "atk-kantor",
    specNote: "Ukuran A4, 75 gsm",
  },
  {
    id: "atk-3",
    name: "Kertas HVS A3 FC PaperOne 80 Gsm",
    category: "atk-kantor",
    specNote: "Ukuran A3, 80 gsm",
  },
  {
    id: "atk-4",
    name: "Kertas HVS F4 Sinar Dunia 80 Gsm",
    category: "atk-kantor",
    specNote: "Ukuran F4, 80 gsm",
  },
  {
    id: "atk-5",
    name: "Kertas HVS A4 Sinar Dunia 70 Gram (1 Rim)",
    category: "atk-kantor",
    specNote: "Ukuran A4, 70 gsm",
  },
  {
    id: "atk-6",
    name: "Kertas HVS A4 Warna SIDU 70 Grm (1 Rim)",
    category: "atk-kantor",
    specNote: "Ukuran A4 warna, 70 gsm",
  },
  {
    id: "atk-7",
    name: "Kertas HVS A3 Sinar Dunia 70 Gsm",
    category: "atk-kantor",
    specNote: "Ukuran A3, 70 gsm",
  },
  {
    id: "atk-8",
    name: "Amplop Putih Paperline Vg",
    category: "atk-kantor",
    specNote: "Perlengkapan surat-menyurat",
  },
  {
    id: "atk-9",
    name: "Buku Akuntansi Paperline 100 Lembar",
    category: "atk-kantor",
    specNote: "100 lembar",
  },
  {
    id: "atk-10",
    name: "Buku Akuntansi Paperline 200 Lembar",
    category: "atk-kantor",
    specNote: "200 lembar",
  },
  {
    id: "atk-11",
    name: "Buku Kwitansi Kecil Paperline 40M (75 x 215 mm, 40 Lbr)",
    category: "atk-kantor",
    specNote: "75 x 215 mm, 40 lembar",
  },
  {
    id: "atk-12",
    name: "Buku Kwitansi Sinar Dunia Medium 40T (90 x 285 mm, 40 Sheets)",
    category: "atk-kantor",
    specNote: "90 x 285 mm, 40 lembar",
  },
  {
    id: "atk-13",
    name: "Buku Agenda / Buku Ekspedisi",
    category: "atk-kantor",
    specNote: "Administrasi kantor",
  },
  {
    id: "atk-14",
    name: "Buku Nota Keuangan Paperline",
    category: "atk-kantor",
    specNote: "Administrasi transaksi",
  },
  {
    id: "atk-15",
    name: "Kursi Staff Virelli Jaring VRJ 02",
    category: "atk-kantor",
    specNote: "Perabot kantor",
  },
  {
    id: "atk-16",
    name: "Pensil",
    category: "atk-kantor",
    specNote: "Alat tulis",
  },

  // Elektronik & Networking
  {
    id: "elk-1",
    name: "Router TP-LINK Wireless Router Archer C50 US",
    category: "elektronik-networking",
    specNote: "Perangkat jaringan nirkabel",
  },
  {
    id: "elk-2",
    name: "Router TP-LINK Wireless Router Archer C24 US",
    category: "elektronik-networking",
    specNote: "Perangkat jaringan nirkabel",
  },
  {
    id: "elk-3",
    name: "Router TP-LINK Wireless Router TL-WR844N EU",
    category: "elektronik-networking",
    specNote: "Perangkat jaringan nirkabel",
  },
  {
    id: "elk-4",
    name: "Switch Gigabit Unmanaged 16 Port LGS116-AP",
    category: "elektronik-networking",
    specNote: "16 port gigabit",
  },
  {
    id: "elk-5",
    name: "Camera CCTV SPC Outdoor AHD 1.3MP 4 ARRAY",
    category: "elektronik-networking",
    specNote: "Outdoor AHD 1.3MP",
  },
  {
    id: "elk-6",
    name: "Camera CCTV SPC Indoor AHD 1.3MP 3 ARRAY",
    category: "elektronik-networking",
    specNote: "Indoor AHD 1.3MP",
  },
  {
    id: "elk-7",
    name: "Pengontrol Kamera SPC-1010",
    category: "elektronik-networking",
    specNote: "Kontrol sistem kamera",
  },
  {
    id: "elk-8",
    name: "Socket RJ45 Belden Connector Cat6 STP Metal (AP700004) Isi 50 pcs",
    category: "elektronik-networking",
    specNote: "Cat6 STP Metal, 50 pcs",
  },
  {
    id: "elk-9",
    name: "Crimping Tool Cat 6 / Tang Crimping RJ45 Cat6",
    category: "elektronik-networking",
    specNote: "Alat instalasi jaringan",
  },
  {
    id: "elk-10",
    name: "Printer Multifungsi Epson L1210 EcoTank",
    category: "elektronik-networking",
    specNote: "Printer kantor",
  },
  {
    id: "elk-11",
    name: "Whiteboard Elektronik Screen",
    category: "elektronik-networking",
    specNote: "Perangkat presentasi",
  },

  // Kebutuhan Operasional & Kebersihan
  {
    id: "ops-1",
    name: "Mamatata Pembersih Lantai",
    category: "operasional-kebersihan",
    specNote: "Perlengkapan kebersihan",
  },
  {
    id: "ops-2",
    name: "Mamatata Sabun Cuci Piring Jeruk Nipis",
    category: "operasional-kebersihan",
    specNote: "Perlengkapan kebersihan",
  },
  {
    id: "ops-3",
    name: "Mamatata Karbol Sereh",
    category: "operasional-kebersihan",
    specNote: "Perlengkapan kebersihan",
  },
  {
    id: "ops-4",
    name: "Mamatata Pewangi (Mawar / Sakura / Fresh Day / Black Mistique)",
    category: "operasional-kebersihan",
    specNote: "Varian pewangi ruangan & pakaian",
  },
  {
    id: "ops-5",
    name: "Plastik Sampah 40 x 50 Cm Hitam 0.05 (Kg) Lb - 130A",
    category: "operasional-kebersihan",
    specNote: "40 x 50 cm, ketebalan 0.05",
  },
  {
    id: "ops-6",
    name: "Karet Gelang / Rubber Band",
    category: "operasional-kebersihan",
    specNote: "Kebutuhan pengemasan",
  },
  {
    id: "ops-7",
    name: "Komoditas & Bahan Pangan (Gula Putih, Gula Merah, Gula Semut Merah, Tepung Beras, Minyak Curah, Ubi Madu Cilembu)",
    category: "operasional-kebersihan",
    specNote: "Tercatat di katalog referensi",
  },
];
