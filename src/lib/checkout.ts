import { createHmac, timingSafeEqual } from "crypto";
import { getProductBySlug, products } from "@/data/products";
import { getPurchaseDownloadName } from "@/lib/pack-files";
import { isPolarConfigured } from "@/lib/polar";
import { isStripeConfigured } from "@/lib/stripe";
import type { Product } from "@/types/product";
import type { CheckoutLineInput, PurchaseLine } from "@/types/checkout";

export type { CheckoutLineInput, PurchaseLine };
export { getDownloadFilePath, getPackDownload, getPurchaseDownloadName } from "@/lib/pack-files";

function demoSecret() {
  return process.env.CHECKOUT_DEMO_SECRET ?? "";
}

function toPurchaseLine(product: Product, quantity: number): PurchaseLine {
  return {
    productId: product.id,
    slug: product.slug,
    name: product.name,
    quantity,
    unitAmount: product.price,
    downloadName: getPurchaseDownloadName(product),
  };
}

export function isDemoCheckoutAllowed() {
  if (!demoSecret()) return false;
  if (process.env.ALLOW_DEMO_CHECKOUT === "true") return true;
  if (process.env.VERCEL_ENV === "production") return false;
  if (
    process.env.NODE_ENV === "production" &&
    process.env.VERCEL_ENV !== "preview"
  ) {
    return false;
  }
  return !isPolarConfigured() && !isStripeConfigured();
}

export function resolveCheckoutLines(input: CheckoutLineInput[]): PurchaseLine[] {
  const lines: PurchaseLine[] = [];

  for (const item of input) {
    const product = products.find((entry) => entry.id === item.productId);
    if (!product) continue;
    const quantity = Math.min(Math.max(Math.floor(item.quantity), 1), 20);
    lines.push(toPurchaseLine(product, quantity));
  }

  return lines;
}

export function createDemoPurchaseToken(lines: PurchaseLine[]) {
  const secret = demoSecret();
  if (!secret) {
    throw new Error("CHECKOUT_DEMO_SECRET is not set.");
  }

  const payload = Buffer.from(
    JSON.stringify({
      lines: lines.map((line) => ({
        productId: line.productId,
        slug: line.slug,
        quantity: line.quantity,
      })),
      exp: Date.now() + 1000 * 60 * 60 * 24,
    }),
    "utf8",
  ).toString("base64url");

  const signature = createHmac("sha256", secret)
    .update(payload)
    .digest("base64url");

  return `${payload}.${signature}`;
}

export function verifyDemoPurchaseToken(token: string) {
  if (!isDemoCheckoutAllowed()) return null;

  const secret = demoSecret();
  if (!secret) return null;

  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;

  const expected = createHmac("sha256", secret)
    .update(payload)
    .digest("base64url");

  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;

  try {
    const data = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8"),
    ) as {
      lines: Array<{ productId: string; slug: string; quantity: number }>;
      exp: number;
    };

    if (!data.exp || data.exp < Date.now()) return null;
    if (!Array.isArray(data.lines) || data.lines.length === 0) return null;

    const lines = data.lines
      .map((line) => {
        const product = getProductBySlug(line.slug);
        if (!product) return null;
        return {
          productId: product.id,
          slug: product.slug,
          name: product.name,
          quantity: line.quantity,
          unitAmount: product.price,
          downloadName: getPurchaseDownloadName(product),
        } satisfies PurchaseLine;
      })
      .filter((line): line is PurchaseLine => Boolean(line));

    // Token was valid but no catalog products remain — treat as invalid
    return lines.length > 0 ? lines : null;
  } catch {
    return null;
  }
}
