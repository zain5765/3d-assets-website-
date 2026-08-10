import type { Metadata } from "next";
import { Suspense } from "react";
import SuccessClient from "./SuccessClient";

export const metadata: Metadata = {
  title: "Purchase complete",
  robots: { index: false, follow: false },
};

export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-5 pb-24 pt-32 text-muted md:pt-36">
          Confirming your purchase…
        </div>
      }
    >
      <SuccessClient />
    </Suspense>
  );
}
