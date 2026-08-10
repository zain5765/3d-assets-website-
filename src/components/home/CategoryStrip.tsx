"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Category } from "@/data/categories";

interface CategoryStripProps {
  categories: Category[];
}

export function CategoryStrip({ categories }: CategoryStripProps) {
  return (
    <section
      id="categories"
      className="scroll-mt-24 border-y border-line bg-elevated px-5 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Categories"
          title="Find the right kit for your scene."
          description="Browse by production role — characters, worlds, props, and combat-ready gear."
        />

        <div className="mt-14 space-y-3">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <Link
                href={`/shop?category=${category.id}`}
                className="group surface-card flex flex-col gap-3 px-6 py-6 transition-[border-color,background] duration-300 hover:border-line-strong hover:bg-elevated md:flex-row md:items-center md:justify-between md:gap-10 md:px-8"
              >
                <span className="font-display text-2xl font-medium tracking-[-0.02em] text-fog transition-colors duration-300 group-hover:text-bronze-soft sm:text-[1.75rem]">
                  {category.label}
                </span>
                <span className="flex max-w-md items-start gap-4 md:items-center">
                  <span className="text-sm leading-relaxed text-muted">
                    {category.description}
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="mt-0.5 shrink-0 text-muted opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 group-hover:text-bronze"
                  />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
