import type { Metadata } from "next";
import Link from "next/link";
import {
  PackageCheck,
  Factory,
  Truck,
  Check,
  ArrowUpRight,
  MessageSquare,
} from "lucide-react";
import { CORE_SERVICES, SUPPORTING_SERVICES } from "@/data/services";
import { INQUIRY_STEPS, buildWhatsAppUrl } from "@/data/company";
import { ClosingCta } from "@/components/ClosingCta";

export const metadata: Metadata = {
  title: "Layanan",
  description:
    "Layanan utama KAMISUPPLIER meliputi Pengadaan Barang & Supplier, Dukungan Kebutuhan Pabrikasi, serta Logistik & Angkutan Barang darat, laut, dan udara.",
  alternates: { canonical: "/layanan" },
};

const SERVICE_ICONS = {
  pengadaan: PackageCheck,
  pabrikasi: Factory,
  logistik: Truck,
} as const;

export default function ServicesPage() {
  return (
    <>
      <section className="bg-white border-b border-[#DCE3EC] py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 space-y-4">
          <p className="text-sm font-medium text-[#0284C7]">Layanan B2B</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#10243A] leading-tight max-w-3xl">
            Layanan Pengadaan Barang, Kebutuhan Pabrikasi, dan Dukungan Logistik
          </h1>
          <p className="text-base sm:text-lg text-[#344054] max-w-[65ch] leading-relaxed">
            Setiap layanan disusun untuk memudahkan perusahaan berdiskusi mengenai spesifikasi
            barang, jumlah kebutuhan, maupun opsi transportasi pengiriman dalam satu alur kontak.
          </p>
        </div>
      </section>

      {/* Core 3 Pillars Detail */}
      <section className="py-14 lg:py-18 bg-[#F7F9FC] border-b border-[#DCE3EC]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 space-y-8">
          {CORE_SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS];
            const waUrl = buildWhatsAppUrl(
              `Halo tim KAMISUPPLIER, saya ingin berkonsultasi mengenai layanan: ${service.inquiryContext}.`
            );
            return (
              <article
                id={service.id}
                key={service.id}
                className="scroll-mt-28 bg-white border border-[#DCE3EC] rounded-[6px] p-6 sm:p-8 lg:p-10"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-5 space-y-4">
                    <div className="inline-flex items-center gap-3">
                      <span className="w-10 h-10 rounded-[4px] bg-[#EEF4FB] border border-[#DCE3EC] flex items-center justify-center text-[#10243A]">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <h2 className="text-2xl font-bold text-[#10243A]">{service.title}</h2>
                    </div>
                    <p className="text-base text-[#344054] leading-relaxed">
                      {service.shortDescription}
                    </p>
                    <div className="p-4 bg-[#F7F9FC] border border-[#DCE3EC] rounded-[4px] space-y-1">
                      <p className="text-xs font-semibold text-[#10243A]">
                        Kebutuhan Pelanggan yang Dibantu
                      </p>
                      <p className="text-sm text-[#475569] leading-relaxed">{service.targetNeed}</p>
                    </div>
                    {service.verificationNote && (
                      <p className="text-xs text-[#526071] leading-relaxed">
                        Catatan: {service.verificationNote}
                      </p>
                    )}
                  </div>

                  <div className="lg:col-span-7 space-y-6">
                    <div className="space-y-3">
                      <h3 className="text-sm font-semibold text-[#10243A]">
                        Lingkup & Contoh Kebutuhan yang Dilayani
                      </h3>
                      <ul className="space-y-2.5">
                        {service.scopeItems.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm sm:text-base text-[#344054]"
                          >
                            <Check
                              className="w-4 h-4 text-[#0284C7] shrink-0 mt-1"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-[#DCE3EC] flex flex-wrap gap-3">
                      <Link
                        href={`/kontak?layanan=${encodeURIComponent(service.inquiryContext)}`}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-[4px] transition-colors"
                      >
                        <span>Ajukan Konsultasi Layanan</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-[#10243A] bg-[#F7F9FC] border border-[#DCE3EC] hover:border-[#10243A] rounded-[4px] transition-colors"
                      >
                        <MessageSquare className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
                        <span>Tanya via WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Supporting services */}
      <section className="py-14 lg:py-18 bg-white border-b border-[#DCE3EC]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 space-y-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl font-bold text-[#10243A]">
              Layanan Pendukung (Tercatat pada Situs Referensi)
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              Selain tiga pilar utama di atas, beberapa layanan pendukung berikut juga tercantum
              pada situs referensi. Silakan hubungi tim kami untuk memastikan ketersediaan dan
              cakupan aktifnya.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SUPPORTING_SERVICES.map((item) => (
              <div
                key={item.id}
                className="bg-[#F7F9FC] border border-[#DCE3EC] rounded-[6px] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <p className="text-xs font-medium text-[#0284C7]">{item.categoryLabel}</p>
                  <h3 className="text-base font-bold text-[#10243A]">{item.title}</h3>
                  <p className="text-sm text-[#475569] leading-relaxed">{item.description}</p>
                </div>
                <Link
                  href={`/kontak?layanan=Lainnya&produk=${encodeURIComponent(item.title)}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline"
                >
                  <span>Konfirmasi ketersediaan</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Alur Konsultasi */}
      <section className="py-14 lg:py-16 bg-[#F7F9FC]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 space-y-6">
          <h2 className="text-2xl font-bold text-[#10243A]">Bagaimana Proses Konsultasi Berjalan</h2>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {INQUIRY_STEPS.map((item) => (
              <li
                key={item.step}
                className="bg-white border border-[#DCE3EC] rounded-[6px] p-5 space-y-2"
              >
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-[4px] bg-[#10243A] text-white text-xs font-bold">
                  {item.step}
                </span>
                <h3 className="text-base font-bold text-[#10243A]">{item.title}</h3>
                <p className="text-sm text-[#344054]">{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
