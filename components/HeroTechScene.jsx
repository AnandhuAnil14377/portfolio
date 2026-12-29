"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/* 3D Glowing Cyan </> Code Emblem + Orbiting Keyframe Diamonds + Gyro Ticks + Perspective Grid Floor */
function CodeEmblem3D() {
  const groupRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);
  const gyroTicksRef = useRef(null);
  const keyframeOrbitRef = useRef(null);
  const scanHaloRef = useRef(null);
  const ptsRef = useRef(null);

  const particlePositions = useMemo(() => {
    const count = 280;
    const arr = new Float32Array(count * 3);
    let seed = 9182;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < count; i++) {
      const r = 1.6 + rand() * 2.5;
      const theta = rand() * Math.PI * 2;
      const y = (rand() - 0.5) * 2.5;
      arr[i * 3] = Math.cos(theta) * r;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = Math.sin(theta) * r;
    }
    return arr;
  }, []);

  const gyroTickAngles = useMemo(
    () => Array.from({ length: 24 }, (_, i) => (i / 24) * Math.PI * 2),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const g = groupRef.current;
    if (g) {
      const tx = state.pointer.y * 0.28;
      const ty = state.pointer.x * 0.42;
      g.rotation.x += (tx - g.rotation.x) * 0.06;
      g.rotation.y += (ty - g.rotation.y) * 0.06;
      g.position.y = Math.sin(t * 1.4) * 0.09;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.22;
      ring1Ref.current.rotation.x = 1.15;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.16;
      ring2Ref.current.rotation.y += delta * 0.08;
    }
    if (gyroTicksRef.current) {
      gyroTicksRef.current.rotation.z -= delta * 0.28;
      gyroTicksRef.current.rotation.x = 0.42 + Math.sin(t * 0.45) * 0.12;
    }
    if (keyframeOrbitRef.current) {
      keyframeOrbitRef.current.rotation.z += delta * 0.34;
    }
    if (scanHaloRef.current) {
      const cycle = ((t * 0.4) % 2) - 1;
      scanHaloRef.current.position.y = cycle * 1.25;
    }
    if (ptsRef.current) {
      ptsRef.current.rotation.y += delta * 0.05;
    }
  });

  const barMat = (
    <meshStandardMaterial
      color="#22d3ee"
      emissive="#06b6d4"
      emissiveIntensity={1.25}
      roughness={0.2}
      metalness={0.6}
    />
  );

  return (
    <>
      <group ref={groupRef} position={[0, 0.15, 0]}>
        {/* Left '<' chevron */}
        <group position={[-1.08, 0, 0]}>
          <mesh position={[0, 0.29, 0]} rotation={[0, 0, 0.68]}>
            <boxGeometry args={[0.92, 0.2, 0.22]} />
            {barMat}
          </mesh>
          <mesh position={[0, -0.29, 0]} rotation={[0, 0, -0.68]}>
            <boxGeometry args={[0.92, 0.2, 0.22]} />
            {barMat}
          </mesh>
        </group>

        {/* Center '/' slash */}
        <mesh position={[0, 0, 0]} rotation={[0, 0, -0.35]}>
          <boxGeometry args={[0.2, 1.55, 0.22]} />
          {barMat}
        </mesh>

        {/* Right '>' chevron */}
        <group position={[1.08, 0, 0]}>
          <mesh position={[0, 0.29, 0]} rotation={[0, 0, -0.68]}>
            <boxGeometry args={[0.92, 0.2, 0.22]} />
            {barMat}
          </mesh>
          <mesh position={[0, -0.29, 0]} rotation={[0, 0, 0.68]}>
            <boxGeometry args={[0.92, 0.2, 0.22]} />
            {barMat}
          </mesh>
        </group>

        {/* Orbital glowing rings */}
        <mesh ref={ring1Ref}>
          <torusGeometry args={[2.1, 0.012, 16, 100]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.45} />
        </mesh>
        <mesh ref={ring2Ref} rotation={[0.7, 0.5, 0]}>
          <torusGeometry args={[2.55, 0.009, 16, 100]} />
          <meshBasicMaterial color="#a78bfa" transparent opacity={0.25} />
        </mesh>

        {/* Segmented Gyro Compass Ticks */}
        <group ref={gyroTicksRef}>
          {gyroTickAngles.map((angle, i) => (
            <mesh
              key={i}
              position={[Math.cos(angle) * 2.34, Math.sin(angle) * 2.34, 0]}
              rotation={[0, 0, angle]}
            >
              <boxGeometry args={[i % 3 === 0 ? 0.13 : 0.06, 0.02, 0.02]} />
              <meshBasicMaterial
                color={i % 2 === 0 ? "#22d3ee" : "#a78bfa"}
                transparent
                opacity={i % 3 === 0 ? 0.7 : 0.35}
              />
            </mesh>
          ))}
        </group>

        {/* Orbiting Editing Keyframe Diamonds (◆) */}
        <group ref={keyframeOrbitRef} rotation={[1.15, 0, 0]}>
          {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, idx) => (
            <mesh
              key={idx}
              position={[Math.cos(angle) * 2.1, Math.sin(angle) * 2.1, 0]}
              rotation={[0, 0, angle]}
            >
              <octahedronGeometry args={[0.14, 0]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? "#a78bfa" : "#22d3ee"}
                emissive={idx % 2 === 0 ? "#8b5cf6" : "#06b6d4"}
                emissiveIntensity={1.4}
                roughness={0.25}
              />
            </mesh>
          ))}
        </group>

        {/* Sweeping Holographic Scan Halo */}
        <mesh ref={scanHaloRef} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.65, 0.007, 12, 80]} />
          <meshBasicMaterial color="#67e8f9" transparent opacity={0.32} />
        </mesh>
      </group>

      {/* Ambient cyan particles */}
      <points ref={ptsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#67e8f9"
          size={0.035}
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Perspective cyan grid floor */}
      <gridHelper
        args={[24, 36, "#0891b2", "#083344"]}
        position={[0, -2.0, 0]}
      />
    </>
  );
}

export default function HeroTechScene() {
  return (
    <Canvas
      camera={{ position: [0, 0.2, 6.2], fov: 40 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
      style={{ position: "absolute", inset: 0 }}
    >
      <ambientLight intensity={0.75} />
      <pointLight position={[4, 3, 5]} intensity={2.2} color="#22d3ee" />
      <pointLight position={[-4, -2, 3]} intensity={1.1} color="#a78bfa" />
      <CodeEmblem3D />
    </Canvas>
  );
}
