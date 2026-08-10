"use client";

import dynamic from "next/dynamic";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { easeOutExpo } from "@/lib/motion";

const HeroCanvas = dynamic(
  () =>
    import("@/components/three/HeroCanvas").then((mod) => mod.HeroCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="absolute inset-0 bg-canvas" aria-hidden>
        <div className="skeleton absolute inset-0 opacity-40" />
      </div>
    ),
  },
);

// Kick off hero model download as soon as this module evaluates (before Canvas mounts).
if (typeof window !== "undefined") {
  void fetch("/models/helmet.glb", { priority: "high" } as RequestInit).catch(
    () => {},
  );
}

export function Hero() {
  const reduceMotion = useReducedMotion();

  const enter = (delay = 0) =>
    reduceMotion
      ? { initial: false as const, animate: { opacity: 1 }, transition: { duration: 0 } }
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.75, delay, ease: easeOutExpo },
        };

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-canvas" aria-labelledby="hero-brand">
      <HeroCanvas />

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-canvas via-canvas/82 to-transparent md:via-canvas/52 md:to-canvas/10"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas via-transparent to-canvas/45"
        aria-hidden
      />

      <div className="pointer-events-none relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-16 pt-28 sm:px-6 md:justify-center md:px-8 md:pb-28 md:pt-28">
        <div className="max-w-xl">
          <motion.p
            id="hero-brand"
            {...enter(0)}
            className="font-display text-5xl font-semibold tracking-[0.06em] text-fog sm:text-6xl md:text-7xl"
          >
            ATLAS
          </motion.p>

          <motion.h1
            {...enter(0.08)}
            className="mt-6 max-w-md text-balance text-xl font-light leading-snug text-fog-soft sm:text-2xl"
          >
            Game-ready 3D models with studio-grade polish.
          </motion.h1>

          <motion.p
            {...enter(0.16)}
            className="mt-5 max-w-md text-[15px] leading-relaxed text-muted"
          >
            Clean topology, production PBR maps, and engine-ready formats —
            built for teams who ship.
          </motion.p>

          <motion.div
            {...enter(0.24)}
            className="pointer-events-auto mt-9 flex flex-wrap items-center gap-3"
          >
            <Button href="/shop">
              Explore shop
              <ArrowRight size={16} aria-hidden />
            </Button>
            <Button href="/#featured" variant="ghost">
              Featured assets
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
