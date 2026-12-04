"use client";

import { Float, Line, MeshDistortMaterial, Sparkles, Stars } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import * as THREE from "three";

type StageRef = RefObject<HTMLElement | null>;

function Ring({
  radius,
  tube,
  color,
  rotation = [0, 0, 0],
  speed = 0.12,
}: {
  radius: number;
  tube: number;
  color: string;
  rotation?: [number, number, number];
  speed?: number;
}) {
  const ring = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ring.current) ring.current.rotation.z += delta * speed;
  });
  return (
    <mesh ref={ring} rotation={rotation}>
      <torusGeometry args={[radius, tube, 12, 160]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.55} metalness={0.72} roughness={0.25} />
    </mesh>
  );
}

function SeedCore() {
  const core = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (core.current) core.current.rotation.y += delta * 0.18;
  });
  return (
    <Float speed={1.1} rotationIntensity={0.1} floatIntensity={0.2}>
      <mesh ref={core}>
        <icosahedronGeometry args={[0.62, 5]} />
        <MeshDistortMaterial color="#477fd4" emissive="#123b80" emissiveIntensity={0.9} metalness={0.58} roughness={0.18} distort={0.3} speed={1.2} />
      </mesh>
      <mesh scale={0.665}>
        <sphereGeometry args={[0.95, 48, 48]} />
        <meshPhysicalMaterial color="#b9d4ff" roughness={0.08} metalness={0.08} transmission={0.35} thickness={0.55} transparent opacity={0.16} clearcoat={1} />
      </mesh>
    </Float>
  );
}

function WebsiteEnvironment() {
  return (
    <group>
      <mesh position={[0, 0, -0.08]}>
        <boxGeometry args={[2.75, 1.78, 0.13]} />
        <meshStandardMaterial color="#142844" metalness={0.72} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.05, 0.005]}>
        <planeGeometry args={[2.53, 1.36]} />
        <meshBasicMaterial color="#10284a" />
      </mesh>
      <mesh position={[0, 0.73, 0.02]}>
        <boxGeometry args={[2.72, 0.16, 0.12]} />
        <meshStandardMaterial color="#243d60" metalness={0.45} roughness={0.3} />
      </mesh>
      {[-0.98, -0.78, -0.58].map((x, index) => (
        <mesh key={x} position={[x, 0.73, 0.095]}>
          <sphereGeometry args={[0.035, 16, 16]} />
          <meshBasicMaterial color={index === 0 ? "#d9b66f" : "#8db8ff"} />
        </mesh>
      ))}
      <mesh position={[-0.62, 0.28, 0.08]}>
        <boxGeometry args={[0.82, 0.12, 0.03]} />
        <meshBasicMaterial color="#9fc4ff" />
      </mesh>
      <mesh position={[-0.62, 0.08, 0.08]}>
        <boxGeometry args={[0.92, 0.055, 0.03]} />
        <meshBasicMaterial color="#5679a9" />
      </mesh>
      <mesh position={[-0.62, -0.09, 0.08]}>
        <boxGeometry args={[0.7, 0.055, 0.03]} />
        <meshBasicMaterial color="#5679a9" />
      </mesh>
      <mesh position={[0.68, -0.12, 0.1]}>
        <boxGeometry args={[0.74, 0.82, 0.045]} />
        <meshStandardMaterial color="#244875" emissive="#173a68" emissiveIntensity={0.5} />
      </mesh>
      <Ring radius={1.78} tube={0.009} color="#79aaff" rotation={[0.8, 0.5, 0.3]} />
    </group>
  );
}

function SearchEnvironment() {
  return (
    <group>
      <mesh position={[-0.38, 0.18, 0]}>
        <torusGeometry args={[0.76, 0.085, 20, 64]} />
        <meshStandardMaterial color="#8db8ff" metalness={0.76} roughness={0.2} emissive="#2d68c4" emissiveIntensity={0.55} />
      </mesh>
      <mesh position={[0.25, -0.45, 0]} rotation={[0, 0, -0.72]}>
        <cylinderGeometry args={[0.07, 0.09, 0.86, 24]} />
        <meshStandardMaterial color="#d9b66f" metalness={0.78} roughness={0.22} />
      </mesh>
      {[0.42, 0.72, 1.02].map((x, index) => (
        <mesh key={x} position={[x, -0.65 + index * 0.12, -0.2]}>
          <boxGeometry args={[0.17, 0.5 + index * 0.3, 0.16]} />
          <meshStandardMaterial color={index === 2 ? "#d9b66f" : "#477fd4"} emissive={index === 2 ? "#80602f" : "#1c4a91"} emissiveIntensity={0.65} metalness={0.55} roughness={0.25} />
        </mesh>
      ))}
      <Ring radius={1.72} tube={0.008} color="#d9b66f" rotation={[1.1, 0.4, 0.2]} speed={-0.1} />
    </group>
  );
}

function CampaignEnvironment() {
  return (
    <group>
      <mesh position={[0, 0, -0.05]}>
        <boxGeometry args={[1.65, 1.95, 0.16]} />
        <meshStandardMaterial color="#183252" metalness={0.62} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.12, 0.06]}>
        <planeGeometry args={[1.42, 1.68]} />
        <meshBasicMaterial color="#11243f" />
      </mesh>
      <mesh position={[0, 0.52, 0.1]}>
        <boxGeometry args={[0.85, 0.12, 0.02]} />
        <meshBasicMaterial color="#d9b66f" />
      </mesh>
      <mesh position={[0, 0.25, 0.1]}>
        <boxGeometry args={[1.05, 0.09, 0.02]} />
        <meshBasicMaterial color="#8db8ff" />
      </mesh>
      {[
        [-1.45, 0.68, 0],
        [1.45, 0.18, 0.12],
        [0.95, -0.95, -0.1],
      ].map((position, index) => (
        <mesh key={index} position={position as [number, number, number]}>
          <sphereGeometry args={[0.19, 24, 24]} />
          <meshStandardMaterial color={index === 1 ? "#d9b66f" : "#6398ec"} emissive={index === 1 ? "#8a6832" : "#255ba8"} emissiveIntensity={0.8} metalness={0.5} roughness={0.22} />
        </mesh>
      ))}
      <Ring radius={1.92} tube={0.009} color="#8db8ff" rotation={[0.8, 0.25, 0.45]} />
      <Ring radius={1.54} tube={0.007} color="#d9b66f" rotation={[1.1, 0.9, -0.3]} speed={-0.11} />
    </group>
  );
}

function AppEnvironment() {
  return (
    <group>
      <mesh>
        <boxGeometry args={[1.22, 2.18, 0.2]} />
        <meshStandardMaterial color="#b4c9e9" metalness={0.9} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0, 0.112]}>
        <planeGeometry args={[1.04, 1.92]} />
        <meshBasicMaterial color="#102542" />
      </mesh>
      <mesh position={[0, 0.7, 0.125]}>
        <boxGeometry args={[0.36, 0.045, 0.012]} />
        <meshBasicMaterial color="#839fc5" />
      </mesh>
      {[
        [-0.25, 0.27],
        [0.25, 0.27],
        [-0.25, -0.18],
        [0.25, -0.18],
      ].map(([x, y], index) => (
        <mesh key={index} position={[x, y, 0.14]}>
          <boxGeometry args={[0.29, 0.29, 0.025]} />
          <meshStandardMaterial color={index === 1 ? "#d9b66f" : "#477fd4"} emissive={index === 1 ? "#8a6832" : "#1b4b91"} emissiveIntensity={0.65} />
        </mesh>
      ))}
      <mesh position={[0, -0.67, 0.13]}>
        <boxGeometry args={[0.5, 0.06, 0.02]} />
        <meshBasicMaterial color="#8db8ff" />
      </mesh>
      <Ring radius={1.62} tube={0.008} color="#79aaff" rotation={[0.9, 0.2, 0.5]} />
    </group>
  );
}

function StrategyEnvironment() {
  const nodes: [number, number, number][] = [
    [0, 0, 0.1],
    [-1.15, 0.68, 0],
    [1.1, 0.72, -0.1],
    [-1.22, -0.72, -0.1],
    [1.2, -0.62, 0],
    [0, 1.28, -0.2],
    [0, -1.28, -0.15],
  ];
  return (
    <group>
      {nodes.map((position, index) => (
        <mesh key={index} position={position}>
          <sphereGeometry args={[index === 0 ? 0.28 : 0.14, 24, 24]} />
          <meshStandardMaterial color={index === 0 ? "#d9b66f" : "#72a6f5"} emissive={index === 0 ? "#8a6832" : "#255ba8"} emissiveIntensity={0.85} metalness={0.48} roughness={0.2} />
        </mesh>
      ))}
      {nodes.slice(1).map((node, index) => (
        <Line key={index} points={[nodes[0], node]} color={index % 2 === 0 ? "#8db8ff" : "#d9b66f"} transparent opacity={0.72} lineWidth={1.2} />
      ))}
      <Ring radius={1.82} tube={0.008} color="#8db8ff" rotation={[0.5, 0.85, 0.15]} />
    </group>
  );
}

function UniverseScene({
  stageRef,
  compact,
}: {
  stageRef: StageRef;
  compact: boolean;
}) {
  const websiteRef = useRef<THREE.Group>(null);
  const searchRef = useRef<THREE.Group>(null);
  const campaignRef = useRef<THREE.Group>(null);
  const appRef = useRef<THREE.Group>(null);
  const strategyRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const activeScene = Math.min(4, Math.max(0, Number(stageRef.current?.dataset.scene ?? 0)));
    const environments = [
      websiteRef.current,
      searchRef.current,
      campaignRef.current,
      appRef.current,
      strategyRef.current,
    ];

    environments.forEach((group, index) => {
      if (!group) return;
      const target = index === activeScene ? 1 : 0.001;
      const scale = THREE.MathUtils.damp(group.scale.x, target, 3.8, delta);
      group.scale.setScalar(scale);
      group.rotation.y += delta * (index === activeScene ? 0.09 : 0.015);
      group.rotation.x = THREE.MathUtils.damp(
        group.rotation.x,
        index === activeScene ? Math.sin(state.clock.elapsedTime * 0.24) * 0.045 : 0,
        2.2,
        delta,
      );
    });
  });

  return (
    <>
      <ambientLight intensity={0.58} />
      <pointLight position={[3.5, 2.5, 4]} intensity={32} color="#8db8ff" />
      <pointLight position={[-4, -2, -3]} intensity={24} color="#d9b66f" />
      <pointLight position={[0, 4, -2]} intensity={12} color="#315fae" />

      <group ref={websiteRef} scale={0.001}>
        <WebsiteEnvironment />
        <SeedCore />
      </group>
      <group ref={searchRef} scale={0.001}>
        <SearchEnvironment />
        <SeedCore />
      </group>
      <group ref={campaignRef} scale={0.001}>
        <CampaignEnvironment />
        <SeedCore />
      </group>
      <group ref={appRef} scale={0.001}>
        <AppEnvironment />
        <SeedCore />
      </group>
      <group ref={strategyRef} scale={0.001}>
        <StrategyEnvironment />
        <SeedCore />
      </group>

      <Sparkles count={compact ? 28 : 74} scale={[6.2, 5.8, 5.5]} size={compact ? 1 : 1.6} speed={0.2} opacity={0.5} color="#a9c8ff" />
      <Stars radius={8} depth={5} count={compact ? 130 : 360} factor={1.6} saturation={0.14} fade speed={0.2} />
    </>
  );
}

export function UniverseCanvas() {
  const container = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement | null>(null);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    stageRef.current = container.current?.closest<HTMLElement>("[data-universe-stage]") ?? null;

    const media = window.matchMedia("(max-width: 640px), (pointer: coarse)");
    const update = () => setCompact(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return (
    <div ref={container} className="universe-canvas">
      <Canvas
        camera={{ position: [0, 0, 6.2], fov: 35 }}
        dpr={compact ? [1, 1.15] : [1, 1.65]}
        gl={{ alpha: true, antialias: !compact, powerPreference: "high-performance" }}
        performance={{ min: 0.55 }}
        fallback={<div className="orb-fallback" />}
      >
        <UniverseScene stageRef={stageRef} compact={compact} />
      </Canvas>
    </div>
  );
}
