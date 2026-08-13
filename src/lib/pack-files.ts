import path from "path";
import type { Product, ProductFormat } from "@/types/product";

const PRIVATE_CATALOG_DIR = path.join(process.cwd(), "private", "catalog");

export function getPurchaseDownloadName(product: Product) {
  if (product.packFiles.length > 0) {
    return product.packFiles.map((file) => file.format).join(" · ");
  }
  return `${product.slug}.glb`;
}

export function getDownloadFilePath(product: Product) {
  const relative = product.modelPath.replace(/^\//, "");
  return path.join(process.cwd(), "public", relative);
}

export function getPackDownload(product: Product, format: string) {
  const requested = format.toUpperCase() as ProductFormat;
  const pack = product.packFiles.find((file) => file.format === requested);
  if (!pack) return null;

  const catalogRoot = path.resolve(PRIVATE_CATALOG_DIR);
  const filePath = path.resolve(catalogRoot, product.slug, pack.fileName);

  if (
    !filePath.startsWith(`${catalogRoot}${path.sep}`) &&
    filePath !== catalogRoot
  ) {
    return null;
  }

  return { ...pack, filePath };
}
