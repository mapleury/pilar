"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float, Html, Line, OrbitControls, RoundedBox } from "@react-three/drei";
import { useMemo, useRef, useState } from "react";
import type { Group } from "three";
import type { GroupId } from "@/lib/groups";

export interface PlanetInfo {
  id: GroupId;
  title: string;
  subtitle: string;
  progress: number;
  bestQuiz: string;
  color: string;
  orbitRadius: number;
  size: number;
  speed: number;
  initialAngle: number;
}

const ROYAL = "#385DD6";
const NAVY = "#1E3A8A";
const SOFT_BLUE = "#60A5FA";
const ORANGE = "#FB732A";
const PEACH = "#FC9F6E";

function circlePoints(radius: number, segments = 80): [number, number, number][] {
  const pts: [number, number, number][] = [];
  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    pts.push([Math.cos(a) * radius, 0, Math.sin(a) * radius]);
  }
  return pts;
}

/** Architectural 3D glass interpretation of the PILAR logo icon. */
function PilarCore({ calm }: { calm: boolean }) {
  const spinRef = useRef<Group>(null);
  const haloPts = useMemo(() => circlePoints(1.42, 72), []);

  useFrame((_, delta) => {
    if (!calm && spinRef.current) {
      spinRef.current.rotation.y += delta * 0.18;
    }
  });

  // Interconnecting geometric struts from corner modules to the central plus
  const struts: [[number, number, number], [number, number, number]][] = [
    [[-0.62, 0.87, 0.14], [0, 0.25, 0]],
    [[0.62, 0.87, -0.12], [0, 0.25, 0]],
    [[-0.62, -0.37, 0.12], [0, 0.25, 0]],
    [[0.62, -0.37, -0.14], [0, 0.25, 0]],
    [[-0.48, -0.92, 0.04], [-0.62, -0.37, 0.12]],
    [[-0.48, -0.92, 0.04], [0, -0.52, 0.04]],
    [[-0.62, 0.87, 0.14], [0.62, 0.87, -0.12]],
    [[-0.62, -0.37, 0.12], [0.62, -0.37, -0.14]],
  ];

  return (
    <Float speed={calm ? 0 : 1.3} rotationIntensity={calm ? 0 : 0.12} floatIntensity={calm ? 0 : 0.22}>
      <group ref={spinRef} scale={0.92}>
        {/* Delicate outer glass halo rings */}
        <group rotation={[0.42, 0.15, -0.22]}>
          <Line points={haloPts} color="#93C5FD" lineWidth={1.1} transparent opacity={0.55} />
        </group>
        <group rotation={[-0.36, -0.25, 0.3]}>
          <Line points={haloPts} color="#FDBA74" lineWidth={0.9} transparent opacity={0.42} />
        </group>

        {/* Thin geometric connecting lines */}
        {struts.map((pts, i) => (
          <Line key={i} points={pts} color={i < 4 ? "#93C5FD" : "#CBD5E1"} lineWidth={1} transparent opacity={0.65} />
        ))}

        {/* Central Plus (+) Symbol — translucent orange glass */}
        <RoundedBox args={[1.64, 0.4, 0.24]} radius={0.07} smoothness={4} position={[0, 0.25, 0]}>
          <meshPhysicalMaterial
            color={ORANGE}
            emissive={ORANGE}
            emissiveIntensity={0.22}
            roughness={0.14}
            metalness={0.04}
            clearcoat={1}
            clearcoatRoughness={0.1}
            transparent
            opacity={0.82}
          />
        </RoundedBox>
        <RoundedBox args={[0.4, 1.64, 0.28]} radius={0.07} smoothness={4} position={[0, 0.25, 0.03]}>
          <meshPhysicalMaterial
            color={PEACH}
            emissive={ORANGE}
            emissiveIntensity={0.18}
            roughness={0.14}
            metalness={0.04}
            clearcoat={1}
            clearcoatRoughness={0.1}
            transparent
            opacity={0.78}
          />
        </RoundedBox>

        {/* Subtle luminous frosted core cube at the intersection */}
        <RoundedBox args={[0.48, 0.48, 0.36]} radius={0.08} smoothness={4} position={[0, 0.25, 0.02]}>
          <meshPhysicalMaterial
            color="#FFFFFF"
            emissive="#FED7AA"
            emissiveIntensity={0.3}
            roughness={0.08}
            clearcoat={1}
            transparent
            opacity={0.55}
          />
        </RoundedBox>

        {/* Top-left & Bottom-right: Soft orange glass spheres */}
        <mesh position={[-0.62, 0.87, 0.14]}>
          <sphereGeometry args={[0.21, 28, 28]} />
          <meshPhysicalMaterial
            color={PEACH}
            emissive={ORANGE}
            emissiveIntensity={0.15}
            roughness={0.14}
            clearcoat={1}
            transparent
            opacity={0.86}
          />
        </mesh>
        <mesh position={[0.62, -0.37, -0.14]}>
          <sphereGeometry args={[0.21, 28, 28]} />
          <meshPhysicalMaterial
            color={PEACH}
            emissive={ORANGE}
            emissiveIntensity={0.15}
            roughness={0.14}
            clearcoat={1}
            transparent
            opacity={0.86}
          />
        </mesh>

        {/* Top-right & Bottom-left: Royal blue & deep navy glass blocks */}
        <RoundedBox args={[0.4, 0.4, 0.3]} radius={0.07} smoothness={4} position={[0.62, 0.87, -0.12]}>
          <meshPhysicalMaterial
            color={ROYAL}
            emissive={ROYAL}
            emissiveIntensity={0.16}
            roughness={0.15}
            clearcoat={1}
            transparent
            opacity={0.84}
          />
        </RoundedBox>
        <RoundedBox args={[0.4, 0.4, 0.3]} radius={0.07} smoothness={4} position={[-0.62, -0.37, 0.12]}>
          <meshPhysicalMaterial
            color={NAVY}
            emissive={ROYAL}
            emissiveIntensity={0.14}
            roughness={0.16}
            clearcoat={1}
            transparent
            opacity={0.86}
          />
        </RoundedBox>

        {/* Lower-left pillar plinth (completing the PILAR P silhouette) */}
        <RoundedBox args={[0.68, 0.34, 0.34]} radius={0.07} smoothness={4} position={[-0.48, -0.92, 0.04]}>
          <meshPhysicalMaterial
            color={ROYAL}
            emissive={SOFT_BLUE}
            emissiveIntensity={0.12}
            roughness={0.16}
            clearcoat={1}
            transparent
            opacity={0.82}
          />
        </RoundedBox>

        <Html position={[0, 1.55, 0]} center zIndexRange={[10, 0]} style={{ pointerEvents: "none" }}>
          <span className="whitespace-nowrap rounded-full border border-white/80 bg-white/75 px-3 py-0.5 text-[11px] font-semibold tracking-wide text-[#1E3A8A] shadow-sm backdrop-blur-md">
            EKOSISTEM PILAR
          </span>
        </Html>
      </group>
    </Float>
  );
}

function OrbitRing({ radius, active }: { radius: number; active: boolean }) {
  const pts = useMemo(() => circlePoints(radius, 96), [radius]);
  return (
    <Line
      points={pts}
      color={active ? ROYAL : "#BFDBFE"}
      lineWidth={active ? 1.6 : 1}
      transparent
      opacity={active ? 0.78 : 0.52}
    />
  );
}

function SubjectNode({
  planet,
  calm,
  onSelect,
}: {
  planet: PlanetInfo;
  calm: boolean;
  onSelect: (id: GroupId) => void;
}) {
  const ref = useRef<Group>(null);
  const satRef = useRef<Group>(null);
  const angleRef = useRef(planet.initialAngle);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (!ref.current) return;
    if (!calm && !hovered) {
      angleRef.current += delta * planet.speed;
    }
    const yFloat = calm ? 0 : Math.sin(state.clock.elapsedTime * 1.4 + planet.initialAngle) * 0.1;
    ref.current.position.set(
      Math.cos(angleRef.current) * planet.orbitRadius,
      yFloat,
      Math.sin(angleRef.current) * planet.orbitRadius,
    );
    if (satRef.current && !calm) {
      satRef.current.rotation.y += delta * 0.9;
    }
  });

  const handleOver = () => {
    setHovered(true);
    document.body.style.cursor = "pointer";
  };
  const handleOut = () => {
    setHovered(false);
    document.body.style.cursor = "auto";
  };

  return (
    <group>
      <OrbitRing radius={planet.orbitRadius} active={hovered} />
      <group
        ref={ref}
        position={[
          Math.cos(planet.initialAngle) * planet.orbitRadius,
          0,
          Math.sin(planet.initialAngle) * planet.orbitRadius,
        ]}
      >
        {/* Subtle vertical connector stem toward shadow plane */}
        <Line
          points={[[0, -planet.size * 1.15, 0], [0, -1.45, 0]]}
          color="#CBD5E1"
          lineWidth={0.8}
          transparent
          opacity={hovered ? 0.6 : 0.28}
        />

        <group
          scale={hovered ? 1.18 : 1}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(planet.id);
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            handleOver();
          }}
          onPointerOut={handleOut}
        >
          {/* Outer frosted glass shell */}
          <mesh>
            <sphereGeometry args={[planet.size, 32, 32]} />
            <meshPhysicalMaterial
              color={planet.color}
              emissive={planet.color}
              emissiveIntensity={hovered ? 0.25 : 0.08}
              roughness={0.14}
              metalness={0.05}
              clearcoat={1}
              clearcoatRoughness={0.1}
              transparent
              opacity={0.82}
            />
          </mesh>

          {/* Subject-specific geometric motif */}
          {planet.id === "math" && (
            <>
              <mesh rotation={[0.4, 0.5, 0]}>
                <icosahedronGeometry args={[planet.size * 0.58, 0]} />
                <meshPhysicalMaterial color="#FFFFFF" roughness={0.1} transparent opacity={0.55} />
              </mesh>
              <mesh rotation={[Math.PI / 2.2, 0.2, 0]}>
                <torusGeometry args={[planet.size * 1.38, 0.025, 12, 48]} />
                <meshStandardMaterial color={SOFT_BLUE} roughness={0.2} />
              </mesh>
            </>
          )}

          {planet.id === "physics" && (
            <>
              <mesh rotation={[Math.PI / 2.7, 0.3, 0]}>
                <torusGeometry args={[planet.size * 1.48, 0.028, 12, 48]} />
                <meshStandardMaterial color={ROYAL} roughness={0.2} />
              </mesh>
              <mesh rotation={[Math.PI / 2.7, -0.45, 0]}>
                <torusGeometry args={[planet.size * 1.48, 0.022, 12, 48]} />
                <meshStandardMaterial color={SOFT_BLUE} roughness={0.2} />
              </mesh>
            </>
          )}

          {planet.id === "chemistry" && (
            <group ref={satRef}>
              <mesh position={[planet.size * 1.45, 0.08, 0]}>
                <sphereGeometry args={[0.11, 18, 18]} />
                <meshPhysicalMaterial color={ROYAL} roughness={0.15} clearcoat={1} transparent opacity={0.9} />
              </mesh>
              <mesh position={[-planet.size * 1.45, -0.08, 0]}>
                <sphereGeometry args={[0.11, 18, 18]} />
                <meshPhysicalMaterial color={SOFT_BLUE} roughness={0.15} clearcoat={1} transparent opacity={0.9} />
              </mesh>
            </group>
          )}
        </group>

        {/* Glassmorphism tooltip / progress card */}
        <Html position={[0, planet.size + 0.56, 0]} center zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
          {hovered ? (
            <div className="w-48 rounded-2xl border border-white/90 bg-white/85 p-2.5 text-left shadow-[0_12px_30px_rgba(30,58,138,0.14)] backdrop-blur-md">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#1E3A8A]">{planet.title}</span>
                <span className="rounded-full bg-[#385DD6]/10 px-2 py-0.5 text-[10px] font-semibold text-[#385DD6]">
                  Buka →
                </span>
              </div>
              <p className="mt-0.5 text-[10px] leading-snug text-slate-600">{planet.subtitle}</p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200/80">
                <div className="h-full rounded-full" style={{ width: `${planet.progress}%`, backgroundColor: planet.color }} />
              </div>
              <div className="mt-1 flex justify-between text-[10px] text-slate-500">
                <span>Progres {planet.progress}%</span>
                <span>Kuis: {planet.bestQuiz}</span>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/85 bg-white/75 px-2.5 py-0.5 text-[11px] shadow-sm backdrop-blur-md">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: planet.color }} />
              <span className="font-semibold text-[#1E3A8A]">{planet.title}</span>
              <span className="text-slate-500">{planet.progress}%</span>
            </div>
          )}
        </Html>
      </group>
    </group>
  );
}

export default function SolarSystemHub({
  planets,
  calm,
  onSelect,
}: {
  planets: PlanetInfo[];
  calm: boolean;
  onSelect: (id: GroupId) => void;
}) {
  return (
    <section
      aria-label="Navigasi Tata Surya 3D Pilar"
      className="relative overflow-hidden rounded-3xl border border-white/80 bg-gradient-to-br from-[#F8FAFF] via-[#EFF4FF] to-[#FFF6EF] shadow-[0_14px_40px_rgba(30,58,138,0.08)]"
    >
      {/* Subtle ambient background glows */}
      <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#385DD6]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -right-16 h-64 w-64 rounded-full bg-[#FB732A]/10 blur-3xl" />

      {/* Top minimal frosted header */}
      <div className="pointer-events-none absolute left-4 right-4 top-3 z-10 flex items-center justify-between">
        <span className="rounded-full border border-white/85 bg-white/70 px-3 py-1 text-[11px] font-medium text-[#1E3A8A] shadow-sm backdrop-blur-md">
          Eksplorasi Ruang Belajar 3D
        </span>
        <span className="hidden rounded-full border border-white/85 bg-white/65 px-3 py-1 text-[11px] text-slate-500 backdrop-blur-md sm:inline-block">
          Seret untuk putar • Arahkan ke planet untuk detail
        </span>
      </div>

      <div className="relative h-[330px] w-full sm:h-[370px]">
        <Canvas dpr={[1, 2]} camera={{ position: [0, 6.2, 11.2], fov: 40 }}>
          <color attach="background" args={["#F5F8FF"]} />
          <fog attach="fog" args={["#F5F8FF", 16, 30]} />

          {/* Clean light-mode 3-point lighting */}
          <ambientLight intensity={1.05} />
          <directionalLight position={[6, 10, 6]} intensity={1.35} color="#FFFFFF" />
          <directionalLight position={[-7, 5, -5]} intensity={0.7} color="#DBEAFE" />
          <pointLight position={[0, 0.5, 0]} intensity={1.4} distance={14} color="#FED7AA" />

          <OrbitControls
            makeDefault
            enablePan={false}
            enableDamping
            minDistance={6.5}
            maxDistance={18}
            maxPolarAngle={Math.PI / 2.15}
            minPolarAngle={Math.PI / 5}
          />

          <PilarCore calm={calm} />

          {planets.map((p) => (
            <SubjectNode key={p.id} planet={p} calm={calm} onSelect={onSelect} />
          ))}

          {/* Delicate shadows beneath floating glass structures */}
          <ContactShadows position={[0, -1.65, 0]} opacity={0.22} scale={16} blur={2.4} far={4.5} color="#1E3A8A" />
        </Canvas>
      </div>

      {/* Light-mode glassmorphism bottom navigation bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-white/80 bg-white/65 px-4 py-3 text-xs backdrop-blur-xl">
        <span className="font-medium text-slate-500">Pilih planet atau jelajahi langsung:</span>
        <div className="flex flex-wrap gap-2">
          {planets.map((p) => (
            <button
              key={p.id}
              onClick={() => onSelect(p.id)}
              className="group flex items-center gap-2 rounded-full border border-blue-100/90 bg-white/80 px-3.5 py-1.5 font-medium text-[#1E3A8A] shadow-sm transition hover:-translate-y-0.5 hover:border-[#385DD6] hover:bg-white"
            >
              <span className="h-2.5 w-2.5 rounded-full shadow-sm" style={{ backgroundColor: p.color }} />
              <span>{p.title}</span>
              <span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-600 group-hover:bg-[#385DD6]/10 group-hover:text-[#385DD6]">
                {p.progress}%
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
