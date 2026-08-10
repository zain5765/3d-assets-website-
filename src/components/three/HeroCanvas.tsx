"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Center,
  ContactShadows,
  Environment,
  Float,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import type { Group } from "three";
import {
  DriftParticles,
  HeroOrbitSystem,
  OrbitingAccents,
  PulseLight,
} from "@/components/three/SceneAtmosphere";

const HERO_MODEL = "/models/helmet.glb";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return reduced;
}

function HeroModel({
  reducedMotion,
  interacting,
}: {
  reducedMotion: boolean;
  interacting: boolean;
}) {
  const root = useRef<Group>(null);
  const { scene } = useGLTF(HERO_MODEL);
  const clone = useMemo(() => scene.clone(true), [scene]);

  useFrame((state) => {
    if (!root.current || interacting) return;
    const t = state.clock.elapsedTime;

    if (reducedMotion) {
      root.current.rotation.y = 0.4;
      root.current.rotation.x = 0.08;
      root.current.position.y = 0;
      return;
    }

    root.current.rotation.y = t * 0.1;
    root.current.rotation.x = Math.sin(t * 0.35) * 0.04;
    root.current.position.y = Math.sin(t * 0.55) * 0.06;
  });

  return (
    <group ref={root} position={[0.5, 0.08, 0]}>
      <Float
        speed={reducedMotion || interacting ? 0 : 1.05}
        rotationIntensity={reducedMotion || interacting ? 0 : 0.12}
        floatIntensity={reducedMotion || interacting ? 0 : 0.22}
      >
        <Center>
          <primitive object={clone} scale={1.12} />
        </Center>
      </Float>
      <HeroOrbitSystem reducedMotion={reducedMotion} interacting={interacting} />
      {!reducedMotion ? (
        <OrbitingAccents
          reducedMotion={reducedMotion}
          interacting={interacting}
        />
      ) : null}
    </group>
  );
}

function HeroControls({
  onInteractChange,
}: {
  onInteractChange: (value: boolean) => void;
}) {
  return (
    <OrbitControls
      makeDefault
      enablePan={false}
      enableRotate
      enableZoom={false}
      enableDamping
      dampingFactor={0.08}
      rotateSpeed={0.8}
      autoRotate={false}
      onStart={() => onInteractChange(true)}
      onEnd={() => onInteractChange(false)}
    />
  );
}

function Scene() {
  const reducedMotion = usePrefersReducedMotion();
  const [interacting, setInteracting] = useState(false);

  return (
    <>
      <color attach="background" args={["#ddd8d0"]} />
      <fog attach="fog" args={["#ddd8d0", 8, 16]} />
      <ambientLight intensity={0.4} color="#a8b0be" />
      <directionalLight
        castShadow={!reducedMotion}
        position={[4.2, 5.2, 2.4]}
        intensity={1.15}
        color="#fff4ea"
        shadow-mapSize={[512, 512]}
      />
      <directionalLight position={[-3.8, 1.8, -1.5]} intensity={0.32} color="#8aa0bc" />
      <PulseLight reducedMotion={reducedMotion} position={[-2.2, 3.6, 3.2]} />
      <Suspense fallback={null}>
        <HeroModel reducedMotion={reducedMotion} interacting={interacting} />
        {!reducedMotion ? <DriftParticles reducedMotion={reducedMotion} count={64} /> : null}
        <Environment preset="apartment" frames={1} environmentIntensity={0.42} />
        <ContactShadows
          position={[0, -1.25, 0]}
          opacity={0.32}
          scale={11}
          blur={2.6}
          far={4}
          resolution={256}
          frames={1}
          color="#2a2520"
        />
        <HeroControls onInteractChange={setInteracting} />
      </Suspense>
    </>
  );
}

export function HeroCanvas() {
  return (
    <div className="absolute inset-0 cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [3.4, 1.45, 4.6], fov: 38 }}
        dpr={[1, 1.35]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          stencil: false,
        }}
        performance={{ min: 0.5 }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}

useGLTF.preload(HERO_MODEL);
