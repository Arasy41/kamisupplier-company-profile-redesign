import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, MessageSquare, ExternalLink } from "lucide-react";
import { COMPANY, NAV_LINKS, buildWhatsAppUrl } from "@/data/company";

export function SiteFooter() {
  const waHref = buildWhatsAppUrl(
    "Halo tim KAMISUPPLIER, saya ingin menanyakan informasi pengadaan atau layanan."
  );

  return (
    <footer className="bg-[#10243A] text-slate-200 border-t border-[#1D3552]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand summary */}
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex bg-white px-3.5 py-2 rounded-[4px]">
              <Image
                src="/images/logo-kamisupplier.png"
                alt="Logo KAMISUPPLIER"
                width={154}
                height={46}
                className="h-9 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {COMPANY.positioning}
            </p>
            <p className="text-xs text-slate-400">
              Kanal resmi: email, telepon, WhatsApp, serta saluran{" "}
              <a
                href={COMPANY.contact.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-white"
              >
                YouTube KAMISUPPLIER
              </a>
              .
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-sm font-semibold text-white">Navigasi</h2>
            <ul className="space-y-2 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Main pillars */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-sm font-semibold text-white">Fokus Layanan</h2>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <Link href="/layanan#pengadaan" className="hover:text-white transition-colors">
                  Pengadaan Barang & Supplier
                </Link>
              </li>
              <li>
                <Link href="/layanan#pabrikasi" className="hover:text-white transition-colors">
                  Dukungan Kebutuhan Pabrikasi
                </Link>
              </li>
              <li>
                <Link href="/layanan#logistik" className="hover:text-white transition-colors">
                  Logistik & Angkutan Barang
                </Link>
              </li>
              <li>
                <Link href="/produk" className="hover:text-white transition-colors">
                  Katalog Produk B2B
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact details */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-sm font-semibold text-white">Kontak Resmi</h2>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#38BDF8] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p>{COMPANY.contact.address}</p>
                  <a
                    href={COMPANY.contact.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-[#7DD3FC] hover:text-white mt-1"
                  >
                    <span>Buka Google Maps</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#38BDF8] shrink-0" aria-hidden="true" />
                <a href={COMPANY.contact.telHref} className="hover:text-white">
                  {COMPANY.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-[#38BDF8] shrink-0" aria-hidden="true" />
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  WhatsApp: {COMPANY.contact.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#38BDF8] shrink-0" aria-hidden="true" />
                <a href={COMPANY.contact.mailtoHref} className="hover:text-white">
                  {COMPANY.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#1D3552] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} KAMISUPPLIER. Seluruh hak cipta dilindungi.</p>
          <p>
            Jam operasional tercatat: {COMPANY.contact.hours} · Informasi legal lanjutan menunggu
            konfirmasi pemilik.
          </p>
        </div>
      </div>
    </footer>
  );
}
