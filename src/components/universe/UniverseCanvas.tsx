"use client";

import { Float, MeshDistortMaterial, Sparkles, Stars } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

type StageRef = React.RefObject<HTMLDivElement | null>;

function OrbitalRing({
  radius,
  tube,
  color,
  rotation,
  speed,
}: {
  radius: number;
  tube: number;
  color: string;
  rotation: [number, number, number];
  speed: number;
}) {
  const ring = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (ring.current) ring.current.rotation.z += delta * speed;
  });

  return (
    <mesh ref={ring} rotation={rotation}>
      <torusGeometry args={[radius, tube, 12, 180]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.42}
        metalness={0.72}
        roughness={0.28}
        transparent
        opacity={0.72}
      />
    </mesh>
  );
}

function UniverseScene({
  stageRef,
  compact,
}: {
  stageRef: StageRef;
  compact: boolean;
}) {
  const universe = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const progress = Number(stageRef.current?.dataset.progress ?? 0);
    if (universe.current) {
      universe.current.rotation.y += delta * 0.075;
      universe.current.rotation.x = THREE.MathUtils.damp(
        universe.current.rotation.x,
        progress * 0.52 + Math.sin(state.clock.elapsedTime * 0.22) * 0.035,
        2.8,
        delta,
      );
      const targetScale = 1 + progress * 0.13;
      const nextScale = THREE.MathUtils.damp(
        universe.current.scale.x,
        targetScale,
        2.5,
        delta,
      );
      universe.current.scale.setScalar(nextScale);
    }
    if (core.current) {
      core.current.rotation.z += delta * (0.12 + progress * 0.16);
    }
  });

  return (
    <>
      <ambientLight intensity={0.62} />
      <pointLight position={[3.5, 2.5, 4]} intensity={34} color="#8db8ff" />
      <pointLight position={[-4, -2, -3]} intensity={24} color="#d9b66f" />
      <pointLight position={[0, 4, -2]} intensity={12} color="#315fae" />

      <group ref={universe}>
        <Float speed={1.25} rotationIntensity={0.12} floatIntensity={0.32}>
          <mesh ref={core}>
            <icosahedronGeometry args={[1.16, 5]} />
            <MeshDistortMaterial
              color="#477fd4"
              emissive="#123b80"
              emissiveIntensity={0.82}
              metalness={0.58}
              roughness={0.19}
              distort={0.34}
              speed={1.35}
            />
          </mesh>

          <mesh scale={1.045}>
            <sphereGeometry args={[1.17, 64, 64]} />
            <meshPhysicalMaterial
              color="#b9d4ff"
              roughness={0.08}
              metalness={0.08}
              transmission={0.28}
              thickness={0.65}
              transparent
              opacity={0.16}
              clearcoat={1}
              clearcoatRoughness={0.08}
            />
          </mesh>

          <mesh rotation={[0.9, 0.2, -0.35]}>
            <torusGeometry args={[1.52, 0.009, 12, 180]} />
            <meshStandardMaterial
              color="#d9b66f"
              emissive="#94713b"
              emissiveIntensity={0.6}
              transparent
              opacity={0.72}
            />
          </mesh>
        </Float>

        <OrbitalRing
          radius={1.78}
          tube={0.008}
          color="#79aaff"
          rotation={[1.08, 0.24, 0.48]}
          speed={0.12}
        />
        <OrbitalRing
          radius={2.02}
          tube={0.006}
          color="#d9b66f"
          rotation={[0.42, 1.05, -0.62]}
          speed={-0.085}
        />
      </group>

      <Sparkles
        count={compact ? 38 : 90}
        scale={[6.2, 6.2, 6.2]}
        size={compact ? 1.15 : 1.7}
        speed={0.22}
        opacity={0.55}
        color="#a9c8ff"
      />
      <Stars
        radius={8}
        depth={5}
        count={compact ? 220 : 520}
        factor={1.8}
        saturation={0.15}
        fade
        speed={0.25}
      />
    </>
  );
}

export function UniverseCanvas() {
  const container = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    stageRef.current = container.current?.parentElement ?? null;

    const media = window.matchMedia("(max-width: 640px), (pointer: coarse)");
    const update = () => setCompact(media.matches);
    update();
    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, []);

  return (
    <div ref={container} className="universe-canvas">
      <Canvas
        camera={{ position: [0, 0, 6.4], fov: 34 }}
        dpr={compact ? [1, 1.2] : [1, 1.7]}
        gl={{
          alpha: true,
          antialias: !compact,
          powerPreference: "high-performance",
        }}
        performance={{ min: 0.55 }}
        fallback={<div className="orb-fallback" />}
      >
        <UniverseScene stageRef={stageRef} compact={compact} />
      </Canvas>
    </div>
  );
}
