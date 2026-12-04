"use client";

import { Float, Line, Sparkles, Stars } from "@react-three/drei";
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
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.5}
        metalness={0.72}
        roughness={0.25}
      />
    </mesh>
  );
}

function BuildPart({
  objectRef,
  start,
  exit,
  baseY,
}: {
  objectRef: RefObject<THREE.Group | null>;
  start: number;
  exit: number;
  baseY: number;
}) {
  return null;
}

function WebsiteEnvironment() {
  const nav = useRef<THREE.Group>(null);
  const hero = useRef<THREE.Group>(null);
  const cards = useRef<THREE.Group>(null);
  const footer = useRef<THREE.Group>(null);
  const clock = useRef(0);

  useFrame((_, delta) => {
    clock.current = (clock.current + delta) % 7.6;
    const time = clock.current;

    const smooth = (value: number) => {
      const t = THREE.MathUtils.clamp(value, 0, 1);
      return t * t * (3 - 2 * t);
    };
    const animatePart = (
      ref: RefObject<THREE.Group | null>,
      start: number,
      exit: number,
      baseY: number,
    ) => {
      const enter = smooth((time - start) / 0.62);
      const leave = smooth((time - exit) / 0.42);
      const progress = enter * (1 - leave);
      if (!ref.current) return;
      ref.current.scale.setScalar(Math.max(0.001, progress));
      ref.current.position.y = baseY + (1 - progress) * 0.16;
    };

    // The website is assembled from the navigation down, then dismantled section by section.
    animatePart(nav, 0.12, 6.2, 0.91);
    animatePart(hero, 0.72, 5.75, 0.18);
    animatePart(cards, 1.48, 5.28, -0.56);
    animatePart(footer, 2.22, 4.86, -1.0);
  });

  return (
    <group>
      {/* Browser frame remains while interface sections build and clear away. */}
      <mesh position={[0, 0, -0.13]}>
        <boxGeometry args={[3.55, 2.42, 0.12]} />
        <meshStandardMaterial color="#14243a" metalness={0.62} roughness={0.3} />
      </mesh>
      <mesh position={[0, -0.045, -0.055]}>
        <planeGeometry args={[3.43, 2.28]} />
        <meshBasicMaterial color="#0b1729" />
      </mesh>
      <mesh position={[0, 1.11, 0.015]}>
        <boxGeometry args={[3.52, 0.17, 0.05]} />
        <meshStandardMaterial color="#253b59" metalness={0.5} roughness={0.32} />
      </mesh>
      {[-1.59, -1.43, -1.27].map((x, index) => (
        <mesh key={x} position={[x, 1.11, 0.055]}>
          <sphereGeometry args={[0.035, 16, 16]} />
          <meshBasicMaterial color={index === 0 ? "#d9b66f" : "#88a9d8"} />
        </mesh>
      ))}

      <group ref={nav}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[3.38, 0.31, 0.035]} />
          <meshStandardMaterial color="#182c47" metalness={0.38} roughness={0.45} />
        </mesh>
        <mesh position={[-1.26, 0.015, 0.04]}>
          <boxGeometry args={[0.43, 0.075, 0.018]} />
          <meshBasicMaterial color="#dce8fb" />
        </mesh>
        {[-0.22, 0.22, 0.66].map((x) => (
          <mesh key={x} position={[x, 0.015, 0.04]}>
            <boxGeometry args={[0.27, 0.035, 0.012]} />
            <meshBasicMaterial color="#7d94b5" />
          </mesh>
        ))}
        <mesh position={[1.25, 0.015, 0.045]}>
          <boxGeometry args={[0.46, 0.11, 0.03]} />
          <meshStandardMaterial color="#d9b66f" emissive="#795d32" emissiveIntensity={0.25} />
        </mesh>
      </group>

      <group ref={hero}>
        <mesh position={[-0.74, 0.02, 0.01]}>
          <boxGeometry args={[1.7, 0.69, 0.035]} />
          <meshStandardMaterial color="#10223a" roughness={0.5} />
        </mesh>
        {[
          [-1.18, 0.27, 0.62, 0.07],
          [-1.02, 0.11, 0.94, 0.055],
          [-0.92, -0.035, 0.72, 0.045],
        ].map(([x, y, width, height], index) => (
          <mesh key={index} position={[x, y, 0.045]}>
            <boxGeometry args={[width, height, 0.018]} />
            <meshBasicMaterial color={index === 0 ? "#a9c8ff" : "#617b9f"} />
          </mesh>
        ))}
        <mesh position={[-1.14, -0.24, 0.05]}>
          <boxGeometry args={[0.55, 0.11, 0.025]} />
          <meshStandardMaterial color="#6d9bea" emissive="#315c9f" emissiveIntensity={0.3} />
        </mesh>
        <mesh position={[0.95, 0.04, 0.02]}>
          <boxGeometry args={[1.13, 0.75, 0.045]} />
          <meshStandardMaterial color="#24436b" metalness={0.42} roughness={0.28} />
        </mesh>
        <mesh position={[0.95, 0.04, 0.05]} rotation={[0, 0, 0.18]}>
          <boxGeometry args={[0.52, 0.57, 0.06]} />
          <meshStandardMaterial color="#6797e5" emissive="#244d8f" emissiveIntensity={0.65} />
        </mesh>
        <Ring radius={0.49} tube={0.009} color="#d9b66f" rotation={[0.5, 0.2, 0.5]} speed={0.04} />
      </group>

      <group ref={cards}>
        {[-1.08, 0, 1.08].map((x, index) => (
          <group key={x} position={[x, 0, 0.015]}>
            <mesh>
              <boxGeometry args={[0.96, 0.48, 0.045]} />
              <meshStandardMaterial color="#1a304e" metalness={0.35} roughness={0.4} />
            </mesh>
            <mesh position={[-0.29, 0.11, 0.03]}>
              <boxGeometry args={[0.17, 0.15, 0.02]} />
              <meshStandardMaterial color={index === 1 ? "#d9b66f" : "#6d9be7"} emissive={index === 1 ? "#75572b" : "#244c8c"} emissiveIntensity={0.35} />
            </mesh>
            <mesh position={[0.13, 0.11, 0.03]}>
              <boxGeometry args={[0.46, 0.035, 0.012]} />
              <meshBasicMaterial color="#c2d5f1" />
            </mesh>
            <mesh position={[0, -0.08, 0.03]}>
              <boxGeometry args={[0.65, 0.03, 0.012]} />
              <meshBasicMaterial color="#667f9f" />
            </mesh>
          </group>
        ))}
      </group>

      <group ref={footer}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[3.36, 0.035, 0.02]} />
          <meshBasicMaterial color="#7892b8" />
        </mesh>
        <mesh position={[-1.25, -0.09, 0.025]}>
          <boxGeometry args={[0.68, 0.025, 0.012]} />
          <meshBasicMaterial color="#9aacc5" />
        </mesh>
        <mesh position={[1.2, -0.09, 0.025]}>
          <boxGeometry args={[0.48, 0.025, 0.012]} />
          <meshBasicMaterial color="#d9b66f" />
        </mesh>
      </group>
    </group>
  );
}

function SearchEnvironment() {
  return (
    <group>
      <mesh position={[-0.36, 0.2, 0]}>
        <torusGeometry args={[0.72, 0.075, 18, 64]} />
        <meshStandardMaterial color="#8db8ff" metalness={0.76} roughness={0.2} emissive="#2d68c4" emissiveIntensity={0.48} />
      </mesh>
      <mesh position={[0.22, -0.39, 0]} rotation={[0, 0, -0.72]}>
        <cylinderGeometry args={[0.065, 0.085, 0.82, 24]} />
        <meshStandardMaterial color="#d9b66f" metalness={0.78} roughness={0.22} />
      </mesh>
      {[-0.9, -0.35, 0.2, 0.75].map((x, index) => (
        <mesh key={x} position={[x, -0.88 + index * 0.04, -0.2]}>
          <boxGeometry args={[0.19, 0.35 + index * 0.22, 0.13]} />
          <meshStandardMaterial color={index === 3 ? "#d9b66f" : "#477fd4"} emissive={index === 3 ? "#80602f" : "#1c4a91"} emissiveIntensity={0.58} metalness={0.55} roughness={0.25} />
        </mesh>
      ))}
      <Ring radius={1.68} tube={0.008} color="#d9b66f" rotation={[1.1, 0.4, 0.2]} speed={-0.1} />
    </group>
  );
}

function CampaignEnvironment() {
  return (
    <group>
      <mesh position={[-0.45, 0, -0.08]}>
        <boxGeometry args={[1.52, 1.88, 0.14]} />
        <meshStandardMaterial color="#183252" metalness={0.62} roughness={0.3} />
      </mesh>
      <mesh position={[-0.45, 0.1, 0.01]}>
        <planeGeometry args={[1.3, 1.62]} />
        <meshBasicMaterial color="#11243f" />
      </mesh>
      <mesh position={[-0.45, 0.49, 0.045]}>
        <boxGeometry args={[0.77, 0.1, 0.02]} />
        <meshBasicMaterial color="#d9b66f" />
      </mesh>
      <mesh position={[-0.45, 0.22, 0.045]}>
        <boxGeometry args={[0.98, 0.07, 0.02]} />
        <meshBasicMaterial color="#8db8ff" />
      </mesh>
      {[-0.95, -0.35, 0.25].map((x, index) => (
        <group key={x} position={[x + 1.03, -0.15 + index * 0.13, 0.2]}>
          <mesh>
            <boxGeometry args={[0.62, 0.88, 0.08]} />
            <meshStandardMaterial color={index === 1 ? "#d9b66f" : "#477fd4"} emissive={index === 1 ? "#80602f" : "#1c4a91"} emissiveIntensity={0.48} />
          </mesh>
          <mesh position={[0, 0.2, 0.05]}>
            <boxGeometry args={[0.34, 0.06, 0.02]} />
            <meshBasicMaterial color="#f1f5fb" />
          </mesh>
          <mesh position={[0, 0.04, 0.05]}>
            <boxGeometry args={[0.42, 0.035, 0.02]} />
            <meshBasicMaterial color="#a9c8ff" />
          </mesh>
        </group>
      ))}
      <Ring radius={1.88} tube={0.008} color="#8db8ff" rotation={[0.8, 0.25, 0.45]} />
    </group>
  );
}

function AppEnvironment() {
  return (
    <group>
      <Float speed={1.05} rotationIntensity={0.08} floatIntensity={0.12}>
        <mesh>
          <boxGeometry args={[1.18, 2.12, 0.19]} />
          <meshStandardMaterial color="#b4c9e9" metalness={0.9} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0, 0.105]}>
          <planeGeometry args={[1.02, 1.94]} />
          <meshBasicMaterial color="#102542" />
        </mesh>
        <mesh position={[0, 0.66, 0.12]}>
          <boxGeometry args={[0.34, 0.04, 0.012]} />
          <meshBasicMaterial color="#839fc5" />
        </mesh>
        {[
          [-0.24, 0.25],
          [0.24, 0.25],
          [-0.24, -0.19],
          [0.24, -0.19],
        ].map(([x, y], index) => (
          <mesh key={index} position={[x, y, 0.13]}>
            <boxGeometry args={[0.3, 0.3, 0.025]} />
            <meshStandardMaterial color={index === 1 ? "#d9b66f" : "#477fd4"} emissive={index === 1 ? "#8a6832" : "#1b4b91"} emissiveIntensity={0.58} />
          </mesh>
        ))}
        <mesh position={[0, -0.66, 0.13]}>
          <boxGeometry args={[0.49, 0.055, 0.02]} />
          <meshBasicMaterial color="#8db8ff" />
        </mesh>
      </Float>
      <Ring radius={1.58} tube={0.008} color="#79aaff" rotation={[0.9, 0.2, 0.5]} />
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
          <sphereGeometry args={[index === 0 ? 0.22 : 0.13, 20, 20]} />
          <meshStandardMaterial color={index === 0 ? "#d9b66f" : "#72a6f5"} emissive={index === 0 ? "#8a6832" : "#255ba8"} emissiveIntensity={0.78} metalness={0.48} roughness={0.2} />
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
      group.rotation.y = THREE.MathUtils.damp(
        group.rotation.y,
        index === activeScene ? Math.sin(state.clock.elapsedTime * 0.2) * 0.11 : 0,
        2.4,
        delta,
      );
      group.rotation.x = THREE.MathUtils.damp(
        group.rotation.x,
        index === activeScene ? Math.sin(state.clock.elapsedTime * 0.24) * 0.04 : 0,
        2.2,
        delta,
      );
    });
  });

  return (
    <>
      <ambientLight intensity={0.62} />
      <pointLight position={[3.5, 2.5, 4]} intensity={30} color="#8db8ff" />
      <pointLight position={[-4, -2, -3]} intensity={22} color="#d9b66f" />
      <pointLight position={[0, 4, -2]} intensity={10} color="#315fae" />

      <group ref={websiteRef} scale={0.001}>
        <WebsiteEnvironment />
      </group>
      <group ref={searchRef} scale={0.001}>
        <SearchEnvironment />
      </group>
      <group ref={campaignRef} scale={0.001}>
        <CampaignEnvironment />
      </group>
      <group ref={appRef} scale={0.001}>
        <AppEnvironment />
      </group>
      <group ref={strategyRef} scale={0.001}>
        <StrategyEnvironment />
      </group>

      <Sparkles
        count={compact ? 18 : 48}
        scale={[5.5, 5, 4.5]}
        size={compact ? 0.8 : 1.2}
        speed={0.14}
        opacity={0.38}
        color="#a9c8ff"
      />
      <Stars radius={7} depth={4} count={compact ? 80 : 180} factor={1.3} saturation={0.12} fade speed={0.12} />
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
        camera={{ position: [0, 0, 6.3], fov: 35 }}
        dpr={compact ? [1, 1.12] : [1, 1.5]}
        gl={{ alpha: true, antialias: !compact, powerPreference: "high-performance" }}
        performance={{ min: 0.55 }}
        fallback={<div className="orb-fallback" />}
      >
        <UniverseScene stageRef={stageRef} compact={compact} />
      </Canvas>
    </div>
  );
}
