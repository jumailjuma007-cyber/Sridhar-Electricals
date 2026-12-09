"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CameraId } from "@/data/cameras";

interface CameraModelProps {
  type: CameraId;
  isDark?: boolean;
  showFov?: boolean;
  aimTarget?: THREE.Vector3 | null;
  autoFloat?: boolean;
}

function useCameraMaterials(isDark: boolean) {
  return useMemo(() => {
    const bodyColor = isDark ? "#D7E8D0" : "#F3F8F1";
    const trimColor = isDark ? "#183D2B" : "#1D3B2A";
    const pistachio = "#B7D7A8";
    const deepGreen = "#10291D";
    const accentGlow = isDark ? "#B7D7A8" : "#6FA85B";

    return {
      body: new THREE.MeshStandardMaterial({
        color: bodyColor,
        metalness: 0.28,
        roughness: 0.34,
      }),
      trim: new THREE.MeshStandardMaterial({
        color: trimColor,
        metalness: 0.4,
        roughness: 0.45,
      }),
      pistachio: new THREE.MeshStandardMaterial({
        color: pistachio,
        metalness: 0.25,
        roughness: 0.35,
      }),
      darkMetal: new THREE.MeshStandardMaterial({
        color: deepGreen,
        metalness: 0.55,
        roughness: 0.38,
      }),
      lens: new THREE.MeshStandardMaterial({
        color: "#07120C",
        metalness: 0.92,
        roughness: 0.08,
        emissive: new THREE.Color("#183D2B"),
        emissiveIntensity: 0.55,
      }),
      glass: new THREE.MeshPhysicalMaterial({
        color: "#10291D",
        metalness: 0.15,
        roughness: 0.08,
        transparent: true,
        opacity: 0.42,
        transmission: 0.35,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
      irLed: new THREE.MeshBasicMaterial({ color: "#FF6B5B" }),
      recLed: new THREE.MeshBasicMaterial({ color: "#8FC07A" }),
      solarCell: new THREE.MeshStandardMaterial({
        color: "#10291D",
        metalness: 0.65,
        roughness: 0.22,
      }),
      thermalLens: new THREE.MeshStandardMaterial({
        color: "#2C3530",
        metalness: 0.88,
        roughness: 0.15,
        emissive: new THREE.Color("#B7D7A8"),
        emissiveIntensity: 0.18,
      }),
      aiGlow: new THREE.MeshBasicMaterial({ color: accentGlow }),
      fovFill: new THREE.MeshBasicMaterial({
        color: accentGlow,
        transparent: true,
        opacity: 0.1,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
      fovWire: new THREE.MeshBasicMaterial({
        color: accentGlow,
        wireframe: true,
        transparent: true,
        opacity: 0.22,
        depthWrite: false,
      }),
    };
  }, [isDark]);
}

function FovCone({
  radius = 2.2,
  length = 3.8,
  zOffset = 1.2,
  materials,
}: {
  radius?: number;
  length?: number;
  zOffset?: number;
  materials: ReturnType<typeof useCameraMaterials>;
}) {
  const geo = useMemo(() => {
    const g = new THREE.ConeGeometry(radius, length, 32, 1, true);
    g.translate(0, -length / 2, 0);
    g.rotateX(-Math.PI / 2);
    return g;
  }, [radius, length]);

  return (
    <group position={[0, 0, zOffset]}>
      <mesh geometry={geo} material={materials.fovFill} />
      <mesh geometry={geo} material={materials.fovWire} />
    </group>
  );
}

export function CameraModel({
  type,
  isDark = false,
  showFov = false,
  aimTarget = null,
  autoFloat = false,
}: CameraModelProps) {
  const mats = useCameraMaterials(isDark);
  const rootRef = useRef<THREE.Group>(null);
  const aimRef = useRef<THREE.Group>(null);
  const smoothTarget = useRef(new THREE.Vector3(0, 0, 4));

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (autoFloat && rootRef.current) {
      rootRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.4) * 0.08;
    }
    if (aimRef.current && aimTarget) {
      smoothTarget.current.lerp(aimTarget, 1 - Math.exp(-dt * 5));
      aimRef.current.lookAt(smoothTarget.current);
    }
  });

  const renderCamera = () => {
    switch (type) {
      case "bullet":
        return (
          <group>
            {/* Wall plate & arm */}
            <mesh position={[0, 0, -1.25]} rotation={[Math.PI / 2, 0, 0]} material={mats.darkMetal} castShadow>
              <cylinderGeometry args={[0.38, 0.38, 0.1, 32]} />
            </mesh>
            <mesh position={[0, 0, -0.85]} rotation={[Math.PI / 2, 0, 0]} material={mats.trim} castShadow>
              <cylinderGeometry args={[0.09, 0.09, 0.78, 24]} />
            </mesh>
            <group ref={aimRef} position={[0, 0, -0.45]}>
              <mesh material={mats.darkMetal} castShadow>
                <sphereGeometry args={[0.18, 20, 16]} />
              </mesh>
              <mesh position={[0, 0, 0.72]} rotation={[Math.PI / 2, 0, 0]} material={mats.body} castShadow>
                <cylinderGeometry args={[0.36, 0.36, 1.35, 36]} />
              </mesh>
              {/* Sunshield hood */}
              <mesh position={[0, 0.4, 0.78]} material={mats.pistachio} castShadow>
                <boxGeometry args={[0.82, 0.07, 1.55]} />
              </mesh>
              <mesh position={[0, 0, 1.4]} rotation={[Math.PI / 2, 0, 0]} material={mats.darkMetal}>
                <cylinderGeometry args={[0.37, 0.37, 0.07, 36]} />
              </mesh>
              <mesh position={[0, 0, 1.44]} rotation={[Math.PI / 2, 0, 0]} material={mats.lens}>
                <cylinderGeometry args={[0.17, 0.17, 0.08, 28]} />
              </mesh>
              <mesh position={[0, 0, 1.44]} material={mats.body}>
                <torusGeometry args={[0.21, 0.035, 12, 32]} />
              </mesh>
              {Array.from({ length: 10 }).map((_, i) => {
                const a = (i / 10) * Math.PI * 2;
                return (
                  <mesh key={i} position={[Math.cos(a) * 0.29, Math.sin(a) * 0.29, 1.44]} material={mats.irLed}>
                    <sphereGeometry args={[0.028, 10, 10]} />
                  </mesh>
                );
              })}
              <mesh position={[0.36, 0.1, 0.55]} material={mats.recLed}>
                <sphereGeometry args={[0.04, 12, 12]} />
              </mesh>
              {showFov && <FovCone radius={2.1} length={3.8} zOffset={1.5} materials={mats} />}
            </group>
          </group>
        );

      case "dome":
        return (
          <group>
            <mesh position={[0, 0, -1.1]} rotation={[Math.PI / 2, 0, 0]} material={mats.darkMetal} castShadow>
              <cylinderGeometry args={[0.42, 0.42, 0.1, 32]} />
            </mesh>
            <mesh position={[0, 0, -0.75]} rotation={[Math.PI / 2, 0, 0]} material={mats.trim} castShadow>
              <cylinderGeometry args={[0.09, 0.09, 0.65, 24]} />
            </mesh>
            <group position={[0, 0, -0.38]} rotation={[0.32, 0, 0]}>
              <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.body} castShadow>
                <cylinderGeometry args={[0.75, 0.78, 0.18, 40]} />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.1]} material={mats.pistachio}>
                <torusGeometry args={[0.72, 0.04, 14, 40]} />
              </mesh>
              <mesh position={[0, 0, 0.08]} rotation={[Math.PI / 2, 0, 0]} material={mats.glass}>
                <sphereGeometry args={[0.62, 36, 22, 0, Math.PI * 2, 0, Math.PI / 2]} />
              </mesh>
              <group ref={aimRef} position={[0, 0, 0.18]}>
                <mesh material={mats.darkMetal}>
                  <sphereGeometry args={[0.26, 24, 18]} />
                </mesh>
                <mesh position={[0, 0, 0.2]} rotation={[Math.PI / 2, 0, 0]} material={mats.lens}>
                  <cylinderGeometry args={[0.12, 0.12, 0.18, 24]} />
                </mesh>
                <mesh position={[0, 0, 0.29]} material={mats.pistachio}>
                  <torusGeometry args={[0.13, 0.028, 10, 28]} />
                </mesh>
                {showFov && <FovCone radius={2.4} length={3.6} zOffset={0.32} materials={mats} />}
              </group>
            </group>
          </group>
        );

      case "ptz":
        return (
          <group position={[0, -0.25, 0]}>
            <mesh position={[0, 0.75, -1.15]} rotation={[Math.PI / 2, 0, 0]} material={mats.darkMetal} castShadow>
              <cylinderGeometry args={[0.4, 0.4, 0.1, 32]} />
            </mesh>
            <mesh position={[0, 0.75, -0.62]} rotation={[Math.PI / 2, 0, 0]} material={mats.body} castShadow>
              <cylinderGeometry args={[0.09, 0.09, 1.05, 24]} />
            </mesh>
            <mesh position={[0, 0.65, -0.1]} material={mats.body} castShadow>
              <cylinderGeometry args={[0.52, 0.52, 0.48, 36]} />
            </mesh>
            <mesh position={[0, 0.4, -0.1]} material={mats.pistachio}>
              <cylinderGeometry args={[0.58, 0.58, 0.06, 36]} />
            </mesh>
            <mesh position={[0, 0.4, -0.1]} material={mats.glass}>
              <sphereGeometry args={[0.52, 36, 22, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
            </mesh>
            <group ref={aimRef} position={[0, 0.18, -0.1]}>
              <mesh material={mats.darkMetal}>
                <sphereGeometry args={[0.24, 24, 18]} />
              </mesh>
              <mesh position={[0, 0, 0.2]} rotation={[Math.PI / 2, 0, 0]} material={mats.lens}>
                <cylinderGeometry args={[0.12, 0.12, 0.22, 24]} />
              </mesh>
              <mesh position={[0, 0, 0.31]} material={mats.pistachio}>
                <torusGeometry args={[0.13, 0.03, 10, 28]} />
              </mesh>
              {showFov && <FovCone radius={1.4} length={4.8} zOffset={0.34} materials={mats} />}
            </group>
          </group>
        );

      case "turret":
        return (
          <group>
            <mesh position={[0, 0, -1.05]} rotation={[Math.PI / 2, 0, 0]} material={mats.darkMetal} castShadow>
              <cylinderGeometry args={[0.42, 0.42, 0.1, 32]} />
            </mesh>
            <mesh position={[0, 0, -0.7]} rotation={[Math.PI / 2, 0, 0]} material={mats.trim} castShadow>
              <cylinderGeometry args={[0.09, 0.09, 0.65, 24]} />
            </mesh>
            <group ref={aimRef} position={[0, 0, -0.32]} rotation={[0.22, 0, 0]}>
              <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.body} castShadow>
                <cylinderGeometry args={[0.68, 0.72, 0.22, 36]} />
              </mesh>
              <mesh position={[0, 0, 0.28]} material={mats.darkMetal} castShadow>
                <sphereGeometry args={[0.48, 28, 22]} />
              </mesh>
              <mesh position={[0, 0, 0.7]} rotation={[Math.PI / 2, 0, 0]} material={mats.lens}>
                <cylinderGeometry args={[0.18, 0.18, 0.12, 28]} />
              </mesh>
              <mesh position={[0, 0, 0.66]} material={mats.pistachio}>
                <torusGeometry args={[0.23, 0.032, 10, 32]} />
              </mesh>
              {Array.from({ length: 8 }).map((_, i) => {
                const a = (i / 8) * Math.PI * 2;
                return (
                  <mesh key={i} position={[Math.cos(a) * 0.34, Math.sin(a) * 0.34, 0.64]} material={mats.irLed}>
                    <sphereGeometry args={[0.03, 10, 10]} />
                  </mesh>
                );
              })}
              {showFov && <FovCone radius={2.3} length={3.6} zOffset={0.78} materials={mats} />}
            </group>
          </group>
        );

      case "fisheye":
        return (
          <group>
            <mesh position={[0, 0, -0.95]} rotation={[Math.PI / 2, 0, 0]} material={mats.darkMetal} castShadow>
              <cylinderGeometry args={[0.46, 0.46, 0.1, 32]} />
            </mesh>
            <mesh position={[0, 0, -0.62]} rotation={[Math.PI / 2, 0, 0]} material={mats.trim} castShadow>
              <cylinderGeometry args={[0.1, 0.1, 0.6, 24]} />
            </mesh>
            <group ref={aimRef} position={[0, 0, -0.28]}>
              <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.body} castShadow>
                <cylinderGeometry args={[0.88, 0.92, 0.18, 44]} />
              </mesh>
              <mesh position={[0, 0, 0.1]} material={mats.pistachio}>
                <torusGeometry args={[0.74, 0.035, 12, 44]} />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.08]} material={mats.glass}>
                <sphereGeometry args={[0.68, 36, 22, 0, Math.PI * 2, 0, Math.PI / 2]} />
              </mesh>
              <mesh position={[0, 0, 0.44]} material={mats.darkMetal}>
                <sphereGeometry args={[0.2, 20, 16]} />
              </mesh>
              <mesh position={[0, 0, 0.6]} rotation={[Math.PI / 2, 0, 0]} material={mats.lens}>
                <cylinderGeometry args={[0.15, 0.15, 0.08, 24]} />
              </mesh>
              {showFov && <FovCone radius={3.1} length={3.2} zOffset={0.68} materials={mats} />}
            </group>
          </group>
        );

      case "box":
        return (
          <group>
            <mesh position={[0, 0, -1.15]} rotation={[Math.PI / 2, 0, 0]} material={mats.darkMetal} castShadow>
              <cylinderGeometry args={[0.4, 0.4, 0.1, 32]} />
            </mesh>
            <mesh position={[0, 0, -0.78]} rotation={[Math.PI / 2, 0, 0]} material={mats.trim} castShadow>
              <cylinderGeometry args={[0.09, 0.09, 0.68, 24]} />
            </mesh>
            <group ref={aimRef} position={[0, 0, -0.38]}>
              <mesh position={[0, 0, 0.7]} material={mats.body} castShadow>
                <boxGeometry args={[0.84, 0.72, 1.5]} />
              </mesh>
              <mesh position={[0, 0.39, 0.7]} material={mats.pistachio}>
                <boxGeometry args={[0.88, 0.06, 1.56]} />
              </mesh>
              <mesh position={[0, 0, 1.48]} material={mats.darkMetal}>
                <boxGeometry args={[0.88, 0.12, 0.14]} />
              </mesh>
              <mesh position={[0, 0, 1.66]} rotation={[Math.PI / 2, 0, 0]} material={mats.darkMetal} castShadow>
                <cylinderGeometry args={[0.28, 0.32, 0.42, 32]} />
              </mesh>
              <mesh position={[0, 0, 1.9]} rotation={[Math.PI / 2, 0, 0]} material={mats.lens}>
                <cylinderGeometry args={[0.2, 0.2, 0.08, 28]} />
              </mesh>
              <mesh position={[0.34, 0.22, 1.3]} material={mats.recLed}>
                <sphereGeometry args={[0.04, 10, 10]} />
              </mesh>
              {showFov && <FovCone radius={2.0} length={4.0} zOffset={1.96} materials={mats} />}
            </group>
          </group>
        );

      case "wifi":
        return (
          <group>
            {/* Compact stand + dual antennas */}
            <mesh position={[0, -0.58, 0]} material={mats.darkMetal} castShadow>
              <cylinderGeometry args={[0.45, 0.52, 0.12, 32]} />
            </mesh>
            <mesh position={[0, -0.34, 0]} material={mats.trim} castShadow>
              <cylinderGeometry args={[0.1, 0.14, 0.42, 24]} />
            </mesh>
            <group ref={aimRef} position={[0, 0, 0]}>
              <mesh material={mats.body} castShadow>
                <sphereGeometry args={[0.48, 32, 24]} />
              </mesh>
              <mesh position={[0, 0, 0.36]} rotation={[Math.PI / 2, 0, 0]} material={mats.darkMetal}>
                <cylinderGeometry args={[0.24, 0.24, 0.16, 28]} />
              </mesh>
              <mesh position={[0, 0, 0.45]} rotation={[Math.PI / 2, 0, 0]} material={mats.lens}>
                <cylinderGeometry args={[0.14, 0.14, 0.06, 24]} />
              </mesh>
              <mesh position={[0, 0.24, 0.38]} material={mats.recLed}>
                <sphereGeometry args={[0.035, 10, 10]} />
              </mesh>
              {/* Twin Wi-Fi Antennas */}
              <mesh position={[-0.48, 0.38, -0.1]} rotation={[0, 0, 0.22]} material={mats.pistachio} castShadow>
                <cylinderGeometry args={[0.035, 0.045, 0.95, 16]} />
              </mesh>
              <mesh position={[0.48, 0.38, -0.1]} rotation={[0, 0, -0.22]} material={mats.pistachio} castShadow>
                <cylinderGeometry args={[0.035, 0.045, 0.95, 16]} />
              </mesh>
              {showFov && <FovCone radius={2.2} length={3.5} zOffset={0.52} materials={mats} />}
            </group>
          </group>
        );

      case "ip":
        return (
          <group>
            <mesh position={[0, 0, -1.2]} rotation={[Math.PI / 2, 0, 0]} material={mats.darkMetal} castShadow>
              <cylinderGeometry args={[0.4, 0.4, 0.1, 32]} />
            </mesh>
            <mesh position={[0, 0, -0.82]} rotation={[Math.PI / 2, 0, 0]} material={mats.trim} castShadow>
              <cylinderGeometry args={[0.085, 0.085, 0.7, 24]} />
            </mesh>
            <group ref={aimRef} position={[0, 0, -0.4]}>
              {/* Octagonal chamfered PoE IP housing */}
              <mesh position={[0, 0, 0.65]} rotation={[Math.PI / 2, Math.PI / 8, 0]} material={mats.body} castShadow>
                <cylinderGeometry args={[0.38, 0.38, 1.35, 8]} />
              </mesh>
              <mesh position={[0, 0, 0.65]} rotation={[Math.PI / 2, Math.PI / 8, 0]} material={mats.pistachio}>
                <cylinderGeometry args={[0.4, 0.4, 0.16, 8]} />
              </mesh>
              <mesh position={[0, 0, 1.36]} rotation={[Math.PI / 2, 0, 0]} material={mats.lens}>
                <cylinderGeometry args={[0.2, 0.2, 0.08, 28]} />
              </mesh>
              {/* RJ45 PoE weatherproof tail gland */}
              <mesh position={[0, -0.35, -0.12]} rotation={[0.5, 0, 0]} material={mats.darkMetal}>
                <cylinderGeometry args={[0.055, 0.055, 0.55, 16]} />
              </mesh>
              <mesh position={[0, -0.58, -0.25]} material={mats.pistachio}>
                <boxGeometry args={[0.14, 0.14, 0.22]} />
              </mesh>
              {showFov && <FovCone radius={2.1} length={3.8} zOffset={1.42} materials={mats} />}
            </group>
          </group>
        );

      case "analog":
        return (
          <group>
            <mesh position={[0, 0, -1.15]} rotation={[Math.PI / 2, 0, 0]} material={mats.darkMetal} castShadow>
              <cylinderGeometry args={[0.38, 0.38, 0.1, 32]} />
            </mesh>
            <mesh position={[0, 0, -0.78]} rotation={[Math.PI / 2, 0, 0]} material={mats.trim} castShadow>
              <cylinderGeometry args={[0.08, 0.08, 0.68, 24]} />
            </mesh>
            <group ref={aimRef} position={[0, 0, -0.4]}>
              <mesh position={[0, 0, 0.55]} rotation={[Math.PI / 2, 0, 0]} material={mats.body} castShadow>
                <cylinderGeometry args={[0.3, 0.34, 1.15, 28]} />
              </mesh>
              {/* Varifocal adjustment rings */}
              <mesh position={[0, 0, 0.95]} rotation={[Math.PI / 2, 0, 0]} material={mats.pistachio}>
                <cylinderGeometry args={[0.33, 0.33, 0.14, 28]} />
              </mesh>
              <mesh position={[0, 0, 1.16]} rotation={[Math.PI / 2, 0, 0]} material={mats.lens}>
                <cylinderGeometry args={[0.17, 0.17, 0.08, 24]} />
              </mesh>
              {/* Dual BNC + 12V DC Pigtail */}
              <mesh position={[-0.1, -0.32, 0.05]} rotation={[0.45, 0, 0]} material={mats.darkMetal}>
                <cylinderGeometry args={[0.03, 0.03, 0.48, 12]} />
              </mesh>
              <mesh position={[0.1, -0.32, 0.05]} rotation={[0.45, 0, 0]} material={mats.pistachio}>
                <cylinderGeometry args={[0.03, 0.03, 0.48, 12]} />
              </mesh>
              {showFov && <FovCone radius={2.0} length={3.6} zOffset={1.22} materials={mats} />}
            </group>
          </group>
        );

      case "solar":
        return (
          <group>
            {/* Pole mount & angled solar panel */}
            <mesh position={[0, -0.1, -1.05]} rotation={[Math.PI / 2, 0, 0]} material={mats.darkMetal} castShadow>
              <cylinderGeometry args={[0.38, 0.38, 0.1, 32]} />
            </mesh>
            <mesh position={[0, 0.32, -0.55]} material={mats.trim} castShadow>
              <cylinderGeometry args={[0.06, 0.06, 0.9, 16]} />
            </mesh>
            {/* Solar Panel */}
            <group position={[0, 0.85, -0.22]} rotation={[0.38, 0, 0]}>
              <mesh material={mats.body} castShadow>
                <boxGeometry args={[1.65, 0.06, 1.08]} />
              </mesh>
              <mesh position={[0, 0.035, 0]} material={mats.solarCell}>
                <boxGeometry args={[1.52, 0.02, 0.95]} />
              </mesh>
              <mesh position={[0, 0.048, 0]} material={mats.pistachio}>
                <boxGeometry args={[1.52, 0.005, 0.02]} />
              </mesh>
            </group>
            {/* 4G Antenna */}
            <mesh position={[-0.45, 0.22, -0.45]} material={mats.darkMetal}>
              <cylinderGeometry args={[0.025, 0.03, 0.55, 12]} />
            </mesh>
            {/* Camera + Battery Pod */}
            <group ref={aimRef} position={[0, -0.12, -0.25]}>
              <mesh position={[0, 0, 0.45]} material={mats.body} castShadow>
                <boxGeometry args={[0.56, 0.5, 0.95]} />
              </mesh>
              <mesh position={[0, -0.26, 0.45]} material={mats.pistachio}>
                <boxGeometry args={[0.52, 0.12, 0.85]} />
              </mesh>
              <mesh position={[0, 0.02, 0.95]} rotation={[Math.PI / 2, 0, 0]} material={mats.lens}>
                <cylinderGeometry args={[0.16, 0.16, 0.08, 24]} />
              </mesh>
              {showFov && <FovCone radius={2.2} length={3.6} zOffset={1.02} materials={mats} />}
            </group>
          </group>
        );

      case "thermal":
        return (
          <group>
            <mesh position={[0, 0, -1.15]} rotation={[Math.PI / 2, 0, 0]} material={mats.darkMetal} castShadow>
              <cylinderGeometry args={[0.42, 0.42, 0.1, 32]} />
            </mesh>
            <mesh position={[0, 0, -0.78]} rotation={[Math.PI / 2, 0, 0]} material={mats.trim} castShadow>
              <cylinderGeometry args={[0.1, 0.1, 0.68, 24]} />
            </mesh>
            <group ref={aimRef} position={[0, 0, -0.38]}>
              <mesh position={[0, 0, 0.68]} material={mats.darkMetal} castShadow>
                <boxGeometry args={[0.92, 0.62, 1.45]} />
              </mesh>
              {/* Heat-sink fins */}
              {[-0.36, -0.18, 0, 0.18, 0.36].map((x, idx) => (
                <mesh key={idx} position={[x, 0.36, 0.68]} material={mats.pistachio}>
                  <boxGeometry args={[0.04, 0.14, 1.3]} />
                </mesh>
              ))}
              {/* Large Germanium Thermal Lens */}
              <mesh position={[-0.2, 0, 1.44]} rotation={[Math.PI / 2, 0, 0]} material={mats.thermalLens}>
                <cylinderGeometry args={[0.2, 0.22, 0.14, 28]} />
              </mesh>
              {/* Secondary Optical Lens */}
              <mesh position={[0.24, 0.05, 1.44]} rotation={[Math.PI / 2, 0, 0]} material={mats.lens}>
                <cylinderGeometry args={[0.11, 0.11, 0.1, 24]} />
              </mesh>
              {showFov && <FovCone radius={1.9} length={4.2} zOffset={1.52} materials={mats} />}
            </group>
          </group>
        );

      case "ai":
        return (
          <group>
            <mesh position={[0, 0, -1.15]} rotation={[Math.PI / 2, 0, 0]} material={mats.darkMetal} castShadow>
              <cylinderGeometry args={[0.42, 0.42, 0.1, 32]} />
            </mesh>
            <mesh position={[0, 0, -0.78]} rotation={[Math.PI / 2, 0, 0]} material={mats.trim} castShadow>
              <cylinderGeometry args={[0.09, 0.09, 0.68, 24]} />
            </mesh>
            <group ref={aimRef} position={[0, 0, -0.38]}>
              <mesh position={[0, 0, 0.65]} material={mats.body} castShadow>
                <boxGeometry args={[0.78, 0.58, 1.35]} />
              </mesh>
              {/* Glowing AI Neural Ring */}
              <mesh position={[0, 0, 1.34]} material={mats.aiGlow}>
                <torusGeometry args={[0.24, 0.025, 14, 36]} />
              </mesh>
              <mesh position={[0, 0, 1.34]} rotation={[Math.PI / 2, 0, 0]} material={mats.lens}>
                <cylinderGeometry args={[0.18, 0.18, 0.08, 28]} />
              </mesh>
              {/* Side AI Cooling Vents */}
              {[-0.25, 0, 0.25].map((z, idx) => (
                <mesh key={idx} position={[0.4, 0, 0.65 + z]} material={mats.pistachio}>
                  <boxGeometry args={[0.03, 0.34, 0.08]} />
                </mesh>
              ))}
              {showFov && <FovCone radius={2.3} length={4.0} zOffset={1.4} materials={mats} />}
            </group>
          </group>
        );
    }
  };

  return <group ref={rootRef}>{renderCamera()}</group>;
}
