import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import {
  REFERENCE_TESTIMONIALS,
  REFERENCE_TRANSPORT_CLIENTS,
  SERVICE_APPROACH_POINTS,
} from "@/data/clients";
import { ClosingCta } from "@/components/ClosingCta";

export const metadata: Metadata = {
  title: "Klien & Testimoni",
  description:
    "Pendekatan layanan B2B KAMISUPPLIER serta kutipan pelanggan dan catatan referensi dari situs resmi kamisupplier.com.",
  alternates: { canonical: "/klien" },
};

export default function ClientsPage() {
  return (
    <>
      <section className="bg-white border-b border-[#DCE3EC] py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 space-y-4">
          <p className="text-sm font-medium text-[#0284C7]">Kerja Sama & Pendekatan Layanan</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#10243A] leading-tight max-w-3xl">
            Pendekatan Layanan B2B & Catatan Pengalaman Pelanggan
          </h1>
          <p className="text-base sm:text-lg text-[#344054] max-w-[65ch] leading-relaxed">
            Fokus kami adalah membangun komunikasi pengadaan yang jelas, responsif, dan sesuai
            dengan kebutuhan operasional masing-masing mitra bisnis.
          </p>
        </div>
      </section>

      {/* Safe B2B Service Approach */}
      <section className="py-14 lg:py-16 bg-[#F7F9FC] border-b border-[#DCE3EC]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 space-y-8">
          <h2 className="text-2xl font-bold text-[#10243A]">
            Mengapa Tim Procurement Berkomunikasi dengan KAMISUPPLIER
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICE_APPROACH_POINTS.map((point) => (
              <div
                key={point.title}
                className="bg-white border border-[#DCE3EC] rounded-[6px] p-6 space-y-3"
              >
                <CheckCircle2 className="w-5 h-5 text-[#0284C7]" aria-hidden="true" />
                <h3 className="text-lg font-bold text-[#10243A]">{point.title}</h3>
                <p className="text-sm sm:text-base text-[#344054] leading-relaxed">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verbatim Testimonials from reference site */}
      <section className="py-14 lg:py-16 bg-white border-b border-[#DCE3EC]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 space-y-8">
          <div className="space-y-2 max-w-3xl">
            <h2 className="text-2xl font-bold text-[#10243A]">
              Testimoni Pelanggan (Tercatat pada Situs Referensi)
            </h2>
            <p className="text-sm text-[#526071]">
              Seluruh kutipan di bawah ini disalin apa adanya dari halaman utama kamisupplier.com.
              Konfirmasi ulang izin publikasi logo dan kutipan tetap direkomendasikan sebelum rilis
              produksi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {REFERENCE_TESTIMONIALS.map((item) => (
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

      {/* Client directory text-only */}
      <section className="py-14 lg:py-16 bg-[#F7F9FC]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 space-y-6">
          <div className="space-y-2 max-w-3xl">
            <h2 className="text-2xl font-bold text-[#10243A]">
              Daftar Pelanggan Tercatat pada Halaman Layanan Transportasi
            </h2>
            <p className="text-sm text-[#526071]">
              Nama-nama berikut tercatat pada halaman referensi layanan transportasi kamisupplier.com
              dan ditampilkan dalam format teks tanpa logo sambil menunggu persetujuan penggunaan
              logo resmi.
            </p>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {REFERENCE_TRANSPORT_CLIENTS.map((clientName) => (
              <li
                key={clientName}
                className="bg-white border border-[#DCE3EC] rounded-[4px] px-4 py-3 text-sm font-medium text-[#10243A]"
              >
                {clientName}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
