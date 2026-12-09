"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface P {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

/** EXP.01 — particles that gather to (or flee) the pointer. */
export default function ParticlePlayground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<"attract" | "repel">("attract");
  const [count, setCount] = useState(700);
  const modeRef = useRef(mode);
  const countRef = useRef(count);
  useEffect(() => {
    modeRef.current = mode;
    countRef.current = count;
  }, [mode, count]);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0, raf = 0;
    let particles: P[] = [];
    const pointer = { x: -9999, y: -9999, active: false };
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    const seed = () => {
      particles = Array.from({ length: countRef.current }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
      }));
    };
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const pos = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.active = true;
    };
    canvas.addEventListener("pointermove", pos);
    canvas.addEventListener("pointerdown", pos);
    canvas.addEventListener("pointerleave", () => (pointer.active = false));

    const draw = () => {
      ctx.fillStyle = "rgba(10,10,11,0.32)";
      ctx.fillRect(0, 0, w, h);
      const attract = modeRef.current === "attract";
      if (particles.length !== countRef.current) seed();
      for (const p of particles) {
        if (pointer.active) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const d2 = dx * dx + dy * dy + 40;
          const f = Math.min(900 / d2, 0.09) * (attract ? 1 : -1.6);
          p.vx += dx * f * 0.06;
          p.vy += dy * f * 0.06;
        }
        p.vx *= 0.94;
        p.vy *= 0.94;
        p.x += p.vx + (Math.random() - 0.5) * 0.3;
        p.y += p.vy + (Math.random() - 0.5) * 0.3;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;
        ctx.fillStyle = "rgba(242,240,234,0.75)";
        ctx.fillRect(p.x, p.y, 1.6, 1.6);
      }
      if (pointer.active) {
        ctx.fillStyle = "#ff5310";
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 3, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduced) raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointermove", pos);
      canvas.removeEventListener("pointerdown", pos);
    };
  }, [reduced]);

  return (
    <div>
      <canvas
        ref={canvasRef}
        className="block h-[340px] w-full touch-none bg-void"
        role="img"
        aria-label="Interactive particle field — move your pointer inside to attract or repel the particles"
      />
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line px-5 py-4">
        <div className="flex items-center gap-2" role="group" aria-label="Pointer force mode">
          {(["attract", "repel"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              aria-pressed={mode === m}
              className={`border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                mode === m ? "border-bone bg-bone text-void" : "border-line-strong text-fog hover:text-bone"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-fog">
          Particles {count}
          <input
            type="range"
            min={150}
            max={1600}
            step={50}
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="w-36"
            aria-label="Particle count"
          />
        </label>
        <span className="label ml-auto hidden md:block">Move / touch inside the field</span>
      </div>
    </div>
  );
}
