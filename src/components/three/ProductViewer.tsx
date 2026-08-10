"use client";

import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, OrbitControls } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useState } from "react";
import * as THREE from "three";

interface ProductViewerProps {
  accent: string;
  tint: string;
  className?: string;
}

function PreviewMesh({ accent, tint }: { accent: string; tint: string }) {
  const materials = useMemo(
    () => ({
      base: new THREE.MeshStandardMaterial({
        color: "#2a303c",
        metalness: 0.72,
        roughness: 0.22,
      }),
      accent: new THREE.MeshStandardMaterial({
        color: accent,
        metalness: 0.52,
        roughness: 0.28,
      }),
      tint: new THREE.MeshStandardMaterial({
        color: tint,
        metalness: 0.32,
        roughness: 0.4,
      }),
    }),
    [accent, tint],
  );

  return (
    <group>
      <mesh castShadow material={materials.base}>
        <dodecahedronGeometry args={[1.05, 0]} />
      </mesh>
      <mesh castShadow material={materials.accent} position={[0, 0, 1.05]} scale={0.28}>
        <boxGeometry args={[1, 1, 1]} />
      </mesh>
      <mesh castShadow material={materials.tint} position={[0.85, 0.55, -0.35]} scale={0.35}>
        <sphereGeometry args={[1, 24, 24]} />
      </mesh>
      <mesh material={materials.accent} rotation={[Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
        <torusGeometry args={[1.45, 0.02, 10, 48]} />
      </mesh>
    </group>
  );
}

export function ProductViewer({ accent, tint, className }: ProductViewerProps) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return (
    <div className={className} role="img" aria-label="Interactive 3D product preview">
      <Canvas
        camera={{ position: [2.45, 1.45, 2.85], fov: 40 }}
        dpr={[1, 1.35]}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          stencil: false,
        }}
        performance={{ min: 0.5 }}
      >
        <color attach="background" args={["#13161c"]} />
        <fog attach="fog" args={["#13161c", 5.5, 13]} />
        <ambientLight intensity={0.28} />
        <directionalLight position={[3.2, 4.2, 2]} intensity={1.05} color="#f0e6da" />
        <directionalLight position={[-2.4, 1.2, -2]} intensity={0.3} color="#7a8aa0" />
        <spotLight
          position={[0, 4, 2]}
          intensity={0.35}
          angle={0.5}
          penumbra={0.8}
          color="#c8a27d"
        />
        <Suspense fallback={null}>
          <PreviewMesh accent={accent} tint={tint} />
          <Environment preset="warehouse" frames={1} environmentIntensity={0.35} />
          <ContactShadows
            position={[0, -1.2, 0]}
            opacity={0.45}
            scale={10}
            blur={2.4}
            far={4}
            resolution={256}
            frames={1}
            color="#000000"
          />
          <OrbitControls
            enablePan={false}
            minDistance={2.1}
            maxDistance={5}
            autoRotate={!reducedMotion}
            autoRotateSpeed={0.35}
            enableDamping
            dampingFactor={0.08}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
