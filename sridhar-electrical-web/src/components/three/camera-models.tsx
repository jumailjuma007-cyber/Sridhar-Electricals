"use client";

import { RoundedBox } from "@react-three/drei";
import type { ReactNode } from "react";

/* Shared material presets — warm ivory shell, graphite trim, pistachio accent. */

function Shell({ color = "#eef3e8" }: { color?: string }) {
  return (
    <meshStandardMaterial
      color={color}
      metalness={0.32}
      roughness={0.38}
      envMapIntensity={0.9}
    />
  );
}

function Trim({ color = "#20342a" }: { color?: string }) {
  return (
    <meshStandardMaterial
      color={color}
      metalness={0.72}
      roughness={0.28}
      envMapIntensity={1.1}
    />
  );
}

function Glass() {
  return (
    <meshPhysicalMaterial
      color="#0b1511"
      metalness={0.45}
      roughness={0.06}
      clearcoat={1}
      clearcoatRoughness={0.06}
      transparent
      opacity={0.88}
      envMapIntensity={1.4}
    />
  );
}

function Accent({ color = "#b7d7a8", intensity = 0.55 }: { color?: string; intensity?: number }) {
  return (
    <meshStandardMaterial
      color={color}
      emissive={color}
      emissiveIntensity={intensity}
      metalness={0.35}
      roughness={0.3}
    />
  );
}

function Lens({
  radius = 0.16,
  depth = 0.1,
  position = [0, 0, 0],
  glow = "#b7d7a8",
}: {
  radius?: number;
  depth?: number;
  position?: [number, number, number];
  glow?: string;
}) {
  return (
    <group position={position}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[radius, radius * 1.04, depth, 40]} />
        <meshStandardMaterial color="#0a120e" metalness={0.9} roughness={0.16} />
      </mesh>
      <mesh position={[0, 0, depth / 2 + 0.004]}>
        <sphereGeometry args={[radius * 0.58, 28, 24]} />
        <meshPhysicalMaterial
          color="#08100c"
          metalness={0.5}
          roughness={0.02}
          clearcoat={1}
          envMapIntensity={1.5}
        />
      </mesh>
      <mesh position={[0, 0, depth / 2 + 0.006]}>
        <ringGeometry args={[radius * 0.64, radius * 0.8, 48]} />
        <Accent color={glow} intensity={0.45} />
      </mesh>
    </group>
  );
}

function Screw({
  position,
  rotation = [Math.PI / 2, 0, 0],
  color = "#c8d3c4",
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  color?: string;
}) {
  return (
    <mesh position={position} rotation={rotation}>
      <cylinderGeometry args={[0.024, 0.024, 0.02, 16]} />
      <meshStandardMaterial color={color} metalness={0.85} roughness={0.3} />
    </mesh>
  );
}

function Antenna({
  position,
  tilt = 0,
  height = 0.6,
}: {
  position: [number, number, number];
  tilt?: number;
  height?: number;
}) {
  return (
    <group position={position} rotation={[0, 0, tilt]}>
      <mesh position={[0, height / 2, 0]}>
        <cylinderGeometry args={[0.018, 0.026, height, 16]} />
        <Trim color="#1b2a22" />
      </mesh>
      <mesh position={[0, height, 0]}>
        <sphereGeometry args={[0.026, 16, 12]} />
        <Accent intensity={0.35} />
      </mesh>
    </group>
  );
}

function Bracket({
  y = -0.55,
  color = "#dfe8d8",
}: {
  y?: number;
  color?: string;
}) {
  return (
    <group position={[0, y, -0.18]}>
      <RoundedBox args={[0.46, 0.07, 0.3]} radius={0.02} smoothness={3}>
        <Shell color={color} />
      </RoundedBox>
      <mesh position={[0, 0.12, 0.02]} rotation={[0.18, 0, 0]}>
        <cylinderGeometry args={[0.06, 0.07, 0.24, 20]} />
        <Trim color="#b9c6b4" />
      </mesh>
    </group>
  );
}

export type CameraModelType =
  | "dome"
  | "bullet"
  | "ptz"
  | "turret"
  | "fisheye"
  | "box"
  | "wifi"
  | "ip"
  | "analog"
  | "solar"
  | "thermal"
  | "ai";

/* ------------------------------------------------------------------ */

function Dome() {
  return (
    <group position={[0, 0.05, 0]}>
      <mesh position={[0, 0, -0.2]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.6, 0.64, 0.2, 64]} />
        <Shell />
      </mesh>
      <mesh position={[0, 0, -0.1]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.575, 0.022, 16, 64]} />
        <Accent intensity={0.3} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <sphereGeometry args={[0.55, 48, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <Glass />
      </mesh>
      <group position={[0, 0, 0.14]} rotation={[0.32, 0, 0]}>
        <Lens radius={0.145} depth={0.11} />
      </group>
    </group>
  );
}

function Bullet() {
  return (
    <group>
      <mesh position={[0, 0, 0.12]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.265, 0.29, 0.92, 48]} />
        <Shell />
      </mesh>
      <mesh position={[0, 0, -0.36]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.29, 0.27, 0.1, 48]} />
        <Trim color="#c9d5c5" />
      </mesh>
      <mesh position={[0, 0.265, 0.1]}>
        <RoundedBox args={[0.52, 0.09, 0.98]} radius={0.035} smoothness={4}>
          <Shell color="#f4f8f0" />
        </RoundedBox>
      </mesh>
      <mesh position={[0, 0, 0.585]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.235, 0.03, 16, 48]} />
        <Trim color="#22362b" />
      </mesh>
      <Lens radius={0.17} depth={0.14} position={[0, 0, 0.57]} />
      <mesh position={[0, 0, 0.5]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.27, 0.012, 12, 48]} />
        <Accent intensity={0.3} />
      </mesh>
      <Bracket y={-0.46} />
    </group>
  );
}

function Ptz() {
  return (
    <group position={[0, 0.1, 0]}>
      <mesh position={[0, -0.62, 0]}>
        <cylinderGeometry args={[0.4, 0.46, 0.12, 48]} />
        <Shell color="#e6eee0" />
      </mesh>
      <mesh position={[0, -0.44, 0]}>
        <cylinderGeometry args={[0.26, 0.32, 0.28, 40]} />
        <Trim color="#c6d2c1" />
      </mesh>
      <mesh position={[-0.34, -0.08, 0]}>
        <RoundedBox args={[0.1, 0.55, 0.2]} radius={0.03} smoothness={3}>
          <Shell />
        </RoundedBox>
      </mesh>
      <mesh position={[0.34, -0.08, 0]}>
        <RoundedBox args={[0.1, 0.55, 0.2]} radius={0.03} smoothness={3}>
          <Shell />
        </RoundedBox>
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 2]} position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.46, 48]} />
        <Shell color="#f2f7ec" />
      </mesh>
      <mesh position={[0, 0.2, 0.24]}>
        <sphereGeometry args={[0.24, 40, 32]} />
        <Glass />
      </mesh>
      <Lens radius={0.135} depth={0.12} position={[0, 0.2, 0.36]} />
      <mesh position={[0, 0.2, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.41, 0.018, 12, 64]} />
        <Accent intensity={0.45} />
      </mesh>
      <mesh position={[0, -0.28, 0.22]}>
        <RoundedBox args={[0.34, 0.05, 0.12]} radius={0.02} smoothness={3}>
          <Trim color="#24382d" />
        </RoundedBox>
      </mesh>
    </group>
  );
}

function Turret() {
  return (
    <group>
      <mesh position={[0, 0, -0.26]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.5, 0.54, 0.14, 64]} />
        <Shell color="#e8f0e2" />
      </mesh>
      <mesh position={[0, 0, -0.17]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.47, 0.016, 12, 64]} />
        <Accent intensity={0.3} />
      </mesh>
      <mesh position={[0, 0.16, -0.06]}>
        <RoundedBox args={[0.26, 0.16, 0.24]} radius={0.04} smoothness={3}>
          <Trim color="#c8d4c3" />
        </RoundedBox>
      </mesh>
      <mesh position={[0, 0.02, 0.06]}>
        <sphereGeometry args={[0.38, 48, 32]} />
        <Shell color="#f3f8ee" />
      </mesh>
      <mesh position={[0, 0.02, 0.06]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.385, 0.02, 12, 64]} />
        <Trim color="#2a3f32" />
      </mesh>
      <group position={[0, 0.02, 0.18]} rotation={[0.15, 0, 0]}>
        <Lens radius={0.15} depth={0.14} position={[0, 0, 0.1]} />
      </group>
    </group>
  );
}

function Fisheye() {
  return (
    <group>
      <RoundedBox args={[0.98, 0.98, 0.14]} radius={0.08} smoothness={4} position={[0, 0, -0.1]}>
        <Shell color="#edf4e8" />
      </RoundedBox>
      <mesh position={[0, 0, 0.0]} rotation={[Math.PI / 2, 0, 0]}>
        <sphereGeometry args={[0.37, 48, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <Glass />
      </mesh>
      <mesh position={[0, 0, -0.02]}>
        <torusGeometry args={[0.36, 0.022, 16, 64]} />
        <Trim color="#24382d" />
      </mesh>
      <group position={[0, 0, 0.16]}>
        <Lens radius={0.16} depth={0.06} />
      </group>
      <Screw position={[-0.37, 0.37, 0.0]} color="#b9c6b4" />
      <Screw position={[0.37, 0.37, 0.0]} color="#b9c6b4" />
      <Screw position={[-0.37, -0.37, 0.0]} color="#b9c6b4" />
      <Screw position={[0.37, -0.37, 0.0]} color="#b9c6b4" />
    </group>
  );
}

function BoxCamera() {
  return (
    <group>
      <RoundedBox args={[1.02, 0.56, 0.62]} radius={0.06} smoothness={4}>
        <Shell />
      </RoundedBox>
      <mesh position={[0, 0.33, 0.02]}>
        <RoundedBox args={[1.12, 0.07, 0.75]} radius={0.03} smoothness={3}>
          <Shell color="#f6faf2" />
        </RoundedBox>
      </mesh>
      <mesh position={[0, 0, 0.35]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.19, 0.21, 0.2, 48]} />
        <Trim color="#20342a" />
      </mesh>
      <Lens radius={0.155} depth={0.12} position={[0, 0, 0.44]} />
      <mesh position={[0, -0.1, 0.31]}>
        <RoundedBox args={[0.3, 0.02, 0.02]} radius={0.005} smoothness={2}>
          <Accent intensity={0.4} />
        </RoundedBox>
      </mesh>
      <Bracket y={-0.46} />
    </group>
  );
}

function Wifi() {
  return (
    <group>
      <RoundedBox args={[0.66, 0.66, 0.4]} radius={0.1} smoothness={5}>
        <Shell color="#f2f7ed" />
      </RoundedBox>
      <mesh position={[0, 0, 0.2]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.19, 0.022, 14, 48]} />
        <Trim color="#22362b" />
      </mesh>
      <Lens radius={0.14} depth={0.08} position={[0, 0, 0.22]} />
      <Antenna position={[-0.2, 0.3, -0.05]} tilt={0.26} height={0.62} />
      <Antenna position={[0.2, 0.3, -0.05]} tilt={-0.26} height={0.62} />
      <mesh position={[0.22, -0.2, 0.21]}>
        <sphereGeometry args={[0.022, 16, 12]} />
        <Accent intensity={0.9} />
      </mesh>
      <mesh position={[0, -0.34, 0]}>
        <cylinderGeometry args={[0.14, 0.18, 0.06, 32]} />
        <Trim color="#c9d5c5" />
      </mesh>
    </group>
  );
}

function IpCamera() {
  return (
    <group>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <capsuleGeometry args={[0.29, 0.52, 20, 40]} />
        <Shell />
      </mesh>
      <mesh position={[0, 0, 0.48]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.255, 0.026, 16, 48]} />
        <Trim color="#22362b" />
      </mesh>
      <Lens radius={0.16} depth={0.14} position={[0, 0, 0.5]} />
      <mesh position={[0, 0, -0.18]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.295, 0.014, 12, 48]} />
        <Accent intensity={0.4} />
      </mesh>
      <mesh position={[0, 0, -0.52]}>
        <RoundedBox args={[0.26, 0.18, 0.06]} radius={0.015} smoothness={2}>
          <Trim color="#1b2c23" />
        </RoundedBox>
      </mesh>
      <mesh position={[0, -0.4, 0]}>
        <RoundedBox args={[0.18, 0.25, 0.18]} radius={0.03} smoothness={3}>
          <Shell color="#dfe9d9" />
        </RoundedBox>
      </mesh>
      <mesh position={[0, -0.55, 0]}>
        <cylinderGeometry args={[0.3, 0.32, 0.06, 48]} />
        <Shell color="#e6eee0" />
      </mesh>
    </group>
  );
}

function Analog() {
  return (
    <group>
      <RoundedBox args={[0.86, 0.52, 0.58]} radius={0.04} smoothness={4}>
        <Shell color="#f1f6ec" />
      </RoundedBox>
      <mesh position={[0, 0.3, 0.02]}>
        <RoundedBox args={[0.9, 0.05, 0.64]} radius={0.02} smoothness={3}>
          <Shell color="#e2ebdc" />
        </RoundedBox>
      </mesh>
      <mesh position={[0, 0, 0.34]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.22, 0.24, 0.24, 48]} />
        <Trim color="#c9d5c5" />
      </mesh>
      <mesh position={[0, 0, 0.47]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.235, 0.225, 0.05, 48]} />
        <Trim color="#22362b" />
      </mesh>
      <Lens radius={0.165} depth={0.1} position={[0, 0, 0.5]} />
      <mesh position={[0, 0.1, 0.3]}>
        <RoundedBox args={[0.22, 0.02, 0.02]} radius={0.004} smoothness={2}>
          <Accent intensity={0.35} />
        </RoundedBox>
      </mesh>
      <mesh position={[0, 0, -0.32]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.06, 0.07, 0.08, 24]} />
        <Trim color="#1f3328" />
      </mesh>
      <Bracket y={-0.44} color="#dfe8d8" />
    </group>
  );
}

function Solar() {
  return (
    <group>
      <group position={[0, 0.42, -0.05]} rotation={[-0.5, 0, 0]}>
        <RoundedBox args={[1.22, 0.05, 0.78]} radius={0.02} smoothness={3}>
          <meshStandardMaterial
            color="#12283a"
            metalness={0.65}
            roughness={0.28}
            envMapIntensity={1.2}
          />
        </RoundedBox>
        <mesh position={[0, 0.032, 0]}>
          <planeGeometry args={[1.1, 0.66, 5, 4]} />
          <meshStandardMaterial
            color="#1b3a51"
            wireframe
            transparent
            opacity={0.55}
          />
        </mesh>
        <mesh position={[0, -0.02, 0]}>
          <boxGeometry args={[1.26, 0.04, 0.82]} />
          <Shell color="#c7d4c2" />
        </mesh>
      </group>

      <mesh position={[0, -0.08, 0.12]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.23, 0.25, 0.7, 40]} />
        <Shell />
      </mesh>
      <Lens radius={0.15} depth={0.1} position={[0, -0.08, 0.48]} />
      <mesh position={[0, -0.08, 0.44]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.2, 0.02, 12, 40]} />
        <Trim color="#22362b" />
      </mesh>

      <RoundedBox
        args={[0.42, 0.3, 0.22]}
        radius={0.04}
        smoothness={3}
        position={[0, -0.48, 0.02]}
      >
        <Shell color="#e2ecd9" />
      </RoundedBox>
      <mesh position={[0.12, -0.48, 0.14]}>
        <sphereGeometry args={[0.02, 16, 12]} />
        <Accent intensity={0.8} />
      </mesh>

      <mesh position={[0, -0.85, -0.02]}>
        <cylinderGeometry args={[0.05, 0.05, 0.34, 20]} />
        <Trim color="#b9c6b4" />
      </mesh>
      <mesh position={[0, -1.02, -0.02]}>
        <cylinderGeometry args={[0.2, 0.22, 0.05, 32]} />
        <Shell color="#dfe8d8" />
      </mesh>
    </group>
  );
}

function Thermal() {
  return (
    <group>
      <RoundedBox args={[1.05, 0.5, 0.62]} radius={0.05} smoothness={4}>
        <Shell color="#eef4e9" />
      </RoundedBox>
      <mesh position={[0, 0.31, 0.02]}>
        <RoundedBox args={[1.1, 0.06, 0.7]} radius={0.02} smoothness={3}>
          <Shell color="#f6faf2" />
        </RoundedBox>
      </mesh>
      <mesh position={[-0.24, 0, 0.36]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.22, 0.18, 48]} />
        <Trim color="#20342a" />
      </mesh>
      <Lens radius={0.155} depth={0.1} position={[-0.24, 0, 0.46]} glow="#cfe4bf" />
      <mesh position={[0.29, 0.02, 0.34]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.11, 0.12, 0.14, 40]} />
        <Trim color="#20342a" />
      </mesh>
      <Lens radius={0.085} depth={0.08} position={[0.29, 0.02, 0.42]} glow="#e6a879" />
      <mesh position={[0.05, -0.18, 0.32]}>
        <RoundedBox args={[0.42, 0.02, 0.02]} radius={0.004} smoothness={2}>
          <Accent intensity={0.35} />
        </RoundedBox>
      </mesh>
      {[-0.3, -0.15, 0, 0.15, 0.3].map((z, index) => (
        <mesh key={index} position={[0.1, 0.38, z]}>
          <boxGeometry args={[0.62, 0.1, 0.045]} />
          <Trim color="#c9d5c5" />
        </mesh>
      ))}
      <Bracket y={-0.44} />
    </group>
  );
}

function Ai() {
  return (
    <group position={[0, 0.08, 0]}>
      <RoundedBox args={[0.52, 1.05, 0.42]} radius={0.14} smoothness={5}>
        <Shell color="#f4f8ef" />
      </RoundedBox>
      <mesh position={[0, 0.22, 0.21]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.19, 0.02, 14, 48]} />
        <Accent intensity={0.85} />
      </mesh>
      <Lens radius={0.145} depth={0.1} position={[0, 0.22, 0.22]} />
      {[
        [-0.09, -0.22],
        [0, -0.22],
        [0.09, -0.22],
        [-0.09, -0.34],
        [0, -0.34],
        [0.09, -0.34],
      ].map(([x, y], index) => (
        <mesh key={index} position={[x, y, 0.215]}>
          <sphereGeometry args={[0.012, 10, 10]} />
          <Accent intensity={0.5} />
        </mesh>
      ))}
      <mesh position={[0, -0.3, 0.215]}>
        <RoundedBox args={[0.24, 0.02, 0.01]} radius={0.004} smoothness={2}>
          <Trim color="#22362b" />
        </RoundedBox>
      </mesh>
      <mesh position={[0, -0.62, 0]}>
        <cylinderGeometry args={[0.08, 0.1, 0.24, 24]} />
        <Trim color="#c9d5c5" />
      </mesh>
      <mesh position={[0, -0.76, 0]}>
        <cylinderGeometry args={[0.28, 0.3, 0.06, 48]} />
        <Shell color="#e4eddd" />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */

export default function CameraModel({ type }: { type: CameraModelType }) {
  switch (type) {
    case "dome":
      return <Dome />;
    case "bullet":
      return <Bullet />;
    case "ptz":
      return <Ptz />;
    case "turret":
      return <Turret />;
    case "fisheye":
      return <Fisheye />;
    case "box":
      return <BoxCamera />;
    case "wifi":
      return <Wifi />;
    case "ip":
      return <IpCamera />;
    case "analog":
      return <Analog />;
    case "solar":
      return <Solar />;
    case "thermal":
      return <Thermal />;
    case "ai":
      return <Ai />;
    default:
      return <Dome />;
  }
}

export type { ReactNode };
