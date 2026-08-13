"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface ProductViewerMountProps {
  modelPath: string;
  posterSrc?: string;
  className?: string;
  onSnapshot?: (dataUrl: string) => void;
}

const ProductViewer = dynamic(
  () =>
    import("@/components/three/ProductViewer").then((mod) => mod.ProductViewer),
  { ssr: false, loading: () => null },
);

export function ProductViewerMount({
  modelPath,
  posterSrc,
  className,
  onSnapshot,
}: ProductViewerMountProps) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(false);
    void fetch(modelPath, { priority: "high" } as RequestInit).catch(() => {});
  }, [modelPath]);

  return (
    <div className={cn("meshy-studio absolute inset-0 overflow-hidden", className)}>
      <div className="noise-veil absolute inset-0 z-[2] opacity-[0.12]" aria-hidden />
      {posterSrc && !ready ? (
        <Image
          src={posterSrc}
          alt=""
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
          priority
        />
      ) : null}
      <ProductViewer
        modelPath={modelPath}
        onReady={() => setReady(true)}
        onSnapshot={onSnapshot}
      />
    </div>
  );
}
