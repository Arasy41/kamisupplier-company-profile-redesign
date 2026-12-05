import Link from "next/link";
import { MessageSquare, ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/company";

interface ClosingCtaProps {
  title?: string;
  description?: string;
  whatsappMessage?: string;
}

export function ClosingCta({
  title = "Ada kebutuhan pengadaan atau pengiriman untuk bisnis Anda?",
  description = "Ceritakan kebutuhan Anda kepada tim KAMISUPPLIER. Kami siap membantu Anda mendiskusikan barang, spesifikasi, dan dukungan layanan yang diperlukan.",
  whatsappMessage = "Halo tim KAMISUPPLIER, kami ingin mendiskusikan kebutuhan pengadaan atau logistik untuk perusahaan kami.",
}: ClosingCtaProps) {
  return (
    <section className="py-16 lg:py-20 bg-white border-t border-[#DCE3EC]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="bg-[#10243A] text-white rounded-[6px] p-8 sm:p-10 lg:p-12 border border-[#1E3A5F]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                {title}
              </h2>
              <p className="text-slate-300 text-base leading-relaxed max-w-2xl">
                {description}
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              <Link
                href="/kontak"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-[4px] transition-colors w-full sm:w-auto lg:w-full max-w-[260px]"
              >
                <span>Hubungi Tim Kami</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold bg-white/10 hover:bg-white/15 text-white border border-white/20 rounded-[4px] transition-colors w-full sm:w-auto lg:w-full max-w-[260px]"
              >
                <MessageSquare className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                <span>Chat via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
