"use client";

import { useState } from "react";
import { Check, LoaderCircle, ShoppingBag, Zap } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCart } from "@/components/cart/CartProvider";
import { Button } from "@/components/ui/Button";
import { startCheckout } from "@/lib/start-checkout";
import type { Product } from "@/types/product";

interface ProductPurchaseProps {
  product: Product;
}

export function ProductPurchase({ product }: ProductPurchaseProps) {
  const { addItem } = useCart();
  const [cartState, setCartState] = useState<"idle" | "added">("idle");
  const [buyState, setBuyState] = useState<"idle" | "loading" | "error">("idle");
  const [buyError, setBuyError] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  const addToCart = () => {
    addItem(product, { open: true });
    setCartState("added");
    window.setTimeout(() => setCartState("idle"), 2000);
  };

  const buyNow = async () => {
    setBuyState("loading");
    setBuyError(null);

    const result = await startCheckout([
      { productId: product.id, quantity: 1 },
    ]);

    if (result.error || !result.url) {
      setBuyState("error");
      setBuyError(result.error ?? "Checkout failed.");
      return;
    }

    window.location.href = result.url;
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <Button
          type="button"
          variant="secondary"
          onClick={addToCart}
          className="w-full"
          aria-live="polite"
          disabled={buyState === "loading"}
        >
          {cartState === "added" ? (
            <>
              <Check size={16} aria-hidden />
              Added to cart
            </>
          ) : (
            <>
              <ShoppingBag size={16} aria-hidden />
              Add to cart
            </>
          )}
        </Button>
        <Button
          type="button"
          onClick={buyNow}
          className="w-full"
          aria-live="polite"
          disabled={buyState === "loading"}
        >
          {buyState === "loading" ? (
            <>
              <LoaderCircle size={16} className="animate-spin" aria-hidden />
              Redirecting…
            </>
          ) : (
            <>
              <Zap size={16} aria-hidden />
              Buy now
            </>
          )}
        </Button>
      </div>

      <AnimatePresence mode="wait">
        {buyError ? (
          <motion.p
            key="error"
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            className="text-xs leading-relaxed text-bronze-soft"
            role="alert"
          >
            {buyError}
          </motion.p>
        ) : cartState === "added" ? (
          <motion.p
            key="notice"
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            className="text-xs leading-relaxed text-bronze-soft"
            role="status"
          >
            {product.name} added to cart.
          </motion.p>
        ) : (
          <motion.p
            key="hint"
            initial={false}
            animate={{ opacity: 1 }}
            className="text-xs leading-relaxed text-muted"
          >
            {product.license === "Private"
              ? "Rotate the preview here. GLB, FBX, OBJ, and Blender source unlock only after you buy."
              : "Instant download. License included with every file set."}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
