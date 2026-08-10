"use client";

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import type { Product, ProductImage, ProductImageKind } from "@/types/product";

interface ProductImageTileProps {
  product: Product;
  image: ProductImage;
  className?: string;
  active?: boolean;
}

const kindStyles: Record<
  ProductImageKind,
  (accent: string, tint: string) => CSSProperties
> = {
  studio: (accent, tint) => ({
    background: `radial-gradient(ellipse at 40% 30%, ${accent}55 0%, transparent 50%), linear-gradient(160deg, #1a1e27 0%, #0c0e12 100%)`,
    ["--shape" as string]: `radial-gradient(circle at 35% 30%, ${accent}, ${tint} 50%, #12151b 78%)`,
  }),
  detail: (accent, tint) => ({
    background: `linear-gradient(135deg, ${tint}44 0%, #12151b 55%, #0c0e12 100%)`,
    ["--shape" as string]: `linear-gradient(145deg, ${accent}dd, ${tint} 60%, #1a1e27)`,
  }),
  wireframe: (accent) => ({
    background: `
      linear-gradient(to right, rgba(200,162,125,0.08) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(200,162,125,0.08) 1px, transparent 1px),
      linear-gradient(160deg, #141820, #0c0e12)`,
    backgroundSize: "24px 24px, 24px 24px, auto",
    ["--shape" as string]: `linear-gradient(180deg, ${accent}66, transparent)`,
  }),
  materials: (accent, tint) => ({
    background: `linear-gradient(160deg, #151820 0%, #0e1015 100%)`,
    ["--shape" as string]: `conic-gradient(from 210deg, ${accent}, ${tint}, #2a303c, ${accent})`,
  }),
};

export function ProductImageTile({
  product,
  image,
  className,
  active,
}: ProductImageTileProps) {
  const style = kindStyles[image.kind](product.accent, product.viewerTint);

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-surface",
        active && "ring-1 ring-bronze/60",
        className,
      )}
      style={style}
      aria-hidden
    >
      <div
        className={cn(
          "absolute transition-transform duration-500",
          image.kind === "wireframe"
            ? "inset-[22%] border border-bronze/35 bg-transparent"
            : image.kind === "materials"
              ? "inset-[18%] rounded-full opacity-90"
              : image.kind === "detail"
                ? "inset-[12%_8%_28%_35%] opacity-95"
                : "inset-[18%] opacity-95",
        )}
        style={{
          background: image.kind === "wireframe" ? "transparent" : "var(--shape)",
          clipPath:
            image.kind === "studio"
              ? "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)"
              : image.kind === "detail"
                ? "polygon(10% 20%, 90% 5%, 100% 80%, 20% 100%)"
                : undefined,
        }}
      />
      {image.kind === "materials" ? (
        <div className="absolute bottom-3 left-3 right-3 flex gap-1.5">
          {[product.accent, product.viewerTint, "#2a303c", "#c8a27d"].map(
            (color) => (
              <span
                key={color}
                className="h-2.5 flex-1 border border-white/10"
                style={{ background: color }}
              />
            ),
          )}
        </div>
      ) : null}
      <span className="absolute left-3 top-3 text-[10px] uppercase tracking-[0.18em] text-muted">
        {image.label}
      </span>
    </div>
  );
}
