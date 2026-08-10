"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import { SORT_OPTIONS } from "@/data/shop";
import type { ProductSort, ShopFilters } from "@/types/product";

interface ShopToolbarProps {
  filters: ShopFilters;
  resultCount: number;
  activeFilterCount: number;
  onChange: (next: ShopFilters) => void;
  onOpenFilters: () => void;
}

export function ShopToolbar({
  filters,
  resultCount,
  activeFilterCount,
  onChange,
  onOpenFilters,
}: ShopToolbarProps) {
  return (
    <div className="flex flex-col gap-4 border-b border-line pb-6 lg:flex-row lg:items-center lg:justify-between">
      <div className="relative w-full max-w-md">
        <Search
          size={16}
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
        />
        <input
          type="search"
          value={filters.query}
          onChange={(event) =>
            onChange({ ...filters, query: event.target.value })
          }
          placeholder="Search models, engines, categories…"
          className="w-full border border-line bg-surface py-3 pl-10 pr-4 text-sm text-fog outline-none transition-colors placeholder:text-muted focus:border-line-strong"
          aria-label="Search products"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onOpenFilters}
          className="inline-flex items-center gap-2 border border-line px-3.5 py-2.5 text-sm text-fog-soft transition-colors hover:border-line-strong hover:text-fog lg:hidden"
        >
          <SlidersHorizontal size={15} />
          Filters
          {activeFilterCount > 0 ? (
            <span className="text-bronze">{activeFilterCount}</span>
          ) : null}
        </button>

        <p className="text-sm text-muted">
          {resultCount} asset{resultCount === 1 ? "" : "s"}
        </p>

        <label className="flex items-center gap-2 text-sm text-muted">
          <span className="hidden sm:inline">Sort</span>
          <select
            value={filters.sort}
            onChange={(event) =>
              onChange({
                ...filters,
                sort: event.target.value as ProductSort,
              })
            }
            className="border border-line bg-surface px-3 py-2.5 text-sm text-fog outline-none focus:border-line-strong"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}
