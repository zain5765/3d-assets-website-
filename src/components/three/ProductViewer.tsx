"use client";

import {
  Center,
  ContactShadows,
  Float,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import type { Group } from "three";
import * as THREE from "three";
import {
  DriftParticles,
  IdleFloatModel,
  OrbitingAccents,
  OrbitRings,
  PulseLight,
} from "@/components/three/SceneAtmosphere";
import { cn } from "@/lib/utils";

interface ProductViewerProps {
  modelPath: string;
  className?: string;
}

function LoadedModel({
  modelPath,
  reducedMotion,
  interacting,
}: {
  modelPath: string;
  reducedMotion: boolean;
  interacting: boolean;
}) {
  const { scene } = useGLTF(modelPath, true);
  const clone = useMemo(() => scene.clone(true), [scene]);
  const entrance = useRef<Group>(null);
  const progress = useRef(0);

  useEffect(() => {
    progress.current = 0;
  }, [modelPath]);

  useFrame((_, delta) => {
    if (!entrance.current || reducedMotion) {
      if (entrance.current) entrance.current.scale.setScalar(1);
      return;
    }
    progress.current = Math.min(1, progress.current + delta * 1.4);
    const eased = 1 - Math.pow(1 - progress.current, 3);
    entrance.current.scale.setScalar(0.86 + eased * 0.14);
    entrance.current.rotation.y = (1 - eased) * 0.45;
  });

  return (
    <group ref={entrance}>
      <IdleFloatModel reducedMotion={reducedMotion} interacting={interacting}>
        <Float
          speed={reducedMotion || interacting ? 0 : 1.1}
          rotationIntensity={reducedMotion || interacting ? 0 : 0.1}
          floatIntensity={reducedMotion || interacting ? 0 : 0.18}
        >
          <Center>
            <primitive object={clone} />
          </Center>
          <OrbitRings
            reducedMotion={reducedMotion}
            interacting={interacting}
            radius={1.45}
          />
        </Float>
      </IdleFloatModel>
      {!reducedMotion ? (
        <OrbitingAccents
          reducedMotion={reducedMotion}
          interacting={interacting}
        />
      ) : null}
    </group>
  );
}

function FallbackMesh() {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!mesh.current) return;
    mesh.current.rotation.y += delta * 0.6;
    mesh.current.rotation.x += delta * 0.2;
  });

  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[0.9, 0]} />
      <meshStandardMaterial color="#2a303c" metalness={0.6} roughness={0.3} />
    </mesh>
  );
}

function InteractiveControls({
  reducedMotion,
  onInteractChange,
}: {
  reducedMotion: boolean;
  onInteractChange: (value: boolean) => void;
}) {
  const [interacting, setInteracting] = useState(false);

  return (
    <OrbitControls
      makeDefault
      enablePan
      enableRotate
      enableZoom
      enableDamping
      dampingFactor={0.08}
      rotateSpeed={0.85}
      panSpeed={0.9}
      zoomSpeed={0.85}
      minDistance={1.4}
      maxDistance={6}
      minPolarAngle={0.2}
      maxPolarAngle={Math.PI - 0.2}
      autoRotate={!reducedMotion && !interacting}
      autoRotateSpeed={0.45}
      onStart={() => {
        setInteracting(true);
        onInteractChange(true);
      }}
      onEnd={() => {
        setInteracting(false);
        onInteractChange(false);
      }}
    />
  );
}

function Scene({
  modelPath,
  reducedMotion,
}: {
  modelPath: string;
  reducedMotion: boolean;
}) {
  const [interacting, setInteracting] = useState(false);

  return (
    <>
      <color attach="background" args={["#e2ddd5"]} />
      <fog attach="fog" args={["#e2ddd5", 6.5, 14]} />
      <ambientLight intensity={0.58} />
      <directionalLight position={[3.2, 4.2, 2]} intensity={1.35} color="#fff4ea" />
      <directionalLight position={[-2.4, 1.2, -2]} intensity={0.45} color="#8aa0bc" />
      <hemisphereLight intensity={0.32} color="#ebe6de" groundColor="#2a2723" />
      <PulseLight reducedMotion={reducedMotion} position={[0.4, 3.6, 2]} />
      <Suspense fallback={<FallbackMesh />}>
        <LoadedModel
          modelPath={modelPath}
          reducedMotion={reducedMotion}
          interacting={interacting}
        />
        {!reducedMotion ? (
          <DriftParticles reducedMotion={reducedMotion} count={24} />
        ) : null}
        <ContactShadows
          position={[0, -1.15, 0]}
          opacity={0.28}
          scale={10}
          blur={2.4}
          far={4}
          resolution={128}
          frames={1}
          color="#2a2520"
        />
        <InteractiveControls
          reducedMotion={reducedMotion}
          onInteractChange={setInteracting}
        />
      </Suspense>
    </>
  );
}

export function ProductViewer({ modelPath, className }: ProductViewerProps) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return (
    <div
      className={cn(
        "touch-none cursor-grab active:cursor-grabbing",
        className,
      )}
      role="img"
      aria-label="Interactive 3D product preview. Click and drag to rotate, right-drag or two-finger drag to move, scroll to zoom."
    >
      <Canvas
        camera={{ position: [2.2, 1.4, 2.6], fov: 40 }}
        dpr={[1, 1.25]}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          stencil: false,
        }}
        performance={{ min: 0.5 }}
      >
        <Scene modelPath={modelPath} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}

// Only preload the heavy hero model globally; product pages preload their own path.
useGLTF.preload("/models/helmet.glb", true);
