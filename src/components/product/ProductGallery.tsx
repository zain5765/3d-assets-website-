"use client";

import { useId, useState } from "react";
import { Box } from "lucide-react";
import { ProductViewerMount } from "@/components/three/ProductViewerMount";
import { ProductImageTile } from "@/components/product/ProductImageTile";
import type { Product } from "@/types/product";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  product: Product;
}

type ActiveView = "3d" | string;

export function ProductGallery({ product }: ProductGalleryProps) {
  const [active, setActive] = useState<ActiveView>("3d");
  const labelId = useId();
  const activeImage =
    active === "3d"
      ? null
      : product.images.find((image) => image.id === active) ?? product.images[0];

  return (
    <div className="space-y-3" aria-labelledby={labelId}>
      <p id={labelId} className="sr-only">
        Product media gallery for {product.name}
      </p>

      <div className="relative overflow-hidden border border-line bg-surface">
        <div className="aspect-[4/3] md:aspect-square">
          {active === "3d" ? (
            <ProductViewerMount
              accent={product.accent}
              tint={product.viewerTint}
              className="relative h-full w-full"
            />
          ) : activeImage ? (
            <ProductImageTile
              product={product}
              image={activeImage}
              className="h-full w-full"
              active
            />
          ) : null}
        </div>

        <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2 border border-line bg-void/75 px-2.5 py-1.5 text-[10px] uppercase tracking-[0.18em] text-fog-soft sm:left-4 sm:top-4">
          {active === "3d" ? (
            <>
              <Box size={12} className="text-bronze" aria-hidden />
              3D preview
            </>
          ) : (
            activeImage?.label
          )}
        </div>

        {active === "3d" ? (
          <p className="pointer-events-none absolute bottom-3 right-3 hidden text-[10px] uppercase tracking-[0.18em] text-muted sm:bottom-4 sm:right-4 md:block">
            Drag to orbit
          </p>
        ) : null}
      </div>

      <div
        className="grid grid-cols-5 gap-2"
        role="tablist"
        aria-label="Product views"
      >
        <button
          type="button"
          role="tab"
          aria-selected={active === "3d"}
          onClick={() => setActive("3d")}
          className={cn(
            "relative aspect-square overflow-hidden border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze",
            active === "3d"
              ? "border-bronze/70"
              : "border-line hover:border-line-strong",
          )}
          aria-label="Interactive 3D view"
        >
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(circle at 40% 35%, ${product.accent}88, ${product.viewerTint}55 45%, #12151b 80%)`,
            }}
            aria-hidden
          />
          <span className="absolute inset-x-0 bottom-1 text-center text-[9px] uppercase tracking-[0.14em] text-fog-soft">
            3D
          </span>
        </button>

        {product.images.map((image) => (
          <button
            key={image.id}
            type="button"
            role="tab"
            aria-selected={active === image.id}
            onClick={() => setActive(image.id)}
            className={cn(
              "overflow-hidden border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze",
              active === image.id
                ? "border-bronze/70"
                : "border-line hover:border-line-strong",
            )}
            aria-label={`${image.label} view`}
          >
            <ProductImageTile
              product={product}
              image={image}
              className="aspect-square"
              active={active === image.id}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
