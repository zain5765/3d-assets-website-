import { Polar } from "@polar-sh/sdk";
import { getProductBySlug } from "@/data/products";
import { getPurchaseDownloadName } from "@/lib/pack-files";
import { getSiteUrl } from "@/lib/site";
import type { PurchaseLine } from "@/types/checkout";

const CHECKOUT_PRODUCT_META = "atlas_checkout";

export function isPolarConfigured() {
  return Boolean(process.env.POLAR_ACCESS_TOKEN);
}

export function getPolar() {
  const accessToken = process.env.POLAR_ACCESS_TOKEN;
  if (!accessToken) return null;

  return new Polar({
    accessToken,
    server: process.env.POLAR_SERVER === "sandbox" ? "sandbox" : "production",
  });
}

function customerIpAddress(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip") ?? undefined;
}

async function resolveCheckoutProductId(polar: Polar) {
  const configured = process.env.POLAR_PRODUCT_ID?.trim();
  if (configured) return configured;

  const listed = await polar.products.list({
    isArchived: false,
    isRecurring: false,
    limit: 100,
  });
  const items = listed.result.items;
  const tagged = items.find(
    (product) =>
      product.metadata[CHECKOUT_PRODUCT_META] === true ||
      product.metadata[CHECKOUT_PRODUCT_META] === "true",
  );
  if (tagged) return tagged.id;
  if (items[0]) return items[0].id;

  const created = await polar.products.create({
    name: "ATLAS 3D Asset",
    description: "Game-ready 3D asset from ATLAS",
    recurringInterval: null,
    visibility: "private",
    metadata: { [CHECKOUT_PRODUCT_META]: true },
    prices: [
      {
        amountType: "fixed",
        priceAmount: 100,
        priceCurrency: "usd",
      },
    ],
  });

  return created.id;
}

export function purchaseLinesFromMetadata(
  metadata: Record<string, unknown> | null | undefined,
): PurchaseLine[] {
  if (!metadata) return [];

  const slugs = String(metadata.slugs ?? "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
  const quantities = String(metadata.quantities ?? "")
    .split(",")
    .map((value) => Number.parseInt(value.trim(), 10));

  const lines: PurchaseLine[] = [];
  slugs.forEach((slug, index) => {
    const product = getProductBySlug(slug);
    if (!product) return;
    const quantity = quantities[index];
    lines.push({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      quantity: Number.isFinite(quantity) && quantity > 0 ? quantity : 1,
      unitAmount: product.price,
      downloadName: getPurchaseDownloadName(product),
    });
  });

  return lines;
}

export function isPaidPolarCheckout(status: string) {
  return status === "succeeded" || status === "confirmed";
}

export async function getPaidPolarPurchase(checkoutId: string) {
  const polar = getPolar();
  if (!polar) return null;

  const checkout = await polar.checkouts.get({ id: checkoutId });
  if (!isPaidPolarCheckout(checkout.status)) return null;

  const lines = purchaseLinesFromMetadata(checkout.metadata);
  return lines.length > 0 ? { checkout, lines } : null;
}

export async function createPolarCheckout(
  request: Request,
  lines: PurchaseLine[],
) {
  const polar = getPolar();
  if (!polar) {
    throw new Error("Polar is not configured.");
  }

  const productId = await resolveCheckoutProductId(polar);
  const siteUrl = getSiteUrl(request);
  const amount = lines.reduce(
    (sum, line) => sum + line.unitAmount * line.quantity * 100,
    0,
  );

  const checkout = await polar.checkouts.create({
    products: [productId],
    prices: {
      [productId]: [
        {
          amountType: "fixed",
          priceAmount: amount,
          priceCurrency: "usd",
        },
      ],
    },
    successUrl: `${siteUrl}/checkout/success?checkout_id={CHECKOUT_ID}`,
    returnUrl: `${siteUrl}/checkout/cancel`,
    customerIpAddress: customerIpAddress(request),
    metadata: {
      slugs: lines.map((line) => line.slug).join(","),
      productIds: lines.map((line) => line.productId).join(","),
      quantities: lines.map((line) => String(line.quantity)).join(","),
    },
  });

  const checkoutUrl = new URL(checkout.url);
  checkoutUrl.searchParams.set("theme", "dark");
  return { url: checkoutUrl.toString(), checkoutId: checkout.id };
}
