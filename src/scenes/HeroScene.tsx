"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/* ------------------------------------------------------------------ */
/*  GLSL — simplex noise (Ashima) used for the crystal displacement    */
/* ------------------------------------------------------------------ */
const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x - floor(x * (1.0/289.0)) * 289.0;}
vec4 mod289(vec4 x){return x - floor(x * (1.0/289.0)) * 289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
float snoise(vec3 v){
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
      i.z + vec4(0.0, i1.z, i2.z, 1.0))
      + i.y + vec4(0.0, i1.y, i2.y, 1.0))
      + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}
`;

const VERT = /* glsl */ `
uniform float uTime;
uniform float uPulse;
uniform float uHover;
varying vec3 vNormal;
varying vec3 vView;
varying float vNoise;
${NOISE}
void main(){
  float n = snoise(normalize(position) * 1.6 + uTime * 0.12);
  vNoise = n;
  float amp = 0.09 + uPulse * 0.3 + uHover * 0.04;
  vec3 displaced = position + normal * n * amp;
  vec4 mv = modelViewMatrix * vec4(displaced, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}
`;

const FRAG = /* glsl */ `
uniform float uPulse;
uniform float uHover;
varying vec3 vNormal;
varying vec3 vView;
varying float vNoise;
void main(){
  float fres = pow(1.0 - abs(dot(normalize(vNormal), normalize(vView))), 2.4);
  vec3 deep = vec3(0.035, 0.035, 0.04);
  vec3 bone = vec3(0.95, 0.94, 0.92);
  vec3 signal = vec3(1.0, 0.325, 0.063);
  vec3 col = mix(deep, bone * 0.55, fres);
  col += signal * (uPulse * 0.55 + uHover * 0.12) * (0.35 + fres);
  col += bone * smoothstep(0.55, 0.95, vNoise) * 0.12;
  gl_FragColor = vec4(col, 1.0);
}
`;

/* ------------------------------------------------------------------ */


/** Iconic raindrop profile — round base tapering to a point — lathed. */
function useTeardropGeometry(scale = 1) {
  return useMemo(() => {
    const profile: [number, number][] = [
      [0.001, -1.28], [0.34, -1.2], [0.62, -1.0], [0.82, -0.68],
      [0.92, -0.3], [0.9, 0.08], [0.79, 0.44], [0.6, 0.78],
      [0.38, 1.07], [0.17, 1.31], [0.001, 1.55],
    ];
    const curve = new THREE.CatmullRomCurve3(
      profile.map(([x, y]) => new THREE.Vector3(x, y, 0))
    );
    const pts = curve
      .getPoints(56)
      .map((p) => new THREE.Vector2(Math.max(0.001, p.x * scale), p.y * scale));
    return new THREE.LatheGeometry(pts, 80);
  }, [scale]);
}

function Crystal({ reduced, isMobile }: { reduced: boolean; isMobile: boolean }) {
  const group = useRef<THREE.Group>(null);
  const mat = useRef<THREE.ShaderMaterial>(null);
  const wire = useRef<THREE.Mesh>(null);
  const state = useRef({ tx: 0, ty: 0, rx: 0, ry: 0, pulse: 0, hover: 0, hoverT: 0 });

  const dropGeo = useTeardropGeometry(1.12);
  const dropWireGeo = useTeardropGeometry(1.145);
  const dropCoreGeo = useTeardropGeometry(0.6);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPulse: { value: 0 },
      uHover: { value: 0 },
    }),
    []
  );

  const onMove = (e: ThreeEvent<PointerEvent>) => {
    state.current.tx = (e.point.x / 3) * 0.55;
    state.current.ty = -(e.point.y / 3) * 0.4;
  };
  const onClick = () => {
    state.current.pulse = 1;
  };
  const onOver = () => {
    state.current.hoverT = 1;
  };
  const onOut = () => {
    state.current.hoverT = 0;
    state.current.tx = 0;
    state.current.ty = 0;
  };

  useFrame((frame, delta) => {
    const s = state.current;
    const t = frame.clock.elapsedTime;
    s.rx += (s.tx - s.rx) * 0.045;
    s.ry += (s.ty - s.ry) * 0.045;
    s.pulse = Math.max(0, s.pulse - delta * 1.4);
    s.hover += (s.hoverT - s.hover) * 0.06;

    if (group.current) {
      group.current.rotation.y = s.ry + (reduced ? 0 : t * 0.07);
      group.current.rotation.x = s.rx + Math.sin(reduced ? 0 : t * 0.22) * 0.05;
      group.current.position.y = Math.sin(reduced ? 0 : t * 0.6) * 0.08;
      const stretch = 1 + Math.sin(reduced ? 0 : t * 0.9) * 0.018 + s.pulse * 0.05;
      group.current.scale.set(1 / Math.sqrt(stretch), stretch, 1 / Math.sqrt(stretch));
      const scroll = typeof window !== "undefined" ? window.scrollY / Math.max(1, window.innerHeight) : 0;
      group.current.rotation.z = scroll * 0.25;
      frame.camera.position.z = (isMobile ? 6.4 : 5.4) + Math.min(1, scroll) * 1.1;
      frame.camera.lookAt(0, 0, 0);
    }
    if (mat.current) {
      mat.current.uniforms.uTime.value = reduced ? 0.8 : t;
      mat.current.uniforms.uPulse.value = s.pulse;
      mat.current.uniforms.uHover.value = s.hover;
    }
    if (wire.current) {
      const w = 1.012 + s.pulse * 0.05;
      wire.current.scale.setScalar(w);
    }
  });

  return (
    <group ref={group}>
      {/* invisible interaction shell — generous hit area */}
      <mesh visible={false} onPointerMove={onMove} onClick={onClick} onPointerOver={onOver} onPointerOut={onOut}>
        <sphereGeometry args={[2.3, 12, 12]} />
        <meshBasicMaterial />
      </mesh>
      <mesh geometry={dropGeo}>
        <shaderMaterial ref={mat} vertexShader={VERT} fragmentShader={FRAG} uniforms={uniforms} />
      </mesh>
      <mesh ref={wire} geometry={dropWireGeo}>
        <meshBasicMaterial color="#f2f0ea" wireframe transparent opacity={0.09} />
      </mesh>
      <mesh geometry={dropCoreGeo} position={[0, -0.12, 0]}>
        <meshBasicMaterial color="#ff5310" wireframe transparent opacity={0.22} />
      </mesh>
    </group>
  );
}

function Particles({ count, reduced }: { count: number; reduced: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    // deterministic pseudo-random field — a pure function of the index,
    // so the render stays pure and the starfield is stable across frames
    const rand = (i: number, salt: number) => {
      const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
      return x - Math.floor(x);
    };
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.6 + rand(i, 1) * 3.6;
      const theta = rand(i, 2) * Math.PI * 2;
      const phi = Math.acos(2 * rand(i, 3) - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((frame) => {
    if (ref.current && !reduced) {
      ref.current.rotation.y = frame.clock.elapsedTime * 0.016;
      ref.current.rotation.x = Math.sin(frame.clock.elapsedTime * 0.05) * 0.05;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.022} color="#a7a49a" transparent opacity={0.65} sizeAttenuation depthWrite={false} />
    </points>
  );
}

export default function HeroScene() {
  const reduced = usePrefersReducedMotion();
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.4], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={reduced ? "demand" : "always"}
      aria-hidden="true"
    >
      <Crystal reduced={reduced} isMobile={isMobile} />
      <Particles count={isMobile ? 320 : 850} reduced={reduced} />
    </Canvas>
  );
}
