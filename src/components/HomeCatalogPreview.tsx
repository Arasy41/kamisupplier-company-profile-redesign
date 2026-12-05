"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MessageSquare } from "lucide-react";
import {
  CATALOG_PRODUCTS,
  PRODUCT_CATEGORIES,
  type ProductCategorySlug,
} from "@/data/products";
import { buildWhatsAppUrl } from "@/data/company";

export function HomeCatalogPreview() {
  const [activeCategory, setActiveCategory] =
    useState<ProductCategorySlug>("alat-industri");

  const currentCategory = PRODUCT_CATEGORIES.find(
    (c) => c.slug === activeCategory
  )!;
  const items = CATALOG_PRODUCTS.filter(
    (item) => item.category === activeCategory
  ).slice(0, 5);

  return (
    <div className="border border-[#DCE3EC] bg-white rounded-[6px] overflow-hidden">
      {/* Category selector bar */}
      <div
        role="tablist"
        aria-label="Kategori produk utama"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-[#DCE3EC] bg-[#F7F9FC]"
      >
        {PRODUCT_CATEGORIES.map((category) => {
          const isSelected = category.slug === activeCategory;
          return (
            <button
              key={category.slug}
              id={`tab-${category.slug}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`panel-${category.slug}`}
              onClick={() => setActiveCategory(category.slug)}
              className={`text-left px-5 py-4 text-sm transition-colors border-b sm:border-b-0 sm:border-r last:border-r-0 border-[#DCE3EC] ${
                isSelected
                  ? "bg-white text-[#10243A] font-semibold shadow-[inset_0_3px_0_0_#1D4ED8]"
                  : "text-[#475569] hover:text-[#10243A] hover:bg-white/60 font-medium"
              }`}
            >
              <span className="block">{category.name}</span>
            </button>
          );
        })}
      </div>

      {/* Category summary + sample spec rows */}
      <div
        id={`panel-${currentCategory.slug}`}
        role="tabpanel"
        aria-labelledby={`tab-${currentCategory.slug}`}
        className="p-6 sm:p-8 space-y-6"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <h3 className="text-xl font-bold text-[#10243A]">
              {currentCategory.name}
            </h3>
            <p className="text-sm sm:text-base text-[#344054]">
              {currentCategory.description}
            </p>
          </div>
          <Link
            href={`/produk?kategori=${currentCategory.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] shrink-0"
          >
            <span>Lihat semua di kategori ini</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="border border-[#DCE3EC] rounded-[4px] divide-y divide-[#DCE3EC]">
          {items.map((product) => (
            <div
              key={product.id}
              className="px-4 py-3.5 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white hover:bg-[#F7F9FC] transition-colors"
            >
              <div>
                <p className="text-sm sm:text-base font-medium text-[#10243A]">
                  {product.name}
                </p>
                {product.specNote && (
                  <p className="text-xs text-[#526071] mt-0.5">{product.specNote}</p>
                )}
              </div>
              <div className="flex items-center gap-2.5 shrink-0">
                <Link
                  href={`/kontak?produk=${encodeURIComponent(
                    product.name
                  )}&layanan=${encodeURIComponent("Permintaan Produk Katalog")}`}
                  className="inline-flex items-center px-3 py-1.5 text-xs font-semibold text-[#10243A] bg-[#EEF4FB] hover:bg-[#DCE7F5] rounded-[4px] transition-colors"
                >
                  Tanyakan Produk
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    `Halo tim KAMISUPPLIER, saya ingin menanyakan ketersediaan dan informasi produk: ${product.name}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Tanyakan ${product.name} melalui WhatsApp`}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#1D4ED8] border border-[#DCE3EC] hover:border-[#1D4ED8] rounded-[4px] transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
