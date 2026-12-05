"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, MessageSquare, ArrowUpRight, X } from "lucide-react";
import {
  CATALOG_PRODUCTS,
  PRODUCT_CATEGORIES,
  type ProductCategorySlug,
} from "@/data/products";
import { buildWhatsAppUrl } from "@/data/company";

type FilterValue = "all" | ProductCategorySlug;

export function ProductCatalogClient() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("kategori");
  const validInitial: FilterValue = PRODUCT_CATEGORIES.some(
    (cat) => cat.slug === initialParam
  )
    ? (initialParam as ProductCategorySlug)
    : "all";

  const [selectedCategory, setSelectedCategory] =
    useState<FilterValue>(validInitial);
  const [query, setQuery] = useState("");

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return CATALOG_PRODUCTS.filter((item) => {
      const matchesCategory =
        selectedCategory === "all" || item.category === selectedCategory;
      const matchesQuery =
        !normalized ||
        item.name.toLowerCase().includes(normalized) ||
        (item.specNote ?? "").toLowerCase().includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, query]);

  const categoryNameMap = useMemo(() => {
    return Object.fromEntries(
      PRODUCT_CATEGORIES.map((c) => [c.slug, c.name])
    ) as Record<ProductCategorySlug, string>;
  }, []);

  return (
    <div className="space-y-8">
      {/* Filter & search bar */}
      <div className="bg-white border border-[#DCE3EC] rounded-[6px] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori produk">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              aria-pressed={selectedCategory === "all"}
              className={`px-3.5 py-2 text-sm rounded-[4px] border transition-colors ${
                selectedCategory === "all"
                  ? "bg-[#10243A] text-white border-[#10243A] font-semibold"
                  : "bg-[#F7F9FC] text-[#344054] border-[#DCE3EC] hover:border-[#10243A]"
              }`}
            >
              Semua Kategori ({CATALOG_PRODUCTS.length})
            </button>
            {PRODUCT_CATEGORIES.map((category) => {
              const count = CATALOG_PRODUCTS.filter(
                (p) => p.category === category.slug
              ).length;
              const active = selectedCategory === category.slug;
              return (
                <button
                  key={category.slug}
                  type="button"
                  onClick={() => setSelectedCategory(category.slug)}
                  aria-pressed={active}
                  className={`px-3.5 py-2 text-sm rounded-[4px] border transition-colors ${
                    active
                      ? "bg-[#10243A] text-white border-[#10243A] font-semibold"
                      : "bg-[#F7F9FC] text-[#344054] border-[#DCE3EC] hover:border-[#10243A]"
                  }`}
                >
                  {category.shortTitle} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80 shrink-0">
            <label htmlFor="catalog-search" className="sr-only">
              Cari produk berdasarkan nama atau spesifikasi
            </label>
            <Search
              className="w-4 h-4 text-[#526071] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="catalog-search"
              type="text"
              role="searchbox"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari produk atau spesifikasi..."
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-[#F7F9FC] border border-[#DCE3EC] rounded-[4px] text-[#10243A] placeholder:text-[#64748B]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Hapus kata kunci pencarian"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#526071] hover:text-[#10243A]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <p className="text-xs sm:text-sm text-[#526071] border-t border-[#DCE3EC] pt-3">
          Menampilkan <strong className="text-[#10243A]">{filteredProducts.length}</strong> item
          referensi. Katalog ini bersifat informatif tanpa transaksi online — gunakan tombol{" "}
          <span className="font-medium text-[#10243A]">Tanyakan Produk</span> untuk membahas
          spesifikasi, jumlah kebutuhan, dan penawaran.
        </p>
      </div>

      {/* Product listing */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white border border-[#DCE3EC] rounded-[6px] p-10 text-center space-y-4">
          <h2 className="text-lg font-bold text-[#10243A]">
            Item tidak ditemukan pada daftar katalog saat ini
          </h2>
          <p className="text-sm text-[#475569] max-w-lg mx-auto">
            Jika kebutuhan barang perusahaan Anda belum tercantum di daftar contoh ini, Anda tetap
            dapat mengirimkan daftar spesifikasi langsung kepada tim kami.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setQuery("");
              }}
              className="px-4 py-2.5 text-sm font-semibold text-[#10243A] border border-[#DCE3EC] bg-[#F7F9FC] hover:bg-[#EEF4FB] rounded-[4px]"
            >
              Reset Filter Katalog
            </button>
            <Link
              href={`/kontak?produk=${encodeURIComponent(query)}`}
              className="px-4 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-[4px]"
            >
              Tanyakan Kebutuhan Khusus
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProducts.map((product) => {
            const waText = `Halo tim KAMISUPPLIER, saya ingin meminta informasi mengenai produk: ${product.name} (${categoryNameMap[product.category]}).`;
            return (
              <article
                key={product.id}
                className="bg-white border border-[#DCE3EC] rounded-[6px] p-5 flex flex-col justify-between gap-4 hover:border-[#94A3B8] transition-colors"
              >
                <div className="space-y-2">
                  <p className="text-xs font-medium text-[#0284C7]">
                    {categoryNameMap[product.category]}
                  </p>
                  <h2 className="text-base font-semibold text-[#10243A] leading-snug">
                    {product.name}
                  </h2>
                  {product.specNote && (
                    <p className="text-xs text-[#526071]">{product.specNote}</p>
                  )}
                </div>

                <div className="pt-3 border-t border-[#EEF2F6] flex items-center gap-2.5">
                  <Link
                    href={`/kontak?produk=${encodeURIComponent(
                      product.name
                    )}&layanan=${encodeURIComponent("Permintaan Produk Katalog")}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#10243A] hover:bg-[#1D4ED8] rounded-[4px] transition-colors"
                  >
                    <span>Tanyakan Produk</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <a
                    href={buildWhatsAppUrl(waText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Chat WhatsApp tentang ${product.name}`}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#10243A] border border-[#DCE3EC] hover:border-[#1D4ED8] hover:text-[#1D4ED8] rounded-[4px] transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>WA</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
