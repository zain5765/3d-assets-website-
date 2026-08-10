"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import type { Group, Mesh, Points } from "three";
import * as THREE from "three";

const PARTICLE_COUNT = 64;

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

function HeroParticles({ reducedMotion }: { reducedMotion: boolean }) {
  const points = useRef<Points>(null);

  const positions = useMemo(() => {
    const data = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i += 1) {
      data[i * 3] = (Math.random() - 0.5) * 8;
      data[i * 3 + 1] = (Math.random() - 0.5) * 5;
      data[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
    }
    return data;
  }, []);

  useFrame((state) => {
    if (!points.current || reducedMotion) return;
    const t = state.clock.elapsedTime;
    points.current.rotation.y = t * 0.015;
    points.current.rotation.x = Math.sin(t * 0.06) * 0.03;
  });

  return (
    <points ref={points} frustumCulled>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#c8a27d"
        size={0.022}
        sizeAttenuation
        transparent
        opacity={0.38}
        depthWrite={false}
      />
    </points>
  );
}

function HeroModel({ reducedMotion }: { reducedMotion: boolean }) {
  const root = useRef<Group>(null);
  const ring = useRef<Mesh>(null);
  const target = useRef({ x: 0, y: 0 });

  const materials = useMemo(
    () => ({
      body: new THREE.MeshStandardMaterial({
        color: "#2a303c",
        metalness: 0.75,
        roughness: 0.2,
      }),
      accent: new THREE.MeshStandardMaterial({
        color: "#c8a27d",
        metalness: 0.58,
        roughness: 0.26,
      }),
      soft: new THREE.MeshStandardMaterial({
        color: "#6b7382",
        metalness: 0.38,
        roughness: 0.4,
      }),
    }),
    [],
  );

  useFrame((state, delta) => {
    if (!root.current) return;
    const t = state.clock.elapsedTime;

    if (reducedMotion) {
      root.current.rotation.y = 0.35;
      root.current.rotation.x = 0.08;
      root.current.position.y = 0;
      return;
    }

    target.current.x = THREE.MathUtils.damp(
      target.current.x,
      state.pointer.y * 0.16,
      3,
      delta,
    );
    target.current.y = THREE.MathUtils.damp(
      target.current.y,
      state.pointer.x * 0.3,
      3,
      delta,
    );

    root.current.rotation.x = target.current.x;
    root.current.rotation.y = t * 0.1 + target.current.y;
    root.current.position.y = Math.sin(t * 0.45) * 0.06;

    if (ring.current) {
      ring.current.rotation.z = t * 0.18;
      ring.current.rotation.x =
        Math.PI / 2.45 + Math.sin(t * 0.25) * 0.04 + target.current.x * 0.15;
    }
  });

  return (
    <group ref={root} position={[0.45, 0.05, 0]}>
      <Float
        speed={reducedMotion ? 0 : 0.85}
        rotationIntensity={reducedMotion ? 0 : 0.1}
        floatIntensity={reducedMotion ? 0 : 0.18}
      >
        <mesh castShadow material={materials.body} position={[0, 0.1, 0]}>
          <icosahedronGeometry args={[1.05, 0]} />
        </mesh>
        <mesh castShadow material={materials.accent} position={[0.95, 0.5, 0.3]}>
          <boxGeometry args={[0.46, 0.46, 0.46]} />
        </mesh>
        <mesh castShadow material={materials.soft} position={[-0.9, -0.26, 0.38]}>
          <octahedronGeometry args={[0.36, 0]} />
        </mesh>
        <mesh ref={ring} material={materials.accent} position={[0, -0.06, 0]}>
          <torusGeometry args={[1.52, 0.024, 10, 48]} />
        </mesh>
      </Float>
    </group>
  );
}

function Scene() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <>
      <color attach="background" args={["#0c0e12"]} />
      <fog attach="fog" args={["#0c0e12", 7.5, 15]} />
      <ambientLight intensity={0.18} color="#a8b0be" />
      <directionalLight
        castShadow={!reducedMotion}
        position={[4.2, 5.2, 2.4]}
        intensity={1}
        color="#f3e7d8"
        shadow-mapSize={[512, 512]}
      />
      <directionalLight position={[-3.8, 1.8, -1.5]} intensity={0.26} color="#6d7f9a" />
      <spotLight
        position={[-2.5, 3.5, 4]}
        intensity={0.45}
        angle={0.55}
        penumbra={0.7}
        color="#c8a27d"
        distance={18}
      />
      <Suspense fallback={null}>
        <HeroModel reducedMotion={reducedMotion} />
        {!reducedMotion ? <HeroParticles reducedMotion={reducedMotion} /> : null}
        <Environment preset="night" frames={1} environmentIntensity={0.3} />
        <ContactShadows
          position={[0, -1.35, 0]}
          opacity={0.4}
          scale={11}
          blur={2.4}
          far={4}
          resolution={256}
          color="#000000"
          frames={1}
        />
      </Suspense>
    </>
  );
}

export function HeroCanvas() {
  return (
    <div className="absolute inset-0" aria-hidden>
      <Canvas
        camera={{ position: [2.85, 1.3, 3.65], fov: 40 }}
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
