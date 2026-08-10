import type { ReactNode } from "react";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CartProvider } from "@/components/cart/CartProvider";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      <div className="relative min-h-screen overflow-x-hidden bg-canvas">
        <div className="noise-veil pointer-events-none absolute inset-0 z-50" aria-hidden />
        <SiteHeader />
        <main id="main-content" className="page-shell outline-none" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <CartDrawer />
      </div>
    </CartProvider>
  );
}
