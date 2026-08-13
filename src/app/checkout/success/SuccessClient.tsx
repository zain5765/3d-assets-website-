"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Check, Download, LoaderCircle } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { Button } from "@/components/ui/Button";
import { getProductBySlug } from "@/data/products";
import { formatPrice } from "@/lib/format";
import type { PurchaseLine } from "@/types/checkout";

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams();
  const checkoutId =
    searchParams.get("checkout_id") ?? searchParams.get("checkoutId");
  const sessionId = searchParams.get("session_id");
  const demoToken = searchParams.get("demo");
  const { clearCart, closeCart } = useCart();

  const [lines, setLines] = useState<PurchaseLine[]>([]);
  const [mode, setMode] = useState<"polar" | "stripe" | "demo" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    closeCart();
  }, [closeCart]);

  useEffect(() => {
    async function load() {
      if (!checkoutId && !sessionId && !demoToken) {
        setError("No purchase session found.");
        setLoading(false);
        return;
      }

      const query = checkoutId
        ? `checkout_id=${encodeURIComponent(checkoutId)}`
        : sessionId
          ? `session_id=${encodeURIComponent(sessionId)}`
          : `demo=${encodeURIComponent(demoToken ?? "")}`;

      try {
        const response = await fetch(`/api/checkout/session?${query}`);
        const data = (await response.json()) as {
          error?: string;
          mode?: "polar" | "stripe" | "demo";
          lines?: PurchaseLine[];
        };

        if (!response.ok) {
          setError(data.error ?? "Unable to verify purchase.");
          setLoading(false);
          return;
        }

        setLines(data.lines ?? []);
        setMode(data.mode ?? null);
        clearCart();
      } catch {
        setError("Unable to verify purchase.");
      } finally {
        setLoading(false);
      }
    }

    void load();
  }, [checkoutId, sessionId, demoToken, clearCart]);

  const downloadHref = (slug: string, format?: string) => {
    const params = new URLSearchParams();
    params.set("slug", slug);
    if (format) params.set("format", format);
    if (checkoutId) params.set("checkout_id", checkoutId);
    else if (sessionId) params.set("session_id", sessionId);
    else if (demoToken) params.set("demo", demoToken);
    return `/api/download?${params.toString()}`;
  };

  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-32 sm:px-6 md:px-8 md:pt-36">
      {loading ? (
        <div className="flex items-center gap-3 text-muted">
          <LoaderCircle className="animate-spin" size={18} />
          Confirming your purchase…
        </div>
      ) : error ? (
        <div>
          <h1 className="font-display text-4xl text-fog">Checkout incomplete</h1>
          <p className="mt-4 text-muted">{error}</p>
          <Button href="/shop" className="mt-8">
            Return to shop
          </Button>
        </div>
      ) : (
        <div>
          <div className="inline-flex items-center gap-2 border border-bronze/40 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-bronze-soft">
            <Check size={14} aria-hidden />
            Payment confirmed
          </div>
          <h1 className="mt-5 font-display text-4xl font-medium text-fog sm:text-5xl">
            Your assets are ready.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
            Download your licensed files below.
            {mode === "demo"
              ? " This was a demo checkout — add Polar keys to accept real payments."
              : null}
          </p>

          <ul className="mt-10 space-y-3">
            {lines.map((line) => {
              const product = getProductBySlug(line.slug);
              const packFiles = product?.packFiles ?? [];

              return (
                <li
                  key={line.productId}
                  className="flex flex-col gap-4 border border-line bg-surface/40 px-5 py-4"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="font-display text-lg text-fog">{line.name}</p>
                      <p className="mt-1 text-sm text-muted">
                        Qty {line.quantity} · {formatPrice(line.unitAmount)} ·{" "}
                        {line.downloadName}
                      </p>
                    </div>
                    {packFiles.length === 0 ? (
                      <a
                        href={downloadHref(line.slug)}
                        className="inline-flex min-h-11 items-center justify-center gap-2 bg-bronze px-5 text-sm font-medium text-void transition-colors hover:bg-bronze-soft"
                      >
                        <Download size={16} aria-hidden />
                        Download
                      </a>
                    ) : null}
                  </div>
                  {packFiles.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {packFiles.map((file) => (
                        <a
                          key={file.format}
                          href={downloadHref(line.slug, file.format)}
                          className="inline-flex min-h-11 items-center justify-center gap-2 border border-line bg-surface px-4 text-sm font-medium text-fog transition-colors hover:border-bronze/50 hover:text-bronze-soft"
                        >
                          <Download size={15} aria-hidden />
                          {file.format}
                        </a>
                      ))}
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/shop">Continue shopping</Button>
            <Button href="/" variant="ghost">
              Home
            </Button>
          </div>
        </div>
      )}

      <Link href="/shop" className="sr-only">
        Shop
      </Link>
    </div>
  );
}
