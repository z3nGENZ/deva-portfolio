"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import SceneBoundary from "@/components/SceneBoundary";
import type { LabColor, LabGeometry } from "@/scenes/LabObjectScene";

const LabObjectScene = dynamic(() => import("@/scenes/LabObjectScene"), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-carbon" aria-hidden="true" />,
});

const GEOMETRIES: { id: LabGeometry; label: string }[] = [
  { id: "knot", label: "Torus Knot" },
  { id: "icosa", label: "Icosahedron" },
  { id: "octa", label: "Octahedron" },
  { id: "capsule", label: "Capsule" },
];
const COLORS: { id: LabColor; label: string }[] = [
  { id: "bone", label: "Bone" },
  { id: "signal", label: "Signal" },
  { id: "fog", label: "Fog" },
];

function Toggle({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!value)}
      aria-pressed={value}
      className={`border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
        value ? "border-bone bg-bone text-void" : "border-line-strong text-fog hover:text-bone"
      }`}
    >
      {label}: {value ? "On" : "Off"}
    </button>
  );
}

/** EXP.03 — dissect a 3D object: geometry, material, motion. */
export default function ObjectLab() {
  const [geometry, setGeometry] = useState<LabGeometry>("knot");
  const [color, setColor] = useState<LabColor>("bone");
  const [wireframe, setWireframe] = useState(false);
  const [spin, setSpin] = useState(true);

  return (
    <div>
      <div className="h-[340px] bg-void" role="img" aria-label={`Rotating 3D ${geometry} rendered in WebGL`}>
        <SceneBoundary fallbackLabel="3D object preview unavailable">
          <LabObjectScene geometry={geometry} color={color} wireframe={wireframe} spin={spin} />
        </SceneBoundary>
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-line px-5 py-4">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Geometry">
          {GEOMETRIES.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGeometry(g.id)}
              aria-pressed={geometry === g.id}
              className={`border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                geometry === g.id ? "border-bone bg-bone text-void" : "border-line-strong text-fog hover:text-bone"
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2" role="group" aria-label="Material colour">
          {COLORS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setColor(c.id)}
              aria-pressed={color === c.id}
              className={`border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                color === c.id ? "border-bone bg-bone text-void" : "border-line-strong text-fog hover:text-bone"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
        <Toggle label="Wireframe" value={wireframe} onChange={setWireframe} />
        <Toggle label="Rotate" value={spin} onChange={setSpin} />
      </div>
    </div>
  );
}
