"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/shop", label: "Shop" },
  { href: "/#featured", label: "Featured" },
  { href: "/#categories", label: "Categories" },
  { href: "/#best-sellers", label: "Best sellers" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuId = useId();
  const reduceMotion = useReducedMotion();
  const { itemCount, openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background,border-color,backdrop-filter] duration-300",
        scrolled
          ? "border-b border-line/90 bg-surface/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6 md:px-8 md:py-5">
        <Link
          href="/"
          className="font-display text-xl font-semibold tracking-[0.08em] text-fog transition-colors hover:text-bronze-soft"
          aria-label="ATLAS home"
        >
          ATLAS
        </Link>

        <nav className="hidden items-center gap-8 md:flex lg:gap-10" aria-label="Primary">
          {links.map((link) => {
            const active =
              link.href === "/shop"
                ? pathname.startsWith("/shop") || pathname.startsWith("/product")
                : pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-1 text-[13px] tracking-[0.04em] transition-colors duration-300",
                  active ? "text-fog" : "text-muted hover:text-fog",
                )}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
                {active ? (
                  <span className="absolute inset-x-0 -bottom-1 h-px bg-bronze/70" aria-hidden />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={openCart}
            className="relative inline-flex min-h-11 min-w-11 items-center justify-center text-fog transition-colors hover:text-bronze-soft"
            aria-label={`Open cart${itemCount ? `, ${itemCount} items` : ""}`}
          >
            <ShoppingBag size={20} strokeWidth={1.6} aria-hidden />
            {itemCount > 0 ? (
              <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center bg-bronze px-1 text-[10px] font-medium text-surface">
                {itemCount > 99 ? "99+" : itemCount}
              </span>
            ) : null}
          </button>

          <div className="hidden md:block">
            <Button href="/shop" variant="secondary" className="min-h-10 px-4 py-2.5 text-[13px]">
              Browse models
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center text-fog md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id={menuId}
            initial={reduceMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="border-t border-line bg-surface px-5 py-6 md:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="py-3 text-base text-fog-soft transition-colors hover:text-fog"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Button href="/shop" variant="secondary" className="mt-3 w-full">
                Browse models
              </Button>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
