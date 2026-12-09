"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
} from "@react-three/drei";
import * as THREE from "three";
import { CameraId } from "@/data/cameras";
import { CameraModel } from "./CameraModels";
import { useTheme } from "@/components/Providers";
import { useInView } from "./use-in-view";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";

/** Procedural lighting avoids downloading an HDR environment map. */
function StudioEnvironment() {
  return (
    <Environment resolution={128} frames={1} background={false}>
      <Lightformer
        form="rect"
        intensity={2.2}
        position={[0, 4, 4]}
        scale={[9, 6, 1]}
        color="#ffffff"
      />
      <Lightformer
        form="rect"
        intensity={1.4}
        position={[-5, 1, 2]}
        scale={[5, 5, 1]}
        color="#cfe6c4"
      />
      <Lightformer
        form="rect"
        intensity={0.8}
        position={[5, -2, -3]}
        scale={[6, 6, 1]}
        color="#2a5940"
      />
    </Environment>
  );
}

export type ViewAnglePreset = "iso" | "front" | "side" | "top";

const ANGLE_POSITIONS: Record<ViewAnglePreset, [number, number, number]> = {
  iso: [3.2, 1.4, 4.2],
  front: [0, 0.3, 4.6],
  side: [4.6, 0.4, 0.2],
  top: [0.1, 4.8, 0.8],
};

function TrackingSubject({
  isDark,
  enabled,
  onPositionUpdate,
}: {
  isDark: boolean;
  enabled: boolean;
  onPositionUpdate: (pos: THREE.Vector3) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const pos = useRef(new THREE.Vector3(0.8, -0.95, 2.8));

  useFrame((state) => {
    if (!enabled || !groupRef.current) return;
    const t = state.clock.elapsedTime;
    const x = Math.sin(t * 0.65) * 1.75;
    const z = 2.6 + Math.cos(t * 0.45) * 0.75;
    const bob = Math.abs(Math.sin(t * 5)) * 0.04;
    groupRef.current.position.set(x, -0.95 + bob, z);
    pos.current.set(x, -0.55, z);
    onPositionUpdate(pos.current);
  });

  if (!enabled) return null;

  const figColor = isDark ? "#B7D7A8" : "#183D2B";

  return (
    <group ref={groupRef} position={[0.8, -0.95, 2.8]}>
      {/* Torso */}
      <mesh position={[0, 0.35, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.22, 0.82, 16]} />
        <meshStandardMaterial color={figColor} roughness={0.6} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 0.92, 0]} castShadow>
        <sphereGeometry args={[0.16, 16, 14]} />
        <meshStandardMaterial color={figColor} roughness={0.5} />
      </mesh>
      {/* Detection Bounding Box */}
      <lineSegments position={[0, 0.48, 0]}>
        <edgesGeometry args={[new THREE.BoxGeometry(0.62, 1.36, 0.48)]} />
        <lineBasicMaterial color="#8FC07A" />
      </lineSegments>
    </group>
  );
}

function CameraRigController({
  preset,
  zoomFactor,
  controlsRef,
  resetSignal,
}: {
  preset: ViewAnglePreset;
  zoomFactor: number;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
  resetSignal: number;
}) {
  const { camera } = useThree();

  useEffect(() => {
    const base = ANGLE_POSITIONS[preset];
    camera.position.set(base[0] * zoomFactor, base[1] * zoomFactor, base[2] * zoomFactor);
    camera.lookAt(0, 0, 0);
    if (controlsRef.current) {
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  }, [preset, zoomFactor, resetSignal, camera, controlsRef]);

  return null;
}

function ShowroomScene({
  cameraType,
  isDark,
  trackingMode,
  preset,
  zoomFactor,
  resetSignal,
  controlsRef,
}: {
  cameraType: CameraId;
  isDark: boolean;
  trackingMode: boolean;
  preset: ViewAnglePreset;
  zoomFactor: number;
  resetSignal: number;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const aimTarget = useRef(new THREE.Vector3(0, 0, 3));

  return (
    <>
      <ambientLight intensity={isDark ? 0.65 : 0.85} />
      <directionalLight
        position={[5, 7, 5]}
        intensity={isDark ? 1.25 : 1.45}
        castShadow
        shadow-mapSize={[512, 512]}
      />
      <pointLight position={[-4, 2, 4]} intensity={0.85} color="#B7D7A8" />

      <CameraRigController
        preset={preset}
        zoomFactor={zoomFactor}
        controlsRef={controlsRef}
        resetSignal={resetSignal}
      />

      <group position={[0, 0.2, 0]}>
        <CameraModel
          type={cameraType}
          isDark={isDark}
          showFov={trackingMode}
          aimTarget={trackingMode ? aimTarget.current : null}
          autoFloat={!trackingMode}
        />
      </group>

      <TrackingSubject
        isDark={isDark}
        enabled={trackingMode}
        onPositionUpdate={(pos) => {
          aimTarget.current.copy(pos);
        }}
      />

      <gridHelper
        args={[12, 24, isDark ? "#2F5E45" : "#A7C89C", isDark ? "#163324" : "#DCEAD7"]}
        position={[0, -1.25, 0.8]}
      />

      <ContactShadows
        position={[0, -1.24, 0]}
        opacity={isDark ? 0.35 : 0.22}
        scale={10}
        blur={2}
        far={4}
        color="#10291D"
      />
      <StudioEnvironment />
      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        minDistance={2.2}
        maxDistance={8.5}
        enableDamping
        dampingFactor={0.08}
      />
    </>
  );
}

export function ShowroomCanvas({
  cameraType,
  trackingMode,
  preset,
  zoomFactor,
  resetSignal,
}: {
  cameraType: CameraId;
  trackingMode: boolean;
  preset: ViewAnglePreset;
  zoomFactor: number;
  resetSignal: number;
}) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [webglOk, setWebglOk] = useState(true);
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

  if (!webglOk) {
    return (
      <div className="flex h-full min-h-[340px] w-full flex-col items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg-soft)] p-6 text-center">
        <p className="font-display text-lg font-semibold text-[var(--fg)]">
          2D Fallback Mode ({cameraType.toUpperCase()})
        </p>
        <p className="mt-2 max-w-sm text-sm text-[var(--muted)]">
          WebGL 3D acceleration is unavailable on this device. Camera specifications remain fully interactive below.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative h-[340px] w-full touch-none sm:h-[420px] lg:h-[460px]"
    >
      <Canvas
        shadows
        dpr={[1, 1.6]}
        frameloop={inView ? "always" : "never"}
        camera={{ position: ANGLE_POSITIONS.iso, fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <ShowroomScene
            cameraType={cameraType}
            isDark={isDark}
            trackingMode={trackingMode}
            preset={preset}
            zoomFactor={zoomFactor}
            resetSignal={resetSignal}
            controlsRef={controlsRef}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
