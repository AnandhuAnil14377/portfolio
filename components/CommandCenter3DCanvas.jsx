"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const CITY_BUILDINGS = [
  { x: -1.4, z: -0.9, w: 0.48, h: 1.5, d: 0.48 },
  { x: -0.7, z: -1.2, w: 0.52, h: 2.35, d: 0.52 },
  { x: 0.0, z: -0.6, w: 0.65, h: 3.1, d: 0.65 },
  { x: 0.85, z: -1.0, w: 0.5, h: 2.1, d: 0.5 },
  { x: 1.5, z: -0.4, w: 0.45, h: 1.35, d: 0.45 },
  { x: -1.1, z: 0.1, w: 0.54, h: 1.85, d: 0.54 },
  { x: -0.3, z: 0.35, w: 0.6, h: 2.6, d: 0.6 },
  { x: 0.6, z: 0.25, w: 0.58, h: 2.45, d: 0.58 },
  { x: 1.35, z: 0.55, w: 0.45, h: 1.6, d: 0.45 },
  { x: -0.8, z: 1.0, w: 0.48, h: 1.25, d: 0.48 },
  { x: 0.2, z: 1.05, w: 0.52, h: 1.75, d: 0.52 },
  { x: 1.0, z: 1.15, w: 0.42, h: 1.1, d: 0.42 },
];

function WireframeCity({ speed = 0.25, zoom = 1 }) {
  const groupRef = useRef(null);

  useFrame((state, delta) => {
    const g = groupRef.current;
    if (!g) return;
    g.rotation.y += delta * speed * 0.6;
    const targetScale = 0.85 + zoom * 0.25;
    g.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);
  });

  return (
    <group ref={groupRef} position={[0, -0.85, 0]}>
      {CITY_BUILDINGS.map((b, idx) => (
        <group key={idx} position={[b.x, b.h / 2, b.z]}>
          {/* Solid dark core */}
          <mesh>
            <boxGeometry args={[b.w, b.h, b.d]} />
            <meshStandardMaterial
              color="#05141a"
              transparent
              opacity={0.82}
              roughness={0.3}
            />
          </mesh>
          {/* Glowing cyan wireframe edges */}
          <mesh>
            <boxGeometry args={[b.w + 0.01, b.h + 0.01, b.d + 0.01]} />
            <meshBasicMaterial
              color={idx === 2 ? "#67e8f9" : "#22d3ee"}
              wireframe
              transparent
              opacity={idx === 2 ? 0.9 : 0.45}
            />
          </mesh>
        </group>
      ))}

      {/* Base cyber grid */}
      <gridHelper args={[10, 22, "#22d3ee", "#0b2b36"]} position={[0, 0, 0]} />
    </group>
  );
}

function WireframeGlobe({ speed = 0.3, zoom = 1 }) {
  const groupRef = useRef(null);
  const ringRef = useRef(null);

  const dotPositions = useMemo(() => {
    const count = 900;
    const arr = new Float32Array(count * 3);
    const phi = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = phi * i;
      const r = 1.48;
      arr[i * 3] = Math.cos(theta) * radius * r;
      arr[i * 3 + 1] = y * r;
      arr[i * 3 + 2] = Math.sin(theta) * radius * r;
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * speed * 0.75;
      const targetScale = 0.85 + zoom * 0.25;
      groupRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.08
      );
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.25;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Wireframe latitude/longitude sphere */}
      <mesh>
        <sphereGeometry args={[1.44, 24, 18]} />
        <meshBasicMaterial color="#0e7490" wireframe transparent opacity={0.35} />
      </mesh>

      {/* Fibonacci point cloud globe */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dotPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#67e8f9"
          size={0.04}
          transparent
          opacity={0.9}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Orbital data ring */}
      <mesh ref={ringRef} rotation={[1.15, 0.35, 0]}>
        <torusGeometry args={[1.9, 0.012, 16, 96]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.55} />
      </mesh>
    </group>
  );
}

export default function CommandCenter3DCanvas({
  mode = "city",
  speed = 0.35,
  zoom = 0.6,
}) {
  return (
    <Canvas
      camera={{ position: [0, 0.9, 5.2], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.8} />
      <pointLight position={[4, 4, 4]} intensity={2} color="#22d3ee" />
      {mode === "globe" ? (
        <WireframeGlobe speed={speed} zoom={zoom} />
      ) : (
        <WireframeCity speed={speed} zoom={zoom} />
      )}
    </Canvas>
  );
}
