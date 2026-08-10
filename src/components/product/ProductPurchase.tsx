"use client";

import { useState } from "react";
import { Check, ShoppingBag, Zap } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCart } from "@/components/cart/CartProvider";
import { Button } from "@/components/ui/Button";
import type { Product } from "@/types/product";

interface ProductPurchaseProps {
  product: Product;
}

export function ProductPurchase({ product }: ProductPurchaseProps) {
  const { addItem } = useCart();
  const [cartState, setCartState] = useState<"idle" | "added">("idle");
  const [buyState, setBuyState] = useState<"idle" | "started">("idle");
  const reduceMotion = useReducedMotion();

  const addToCart = () => {
    addItem(product, { open: true });
    setCartState("added");
    window.setTimeout(() => setCartState("idle"), 2000);
  };

  const buyNow = () => {
    addItem(product, { open: true });
    setBuyState("started");
    window.setTimeout(() => setBuyState("idle"), 2000);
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
        <Button type="button" onClick={buyNow} className="w-full" aria-live="polite">
          {buyState === "started" ? (
            <>
              <Check size={16} aria-hidden />
              In cart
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
        {cartState === "added" || buyState === "started" ? (
          <motion.p
            key="notice"
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            className="text-xs leading-relaxed text-bronze-soft"
            role="status"
          >
            {buyState === "started"
              ? `${product.name} added — review your cart to continue.`
              : `${product.name} added to cart.`}
          </motion.p>
        ) : (
          <motion.p
            key="hint"
            initial={false}
            animate={{ opacity: 1 }}
            className="text-xs leading-relaxed text-muted"
          >
            Instant download. License included with every file set.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
