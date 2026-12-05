"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Mail, MessageSquare } from "lucide-react";
import { COMPANY, NAV_LINKS, buildWhatsAppUrl } from "@/data/company";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const defaultWaUrl = buildWhatsAppUrl(
    "Halo tim KAMISUPPLIER, saya ingin berkonsultasi mengenai kebutuhan pengadaan atau logistik bisnis."
  );

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#DCE3EC]">
      {/* Top utility contact bar */}
      <div className="bg-[#10243A] text-slate-200 text-xs">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 h-9 flex items-center justify-between gap-4">
          <p className="hidden md:block truncate text-slate-300">
            Gunungputri, Kab. Bogor · Jam operasional tercatat: {COMPANY.contact.hours}
          </p>
          <div className="flex items-center gap-4 sm:gap-6 ml-auto">
            <a
              href={COMPANY.contact.telHref}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
              <span>{COMPANY.contact.phoneDisplay}</span>
            </a>
            <a
              href={defaultWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
              <span>WA: {COMPANY.contact.whatsappDisplay}</span>
            </a>
            <a
              href={COMPANY.contact.mailtoHref}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
              <span>{COMPANY.contact.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 h-18 flex items-center justify-between gap-6">
        <Link
          href="/"
          className="inline-flex items-center shrink-0 py-1"
          aria-label="Beranda KAMISUPPLIER"
        >
          <Image
            src="/images/logo-kamisupplier.png"
            alt="Logo KAMISUPPLIER"
            width={160}
            height={48}
            priority
            className="h-10 sm:h-11 w-auto object-contain"
          />
        </Link>

        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`px-3.5 py-2 text-sm font-medium rounded-[4px] transition-colors ${
                  isActive
                    ? "text-[#10243A] bg-[#EEF4FB] font-semibold"
                    : "text-[#344054] hover:text-[#10243A] hover:bg-[#F7F9FC]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/kontak"
            className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-[4px] transition-colors whitespace-nowrap"
          >
            Konsultasikan Kebutuhan
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[4px] border border-[#DCE3EC] text-[#10243A] hover:bg-[#F7F9FC]"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-[#DCE3EC] bg-white px-5 py-5 space-y-4"
        >
          <nav aria-label="Navigasi mobile" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`px-3.5 py-3 text-base rounded-[4px] ${
                    isActive
                      ? "bg-[#EEF4FB] text-[#10243A] font-semibold"
                      : "text-[#344054] hover:bg-[#F7F9FC]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-[#DCE3EC] grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={defaultWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-[4px]"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span>Chat WhatsApp</span>
            </a>
            <a
              href={COMPANY.contact.telHref}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#10243A] border border-[#DCE3EC] bg-[#F7F9FC] rounded-[4px]"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Telepon {COMPANY.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
