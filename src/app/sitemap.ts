import type { MetadataRoute } from "next";
import { COMPANY } from "@/data/company";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/tentang-kami",
    "/layanan",
    "/produk",
    "/klien",
    "/kontak",
  ];

  return routes.map((route) => ({
    url: `${COMPANY.siteUrl}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
