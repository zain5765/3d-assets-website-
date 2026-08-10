import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopClient } from "@/components/shop/ShopClient";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Browse and filter premium game-ready 3D models by category, engine, format, and price.",
  alternates: {
    canonical: "/shop",
  },
  openGraph: {
    title: "Shop · ATLAS",
    description:
      "Browse and filter premium game-ready 3D models by category, engine, format, and price.",
    url: "/shop",
  },
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-canvas px-6 pb-20 pt-32 md:px-8 md:pt-36">
          <div className="mx-auto max-w-7xl">
            <p className="text-muted">Loading shop…</p>
          </div>
        </div>
      }
    >
      <ShopClient />
    </Suspense>
  );
}
