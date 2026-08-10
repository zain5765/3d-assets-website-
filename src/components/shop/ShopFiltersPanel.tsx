"use client";

import { categories } from "@/data/categories";
import {
  ENGINE_OPTIONS,
  FORMAT_OPTIONS,
  PRICE_PRESETS,
} from "@/data/shop";
import { PRICE_BOUNDS } from "@/data/products";
import type {
  ProductCategory,
  ProductEngine,
  ProductFormat,
  ShopFilters,
} from "@/types/product";
import { cn } from "@/lib/utils";

interface ShopFiltersPanelProps {
  filters: ShopFilters;
  onChange: (next: ShopFilters) => void;
  onReset: () => void;
  className?: string;
}

function toggleValue<T extends string>(list: T[], value: T) {
  return list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value];
}

function FilterGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-line py-6 first:pt-0 last:border-b-0">
      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
        {title}
      </p>
      <div className="mt-4 space-y-2.5">{children}</div>
    </div>
  );
}

function CheckRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-sm text-fog-soft transition-colors hover:text-fog">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="size-3.5 shrink-0 appearance-none border border-line-strong bg-surface checked:border-bronze checked:bg-bronze focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
      />
      <span>{label}</span>
    </label>
  );
}

export function ShopFiltersPanel({
  filters,
  onChange,
  onReset,
  className,
}: ShopFiltersPanelProps) {
  const activePriceId =
    PRICE_PRESETS.find((preset) => {
      const max = preset.max === Infinity ? PRICE_BOUNDS.max : preset.max;
      return preset.min === filters.minPrice && max === filters.maxPrice;
    })?.id ?? "custom";

  return (
    <aside className={cn("w-full", className)}>
      <div className="mb-2 flex items-center justify-between">
        <p className="font-display text-lg text-fog">Filters</p>
        <button
          type="button"
          onClick={onReset}
          className="text-xs text-muted transition-colors hover:text-bronze-soft"
        >
          Reset
        </button>
      </div>

      <FilterGroup title="Category">
        {categories.map((category) => (
          <CheckRow
            key={category.id}
            label={category.label}
            checked={filters.categories.includes(category.id)}
            onChange={() =>
              onChange({
                ...filters,
                categories: toggleValue<ProductCategory>(
                  filters.categories,
                  category.id,
                ),
              })
            }
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Engine">
        {ENGINE_OPTIONS.map((engine) => (
          <CheckRow
            key={engine.id}
            label={engine.label}
            checked={filters.engines.includes(engine.id)}
            onChange={() =>
              onChange({
                ...filters,
                engines: toggleValue<ProductEngine>(filters.engines, engine.id),
              })
            }
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Format">
        {FORMAT_OPTIONS.map((format) => (
          <CheckRow
            key={format.id}
            label={format.label}
            checked={filters.formats.includes(format.id)}
            onChange={() =>
              onChange({
                ...filters,
                formats: toggleValue<ProductFormat>(filters.formats, format.id),
              })
            }
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Price">
        <div className="space-y-2">
          {PRICE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() =>
                onChange({
                  ...filters,
                  minPrice: preset.min,
                  maxPrice:
                    preset.max === Infinity ? PRICE_BOUNDS.max : preset.max,
                })
              }
              className={cn(
                "block w-full px-3 py-2 text-left text-sm transition-colors",
                activePriceId === preset.id
                  ? "border border-line-strong bg-elevated text-fog"
                  : "border border-transparent text-fog-soft hover:text-fog",
              )}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <label className="text-xs text-muted">
            Min
            <input
              type="number"
              min={0}
              max={filters.maxPrice}
              value={filters.minPrice}
              onChange={(event) =>
                onChange({
                  ...filters,
                  minPrice: Math.max(0, Number(event.target.value) || 0),
                })
              }
              className="mt-1.5 w-full border border-line bg-surface px-3 py-2 text-sm text-fog outline-none focus:border-line-strong"
            />
          </label>
          <label className="text-xs text-muted">
            Max
            <input
              type="number"
              min={filters.minPrice}
              max={PRICE_BOUNDS.max}
              value={filters.maxPrice}
              onChange={(event) =>
                onChange({
                  ...filters,
                  maxPrice: Math.max(
                    filters.minPrice,
                    Number(event.target.value) || PRICE_BOUNDS.max,
                  ),
                })
              }
              className="mt-1.5 w-full border border-line bg-surface px-3 py-2 text-sm text-fog outline-none focus:border-line-strong"
            />
          </label>
        </div>
      </FilterGroup>
    </aside>
  );
}
