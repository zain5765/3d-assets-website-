"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Product } from "@/types/product";
import { cn } from "@/lib/utils";

interface ProductSectionProps {
  id?: string;
  eyebrow: string;
  title: string;
  description: string;
  products: Product[];
  href?: string;
  linkLabel?: string;
  className?: string;
  columns?: "3" | "4";
}

export function ProductSection({
  id,
  eyebrow,
  title,
  description,
  products,
  href = "/shop",
  linkLabel = "View shop",
  className,
  columns = "4",
}: ProductSectionProps) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-24 px-5 py-20 sm:px-6 md:px-8 md:py-28", className)}
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            description={description}
          />
          <Link
            href={href}
            className="inline-flex items-center gap-2 text-sm text-fog-soft transition-colors duration-300 hover:text-bronze-soft"
          >
            {linkLabel}
            <ArrowRight size={15} />
          </Link>
        </div>

        <div
          className={cn(
            "mt-14 grid gap-6 sm:grid-cols-2",
            columns === "4" ? "lg:grid-cols-4" : "lg:grid-cols-3",
          )}
        >
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
