"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/types/product";

interface RelatedProductsProps {
  products: Product[];
  category: string;
}

export function RelatedProducts({ products, category }: RelatedProductsProps) {
  if (products.length === 0) return null;

  return (
    <section className="border-t border-line bg-elevated px-6 py-20 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-bronze">
              Related assets
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-[-0.03em] text-fog">
              More from {category}
            </h2>
          </div>
          <Link
            href={`/shop?category=${category}`}
            className="inline-flex items-center gap-2 text-sm text-fog-soft transition-colors hover:text-bronze-soft"
          >
            View category
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              showMeta
            />
          ))}
        </div>
      </div>
    </section>
  );
}
