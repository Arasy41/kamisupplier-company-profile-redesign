export const COMPANY = {
  name: "KAMISUPPLIER",
  domainLabel: "KAMISUPPLIER.COM",
  tagline: "WE ARE THE SOLUTION FOR YOUR NEEDS",
  siteUrl: "https://kamisupplier.com",
  positioning:
    "Satu mitra untuk kebutuhan pengadaan barang, produk operasional, dan dukungan logistik bisnis Anda.",
  contact: {
    phoneDisplay: "0852 8540 3036",
    phoneRaw: "085285403036",
    telHref: "tel:+6285285403036",
    whatsappDisplay: "0852 8708 9966",
    whatsappRaw: "6285287089966",
    email: "acus@kamisupplier.com",
    mailtoHref: "mailto:acus@kamisupplier.com",
    hours: "08.00 – 17.00 WIB",
    address: "Jl. Raya Gunungputri Selatan No. 28, Gunungputri 16961, Kab. Bogor",
    mapsUrl: "https://goo.gl/maps/NnDrAmSnZnfNJ9y67",
    youtubeUrl: "https://www.youtube.com/channel/UCZIzdiOXzwaD6t6zZ-nSozA",
  },
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/tentang-kami", label: "Tentang Kami" },
  { href: "/layanan", label: "Layanan" },
  { href: "/produk", label: "Produk" },
  { href: "/klien", label: "Klien" },
  { href: "/kontak", label: "Kontak" },
] as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${COMPANY.contact.whatsappRaw}?text=${encoded}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  const params = new URLSearchParams({ subject, body });
  return `mailto:${COMPANY.contact.email}?${params.toString()}`;
}

export const INQUIRY_STEPS = [
  {
    step: "1",
    title: "Sampaikan Kebutuhan",
    description:
      "Kirimkan detail barang, spesifikasi teknis, perkiraan jumlah, atau kebutuhan pengiriman perusahaan Anda melalui WhatsApp atau formulir kontak.",
  },
  {
    step: "2",
    title: "Diskusikan Spesifikasi",
    description:
      "Tim KAMISUPPLIER meninjau informasi awal dan menghubungi Anda untuk mengklarifikasi spesifikasi, jadwal, serta opsi pemenuhan yang paling relevan.",
  },
  {
    step: "3",
    title: "Tindak Lanjut Penawaran",
    description:
      "Setelah kebutuhan selaras, tim menyampaikan informasi ketersediaan serta penawaran resmi sesuai hasil pembahasan bersama.",
  },
] as const;
