"use client";

import dynamic from "next/dynamic";

const ProductViewer = dynamic(
  () =>
    import("@/components/three/ProductViewer").then((mod) => mod.ProductViewer),
  {
    ssr: false,
    loading: () => (
      <div
        className="relative flex h-full min-h-[280px] w-full items-center justify-center bg-surface"
        aria-busy="true"
      >
        <div className="skeleton absolute inset-0" />
        <span className="relative z-10 text-sm text-muted">Loading 3D model…</span>
      </div>
    ),
  },
);

interface ProductViewerMountProps {
  modelPath: string;
  className?: string;
}

export function ProductViewerMount({
  modelPath,
  className,
}: ProductViewerMountProps) {
  return <ProductViewer modelPath={modelPath} className={className} />;
}
