"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { ShopFiltersPanel } from "@/components/shop/ShopFiltersPanel";
import { ShopToolbar } from "@/components/shop/ShopToolbar";
import { categories } from "@/data/categories";
import { PRICE_BOUNDS } from "@/data/products";
import { countActiveFilters, filterProducts } from "@/lib/shop-filters";
import type { ProductCategory, ShopFilters } from "@/types/product";

function createDefaultFilters(initialCategory?: ProductCategory): ShopFilters {
  return {
    query: "",
    categories: initialCategory ? [initialCategory] : [],
    engines: [],
    formats: [],
    minPrice: PRICE_BOUNDS.min,
    maxPrice: PRICE_BOUNDS.max,
    sort: "featured",
  };
}

export function ShopClient() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const initialCategory = categories.some((item) => item.id === categoryParam)
    ? (categoryParam as ProductCategory)
    : undefined;

  const [filters, setFilters] = useState<ShopFilters>(() =>
    createDefaultFilters(initialCategory),
  );
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const results = useMemo(() => filterProducts(filters), [filters]);
  const activeFilterCount = countActiveFilters(filters);

  const resetFilters = () => setFilters(createDefaultFilters());

  return (
    <div className="cinema-gradient px-5 pb-24 pt-32 sm:px-6 md:px-8 md:pb-32 md:pt-36">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-bronze">
            Shop
          </p>
          <h1 className="mt-4 font-display text-4xl font-medium tracking-[-0.03em] text-fog sm:text-5xl">
            Game-ready 3D assets.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Filter by category, engine, format, and price. Every listing includes
            poly budget, map set, and pipeline formats.
          </p>
        </div>

        <div className="mt-12 lg:mt-14">
          <ShopToolbar
            filters={filters}
            resultCount={results.length}
            activeFilterCount={activeFilterCount}
            onChange={setFilters}
            onOpenFilters={() => setMobileFiltersOpen(true)}
          />
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[260px_minmax(0,1fr)]">
          <div className="hidden lg:block">
            <div className="sticky top-28 border border-line bg-surface/40 px-5 py-6">
              <ShopFiltersPanel
                filters={filters}
                onChange={setFilters}
                onReset={resetFilters}
              />
            </div>
          </div>

          <div>
            {results.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {results.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={index}
                    showMeta
                  />
                ))}
              </div>
            ) : (
              <div className="border border-line bg-surface/40 px-8 py-16 text-center">
                <p className="font-display text-xl text-fog">No assets match</p>
                <p className="mt-3 text-sm text-muted">
                  Try clearing filters or broadening your search.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 text-sm text-bronze-soft transition-colors hover:text-bronze"
                >
                  Reset all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileFiltersOpen ? (
          <>
            <motion.button
              type="button"
              aria-label="Close filters"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-void/45 lg:hidden"
              onClick={() => setMobileFiltersOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 left-0 z-50 w-[min(100%,320px)] overflow-y-auto border-r border-line bg-canvas px-5 py-6 lg:hidden"
            >
              <div className="mb-4 flex items-center justify-between">
                <p className="font-display text-lg text-fog">Filters</p>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="p-1 text-fog-soft"
                  aria-label="Close"
                >
                  <X size={20} />
                </button>
              </div>
              <ShopFiltersPanel
                filters={filters}
                onChange={setFilters}
                onReset={resetFilters}
              />
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="mt-4 w-full bg-bronze py-3 text-sm font-medium text-surface"
              >
                Show {results.length} results
              </button>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
