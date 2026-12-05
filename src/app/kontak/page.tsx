import { Suspense } from "react";
import type { Metadata } from "next";
import { Phone, MessageSquare, Mail, MapPin, Clock, ExternalLink } from "lucide-react";
import { COMPANY, buildWhatsAppUrl } from "@/data/company";
import { ContactFormClient } from "@/components/ContactFormClient";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi tim KAMISUPPLIER melalui WhatsApp, telepon, email, atau formulir konsultasi pengadaan dan logistik bisnis.",
  alternates: { canonical: "/kontak" },
};

export default function ContactPage() {
  const directWaUrl = buildWhatsAppUrl(
    "Halo tim KAMISUPPLIER, saya ingin berkonsultasi mengenai kebutuhan pengadaan atau logistik perusahaan kami."
  );

  return (
    <>
      <section className="bg-white border-b border-[#DCE3EC] py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 space-y-4">
          <p className="text-sm font-medium text-[#0284C7]">Hubungi Tim Kami</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#10243A] leading-tight max-w-3xl">
            Konsultasikan Kebutuhan Pengadaan atau Pengiriman Anda
          </h1>
          <p className="text-base sm:text-lg text-[#344054] max-w-[65ch] leading-relaxed">
            Pilih kanal komunikasi yang paling nyaman bagi tim Anda — langsung melalui WhatsApp,
            telepon, email, atau dengan mengisi formulir detail kebutuhan di bawah ini.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#F7F9FC]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Contact Info Sidebar */}
            <aside className="lg:col-span-5 space-y-5">
              <div className="bg-[#10243A] text-white rounded-[6px] p-6 sm:p-7 space-y-5 border border-[#1E3A5F]">
                <h2 className="text-xl font-bold text-white">Kanal Kontak Langsung</h2>

                <div className="space-y-4 text-sm">
                  <a
                    href={directWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 p-3.5 rounded-[4px] bg-white/10 hover:bg-white/15 border border-white/15 transition-colors"
                  >
                    <MessageSquare
                      className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-white">WhatsApp Resmi</p>
                      <p className="text-slate-200">{COMPANY.contact.whatsappDisplay}</p>
                      <p className="text-xs text-[#7DD3FC] mt-1">
                        Klik untuk membuka percakapan WhatsApp
                      </p>
                    </div>
                  </a>

                  <a
                    href={COMPANY.contact.telHref}
                    className="flex items-start gap-3 p-3.5 rounded-[4px] bg-white/5 hover:bg-white/10 border border-white/15 transition-colors"
                  >
                    <Phone
                      className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-white">Telepon / Call Center</p>
                      <p className="text-slate-200">{COMPANY.contact.phoneDisplay}</p>
                    </div>
                  </a>

                  <a
                    href={COMPANY.contact.mailtoHref}
                    className="flex items-start gap-3 p-3.5 rounded-[4px] bg-white/5 hover:bg-white/10 border border-white/15 transition-colors"
                  >
                    <Mail
                      className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-white">Email</p>
                      <p className="text-slate-200">{COMPANY.contact.email}</p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="bg-white border border-[#DCE3EC] rounded-[6px] p-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#0284C7] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#10243A]">Jam Operasional Tercatat</p>
                    <p className="text-[#344054]">{COMPANY.contact.hours}</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#EEF2F6] flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#0284C7] shrink-0 mt-1" aria-hidden="true" />
                  <div className="space-y-1.5">
                    <p className="font-semibold text-[#10243A]">Alamat Tercatat</p>
                    <p className="text-[#344054] leading-relaxed">{COMPANY.contact.address}</p>
                    <a
                      href={COMPANY.contact.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:underline"
                    >
                      <span>Buka lokasi di Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </aside>

            {/* Inquiry Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="bg-white border border-[#DCE3EC] rounded-[6px] p-8 text-sm text-[#526071]">
                    Memuat formulir konsultasi...
                  </div>
                }
              >
                <ContactFormClient />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
