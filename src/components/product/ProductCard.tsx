"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { Product } from "@/types/product";
import { formatPrice } from "@/lib/format";
import { easeOutExpo, staggerDelay } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  index?: number;
  showMeta?: boolean;
  className?: string;
}

export function ProductCard({
  product,
  index = 0,
  showMeta = true,
  className,
}: ProductCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: reduceMotion ? 0 : 0.48,
        delay: reduceMotion ? 0 : staggerDelay(index),
        ease: easeOutExpo,
      }}
      className={cn("group h-full", className)}
    >
      <Link
        href={`/product/${product.slug}`}
        className="surface-card hover-lift block h-full overflow-hidden hover:border-line-strong"
      >
        <div
          className={cn(
            "relative aspect-[4/3] overflow-hidden",
            product.previewPoster && "meshy-studio",
          )}
          style={
            product.previewPoster
              ? undefined
              : {
                  background: `radial-gradient(ellipse at 40% 30%, ${product.viewerTint}30 0%, transparent 55%), linear-gradient(160deg, #3a3631 0%, #2a2723 100%)`,
                }
          }
        >
          {product.previewPoster ? (
            <Image
              src={product.previewPoster}
              alt=""
              fill
              sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw"
              className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div
              className="absolute inset-[20%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              style={{
                background: `radial-gradient(circle at 32% 28%, ${product.accent}cc, ${product.viewerTint}88 42%, #1f1c19 78%)`,
                clipPath: "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)",
                filter: "saturate(0.85) brightness(0.9)",
              }}
              aria-hidden
            />
          )}

          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            {product.isNew ? (
              <span className="border border-white/15 bg-void/55 px-2 py-1 text-[10px] uppercase tracking-[0.16em] text-[#ebe6de]">
                New
              </span>
            ) : null}
            {product.bestSeller ? (
              <span className="border border-bronze/45 bg-void/55 px-2 py-1 text-[10px] uppercase tracking-[0.16em] text-bronze-soft">
                Best seller
              </span>
            ) : null}
          </div>

          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface to-transparent" aria-hidden />
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
              {product.category}
            </span>
            <ArrowUpRight
              size={16}
              className="text-fog-soft opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
              aria-hidden
            />
          </div>
        </div>

        <div className="border-t border-line px-4 py-4 sm:px-5 sm:py-5">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h3 className="font-display text-lg font-medium text-fog transition-colors duration-300 group-hover:text-bronze-soft">
                {product.name}
              </h3>
              <p className="mt-1.5 line-clamp-2 text-sm text-muted">
                {product.tagline}
              </p>
            </div>
            <p className="shrink-0 pt-0.5 text-sm font-medium tabular-nums text-fog-soft">
              {formatPrice(product.price)}
            </p>
          </div>

          {showMeta ? (
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line/70 pt-4 text-[11px] text-muted">
              <span>{product.polyCount}</span>
              <span aria-hidden className="text-line-strong">
                ·
              </span>
              <span>{product.formats.slice(0, 3).join(" / ")}</span>
              <span aria-hidden className="text-line-strong">
                ·
              </span>
              <span>{product.engines.slice(0, 2).join(", ")}</span>
            </div>
          ) : null}
        </div>
      </Link>
    </motion.article>
  );
}
