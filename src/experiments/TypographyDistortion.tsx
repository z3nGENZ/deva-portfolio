"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const WORD = "DISTORT";

/** EXP.04 — display type that leans away from (or into) the pointer. */
export default function TypographyDistortion() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [intensity, setIntensity] = useState(1);
  const intensityRef = useRef(intensity);
  useEffect(() => {
    intensityRef.current = intensity;
  }, [intensity]);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const wrap = wrapRef.current;
    if (!wrap) return;
    const pointer = { x: -9999, y: -9999 };
    const current = WORD.split("").map(() => ({ x: 0, y: 0, r: 0, s: 1 }));
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };
    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerleave", onLeave);

    const loop = () => {
      const wr = wrap.getBoundingClientRect();
      letterRefs.current.forEach((el, i) => {
        if (!el) return;
        const lr = el.getBoundingClientRect();
        const cx = lr.left - wr.left + lr.width / 2;
        const cy = lr.top - wr.top + lr.height / 2;
        const dx = cx - pointer.x;
        const dy = cy - pointer.y;
        const dist = Math.hypot(dx, dy);
        const range = 190;
        const force = Math.max(0, 1 - dist / range) * intensityRef.current;
        const tx = (dx / (dist + 1)) * force * 34;
        const ty = (dy / (dist + 1)) * force * 26;
        const tr = force * (dx > 0 ? 1 : -1) * 13;
        const ts = 1 + force * 0.35;
        const c = current[i];
        c.x += (tx - c.x) * 0.14;
        c.y += (ty - c.y) * 0.14;
        c.r += (tr - c.r) * 0.14;
        c.s += (ts - c.s) * 0.14;
        el.style.transform = `translate(${c.x}px, ${c.y}px) rotate(${c.r}deg) scale(${c.s})`;
        el.style.color = force > 0.45 ? "var(--color-signal)" : "var(--color-bone)";
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
    };
  }, [reduced]);

  return (
    <div>
      <div
        ref={wrapRef}
        className="flex h-[340px] touch-none items-center justify-center overflow-hidden bg-void px-4"
        role="img"
        aria-label="The word DISTORT in huge display type — its letters scatter away from your pointer"
      >
        <p aria-hidden="true" className="flex font-display text-[19vw] font-bold uppercase leading-none tracking-tight sm:text-[7.5rem] lg:text-[9rem]">
          {WORD.split("").map((ch, i) => (
            <span
              key={i}
              ref={(el) => {
                letterRefs.current[i] = el;
              }}
              className="inline-block will-change-transform"
            >
              {ch}
            </span>
          ))}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line px-5 py-4">
        <label className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-fog">
          Field strength {intensity.toFixed(1)}
          <input
            type="range"
            min={0}
            max={2}
            step={0.1}
            value={intensity}
            onChange={(e) => setIntensity(Number(e.target.value))}
            className="w-36"
            aria-label="Distortion field strength"
          />
        </label>
        <span className="label ml-auto hidden md:block">Sweep the pointer through the letters</span>
      </div>
    </div>
  );
}
