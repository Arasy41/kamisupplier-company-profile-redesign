import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import { COMPANY } from "@/data/company";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.siteUrl),
  title: {
    default: "KAMISUPPLIER | Supplier, Pengadaan Barang & Logistik",
    template: "%s | KAMISUPPLIER",
  },
  description:
    "KAMISUPPLIER membantu kebutuhan pengadaan barang, perlengkapan industri, elektronik, serta dukungan transportasi dan logistik bisnis. Hubungi tim kami.",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: COMPANY.name,
    title: "KAMISUPPLIER | Supplier, Pengadaan Barang & Logistik",
    description:
      "Satu mitra untuk kebutuhan pengadaan barang, produk operasional, dan dukungan logistik bisnis Anda.",
    url: COMPANY.siteUrl,
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY.name,
    url: COMPANY.siteUrl,
    email: COMPANY.contact.email,
    telephone: `+62${COMPANY.contact.phoneRaw.slice(1)}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Raya Gunungputri Selatan No. 28, Gunungputri",
      addressLocality: "Kab. Bogor",
      postalCode: "16961",
      addressCountry: "ID",
    },
    sameAs: [COMPANY.contact.youtubeUrl],
  };

  return (
    <html lang="id">
      <body className="min-h-screen flex flex-col bg-[#F7F9FC] text-[#344054]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[4px] focus:bg-[#10243A] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
        >
          Langsung ke konten utama
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
