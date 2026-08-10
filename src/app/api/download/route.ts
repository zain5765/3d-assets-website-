import { createReadStream, existsSync, statSync } from "fs";
import { NextResponse } from "next/server";
import { Readable } from "stream";
import {
  getDownloadFilePath,
  verifyDemoPurchaseToken,
} from "@/lib/checkout";
import { getProductBySlug } from "@/data/products";
import { getStripe } from "@/lib/stripe";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");
  const sessionId = searchParams.get("session_id");
  const demoToken = searchParams.get("demo");

  if (!slug) {
    return NextResponse.json({ error: "Missing product." }, { status: 400 });
  }

  const product = getProductBySlug(slug);
  if (!product) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }

  let allowed = false;

  if (demoToken) {
    const lines = verifyDemoPurchaseToken(demoToken);
    allowed = Boolean(lines?.some((line) => line.slug === slug));
  } else if (sessionId) {
    const stripe = getStripe();
    if (!stripe) {
      return NextResponse.json({ error: "Stripe is not configured." }, { status: 500 });
    }
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    if (session.payment_status === "paid") {
      const slugs = session.metadata?.slugs?.split(",").map((value) => value.trim()) ?? [];
      allowed = slugs.includes(slug);
    }
  }

  if (!allowed) {
    return NextResponse.json({ error: "Download not authorized." }, { status: 403 });
  }

  const filePath = getDownloadFilePath(product);
  if (!existsSync(filePath)) {
    return NextResponse.json({ error: "File missing." }, { status: 404 });
  }

  const stats = statSync(filePath);
  const stream = createReadStream(filePath);
  const webStream = Readable.toWeb(stream) as unknown as ReadableStream;

  return new NextResponse(webStream, {
    headers: {
      "Content-Type": "model/gltf-binary",
      "Content-Length": String(stats.size),
      "Content-Disposition": `attachment; filename="${product.slug}.glb"`,
      "Cache-Control": "no-store",
    },
  });
}
