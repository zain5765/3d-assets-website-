"use client";

import { ProductSection } from "@/components/home/ProductSection";
import type { Product } from "@/types/product";

interface BestSellersProps {
  products: Product[];
}

export function BestSellers({ products }: BestSellersProps) {
  return (
    <ProductSection
      id="best-sellers"
      eyebrow="Best sellers"
      title="Trusted across live game projects."
      description="The assets studios keep coming back for — battle-tested poly budgets and predictable materials."
      products={products}
      linkLabel="See top sellers"
      className="bg-canvas"
      columns="4"
    />
  );
}
