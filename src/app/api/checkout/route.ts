import { NextResponse } from "next/server";
import {
  createDemoPurchaseToken,
  resolveCheckoutLines,
} from "@/lib/checkout";
import type { CheckoutLineInput } from "@/types/checkout";
import { getSiteUrl, getStripe, isStripeConfigured } from "@/lib/stripe";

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

  const siteUrl = getSiteUrl();

  if (!isStripeConfigured()) {
    const token = createDemoPurchaseToken(lines);
    return NextResponse.json({
      mode: "demo",
      url: `${siteUrl}/checkout/success?demo=${encodeURIComponent(token)}`,
    });
  }

  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json(
      { error: "Stripe is not configured." },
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
