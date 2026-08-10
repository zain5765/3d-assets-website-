"use client";

import dynamic from "next/dynamic";

const ProductViewer = dynamic(
  () =>
    import("@/components/three/ProductViewer").then((mod) => mod.ProductViewer),
  {
    ssr: false,
    loading: () => (
      <div
        className="flex aspect-square w-full items-center justify-center border border-line bg-surface"
        aria-busy="true"
      >
        <div className="skeleton absolute inset-0" />
        <span className="relative z-10 text-sm text-muted">Loading preview…</span>
      </div>
    ),
  },
);

interface ProductViewerMountProps {
  accent: string;
  tint: string;
  className?: string;
}

export function ProductViewerMount({
  accent,
  tint,
  className,
}: ProductViewerMountProps) {
  return <ProductViewer accent={accent} tint={tint} className={className} />;
}
