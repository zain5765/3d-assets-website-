import { PRICE_BOUNDS, products } from "@/data/products";
import type { Product, ProductSort, ShopFilters } from "@/types/product";

function sortProducts(list: Product[], sort: ProductSort) {
  const next = [...list];

  switch (sort) {
    case "price-asc":
      return next.sort((a, b) => a.price - b.price);
    case "price-desc":
      return next.sort((a, b) => b.price - a.price);
    case "name-asc":
      return next.sort((a, b) => a.name.localeCompare(b.name));
    case "newest":
      return next.sort(
        (a, b) => Number(b.isNew) - Number(a.isNew) || a.name.localeCompare(b.name),
      );
    case "featured":
    default:
      return next.sort(
        (a, b) =>
          Number(b.featured) - Number(a.featured) ||
          Number(b.bestSeller) - Number(a.bestSeller) ||
          a.name.localeCompare(b.name),
      );
  }
}

export function filterProducts(filters: ShopFilters) {
  const query = filters.query.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const matchesQuery =
      !query ||
      product.name.toLowerCase().includes(query) ||
      product.tagline.toLowerCase().includes(query) ||
      product.category.includes(query) ||
      product.engines.some((engine) => engine.toLowerCase().includes(query));

    const matchesCategory =
      filters.categories.length === 0 ||
      filters.categories.includes(product.category);

    const matchesEngine =
      filters.engines.length === 0 ||
      filters.engines.some((engine) => product.engines.includes(engine));

    const matchesFormat =
      filters.formats.length === 0 ||
      filters.formats.some((format) => product.formats.includes(format));

    const matchesPrice =
      product.price >= filters.minPrice && product.price <= filters.maxPrice;

    return (
      matchesQuery &&
      matchesCategory &&
      matchesEngine &&
      matchesFormat &&
      matchesPrice
    );
  });

  return sortProducts(filtered, filters.sort);
}

export function countActiveFilters(filters: ShopFilters) {
  let count = 0;
  if (filters.query.trim()) count += 1;
  count += filters.categories.length;
  count += filters.engines.length;
  count += filters.formats.length;
  if (filters.minPrice > PRICE_BOUNDS.min || filters.maxPrice < PRICE_BOUNDS.max) {
    count += 1;
  }
  return count;
}
