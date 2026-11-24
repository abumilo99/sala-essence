"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const YELLOW = "#ffde59";

function Scene({ active }: { active: boolean }) {
  const group = useRef<THREE.Group>(null);
  const points = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 240;
    const array = new Float32Array(count * 3);

    for (let index = 0; index < count; index += 1) {
      const radius = 2.4 + Math.random() * 2.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      array[index * 3] = radius * Math.sin(phi) * Math.cos(theta);
      array[index * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.75;
      array[index * 3 + 2] = radius * Math.cos(phi) * 0.5;
    }

    return array;
  }, []);

  useFrame((_, delta) => {
    if (!active) return;
    const step = Math.min(delta, 0.05);

    if (group.current) group.current.rotation.z += step * 0.018;
    if (points.current) {
      points.current.rotation.y -= step * 0.03;
      points.current.rotation.x = Math.sin(performance.now() * 0.0001) * 0.08;
    }
  });

  return (
    <group ref={group}>
      <mesh rotation={[1.18, 0.35, 0]}>
        <torusGeometry args={[2.55, 0.004, 4, 160]} />
        <meshBasicMaterial color={YELLOW} transparent opacity={0.55} />
      </mesh>
      <mesh rotation={[-0.95, 0.85, 0.2]}>
        <torusGeometry args={[3.05, 0.003, 4, 160]} />
        <meshBasicMaterial color={YELLOW} transparent opacity={0.3} />
      </mesh>
      <mesh rotation={[1.45, -0.55, -0.15]}>
        <torusGeometry args={[3.55, 0.0025, 4, 160]} />
        <meshBasicMaterial color={YELLOW} transparent opacity={0.16} />
      </mesh>

      <points ref={points}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color={YELLOW}
          size={0.03}
          sizeAttenuation
          transparent
          opacity={0.7}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

export default function AmbientHalo({ active }: { active: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 8], fov: 42 }}
      gl={{
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
        stencil: false,
      }}
      frameloop={active ? "always" : "never"}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      aria-hidden="true"
    >
      <Scene active={active} />
    </Canvas>
  );
}
