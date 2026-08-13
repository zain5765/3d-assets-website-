"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { Box, Lock } from "lucide-react";
import { ProductViewerMount } from "@/components/three/ProductViewerMount";
import { ProductImageTile } from "@/components/product/ProductImageTile";
import type { Product } from "@/types/product";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  product: Product;
}

type ActiveView = "3d" | string;

function LockedPreview({ product }: { product: Product }) {
  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center bg-surface px-6 text-center"
      role="img"
      aria-label={`${product.name} source files are private until purchase. GLB, FBX, OBJ, and Blender formats unlock after checkout.`}
    >
      <div
        className="absolute inset-0 opacity-80"
        style={{
          background: `radial-gradient(circle at 40% 35%, ${product.accent}55, ${product.viewerTint}40 45%, #2a2723 80%)`,
        }}
        aria-hidden
      />
      <Lock className="relative text-bronze" size={28} strokeWidth={1.5} />
      <p className="relative mt-4 font-display text-xl text-fog">Private source</p>
      <p className="relative mt-2 max-w-sm text-sm leading-relaxed text-muted">
        GLB, FBX, OBJ, and Blender files stay on the server. Buy to download —
        there is no public preview file.
      </p>
    </div>
  );
}

export function ProductGallery({ product }: ProductGalleryProps) {
  const previewLocked = !product.modelPath;
  const [active, setActive] = useState<ActiveView>("3d");
  const [viewerSnapshot, setViewerSnapshot] = useState<string | null>(null);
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

      <div className="relative overflow-hidden border border-line-strong bg-surface">
        <div className="relative aspect-[4/3] overflow-hidden md:aspect-square">
          {active === "3d" ? (
            previewLocked ? (
              <LockedPreview product={product} />
            ) : (
              <ProductViewerMount
                modelPath={product.modelPath}
                posterSrc={product.previewPoster}
                onSnapshot={setViewerSnapshot}
              />
            )
          ) : activeImage ? (
            <ProductImageTile
              product={product}
              image={activeImage}
              className="h-full w-full"
              active
            />
          ) : null}
        </div>

        <div className="pointer-events-none absolute left-3 top-3 z-20 flex items-center gap-2 border border-white/10 bg-black/45 px-2.5 py-1.5 text-[10px] uppercase tracking-[0.18em] text-white/80 sm:left-4 sm:top-4">
          {active === "3d" ? (
            previewLocked ? (
              <>
                <Lock size={12} className="text-bronze" aria-hidden />
                Locked
              </>
            ) : (
              <>
                <Box size={12} className="text-bronze" aria-hidden />
                3D preview
              </>
            )
          ) : (
            activeImage?.label
          )}
        </div>

        {active === "3d" && !previewLocked ? (
          <p className="pointer-events-none absolute bottom-3 right-3 z-20 hidden text-[10px] uppercase tracking-[0.18em] text-white/40 sm:bottom-4 sm:right-4 md:block">
            Drag to rotate · Scroll to zoom
          </p>
        ) : null}
      </div>

      {product.images.length > 0 ? (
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
            aria-label={previewLocked ? "Locked 3D view" : "Interactive 3D view"}
          >
          {viewerSnapshot || product.previewPoster ? (
            <div className="meshy-studio absolute inset-0">
              {viewerSnapshot ? (
                // eslint-disable-next-line @next/next/no-img-element -- live canvas snapshot
                <img
                  src={viewerSnapshot}
                  alt=""
                  className="absolute inset-0 h-full w-full object-contain"
                />
              ) : (
                <Image
                  src={product.previewPoster!}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-contain"
                />
              )}
            </div>
          ) : (
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(circle at 40% 35%, ${product.accent}88, ${product.viewerTint}55 45%, #2a2723 80%)`,
              }}
              aria-hidden
            />
          )}
            <span className="absolute inset-x-0 bottom-1 text-center text-[9px] uppercase tracking-[0.14em] text-fog-soft">
              {previewLocked ? "Lock" : "3D"}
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
      ) : null}
    </div>
  );
}
