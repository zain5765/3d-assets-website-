"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/format";

export function CartDrawer() {
  const {
    items,
    itemCount,
    subtotal,
    isOpen,
    closeCart,
    removeItem,
    setQuantity,
    clearCart,
  } = useCart();
  const reduceMotion = useReducedMotion();
  const [checkoutState, setCheckoutState] = useState<"idle" | "loading" | "error">(
    "idle",
  );
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, closeCart]);

  const startCheckout = async () => {
    setCheckoutState("loading");
    setCheckoutError(null);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
          })),
        }),
      });

      const data = (await response.json()) as { error?: string; url?: string };

      if (!response.ok || !data.url) {
        setCheckoutState("error");
        setCheckoutError(data.error ?? "Checkout failed.");
        return;
      }

      window.location.href = data.url;
    } catch {
      setCheckoutState("error");
      setCheckoutError("Checkout failed. Please try again.");
    }
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <>
          <motion.button
            type="button"
            aria-label="Close cart"
            className="fixed inset-0 z-[60] bg-void/45"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            onClick={closeCart}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            initial={reduceMotion ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={reduceMotion ? undefined : { x: "100%" }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-md flex-col border-l border-line bg-canvas"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <div>
                <p className="font-display text-lg text-fog">Cart</p>
                <p className="text-xs text-muted">
                  {itemCount} item{itemCount === 1 ? "" : "s"}
                </p>
              </div>
              <button
                type="button"
                onClick={closeCart}
                className="inline-flex min-h-10 min-w-10 items-center justify-center text-fog-soft hover:text-fog"
                aria-label="Close cart"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag className="text-muted" size={28} strokeWidth={1.5} />
                  <p className="mt-4 text-sm text-fog-soft">Your cart is empty</p>
                  <Button
                    href="/shop"
                    variant="secondary"
                    className="mt-6"
                    onClick={closeCart}
                  >
                    Browse shop
                  </Button>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li
                      key={item.productId}
                      className="flex gap-4 border border-line bg-surface/40 p-3"
                    >
                      <div
                        className="size-16 shrink-0"
                        style={{
                          background: `radial-gradient(circle at 35% 30%, ${item.accent}, ${item.viewerTint} 55%, #2a2723)`,
                        }}
                        aria-hidden
                      />
                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={closeCart}
                          className="font-display text-base text-fog transition-colors hover:text-bronze-soft"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-1 text-sm tabular-nums text-fog-soft">
                          {formatPrice(item.price)}
                        </p>
                        <div className="mt-3 flex items-center justify-between gap-3">
                          <div className="inline-flex items-center border border-line">
                            <button
                              type="button"
                              className="px-2 py-1.5 text-fog-soft hover:text-fog"
                              aria-label={`Decrease ${item.name} quantity`}
                              onClick={() =>
                                setQuantity(item.productId, item.quantity - 1)
                              }
                            >
                              <Minus size={14} />
                            </button>
                            <span className="min-w-8 text-center text-sm tabular-nums text-fog">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              className="px-2 py-1.5 text-fog-soft hover:text-fog"
                              aria-label={`Increase ${item.name} quantity`}
                              onClick={() =>
                                setQuantity(item.productId, item.quantity + 1)
                              }
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          <button
                            type="button"
                            className="text-muted transition-colors hover:text-fog"
                            aria-label={`Remove ${item.name}`}
                            onClick={() => removeItem(item.productId)}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 ? (
              <div className="border-t border-line px-5 py-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted">Subtotal</span>
                  <span className="font-medium tabular-nums text-fog">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <Button
                  type="button"
                  className="mt-4 w-full"
                  onClick={startCheckout}
                  disabled={checkoutState === "loading"}
                >
                  {checkoutState === "loading" ? "Redirecting…" : "Checkout"}
                </Button>
                {checkoutError ? (
                  <p className="mt-3 text-center text-xs text-bronze-soft" role="alert">
                    {checkoutError}
                  </p>
                ) : (
                  <p className="mt-3 text-center text-xs text-muted">
                    Stripe when configured · demo checkout otherwise
                  </p>
                )}
                <button
                  type="button"
                  onClick={clearCart}
                  className="mt-3 w-full text-center text-xs text-muted transition-colors hover:text-fog"
                >
                  Clear cart
                </button>
              </div>
            ) : null}
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
