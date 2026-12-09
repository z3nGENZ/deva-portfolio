"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface Orb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

/** EXP.05 — orbs under gravity; the pointer is a repulsor; clicks drop orbs. */
export default function CursorPhysics() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gravity, setGravity] = useState(true);
  const gravityRef = useRef(gravity);
  useEffect(() => {
    gravityRef.current = gravity;
  }, [gravity]);
  const [orbCount, setOrbCount] = useState(14);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let w = 0, h = 0, raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    const pointer = { x: -9999, y: -9999, active: false };
    let orbs: Orb[] = [];

    const spawn = (x?: number, y?: number) => {
      orbs.push({
        x: x ?? Math.random() * w,
        y: y ?? Math.random() * h * 0.5,
        vx: (Math.random() - 0.5) * 2.4,
        vy: (Math.random() - 0.5) * 2.4,
        r: 7 + Math.random() * 13,
      });
    };
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    for (let i = 0; i < 14; i++) spawn();

    const pos = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.active = true;
    };
    const down = (e: PointerEvent) => {
      pos(e);
      spawn(pointer.x, pointer.y);
      setOrbCount(orbs.length);
    };
    canvas.addEventListener("pointermove", pos);
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointerleave", () => (pointer.active = false));

    const draw = () => {
      ctx.fillStyle = "rgba(10,10,11,0.3)";
      ctx.fillRect(0, 0, w, h);
      for (const o of orbs) {
        if (gravityRef.current) o.vy += 0.16;
        if (pointer.active) {
          const dx = o.x - pointer.x;
          const dy = o.y - pointer.y;
          const d2 = dx * dx + dy * dy + 30;
          if (d2 < 130 * 130) {
            const f = 620 / d2;
            o.vx += dx * f * 0.12;
            o.vy += dy * f * 0.12;
          }
        }
        o.vx *= 0.995;
        o.vy *= 0.995;
        o.x += o.vx;
        o.y += o.vy;
        if (o.x < o.r) { o.x = o.r; o.vx = Math.abs(o.vx) * 0.82; }
        if (o.x > w - o.r) { o.x = w - o.r; o.vx = -Math.abs(o.vx) * 0.82; }
        if (o.y < o.r) { o.y = o.r; o.vy = Math.abs(o.vy) * 0.82; }
        if (o.y > h - o.r) { o.y = h - o.r; o.vy = -Math.abs(o.vy) * 0.82; }
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(242,240,234,0.8)";
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(o.x, o.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = "#ff5310";
        ctx.fill();
      }
      if (!reduced) raf = requestAnimationFrame(draw);
    };
    draw();
    (canvas as HTMLCanvasElement & { __spawnReset?: () => void }).__spawnReset = () => {
      orbs = [];
      for (let i = 0; i < 14; i++) spawn();
      setOrbCount(orbs.length);
    };
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointermove", pos);
      canvas.removeEventListener("pointerdown", down);
    };
  }, [reduced]);

  return (
    <div>
      <canvas
        ref={canvasRef}
        className="block h-[340px] w-full touch-none bg-void"
        role="img"
        aria-label="Physics arena — orbs bounce under gravity and flee your pointer; click to drop a new orb"
      />
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-line px-5 py-4">
        <button
          type="button"
          onClick={() => setGravity(!gravity)}
          aria-pressed={gravity}
          className={`border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
            gravity ? "border-bone bg-bone text-void" : "border-line-strong text-fog hover:text-bone"
          }`}
        >
          Gravity: {gravity ? "On" : "Off"}
        </button>
        <button
          type="button"
          onClick={() => {
            const c = canvasRef.current as (HTMLCanvasElement & { __spawnReset?: () => void }) | null;
            c?.__spawnReset?.();
          }}
          className="border border-line-strong px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-fog transition-colors hover:text-bone"
        >
          Reset orbs
        </button>
        <span className="label ml-auto">Orbs in play: {orbCount} · Click the arena to drop one</span>
      </div>
    </div>
  );
}
