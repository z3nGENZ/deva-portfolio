"use client";

import { useEffect, useRef } from "react";
import { useFinePointer, usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Custom pointer: a signal dot that tracks instantly and a bone ring that
 * follows with spring lag. Grows over interactive elements; can carry a
 * text label via data-cursor="Label". Desktop (fine pointer) only.
 */
export default function Cursor() {
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!fine || reduced) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    document.body.classList.add("cursor-on");
    let mx = -100, my = -100, rx = -100, ry = -100, scale = 1, targetScale = 1;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      const t = (e.target as HTMLElement).closest<HTMLElement>("a, button, [data-cursor], input, textarea, select, summary");
      if (t) {
        targetScale = t.dataset.cursor ? 3.4 : 1.9;
        label.textContent = t.dataset.cursor ?? "";
        ring.style.borderColor = "var(--color-signal)";
      } else {
        targetScale = 1;
        label.textContent = "";
        ring.style.borderColor = "rgba(242,240,234,.65)";
      }
    };
    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      scale += (targetScale - scale) * 0.18;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%) scale(${scale})`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
      document.body.classList.remove("cursor-on");
    };
  }, [fine, reduced]);

  if (!fine || reduced) return null;
  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[130] h-1.5 w-1.5 rounded-full bg-signal"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[129] flex h-9 w-9 items-center justify-center rounded-full border"
        style={{ borderColor: "rgba(242,240,234,.65)" }}
      >
        <span ref={labelRef} className="font-mono text-[4.5px] font-medium uppercase tracking-[0.14em] text-bone" />
      </div>
    </>
  );
}
