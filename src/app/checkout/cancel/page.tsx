import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Checkout canceled",
  robots: { index: false, follow: false },
};

export default function CheckoutCancelPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 pb-24 pt-32 sm:px-6 md:px-8 md:pt-36">
      <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-bronze">
        Checkout
      </p>
      <h1 className="mt-4 font-display text-4xl font-medium text-fog">
        Payment canceled
      </h1>
      <p className="mt-4 text-base leading-relaxed text-muted">
        No charge was made. Your cart is still available if you want to try again.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/shop">Back to shop</Button>
        <Button href="/" variant="ghost">
          Home
        </Button>
      </div>
    </div>
  );
}
