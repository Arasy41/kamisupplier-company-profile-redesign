import type { Metadata } from "next";
import Link from "next/link";
import {
  PackageCheck,
  Factory,
  Truck,
  ArrowUpRight,
  MessageSquare,
  Phone,
  MapPin,
  Check,
} from "lucide-react";
import { COMPANY, INQUIRY_STEPS, buildWhatsAppUrl } from "@/data/company";
import { CORE_SERVICES } from "@/data/services";
import { REFERENCE_TESTIMONIALS } from "@/data/clients";
import { HomeCatalogPreview } from "@/components/HomeCatalogPreview";
import { ClosingCta } from "@/components/ClosingCta";

export const metadata: Metadata = {
  title: "KAMISUPPLIER | Supplier, Pengadaan Barang & Logistik",
  description:
    "KAMISUPPLIER membantu kebutuhan pengadaan barang operasional, perlengkapan industri, elektronik, serta dukungan transportasi dan logistik bisnis. Hubungi tim kami.",
  alternates: { canonical: "/" },
};

const SERVICE_ICONS = {
  pengadaan: PackageCheck,
  pabrikasi: Factory,
  logistik: Truck,
} as const;

export default function HomePage() {
  const heroWaUrl = buildWhatsAppUrl(
    "Halo tim KAMISUPPLIER, kami ingin berkonsultasi mengenai kebutuhan pengadaan barang atau logistik bisnis."
  );

  const featuredQuotes = REFERENCE_TESTIMONIALS.slice(0, 2);

  return (
    <>
      {/* Hero Section */}
      <section className="bg-[#F7F9FC] border-b border-[#DCE3EC] py-12 sm:py-16 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left positioning & CTA */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-3 text-sm font-medium text-[#0284C7]">
                <span className="w-7 h-[2px] bg-[#0284C7]" aria-hidden="true" />
                <span>Supplier • Pengadaan Barang • Logistik</span>
              </div>

              <h1 className="text-[2rem] sm:text-[2.625rem] lg:text-[3.125rem] font-bold text-[#10243A] leading-[1.14] tracking-[-0.025em]">
                Satu Mitra untuk Kebutuhan Pengadaan dan Logistik Bisnis Anda.
              </h1>

              <p className="text-base sm:text-lg text-[#344054] leading-relaxed max-w-[62ch]">
                KAMISUPPLIER membantu memenuhi kebutuhan barang operasional, perlengkapan industri,
                elektronik, serta dukungan transportasi dan logistik. Sampaikan kebutuhan bisnis
                Anda, dan diskusikan solusi yang paling sesuai bersama tim kami.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                <Link
                  href="/kontak"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-[4px] transition-colors"
                >
                  <span>Konsultasikan Kebutuhan</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/layanan"
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-[#10243A] bg-white border border-[#DCE3EC] hover:border-[#10243A] rounded-[4px] transition-colors"
                >
                  Jelajahi Layanan
                </Link>
              </div>

              <div className="pt-4 border-t border-[#DCE3EC] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#475569]">
                <a
                  href={COMPANY.contact.telHref}
                  className="inline-flex items-center gap-1.5 hover:text-[#10243A]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#0284C7]" aria-hidden="true" />
                  <span>Telepon: {COMPANY.contact.phoneDisplay}</span>
                </a>
                <a
                  href={heroWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#10243A]"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#0284C7]" aria-hidden="true" />
                  <span>WhatsApp: {COMPANY.contact.whatsappDisplay}</span>
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#0284C7]" aria-hidden="true" />
                  <span>Gunungputri, Kab. Bogor</span>
                </span>
              </div>
            </div>

            {/* Right Capability Ledger */}
            <aside
              aria-label="Ringkasan kapabilitas layanan"
              className="lg:col-span-5 bg-[#10243A] text-white rounded-[6px] border border-[#1E3A5F] overflow-hidden"
            >
              <div className="px-6 py-5 border-b border-white/15 flex items-center justify-between gap-4">
                <h2 className="text-base font-semibold text-white">
                  Cakupan Layanan & Pengadaan
                </h2>
                <span className="text-xs text-[#7DD3FC] font-medium">B2B Inquiry</span>
              </div>

              <div className="divide-y divide-white/15">
                <div className="px-6 py-4 space-y-1">
                  <p className="text-sm font-semibold text-white">
                    Pengadaan Barang & Supplier
                  </p>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    ATK kantor & sekolah, bahan konsumsi & kebersihan, elektronik, CCTV, serta
                    perangkat jaringan.
                  </p>
                </div>
                <div className="px-6 py-4 space-y-1">
                  <p className="text-sm font-semibold text-white">
                    Dukungan Kebutuhan Pabrikasi
                  </p>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Bahan baku, komponen karet conveyor & gasket, mesin pengkodean, dan perkakas
                    kerja teknis.
                  </p>
                </div>
                <div className="px-6 py-4 space-y-1">
                  <p className="text-sm font-semibold text-white">
                    Logistik & Angkutan Barang
                  </p>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Dukungan transportasi & kargo perusahaan melalui jalur darat, laut, dan udara.
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 bg-[#0B1929] border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={heroWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7DD3FC] hover:text-white"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>Diskusi via WhatsApp</span>
                </a>
                <Link
                  href="/produk"
                  className="text-sm font-medium text-slate-200 hover:text-white underline underline-offset-4"
                >
                  Lihat Katalog Produk
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Intro Perusahaan */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#DCE3EC]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#10243A] leading-tight">
                Mengenal KAMISUPPLIER
              </h2>
              <p className="text-sm text-[#526071]">
                Basis alamat tercantum: {COMPANY.contact.address}
              </p>
            </div>
            <div className="lg:col-span-7 space-y-5">
              <p className="text-base text-[#344054] leading-relaxed max-w-[65ch]">
                Kami hadir untuk membantu perusahaan dan pelaku usaha memenuhi berbagai kebutuhan
                pengadaan barang dan dukungan operasional. Melalui layanan supplier, dukungan
                kebutuhan pabrikasi, serta transportasi dan logistik, KAMISUPPLIER menjadi salah
                satu mitra yang dapat diajak berdiskusi untuk kebutuhan bisnis Anda.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/tentang-kami"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF]"
                >
                  <span>Pelajari Profil Perusahaan</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Layanan Utama (Architectural 3-column bordered grid) */}
      <section className="py-16 lg:py-20 bg-[#F7F9FC] border-b border-[#DCE3EC]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#10243A]">
                Tiga Pilar Layanan Utama
              </h2>
              <p className="text-base text-[#344054]">
                Struktur layanan kami dikelompokkan agar tim procurement dan operasional dapat
                menemukan dukungan yang relevan dengan cepat.
              </p>
            </div>
            <Link
              href="/layanan"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] shrink-0"
            >
              <span>Detail Semua Layanan</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 border border-[#DCE3EC] rounded-[6px] bg-white divide-y lg:divide-y-0 lg:divide-x divide-[#DCE3EC]">
            {CORE_SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS];
              return (
                <article key={service.id} className="p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="w-10 h-10 rounded-[4px] bg-[#EEF4FB] border border-[#DCE3EC] flex items-center justify-center text-[#10243A]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold text-[#10243A]">{service.title}</h3>
                    <p className="text-sm sm:text-base text-[#344054] leading-relaxed">
                      {service.shortDescription}
                    </p>
                    <ul className="space-y-2 pt-2 border-t border-[#EEF2F6]">
                      {service.scopeItems.slice(0, 3).map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#475569]"
                        >
                          <Check
                            className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2">
                    <Link
                      href={`/kontak?layanan=${encodeURIComponent(service.inquiryContext)}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF]"
                    >
                      <span>Konsultasi layanan ini</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Kategori Produk Preview */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#DCE3EC]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#10243A]">
                Kategori Produk Referensi
              </h2>
              <p className="text-base text-[#344054]">
                Telusuri contoh item dari kategori alat industri, ATK kantor & sekolah, perangkat
                elektronik & jaringan, hingga kebutuhan operasional.
              </p>
            </div>
            <Link
              href="/produk"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-[#10243A] bg-[#F7F9FC] border border-[#DCE3EC] hover:border-[#10243A] rounded-[4px] shrink-0"
            >
              <span>Buka Katalog Lengkap</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <HomeCatalogPreview />
        </div>
      </section>

      {/* Cara Kerja / Alur Konsultasi */}
      <section className="py-16 lg:py-20 bg-[#F7F9FC] border-b border-[#DCE3EC]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#10243A]">
              Alur Konsultasi & Permintaan Penawaran
            </h2>
            <p className="text-base text-[#344054]">
              Tiga langkah sederhana untuk mendiskusikan daftar kebutuhan pengadaan maupun
              pengiriman perusahaan Anda.
            </p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INQUIRY_STEPS.map((item) => (
              <li
                key={item.step}
                className="bg-white border border-[#DCE3EC] rounded-[6px] p-6 space-y-3"
              >
                <div className="inline-flex items-center justify-center w-8 h-8 rounded-[4px] bg-[#10243A] text-white text-sm font-bold">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold text-[#10243A]">{item.title}</h3>
                <p className="text-sm sm:text-base text-[#344054] leading-relaxed">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Pengalaman Pelanggan Referensi */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#10243A]">
                Catatan Pelanggan dari Situs Referensi
              </h2>
              <p className="text-sm sm:text-base text-[#475569]">
                Kutipan berikut diambil persis dari halaman utama kamisupplier.com sebagai bagian
                dari penataan ulang konten.
              </p>
            </div>
            <Link
              href="/klien"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] shrink-0"
            >
              <span>Lihat Pendekatan Layanan & Klien</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredQuotes.map((item) => (
              <figure
                key={item.id}
                className="bg-[#F7F9FC] border border-[#DCE3EC] rounded-[6px] p-6 sm:p-7 flex flex-col justify-between gap-4"
              >
                <blockquote className="text-base text-[#10243A] leading-relaxed">
                  “{item.quote}”
                </blockquote>
                <figcaption className="pt-3 border-t border-[#DCE3EC]">
                  <p className="text-sm font-bold text-[#10243A]">{item.author}</p>
                  <p className="text-xs text-[#526071]">{item.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
