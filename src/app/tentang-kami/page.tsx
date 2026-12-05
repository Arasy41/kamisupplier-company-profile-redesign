import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ExternalLink, ArrowUpRight, ImageOff } from "lucide-react";
import { COMPANY } from "@/data/company";
import { ClosingCta } from "@/components/ClosingCta";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Profil ringkas KAMISUPPLIER sebagai mitra pengadaan barang, dukungan kebutuhan pabrikasi, serta layanan transportasi dan logistik bisnis.",
  alternates: { canonical: "/tentang-kami" },
};

const WORK_PRINCIPLES_DRAFT = [
  {
    title: "Kejelasan Informasi Sejak Awal",
    description:
      "Membantu calon pelanggan memahami kategori barang dan cakupan layanan sebelum membahas detail penawaran.",
  },
  {
    title: "Komunikasi Terbuka & Responsif",
    description:
      "Mengarahkan setiap permintaan melalui kanal resmi telepon, WhatsApp, email, maupun formulir konsultasi agar mudah ditindaklanjuti.",
  },
  {
    title: "Penyesuaian Terhadap Kebutuhan Bisnis",
    description:
      "Mendukung pengadaan skala operasional harian hingga pengiriman kargo sesuai spesifikasi dan jadwal yang dibahas bersama.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-white border-b border-[#DCE3EC] py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 space-y-4">
          <p className="text-sm font-medium text-[#0284C7]">Profil Perusahaan</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#10243A] leading-tight max-w-3xl">
            Mitra Pengadaan Barang, Kebutuhan Operasional, dan Logistik Bisnis
          </h1>
          <p className="text-base sm:text-lg text-[#344054] max-w-[65ch] leading-relaxed">
            KAMISUPPLIER hadir untuk membantu perusahaan dan pelaku usaha memenuhi kebutuhan barang
            operasional, perlengkapan industri, serta dukungan transportasi dan logistik melalui
            komunikasi yang terarah.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-18 bg-[#F7F9FC] border-b border-[#DCE3EC]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-2xl font-bold text-[#10243A]">Fokus Usaha yang Ditangani</h2>
            <p className="text-base text-[#344054] leading-relaxed">
              Berdasarkan informasi pada situs resmi KAMISUPPLIER, fokus aktivitas yang dilayani
              mencakup tiga bidang utama: pengadaan barang sebagai supplier & distributor, dukungan
              kebutuhan pabrikasi, serta jasa logistik angkutan barang melalui jalur darat, laut,
              dan udara.
            </p>
            <p className="text-base text-[#344054] leading-relaxed">
              Kategori barang yang dicatat meliputi peralatan industri, alat tulis kantor dan
              sekolah, barang konsumsi dan kebersihan operasional, serta perangkat elektronik,
              CCTV, dan jaringan.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/layanan"
                className="inline-flex items-center gap-1.5 px-5 py-3 text-sm font-semibold text-white bg-[#10243A] hover:bg-[#1D4ED8] rounded-[4px] transition-colors"
              >
                <span>Lihat Struktur Layanan</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/produk"
                className="inline-flex items-center gap-1.5 px-5 py-3 text-sm font-semibold text-[#10243A] bg-white border border-[#DCE3EC] hover:border-[#10243A] rounded-[4px] transition-colors"
              >
                <span>Lihat Katalog Produk</span>
              </Link>
            </div>
          </div>

          {/* Transparent visual placeholder per PRD */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white border border-dashed border-[#94A3B8] rounded-[6px] p-8 text-center space-y-3">
              <div className="w-11 h-11 mx-auto rounded-[4px] bg-[#F7F9FC] border border-[#DCE3EC] flex items-center justify-center text-[#526071]">
                <ImageOff className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="text-sm font-semibold text-[#10243A]">
                Area Foto Kantor & Aktivitas Operasional
              </p>
              <p className="text-xs text-[#526071] leading-relaxed">
                Slot visual ini disiapkan untuk foto asli kantor, tim, gudang, atau armada resmi
                KAMISUPPLIER setelah disetujui pemilik. Tidak menggunakan foto rekayasa.
              </p>
            </div>

            <div className="bg-white border border-[#DCE3EC] rounded-[6px] p-5 space-y-2">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#0284C7] shrink-0 mt-1" aria-hidden="true" />
                <div className="space-y-1 text-sm">
                  <p className="font-semibold text-[#10243A]">Lokasi Tercatat</p>
                  <p className="text-[#344054]">{COMPANY.contact.address}</p>
                  <a
                    href={COMPANY.contact.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline pt-1"
                  >
                    <span>Lihat titik di Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Prinsip Kerja (labeled cleanly as draft per PRD 9.2) */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 space-y-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl font-bold text-[#10243A]">
              Prinsip Kerja Layanan (Draft untuk Validasi Pemilik)
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              Pernyataan visi, misi, nama badan hukum resmi, serta tahun pendirian akan ditampilkan
              setelah dokumen legal dan redaksi final dikonfirmasi langsung oleh pemilik usaha.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WORK_PRINCIPLES_DRAFT.map((item) => (
              <div
                key={item.title}
                className="bg-[#F7F9FC] border border-[#DCE3EC] rounded-[6px] p-6 space-y-2"
              >
                <h3 className="text-lg font-bold text-[#10243A]">{item.title}</h3>
                <p className="text-sm text-[#344054] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
