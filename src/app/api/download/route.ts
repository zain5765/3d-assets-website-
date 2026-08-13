import { createReadStream, existsSync, statSync } from "fs";
import { NextResponse } from "next/server";
import { Readable } from "stream";
import { verifyDemoPurchaseToken } from "@/lib/checkout";
import { getDownloadFilePath, getPackDownload } from "@/lib/pack-files";
import { getProductBySlug } from "@/data/products";
import { getPaidPolarPurchase } from "@/lib/polar";
import { getStripe } from "@/lib/stripe";

export const maxDuration = 300;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");
  const format = searchParams.get("format");
  const checkoutId =
    searchParams.get("checkout_id") ?? searchParams.get("checkoutId");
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
  } else if (checkoutId) {
    try {
      const purchase = await getPaidPolarPurchase(checkoutId);
      allowed = Boolean(purchase?.lines.some((line) => line.slug === slug));
    } catch (error) {
      console.error("Polar download lookup failed", error);
      return NextResponse.json(
        { error: "Unable to verify purchase." },
        { status: 502 },
      );
    }
  } else if (sessionId) {
    const stripe = getStripe();
    if (!stripe) {
      return NextResponse.json({ error: "Payments are not configured." }, { status: 500 });
    }
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    if (session.payment_status === "paid") {
      const slugs = session.metadata?.slugs?.split(",").map((value) => value.trim()) ?? [];
      allowed = slugs.includes(slug);
    }
  }

  if (!allowed) {
    return NextResponse.json(
      { error: "Download not authorized. Purchase this asset to unlock the source files." },
      { status: 403 },
    );
  }

  if (product.packFiles.length > 0) {
    const requested = format ?? product.packFiles[0]?.format;
    if (!requested) {
      return NextResponse.json({ error: "Missing format." }, { status: 400 });
    }

    const pack = getPackDownload(product, requested);
    if (!pack) {
      return NextResponse.json({ error: "Format not included in this purchase." }, { status: 400 });
    }

    if (!existsSync(pack.filePath)) {
      return NextResponse.json({ error: "Source file is not on this server." }, { status: 404 });
    }

    return streamFile(pack.filePath, pack.contentType, pack.fileName);
  }

  const filePath = getDownloadFilePath(product);
  if (!product.modelPath || !existsSync(filePath)) {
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

function streamFile(filePath: string, contentType: string, fileName: string) {
  const stats = statSync(filePath);
  const stream = createReadStream(filePath);
  const webStream = Readable.toWeb(stream) as unknown as ReadableStream;

  return new NextResponse(webStream, {
    headers: {
      "Content-Type": contentType,
      "Content-Length": String(stats.size),
      "Content-Disposition": `attachment; filename="${fileName}"`,
      "Cache-Control": "no-store",
    },
  });
}
