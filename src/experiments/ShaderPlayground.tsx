"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const FRAG = /* glsl */ `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uSpeed;
uniform float uComplexity;
uniform vec3 uColA;
uniform vec3 uColB;
uniform vec3 uColC;

float wave(vec2 p, float t){
  float v = 0.0;
  float amp = 0.55;
  float freq = 1.4;
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    if (fi >= uComplexity) break;
    v += amp * sin(p.x * freq + t * (0.6 + fi * 0.13) + sin(p.y * freq * 0.8 + t * 0.4) * 1.4);
    freq *= 1.65;
    amp *= 0.55;
  }
  return v;
}

void main(){
  vec2 uv = (gl_FragCoord.xy * 2.0 - uRes) / min(uRes.x, uRes.y);
  float t = uTime * uSpeed;
  float v = wave(uv * 1.6, t);
  float v2 = wave(uv * 1.6 + 3.7, t * 0.85);
  vec3 col = mix(uColA, uColB, smoothstep(-1.1, 1.1, v));
  col = mix(col, uColC, smoothstep(0.4, 1.5, v2) * 0.7);
  col += vec3(1.0, 0.33, 0.06) * pow(max(0.0, 1.0 - abs(v)), 9.0) * 0.5;
  gl_FragColor = vec4(col, 1.0);
}
`;

const VERT = /* glsl */ `
attribute vec2 p;
void main(){ gl_Position = vec4(p, 0.0, 1.0); }
`;

const PALETTES: { name: string; a: [number, number, number]; b: [number, number, number]; c: [number, number, number] }[] = [
  { name: "Ember", a: [0.03, 0.03, 0.04], b: [0.28, 0.1, 0.05], c: [0.95, 0.94, 0.9] },
  { name: "Abyss", a: [0.01, 0.03, 0.07], b: [0.05, 0.22, 0.35], c: [0.65, 0.85, 0.95] },
  { name: "Ultraviolet", a: [0.05, 0.02, 0.09], b: [0.3, 0.08, 0.45], c: [0.98, 0.55, 0.85] },
];

/** EXP.02 — a live fragment shader with hand-tuned uniforms. */
export default function ShaderPlayground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [speed, setSpeed] = useState(0.6);
  const [complexity, setComplexity] = useState(4);
  const [palette, setPalette] = useState(0);
  const params = useRef({ speed, complexity, palette });
  useEffect(() => {
    params.current = { speed, complexity, palette };
  }, [speed, complexity, palette]);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false });
    if (!gl) {
      canvas.style.background = "linear-gradient(135deg,#17171a,#ff531033)";
      return;
    }
    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uRes = gl.getUniformLocation(prog, "uRes");
    const uTime = gl.getUniformLocation(prog, "uTime");
    const uSpeed = gl.getUniformLocation(prog, "uSpeed");
    const uComplexity = gl.getUniformLocation(prog, "uComplexity");
    const uColA = gl.getUniformLocation(prog, "uColA");
    const uColB = gl.getUniformLocation(prog, "uColB");
    const uColC = gl.getUniformLocation(prog, "uColC");

    let raf = 0;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(r.width * dpr);
      canvas.height = Math.floor(r.height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const start = performance.now();
    const render = () => {
      const p = PALETTES[params.current.palette];
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, reduced ? 4.2 : (performance.now() - start) / 1000);
      gl.uniform1f(uSpeed, params.current.speed);
      gl.uniform1f(uComplexity, params.current.complexity);
      gl.uniform3f(uColA, ...p.a);
      gl.uniform3f(uColB, ...p.b);
      gl.uniform3f(uColC, ...p.c);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!reduced) raf = requestAnimationFrame(render);
    };
    render();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [reduced]);

  return (
    <div>
      <canvas ref={canvasRef} className="block h-[340px] w-full bg-void" role="img" aria-label="Animated shader artwork — layered sine waves in the selected palette" />
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line px-5 py-4">
        <label className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-fog">
          Speed {speed.toFixed(1)}
          <input type="range" min={0} max={2} step={0.1} value={speed} onChange={(e) => setSpeed(Number(e.target.value))} className="w-28" aria-label="Shader speed" />
        </label>
        <label className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-fog">
          Octaves {complexity}
          <input type="range" min={1} max={6} step={1} value={complexity} onChange={(e) => setComplexity(Number(e.target.value))} className="w-28" aria-label="Shader complexity in octaves" />
        </label>
        <div className="flex items-center gap-2" role="group" aria-label="Shader palette">
          {PALETTES.map((p, i) => (
            <button
              key={p.name}
              type="button"
              onClick={() => setPalette(i)}
              aria-pressed={palette === i}
              className={`border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                palette === i ? "border-bone bg-bone text-void" : "border-line-strong text-fog hover:text-bone"
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
