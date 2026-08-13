import { NextResponse } from "next/server";
import { verifyDemoPurchaseToken } from "@/lib/checkout";
import { getPurchaseDownloadName } from "@/lib/pack-files";
import { getPaidPolarPurchase } from "@/lib/polar";
import type { PurchaseLine } from "@/types/checkout";
import { getProductBySlug } from "@/data/products";
import { getStripe } from "@/lib/stripe";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const checkoutId =
    searchParams.get("checkout_id") ?? searchParams.get("checkoutId");
  const sessionId = searchParams.get("session_id");
  const demoToken = searchParams.get("demo");

  if (demoToken) {
    const lines = verifyDemoPurchaseToken(demoToken);
    if (!lines || lines.length === 0) {
      return NextResponse.json({ error: "Invalid or expired demo purchase." }, { status: 400 });
    }
    return NextResponse.json({
      mode: "demo",
      status: "paid",
      lines,
    });
  }

  if (checkoutId) {
    try {
      const purchase = await getPaidPolarPurchase(checkoutId);
      if (!purchase) {
        return NextResponse.json(
          { error: "Payment not completed." },
          { status: 402 },
        );
      }
      return NextResponse.json({
        mode: "polar",
        status: "paid",
        lines: purchase.lines,
      });
    } catch (error) {
      console.error("Polar session lookup failed", error);
      return NextResponse.json(
        { error: "Unable to verify purchase." },
        { status: 502 },
      );
    }
  }

  if (!sessionId) {
    return NextResponse.json({ error: "Missing session." }, { status: 400 });
  }

  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ error: "Payments are not configured." }, { status: 500 });
  }

  const session = await stripe.checkout.sessions.retrieve(sessionId, {
    expand: ["line_items.data.price.product"],
  });

  if (session.payment_status !== "paid") {
    return NextResponse.json({ error: "Payment not completed." }, { status: 402 });
  }

  const lines: PurchaseLine[] = [];
  const stripeLines = session.line_items?.data ?? [];

  for (const item of stripeLines) {
    const product = item.price?.product;
    const metadata =
      product && typeof product !== "string" && !product.deleted
        ? product.metadata
        : undefined;
    const slug = metadata?.slug;
    if (!slug) continue;
    const catalogProduct = getProductBySlug(slug);
    if (!catalogProduct) continue;

    lines.push({
      productId: catalogProduct.id,
      slug: catalogProduct.slug,
      name: catalogProduct.name,
      quantity: item.quantity ?? 1,
      unitAmount: catalogProduct.price,
      downloadName: getPurchaseDownloadName(catalogProduct),
    });
  }

  if (lines.length === 0 && session.metadata?.slugs) {
    const slugs = session.metadata.slugs.split(",");
    const quantities = (session.metadata.quantities ?? "")
      .split(",")
      .map((value) => Number.parseInt(value.trim(), 10));

    slugs.forEach((rawSlug, index) => {
      const catalogProduct = getProductBySlug(rawSlug.trim());
      if (!catalogProduct) return;
      const quantity = quantities[index];
      lines.push({
        productId: catalogProduct.id,
        slug: catalogProduct.slug,
        name: catalogProduct.name,
        quantity: Number.isFinite(quantity) && quantity > 0 ? quantity : 1,
        unitAmount: catalogProduct.price,
        downloadName: getPurchaseDownloadName(catalogProduct),
      });
    });
  }

  return NextResponse.json({
    mode: "stripe",
    status: session.payment_status,
    lines,
  });
}
