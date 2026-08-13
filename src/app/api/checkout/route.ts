import { NextResponse } from "next/server";
import {
  createDemoPurchaseToken,
  isDemoCheckoutAllowed,
  resolveCheckoutLines,
} from "@/lib/checkout";
import { createPolarCheckout, isPolarConfigured } from "@/lib/polar";
import { getSiteUrl } from "@/lib/site";
import { getStripe, isStripeConfigured } from "@/lib/stripe";
import type { CheckoutLineInput } from "@/types/checkout";

export async function POST(request: Request) {
  let body: { items?: CheckoutLineInput[] };

  try {
    body = (await request.json()) as { items?: CheckoutLineInput[] };
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const lines = resolveCheckoutLines(body.items ?? []);
  if (lines.length === 0) {
    return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });
  }

  const siteUrl = getSiteUrl(request);

  if (isPolarConfigured()) {
    try {
      const checkout = await createPolarCheckout(request, lines);
      return NextResponse.json({
        mode: "polar",
        url: checkout.url,
        checkoutId: checkout.checkoutId,
      });
    } catch (error) {
      console.error("Polar checkout failed", error);
      return NextResponse.json(
        { error: "Unable to start Polar checkout." },
        { status: 502 },
      );
    }
  }

  if (!isStripeConfigured()) {
    if (!isDemoCheckoutAllowed()) {
      return NextResponse.json(
        {
          error:
            "Payments are not configured. Add POLAR_ACCESS_TOKEN, or set CHECKOUT_DEMO_SECRET for local demo checkout.",
        },
        { status: 503 },
      );
    }

    const token = createDemoPurchaseToken(lines);
    return NextResponse.json({
      mode: "demo",
      url: `${siteUrl}/checkout/success?demo=${encodeURIComponent(token)}`,
    });
  }

  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json(
      { error: "Payments are not configured." },
      { status: 500 },
    );
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    success_url: `${siteUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${siteUrl}/checkout/cancel`,
    line_items: lines.map((line) => ({
      quantity: line.quantity,
      price_data: {
        currency: "usd",
        unit_amount: line.unitAmount * 100,
        product_data: {
          name: line.name,
          metadata: {
            productId: line.productId,
            slug: line.slug,
          },
        },
      },
    })),
    metadata: {
      productIds: lines.map((line) => line.productId).join(","),
      slugs: lines.map((line) => line.slug).join(","),
      quantities: lines.map((line) => String(line.quantity)).join(","),
    },
  });

  if (!session.url) {
    return NextResponse.json(
      { error: "Unable to create checkout session." },
      { status: 500 },
    );
  }

  return NextResponse.json({
    mode: "stripe",
    url: session.url,
    sessionId: session.id,
  });
}
