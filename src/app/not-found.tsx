import Link from "next/link";
import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-canvas px-5 text-center sm:px-6">
      <p className="font-display text-6xl font-medium text-fog">404</p>
      <h1 className="mt-4 text-xl font-light text-fog-soft">Page not found</h1>
      <p className="mt-3 max-w-sm text-sm text-muted">
        That page or asset is unavailable. Return to the shop to continue browsing.
      </p>
      <Button href="/shop" className="mt-10">
        Back to shop
      </Button>
      <Link
        href="/"
        className="mt-5 text-sm text-muted transition-colors hover:text-fog"
      >
        Home
      </Link>
    </div>
  );
}
