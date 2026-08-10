"use client";

import { ProductSection } from "@/components/home/ProductSection";
import type { Product } from "@/types/product";

interface FeaturedAssetsProps {
  products: Product[];
}

export function FeaturedAssets({ products }: FeaturedAssetsProps) {
  return (
    <ProductSection
      id="featured"
      eyebrow="Featured assets"
      title="Curated for production pipelines."
      description="Hand-picked models with clean topology, consistent texel density, and formats your engine already expects."
      products={products}
      linkLabel="Browse all featured"
      className="cinema-gradient"
    />
  );
}
