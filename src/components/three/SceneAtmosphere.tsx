"use client";

import { Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, type ReactNode } from "react";
import type { Group, Mesh, Points } from "three";
import * as THREE from "three";

const PARTICLE_COUNT = 72;

export function DriftParticles({
  reducedMotion,
  count = PARTICLE_COUNT,
  color = "#c8a27d",
}: {
  reducedMotion?: boolean;
  count?: number;
  color?: string;
}) {
  const points = useRef<Points>(null);
  const base = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 5.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 7 - 0.5;
      speeds[i] = 0.15 + Math.random() * 0.35;
    }
    return { positions, speeds };
  }, [count]);

  useFrame((state, delta) => {
    if (!points.current || reducedMotion) return;
    const t = state.clock.elapsedTime;
    points.current.rotation.y = t * 0.02;
    const attr = points.current.geometry.getAttribute("position");
    for (let i = 0; i < count; i += 1) {
      const y = attr.getY(i) + delta * base.speeds[i] * 0.25;
      attr.setY(i, y > 2.8 ? -2.8 : y);
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={points} frustumCulled>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[base.positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={0.02}
        sizeAttenuation
        transparent
        opacity={0.4}
        depthWrite={false}
      />
    </points>
  );
}

export function OrbitRings({
  reducedMotion,
  interacting,
  radius = 1.55,
}: {
  reducedMotion?: boolean;
  interacting?: boolean;
  radius?: number;
}) {
  const outer = useRef<Mesh>(null);
  const inner = useRef<Mesh>(null);

  const materials = useMemo(
    () => ({
      bronze: new THREE.MeshStandardMaterial({
        color: "#c8a27d",
        metalness: 0.7,
        roughness: 0.28,
        transparent: true,
        opacity: 0.7,
      }),
      steel: new THREE.MeshStandardMaterial({
        color: "#6b7382",
        metalness: 0.45,
        roughness: 0.4,
        transparent: true,
        opacity: 0.55,
      }),
    }),
    [],
  );

  useFrame((state) => {
    if (reducedMotion || interacting) return;
    const t = state.clock.elapsedTime;
    if (outer.current) {
      outer.current.rotation.z = t * 0.22;
      outer.current.rotation.x = Math.PI / 2.35 + Math.sin(t * 0.35) * 0.08;
    }
    if (inner.current) {
      inner.current.rotation.z = -t * 0.35;
      inner.current.rotation.y = Math.sin(t * 0.4) * 0.2;
      inner.current.rotation.x = Math.PI / 2.1;
    }
  });

  return (
    <group>
      <mesh ref={outer} material={materials.bronze}>
        <torusGeometry args={[radius, 0.012, 10, 72]} />
      </mesh>
      <mesh ref={inner} material={materials.steel} scale={0.78}>
        <torusGeometry args={[radius, 0.008, 10, 64]} />
      </mesh>
    </group>
  );
}

type HeroRingConfig = {
  radius: number;
  tube: number;
  color: string;
  opacity: number;
  metalness: number;
  roughness: number;
  speed: number;
  tiltX: number;
  tiltZ: number;
  segments?: number;
};

const HERO_RINGS: HeroRingConfig[] = [
  {
    radius: 1.85,
    tube: 0.01,
    color: "#c4956a",
    opacity: 0.78,
    metalness: 0.85,
    roughness: 0.22,
    speed: 0.18,
    tiltX: Math.PI / 2.15,
    tiltZ: 0.12,
  },
  {
    radius: 2.25,
    tube: 0.007,
    color: "#8a919d",
    opacity: 0.55,
    metalness: 0.55,
    roughness: 0.35,
    speed: -0.12,
    tiltX: Math.PI / 2.4,
    tiltZ: -0.35,
  },
  {
    radius: 2.75,
    tube: 0.014,
    color: "#b8895a",
    opacity: 0.62,
    metalness: 0.8,
    roughness: 0.25,
    speed: 0.09,
    tiltX: Math.PI / 2.05,
    tiltZ: 0.48,
    segments: 96,
  },
  {
    radius: 3.25,
    tube: 0.006,
    color: "#6b7382",
    opacity: 0.42,
    metalness: 0.4,
    roughness: 0.45,
    speed: -0.07,
    tiltX: Math.PI / 2.55,
    tiltZ: -0.2,
  },
  {
    radius: 3.85,
    tube: 0.011,
    color: "#d4ad88",
    opacity: 0.5,
    metalness: 0.75,
    roughness: 0.28,
    speed: 0.055,
    tiltX: Math.PI / 2.2,
    tiltZ: 0.75,
    segments: 128,
  },
  {
    radius: 4.45,
    tube: 0.005,
    color: "#9aa3b0",
    opacity: 0.28,
    metalness: 0.35,
    roughness: 0.5,
    speed: -0.04,
    tiltX: Math.PI / 2.7,
    tiltZ: -0.55,
  },
];

/** Large multi-axis orbital frame for the homepage hero. */
export function HeroOrbitSystem({
  reducedMotion,
  interacting,
}: {
  reducedMotion?: boolean;
  interacting?: boolean;
}) {
  const group = useRef<Group>(null);
  const rings = useRef<(Mesh | null)[]>([]);

  const materials = useMemo(
    () =>
      HERO_RINGS.map(
        (ring) =>
          new THREE.MeshStandardMaterial({
            color: ring.color,
            metalness: ring.metalness,
            roughness: ring.roughness,
            transparent: true,
            opacity: ring.opacity,
            envMapIntensity: 1.1,
          }),
      ),
    [],
  );

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;

    if (reducedMotion) {
      group.current.rotation.set(0.15, 0.35, 0);
      return;
    }

    const pace = interacting ? 0.25 : 1;
    group.current.rotation.y = t * 0.05 * pace;

    rings.current.forEach((mesh, index) => {
      if (!mesh) return;
      const config = HERO_RINGS[index];
      mesh.rotation.z = t * config.speed * pace;
      mesh.rotation.x = config.tiltX + Math.sin(t * 0.22 + index) * 0.04;
      mesh.rotation.y = Math.sin(t * 0.15 + index * 0.7) * 0.08;
    });
  });

  return (
    <group ref={group}>
      {HERO_RINGS.map((ring, index) => (
        <mesh
          key={`hero-ring-${ring.radius}`}
          ref={(node) => {
            rings.current[index] = node;
          }}
          material={materials[index]}
          rotation={[ring.tiltX, 0, ring.tiltZ]}
        >
          <torusGeometry
            args={[ring.radius, ring.tube, 12, ring.segments ?? 96]}
          />
        </mesh>
      ))}

      {/* Soft equatorial guide disc — reads as a pro 3D web frame */}
      <mesh rotation={[-Math.PI / 2.05, 0, 0.2]} position={[0, -0.05, 0]}>
        <ringGeometry args={[3.95, 4.05, 96]} />
        <meshBasicMaterial
          color="#c4956a"
          transparent
          opacity={0.14}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2.15, 0.15, -0.35]} position={[0, 0.1, 0]}>
        <ringGeometry args={[2.55, 2.62, 80]} />
        <meshBasicMaterial
          color="#8a919d"
          transparent
          opacity={0.12}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

export function OrbitingAccents({
  reducedMotion,
  interacting,
}: {
  reducedMotion?: boolean;
  interacting?: boolean;
}) {
  const group = useRef<Group>(null);

  const materials = useMemo(
    () => ({
      a: new THREE.MeshStandardMaterial({
        color: "#c8a27d",
        metalness: 0.65,
        roughness: 0.25,
      }),
      b: new THREE.MeshStandardMaterial({
        color: "#8a919d",
        metalness: 0.4,
        roughness: 0.35,
      }),
      c: new THREE.MeshStandardMaterial({
        color: "#2a303c",
        metalness: 0.75,
        roughness: 0.22,
      }),
    }),
    [],
  );

  useFrame((state) => {
    if (!group.current || reducedMotion || interacting) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.y = t * 0.28;
    group.current.children.forEach((child, index) => {
      child.position.y = Math.sin(t * 1.1 + index * 1.7) * 0.18;
      child.rotation.x = t * (0.4 + index * 0.15);
      child.rotation.z = t * (0.25 + index * 0.1);
    });
  });

  return (
    <group ref={group}>
      <Float speed={1.2} floatIntensity={0.2} rotationIntensity={0.15}>
        <mesh material={materials.a} position={[2.35, 0.45, 0.35]} scale={0.12}>
          <boxGeometry args={[1, 1, 1]} />
        </mesh>
      </Float>
      <mesh material={materials.b} position={[-2.2, -0.2, 0.55]} scale={0.14}>
        <octahedronGeometry args={[1, 0]} />
      </mesh>
      <mesh material={materials.c} position={[0.35, 1.55, -1.15]} scale={0.11}>
        <icosahedronGeometry args={[1, 0]} />
      </mesh>
      <mesh material={materials.a} position={[1.9, -0.85, -1.4]} scale={0.09}>
        <tetrahedronGeometry args={[1, 0]} />
      </mesh>
    </group>
  );
}

export function PulseLight({
  reducedMotion,
  position = [0, 3.4, 1.5] as [number, number, number],
}: {
  reducedMotion?: boolean;
  position?: [number, number, number];
}) {
  const light = useRef<THREE.SpotLight>(null);

  useFrame((state) => {
    if (!light.current || reducedMotion) return;
    const t = state.clock.elapsedTime;
    light.current.intensity = 0.35 + Math.sin(t * 1.4) * 0.12;
  });

  return (
    <spotLight
      ref={light}
      position={position}
      angle={0.55}
      penumbra={0.85}
      color="#c8a27d"
      intensity={0.4}
      distance={16}
    />
  );
}

export function IdleFloatModel({
  children,
  reducedMotion,
  interacting,
}: {
  children: ReactNode;
  reducedMotion?: boolean;
  interacting?: boolean;
}) {
  const root = useRef<Group>(null);

  useFrame((state) => {
    if (!root.current || reducedMotion || interacting) return;
    const t = state.clock.elapsedTime;
    root.current.position.y = Math.sin(t * 0.9) * 0.04;
    root.current.rotation.y = Math.sin(t * 0.25) * 0.04;
  });

  return <group ref={root}>{children}</group>;
}
