"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Icosahedron, MeshDistortMaterial } from "@react-three/drei";

/* Wireframe core — an organic, ever-warping geometric construct that
   tilts toward the cursor and detonates outward during the hero's
   scroll-zoom sequence. */
function DistortedCore({ scrollRef }) {
  const meshRef = useRef(null);
  const materialRef = useRef(null);
  const targetRot = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    const mesh = meshRef.current;
    const mat = materialRef.current;
    if (!mesh || !mat) return;

    const scroll = scrollRef?.current ?? 0;

    // Slow ambient spin plus a gentle tilt toward the pointer.
    targetRot.current.x = state.pointer.y * 0.35;
    targetRot.current.y = state.pointer.x * 0.45;
    mesh.rotation.x += (targetRot.current.x - mesh.rotation.x) * 0.04 + delta * 0.06;
    mesh.rotation.y += (targetRot.current.y - mesh.rotation.y) * 0.04 + delta * 0.1;

    // Scroll-linked detonation: grows and dissolves as the name
    // rushes toward camera during the pinned "stop scroll" sequence.
    const scale = 1 + scroll * 3.4;
    mesh.scale.setScalar(scale);

    mat.distort = 0.32 + Math.sin(state.clock.elapsedTime * 0.55) * 0.12 + scroll * 0.45;
    mat.opacity = Math.max(0, 0.4 - scroll * 0.7);
  });

  return (
    <Icosahedron ref={meshRef} args={[1.65, 4]}>
      <MeshDistortMaterial
        ref={materialRef}
        color="#22d3ee"
        wireframe
        transparent
        opacity={0.4}
        distort={0.35}
        speed={1.4}
        roughness={0.3}
      />
    </Icosahedron>
  );
}

export default function HeroScene({ scrollRef }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.6], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
      style={{ position: "absolute", inset: 0 }}
    >
      <ambientLight intensity={0.7} />
      <pointLight position={[3, 2, 4]} intensity={0.5} color="#38bdf8" />
      <DistortedCore scrollRef={scrollRef} />
    </Canvas>
  );
}
