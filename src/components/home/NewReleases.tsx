"use client";

import { ProductSection } from "@/components/home/ProductSection";
import type { Product } from "@/types/product";

interface NewReleasesProps {
  products: Product[];
}

export function NewReleases({ products }: NewReleasesProps) {
  return (
    <ProductSection
      id="new-releases"
      eyebrow="New releases"
      title="Fresh kits just cleared for shipping."
      description="Recently authored assets with LODs, map sets, and source files ready for your next milestone."
      products={products}
      linkLabel="View latest"
      className="bg-elevated"
      columns="4"
    />
  );
}
