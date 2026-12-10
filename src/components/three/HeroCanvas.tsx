"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
} from "@react-three/drei";
import * as THREE from "three";
import { CameraModel } from "./CameraModels";
import { useTheme } from "@/components/Providers";
import { useInView } from "./use-in-view";

/** No HDR downloads: the environment map is lit procedurally. */
function StudioEnvironment() {
  return (
    <Environment resolution={128} frames={1} background={false}>
      <Lightformer
        form="rect"
        intensity={2.4}
        position={[0, 4, 4]}
        scale={[9, 6, 1]}
        color="#ffffff"
      />
      <Lightformer
        form="rect"
        intensity={1.5}
        position={[-5, 1, 2]}
        scale={[5, 5, 1]}
        color="#cfe6c4"
      />
      <Lightformer
        form="rect"
        intensity={0.9}
        position={[5, -1, -3]}
        scale={[6, 6, 1]}
        color="#2a5940"
      />
    </Environment>
  );
}

function FloatingGeometrics({ isDark }: { isDark: boolean }) {
  const colorA = isDark ? "#B7D7A8" : "#8FC07A";
  const colorB = isDark ? "#183D2B" : "#B7D7A8";
  return (
    <group>
      <Float speed={1.6} rotationIntensity={0.6} floatIntensity={0.8}>
        <mesh position={[-2.1, 1.2, -1.2]}>
          <octahedronGeometry args={[0.26, 0]} />
          <meshStandardMaterial color={colorA} metalness={0.3} roughness={0.35} />
        </mesh>
      </Float>
      <Float speed={1.9} rotationIntensity={0.8} floatIntensity={0.9}>
        <mesh position={[2.0, -0.8, -0.8]}>
          <torusGeometry args={[0.24, 0.07, 14, 32]} />
          <meshStandardMaterial color={colorB} metalness={0.4} roughness={0.3} />
        </mesh>
      </Float>
      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.6}>
        <mesh position={[1.7, 1.35, -1.4]}>
          <icosahedronGeometry args={[0.2, 0]} />
          <meshStandardMaterial color={colorA} wireframe />
        </mesh>
      </Float>
    </group>
  );
}

function HeroCameraRig({
  pointer,
  isDark,
}: {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  isDark: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const aimTarget = useRef(new THREE.Vector3(0, 0, 4));

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (groupRef.current) {
      const targetRotY = -0.35 + pointer.current.x * 0.42 + Math.sin(state.clock.elapsedTime * 0.45) * 0.14;
      const targetRotX = 0.08 + pointer.current.y * 0.22;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 1 - Math.exp(-dt * 4));
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 1 - Math.exp(-dt * 4));
    }
    aimTarget.current.set(pointer.current.x * 2.5, pointer.current.y * 1.5, 4);
  });

  return (
    <group ref={groupRef} scale={1.18}>
      <CameraModel type="ai" isDark={isDark} showFov aimTarget={aimTarget.current} autoFloat />
    </group>
  );
}

function FallbackHero2D() {
  return (
    <div className="flex h-full min-h-[340px] w-full flex-col items-center justify-center rounded-3xl border border-[var(--border)] bg-[var(--surface-glass)] p-8 text-center sm:min-h-[420px] lg:min-h-[500px]">
      <svg viewBox="0 0 220 140" className="h-44 w-auto text-[var(--fg)]" aria-hidden="true">
        <rect x="25" y="45" width="22" height="50" rx="6" fill="currentColor" opacity="0.85" />
        <rect x="47" y="62" width="38" height="16" rx="4" fill="#B7D7A8" />
        <rect x="85" y="42" width="88" height="56" rx="14" fill="currentColor" opacity="0.92" />
        <circle cx="173" cy="70" r="22" fill="#183D2B" stroke="#B7D7A8" strokeWidth="4" />
        <circle cx="173" cy="70" r="9" fill="#B7D7A8" />
      </svg>
      <p className="mt-3 text-sm font-medium text-[var(--muted)]">
        Smart Surveillance &amp; Electrical Engineering Preview
      </p>
    </div>
  );
}

export function HeroCanvas() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const pointer = useRef({ x: 0, y: 0 });
  const [webglOk, setWebglOk] = useState(true);
  const [narrow, setNarrow] = useState(false);
  const { ref: containerRef, inView } = useInView<HTMLDivElement>();

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      const gl = c.getContext("webgl") || c.getContext("experimental-webgl");
      if (!gl) setWebglOk(false);
    } catch {
      setWebglOk(false);
    }
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 639px)");
    const sync = () => setNarrow(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  // Keep the 3D canvas on larger screens; small phones get the lightweight
  // 2D poster to protect first-load performance.
  if (!webglOk || narrow) return <FallbackHero2D />;

  return (
    <div
      ref={containerRef}
      className="relative h-[340px] w-full cursor-grab active:cursor-grabbing sm:h-[420px] lg:h-[500px]"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointer.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      }}
      onPointerLeave={() => {
        pointer.current.x = 0;
        pointer.current.y = 0;
      }}
    >
      <Canvas
        shadows
        dpr={[1, 1.6]}
        frameloop={inView ? "always" : "never"}
        camera={{ position: [2.8, 1.1, 4.6], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={isDark ? 0.65 : 0.8} />
        <directionalLight
          position={[5, 6, 5]}
          intensity={isDark ? 1.3 : 1.5}
          castShadow
          shadow-mapSize={[512, 512]}
        />
        <pointLight position={[-4, 2, 3]} intensity={0.9} color="#B7D7A8" />
        <Suspense fallback={null}>
          <HeroCameraRig pointer={pointer} isDark={isDark} />
          <FloatingGeometrics isDark={isDark} />
          <ContactShadows
            position={[0, -1.35, 0]}
            opacity={isDark ? 0.35 : 0.24}
            scale={8}
            blur={2.4}
            far={4}
            color="#10291D"
          />
          <StudioEnvironment />
        </Suspense>
      </Canvas>
    </div>
  );
}
