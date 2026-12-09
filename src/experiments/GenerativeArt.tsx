"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Download } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const PALETTES = [
  { name: "Ember", strokes: ["#f2f0ea", "#ff5310", "#a7a49a", "#ffb59d"] },
  { name: "Glacier", strokes: ["#eaf6ff", "#57b7e8", "#a7a49a", "#2c6f9e"] },
  { name: "Violet", strokes: ["#f3eaff", "#a678f0", "#ff8ad8", "#6d4bb0"] },
];

/** deterministic PRNG from a seed */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** EXP.06 — flow-field generative art from a seed. Regenerate, recolour, keep. */
export default function GenerativeArt() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [seed, setSeed] = useState(20261209);
  const [palette, setPalette] = useState(0);
  const reduced = usePrefersReducedMotion();

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    const w = Math.floor(r.width);
    const h = 340;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#0a0a0b";
    ctx.fillRect(0, 0, w, h);

    const rand = mulberry32(seed);
    const strokes = PALETTES[palette].strokes;
    const scale = 0.0035 + rand() * 0.002;
    const curl = 2.2 + rand() * 1.6;
    const walkers = reduced ? 260 : 420;
    const steps = reduced ? 60 : 110;

    for (let i = 0; i < walkers; i++) {
      let x = rand() * w;
      let y = rand() * h;
      ctx.strokeStyle = strokes[Math.floor(rand() * strokes.length)];
      ctx.globalAlpha = 0.16 + rand() * 0.3;
      ctx.lineWidth = 0.8 + rand() * 1.1;
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (let s = 0; s < steps; s++) {
        const a =
          (Math.sin(x * scale * 1.7 + seed * 0.0001) + Math.cos(y * scale * 2.3)) * Math.PI * curl * 0.28 +
          Math.sin((x + y) * scale) * 1.2;
        x += Math.cos(a) * 2.1;
        y += Math.sin(a) * 2.1;
        ctx.lineTo(x, y);
        if (x < -20 || x > w + 20 || y < -20 || y > h + 20) break;
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }, [seed, palette, reduced]);

  useEffect(() => {
    render();
    const onResize = () => render();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [render]);

  const download = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `deva-flowfield-${seed}.png`;
      a.click();
      URL.revokeObjectURL(url);
    });
  };

  return (
    <div>
      <canvas ref={canvasRef} className="block h-[340px] w-full bg-void" role="img" aria-label={`Generative flow-field artwork, seed ${seed}`} />
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-line px-5 py-4">
        <button
          type="button"
          onClick={() => setSeed(Math.floor(Math.random() * 99999999))}
          className="border border-bone bg-bone px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-void transition-colors hover:bg-signal"
        >
          Regenerate
        </button>
        <div className="flex items-center gap-2" role="group" aria-label="Artwork palette">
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
        <button
          type="button"
          onClick={download}
          className="flex items-center gap-2 border border-line-strong px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-fog transition-colors hover:text-bone"
        >
          <Download size={13} aria-hidden="true" /> PNG
        </button>
        <span className="label ml-auto hidden md:block">Seed #{seed}</span>
      </div>
    </div>
  );
}
