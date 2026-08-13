"use client";

import {
  Bounds,
  Center,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface ProductViewerProps {
  modelPath: string;
  className?: string;
  onReady?: () => void;
  onSnapshot?: (dataUrl: string) => void;
}

function LoadedModel({ modelPath }: { modelPath: string }) {
  const { scene } = useGLTF(modelPath, true);

  return (
    <Center>
      <primitive object={scene} />
    </Center>
  );
}

function CaptureReady({
  onReady,
  onSnapshot,
}: {
  onReady?: () => void;
  onSnapshot?: (dataUrl: string) => void;
}) {
  const gl = useThree((state) => state.gl);
  const frames = useRef(0);
  const done = useRef(false);

  useFrame(() => {
    if (done.current) return;
    frames.current += 1;
    if (frames.current < 3) return;
    done.current = true;
    onSnapshot?.(gl.domElement.toDataURL("image/png"));
    onReady?.();
  });

  return null;
}

function Scene({
  modelPath,
  reducedMotion,
  onReady,
  onSnapshot,
}: {
  modelPath: string;
  reducedMotion: boolean;
  onReady: () => void;
  onSnapshot?: (dataUrl: string) => void;
}) {
  const [interacting, setInteracting] = useState(false);

  return (
    <>
      <ambientLight intensity={0.62} />
      <hemisphereLight intensity={0.28} color="#d8d8de" groundColor="#2a2a2e" />
      <directionalLight position={[3.2, 4.2, 2]} intensity={1.15} color="#fff4ea" />
      <directionalLight position={[-2.4, 1.2, -2]} intensity={0.35} color="#8aa0bc" />
      <Suspense fallback={null}>
        <Bounds fit clip observe margin={1.2}>
          <LoadedModel modelPath={modelPath} />
          <CaptureReady onReady={onReady} onSnapshot={onSnapshot} />
        </Bounds>
        <OrbitControls
          makeDefault
          enablePan={false}
          enableRotate
          enableZoom
          enableDamping
          dampingFactor={0.08}
          rotateSpeed={0.85}
          zoomSpeed={0.9}
          minDistance={0.6}
          maxDistance={10}
          minPolarAngle={0.25}
          maxPolarAngle={Math.PI / 2 + 0.15}
          autoRotate={!reducedMotion && !interacting}
          autoRotateSpeed={0.45}
          onStart={() => setInteracting(true)}
          onEnd={() => setInteracting(false)}
        />
      </Suspense>
    </>
  );
}

export function ProductViewer({
  modelPath,
  className,
  onReady,
  onSnapshot,
}: ProductViewerProps) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useGLTF.preload(modelPath, true);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const handleReady = useCallback(() => {
    onReady?.();
  }, [onReady]);

  return (
    <div
      className={cn("absolute inset-0 touch-none", className)}
      role="img"
      aria-label="Interactive 3D product preview. Drag to rotate, scroll or pinch to zoom."
    >
      <Canvas
        camera={{ position: [1.6, 1.1, 2.1], fov: 32 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          alpha: true,
          stencil: false,
          preserveDrawingBuffer: true,
        }}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          display: "block",
          background: "transparent",
        }}
      >
        <Scene
          modelPath={modelPath}
          reducedMotion={reducedMotion}
          onReady={handleReady}
          onSnapshot={onSnapshot}
        />
      </Canvas>
    </div>
  );
}
