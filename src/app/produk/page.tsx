import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductCatalogClient } from "@/components/ProductCatalogClient";
import { ClosingCta } from "@/components/ClosingCta";

export const metadata: Metadata = {
  title: "Produk",
  description:
    "Katalog informatif produk KAMISUPPLIER: Alat Industri & Perkakas, ATK Kantor & Sekolah, Elektronik & Networking, serta Kebutuhan Operasional & Kebersihan.",
  alternates: { canonical: "/produk" },
};

export default function ProductsPage() {
  return (
    <>
      <section className="bg-white border-b border-[#DCE3EC] py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 space-y-4">
          <p className="text-sm font-medium text-[#0284C7]">Katalog Informatif B2B</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#10243A] leading-tight max-w-3xl">
            Kategori & Daftar Produk Referensi
          </h1>
          <p className="text-base sm:text-lg text-[#344054] max-w-[65ch] leading-relaxed">
            Temukan kategori barang operasional, industri, ATK, maupun elektronik dan jaringan.
            Untuk pengecekan spesifikasi, jumlah minimum, serta penawaran harga, klik{" "}
            <strong className="font-semibold text-[#10243A]">Tanyakan Produk</strong> pada item
            yang dibutuhkan.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#F7F9FC]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10">
          <Suspense
            fallback={
              <div className="bg-white border border-[#DCE3EC] rounded-[6px] p-8 text-sm text-[#526071]">
                Memuat daftar kategori produk...
              </div>
            }
          >
            <ProductCatalogClient />
          </Suspense>
        </div>
      </section>

      <ClosingCta
        title="Daftar barang yang Anda cari belum tercantum di katalog?"
        description="Kirimkan daftar kebutuhan pengadaan (BOQ/RFQ) atau spesifikasi barang perusahaan Anda agar tim kami dapat meninjau ketersediaannya."
      />
    </>
  );
}
