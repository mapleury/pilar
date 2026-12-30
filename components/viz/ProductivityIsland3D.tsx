"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float, Html, OrbitControls, RoundedBox } from "@react-three/drei";
import { useRef } from "react";
import type { Group } from "three";
import { ISLAND_ITEMS, treeStageFromXp } from "@/lib/gamification";

function TreeAndIsland({ xp, calm }: { xp: number; calm: boolean }) {
  const ref = useRef<Group>(null);
  const { stage, maxStage, label } = treeStageFromXp(xp);
  const has = (id: string) => {
    const item = ISLAND_ITEMS.find((x) => x.id === id);
    return item ? xp >= item.minXp : false;
  };
  const isSakura = has("sakura");

  useFrame((_, delta) => {
    if (!calm && ref.current) {
      ref.current.rotation.y += delta * 0.14;
    }
  });

  const leafMain = isSakura ? "#F9A8D4" : "#34D399";
  const leafDark = isSakura ? "#EC4899" : "#10B981";
  const leafLight = isSakura ? "#FCE7F3" : "#6EE7B7";

  return (
    <Float speed={calm ? 0 : 1.1} rotationIntensity={calm ? 0 : 0.08} floatIntensity={calm ? 0 : 0.18}>
      <group ref={ref} position={[0, -0.35, 0]}>
        {/* Floating Island Base — layered glass & earth */}
        <mesh position={[0, -0.35, 0]}>
          <cylinderGeometry args={[2.65, 1.55, 0.72, 12]} />
          <meshPhysicalMaterial
            color="#CBD5E1"
            roughness={0.25}
            metalness={0.05}
            clearcoat={0.6}
            transparent
            opacity={0.78}
          />
        </mesh>
        <mesh position={[0, -0.82, 0]}>
          <coneGeometry args={[1.55, 0.9, 10]} />
          <meshPhysicalMaterial
            color="#93C5FD"
            roughness={0.2}
            clearcoat={0.8}
            transparent
            opacity={0.55}
          />
        </mesh>
        {/* Island Grass Top */}
        <mesh position={[0, 0.04, 0]}>
          <cylinderGeometry args={[2.75, 2.65, 0.18, 24]} />
          <meshStandardMaterial color={isSakura ? "#BBF7D0" : "#86EFAC"} roughness={0.6} />
        </mesh>

        {/* Central Productivity Tree (Stages 1-8) */}
        {stage === 1 && (
          <mesh position={[0, 0.24, 0]}>
            <sphereGeometry args={[0.16, 16, 16]} />
            <meshStandardMaterial color="#A16207" roughness={0.7} />
          </mesh>
        )}

        {stage >= 2 && stage < 4 && (
          <group position={[0, 0.13, 0]}>
            <mesh position={[0, 0.35, 0]}>
              <cylinderGeometry args={[0.06, 0.1, 0.7, 10]} />
              <meshStandardMaterial color="#92400E" roughness={0.8} />
            </mesh>
            <mesh position={[-0.2, 0.65, 0]} rotation={[0, 0, 0.6]}>
              <sphereGeometry args={[0.22, 16, 16]} />
              <meshStandardMaterial color={leafMain} roughness={0.45} />
            </mesh>
            {stage >= 3 && (
              <mesh position={[0.22, 0.75, 0.08]} rotation={[0, 0, -0.5]}>
                <sphereGeometry args={[0.25, 16, 16]} />
                <meshStandardMaterial color={leafDark} roughness={0.45} />
              </mesh>
            )}
          </group>
        )}

        {stage >= 4 && (
          <group position={[0, 0.13, 0]}>
            {/* Trunk */}
            <mesh position={[0, 0.85, 0]}>
              <cylinderGeometry args={[0.18, 0.3, 1.7, 12]} />
              <meshStandardMaterial color="#8C583A" roughness={0.75} />
            </mesh>
            {/* Canopy */}
            <mesh position={[0, 1.85, 0]}>
              <dodecahedronGeometry args={[stage >= 5 ? 0.88 : 0.7, 1]} />
              <meshPhysicalMaterial color={leafMain} roughness={0.38} clearcoat={0.25} />
            </mesh>
            {stage >= 5 && (
              <>
                <mesh position={[-0.58, 1.55, 0.3]}>
                  <dodecahedronGeometry args={[0.56, 1]} />
                  <meshStandardMaterial color={leafDark} roughness={0.45} />
                </mesh>
                <mesh position={[0.56, 1.5, -0.25]}>
                  <dodecahedronGeometry args={[0.54, 1]} />
                  <meshStandardMaterial color={leafDark} roughness={0.45} />
                </mesh>
                <mesh position={[0, 2.38, 0.1]}>
                  <dodecahedronGeometry args={[0.55, 1]} />
                  <meshStandardMaterial color={leafLight} roughness={0.38} />
                </mesh>
              </>
            )}
            {/* Stage 6+: Blossoms */}
            {stage >= 6 && (
              <>
                <mesh position={[-0.45, 2.05, 0.52]}>
                  <sphereGeometry args={[0.1, 12, 12]} />
                  <meshStandardMaterial color="#FDE68A" emissive="#FCD34D" emissiveIntensity={0.35} />
                </mesh>
                <mesh position={[0.48, 1.95, 0.45]}>
                  <sphereGeometry args={[0.1, 12, 12]} />
                  <meshStandardMaterial color="#FDE68A" emissive="#FCD34D" emissiveIntensity={0.35} />
                </mesh>
                <mesh position={[0.1, 2.6, -0.35]}>
                  <sphereGeometry args={[0.1, 12, 12]} />
                  <meshStandardMaterial color="#FDE68A" emissive="#FCD34D" emissiveIntensity={0.35} />
                </mesh>
              </>
            )}
            {/* Stage 7+: Fruits */}
            {stage >= 7 && (
              <>
                <mesh position={[-0.3, 1.45, 0.65]}>
                  <sphereGeometry args={[0.11, 14, 14]} />
                  <meshStandardMaterial color="#FB732A" emissive="#FB732A" emissiveIntensity={0.2} />
                </mesh>
                <mesh position={[0.42, 1.55, -0.58]}>
                  <sphereGeometry args={[0.11, 14, 14]} />
                  <meshStandardMaterial color="#FB732A" emissive="#FB732A" emissiveIntensity={0.2} />
                </mesh>
              </>
            )}
            {/* Stage 8: Golden Floating Crown */}
            {stage >= 8 && (
              <mesh position={[0, 3.05, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.55, 0.04, 12, 36]} />
                <meshStandardMaterial color="#FBBF24" emissive="#F59E0B" emissiveIntensity={0.65} />
              </mesh>
            )}
          </group>
        )}

        {/* Unlockable Island Item: Stone Path */}
        {has("stone_path") && (
          <>
            {[0.8, 1.25, 1.7].map((z, i) => (
              <mesh key={i} position={[i % 2 === 0 ? 0.12 : -0.1, 0.14, z]}>
                <cylinderGeometry args={[0.2, 0.22, 0.05, 8]} />
                <meshStandardMaterial color="#E2E8F0" roughness={0.6} />
              </mesh>
            ))}
          </>
        )}

        {/* Unlockable Island Item: Lantern */}
        {has("lantern") && (
          <group position={[1.45, 0.13, 0.75]}>
            <mesh position={[0, 0.35, 0]}>
              <cylinderGeometry args={[0.04, 0.05, 0.7, 8]} />
              <meshStandardMaterial color="#334155" />
            </mesh>
            <mesh position={[0, 0.76, 0]}>
              <sphereGeometry args={[0.16, 16, 16]} />
              <meshStandardMaterial color="#FDE047" emissive="#FB923C" emissiveIntensity={0.9} />
            </mesh>
          </group>
        )}

        {/* Unlockable Island Item: Crystal Pond */}
        {has("pond") && (
          <mesh position={[-1.4, 0.14, 0.6]}>
            <cylinderGeometry args={[0.68, 0.68, 0.05, 24]} />
            <meshPhysicalMaterial
              color="#38BDF8"
              roughness={0.08}
              clearcoat={1}
              transparent
              opacity={0.78}
            />
          </mesh>
        )}

        {/* Unlockable Island Item: Blue Glass Pillar */}
        {has("theme_island") && (
          <RoundedBox args={[0.36, 1.15, 0.36]} radius={0.06} smoothness={3} position={[1.5, 0.7, -0.9]}>
            <meshPhysicalMaterial
              color="#385DD6"
              emissive="#60A5FA"
              emissiveIntensity={0.25}
              roughness={0.14}
              clearcoat={1}
              transparent
              opacity={0.82}
            />
          </RoundedBox>
        )}

        {/* Unlockable Island Item: Mini Observatory Dome */}
        {has("observatory") && (
          <group position={[-1.4, 0.13, -1.05]}>
            <mesh position={[0, 0.38, 0]}>
              <cylinderGeometry args={[0.42, 0.48, 0.76, 16]} />
              <meshStandardMaterial color="#F8FAFC" roughness={0.35} />
            </mesh>
            <mesh position={[0, 0.76, 0]}>
              <sphereGeometry args={[0.42, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
              <meshPhysicalMaterial color="#1E3A8A" roughness={0.2} clearcoat={0.8} />
            </mesh>
          </group>
        )}

        <Html position={[0, stage >= 4 ? 3.45 : 1.35, 0]} center zIndexRange={[10, 0]} style={{ pointerEvents: "none" }}>
          <span className="whitespace-nowrap rounded-full border border-white/85 bg-white/80 px-3 py-0.5 text-[11px] font-semibold text-[#1E3A8A] shadow-sm backdrop-blur-md">
            {label} • Tahap {stage}/{maxStage}
          </span>
        </Html>
      </group>
    </Float>
  );
}

export default function ProductivityIsland3D({ xp, calm }: { xp: number; calm: boolean }) {
  const { stage, maxStage, label } = treeStageFromXp(xp);
  const unlockedCount = ISLAND_ITEMS.filter((i) => xp >= i.minXp).length;

  return (
    <section
      aria-label="Pulau Produktivitas 3D"
      className="relative overflow-hidden rounded-3xl border border-white/80 bg-gradient-to-br from-[#F8FAFF] via-[#EEF4FF] to-[#FFF6EF] shadow-[0_14px_40px_rgba(30,58,138,0.08)]"
    >
      <div className="pointer-events-none absolute left-4 right-4 top-3 z-10 flex items-center justify-between">
        <span className="rounded-full border border-white/85 bg-white/75 px-3 py-1 text-[11px] font-semibold text-[#1E3A8A] shadow-sm backdrop-blur-md">
          Pulau & Pohon Produktivitas 3D
        </span>
        <span className="rounded-full border border-white/85 bg-white/75 px-3 py-1 text-[11px] text-slate-600 backdrop-blur-md">
          {unlockedCount}/{ISLAND_ITEMS.length} elemen terbuka
        </span>
      </div>

      <div className="relative h-[320px] w-full sm:h-[360px]">
        <Canvas dpr={[1, 2]} camera={{ position: [4.8, 3.8, 6.2], fov: 40 }}>
          <color attach="background" args={["#F5F8FF"]} />
          <fog attach="fog" args={["#F5F8FF", 14, 28]} />
          <ambientLight intensity={1.05} />
          <directionalLight position={[6, 10, 6]} intensity={1.3} color="#FFFFFF" />
          <directionalLight position={[-6, 4, -5]} intensity={0.65} color="#DBEAFE" />
          <OrbitControls
            makeDefault
            enablePan={false}
            enableDamping
            minDistance={4.8}
            maxDistance={12}
            maxPolarAngle={Math.PI / 2.15}
          />
          <TreeAndIsland xp={xp} calm={calm} />
          <ContactShadows position={[0, -1.8, 0]} opacity={0.22} scale={12} blur={2.4} far={4} color="#1E3A8A" />
        </Canvas>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/80 bg-white/70 px-4 py-3 text-xs backdrop-blur-xl">
        <span className="font-medium text-[#1E3A8A]">
          {label} (Tahap {stage} dari {maxStage}) • <b>{xp} XP</b>
        </span>
        <span className="text-slate-500">Seret untuk memutar pulau 3D</span>
      </div>
    </section>
  );
}
