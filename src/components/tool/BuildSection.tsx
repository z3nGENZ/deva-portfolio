"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { buildScene, prepare } from "./build";
import "./tool.css";

/**
 * A section that builds itself the first time it scrolls into view: give children data-b / data-label
 * and a small squad of agents assembles them, blueprint first. Runs once, respects reduced motion.
 */
export function BuildSection({
  children,
  className,
  label,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  label: string;
  id?: string;
}) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ctx: gsap.Context | null = null;
    let layer: HTMLElement | null = null;
    let built = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || built) return;
        built = true;
        io.disconnect();
        ctx = gsap.context(() => {
          const b = buildScene(el, { count: 6, label, layers: 42, every: 0.04, fillEvery: 0.09 });
          layer = b.layer;
        }, el);
      },
      { threshold: 0.3 },
    );
    // hide the parts until their build starts (they are below the fold at this point)
    const prep = gsap.context(() => prepare(el), el);
    io.observe(el);
    return () => {
      io.disconnect();
      prep.revert();
      ctx?.revert();
      layer?.remove();
    };
  }, [label]);

  return (
    <div className={`bs ${className ?? ""}`} ref={root} data-scene="" id={id}>
      {children}
    </div>
  );
}
