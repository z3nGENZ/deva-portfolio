"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type LabGeometry = "knot" | "icosa" | "octa" | "capsule";
export type LabColor = "bone" | "signal" | "fog";

const COLOR_HEX: Record<LabColor, string> = {
  bone: "#f2f0ea",
  signal: "#ff5310",
  fog: "#a7a49a",
};

function Subject({
  geometry,
  color,
  wireframe,
  spin,
}: {
  geometry: LabGeometry;
  color: LabColor;
  wireframe: boolean;
  spin: boolean;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current && spin) {
      ref.current.rotation.y += delta * 0.55;
      ref.current.rotation.x += delta * 0.22;
    }
  });
  const geo =
    geometry === "knot" ? (
      <torusKnotGeometry args={[0.85, 0.3, 180, 28]} />
    ) : geometry === "icosa" ? (
      <icosahedronGeometry args={[1.25, 0]} />
    ) : geometry === "octa" ? (
      <octahedronGeometry args={[1.3, 0]} />
    ) : (
      <capsuleGeometry args={[0.7, 1, 8, 20]} />
    );
  return (
    <mesh ref={ref}>
      {geo}
      <meshStandardMaterial color={COLOR_HEX[color]} wireframe={wireframe} roughness={0.25} metalness={0.55} flatShading={geometry !== "knot" && geometry !== "capsule"} />
    </mesh>
  );
}

export default function LabObjectScene(props: {
  geometry: LabGeometry;
  color: LabColor;
  wireframe: boolean;
  spin: boolean;
}) {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 3.6], fov: 45 }} gl={{ antialias: true, alpha: true }} aria-hidden="true">
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 5, 6]} intensity={2.2} />
      <directionalLight position={[-5, -2, -4]} intensity={0.7} color="#ff5310" />
      <Subject {...props} />
    </Canvas>
  );
}
